import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: '^arn:aws.*',
  minLength: 1,
  maxLength: 256,
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ResourceNameSchema = Type.String({
  ref: 'ResourceName',
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export type ResourceName = Static<typeof ResourceNameSchema>

export const UpdateTokenSchema = Type.String({
  ref: 'UpdateToken',
  pattern: '^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$',
  minLength: 1,
  maxLength: 1024,
})

export type UpdateToken = Static<typeof UpdateTokenSchema>

export const AssociateFirewallPolicyResponseSchema = Type.Object(
  {
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
      ]),
    ),
    FirewallPolicyArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall policy.' }),
      ]),
    ),
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
  },
  { ref: 'AssociateFirewallPolicyResponse' },
)

export type AssociateFirewallPolicyResponse = Static<typeof AssociateFirewallPolicyResponseSchema>

export const AssociateFirewallPolicyRequestSchema = Type.Object(
  {
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    FirewallPolicyArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall policy.' }),
    ]),
  },
  { ref: 'AssociateFirewallPolicyRequest' },
)

export type AssociateFirewallPolicyRequest = Static<typeof AssociateFirewallPolicyRequestSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const InvalidTokenExceptionSchema = Type.Any({ ref: 'InvalidTokenException' })

export type InvalidTokenException = Static<typeof InvalidTokenExceptionSchema>

export const InvalidOperationExceptionSchema = Type.Any({ ref: 'InvalidOperationException' })

export type InvalidOperationException = Static<typeof InvalidOperationExceptionSchema>

export const CollectionMemberStringSchema = Type.String({ ref: 'CollectionMember_String' })

export type CollectionMemberString = Static<typeof CollectionMemberStringSchema>

export const IPAddressTypeSchema = Type.Union(
  [Type.Literal('DUALSTACK'), Type.Literal('IPV4'), Type.Literal('IPV6')],
  { ref: 'IPAddressType' },
)

export type IPAddressType = Static<typeof IPAddressTypeSchema>

export const SubnetMappingSchema = Type.Object(
  {
    SubnetId: Type.Intersect([
      CollectionMemberStringSchema,
      Type.Any({ description: 'The unique identifier for the subnet. ' }),
    ]),
    IPAddressType: Type.Optional(
      Type.Intersect([
        IPAddressTypeSchema,
        Type.Any({
          description:
            "The subnet's IP address type. You can't change the IP address type after you create the subnet.",
        }),
      ]),
    ),
  },
  {
    ref: 'SubnetMapping',
    description:
      "The ID for a subnet that you want to associate with the firewall. This is used with <a>CreateFirewall</a> and <a>AssociateSubnets</a>. Network Firewall creates an instance of the associated firewall in each subnet that you specify, to filter traffic in the subnet's Availability Zone.",
  },
)

export type SubnetMapping = Static<typeof SubnetMappingSchema>

export const SubnetMappingsSchema = Type.Array(SubnetMappingSchema, { ref: 'SubnetMappings' })

export type SubnetMappings = Static<typeof SubnetMappingsSchema>

export const AssociateSubnetsResponseSchema = Type.Object(
  {
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
      ]),
    ),
    SubnetMappings: Type.Optional(
      Type.Intersect([
        SubnetMappingsSchema,
        Type.Any({ description: 'The IDs of the subnets that are associated with the firewall. ' }),
      ]),
    ),
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
  },
  { ref: 'AssociateSubnetsResponse' },
)

export type AssociateSubnetsResponse = Static<typeof AssociateSubnetsResponseSchema>

export const AssociateSubnetsRequestSchema = Type.Object(
  {
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    SubnetMappings: Type.Intersect([
      SubnetMappingsSchema,
      Type.Any({
        description: 'The IDs of the subnets that you want to associate with the firewall. ',
      }),
    ]),
  },
  { ref: 'AssociateSubnetsRequest' },
)

export type AssociateSubnetsRequest = Static<typeof AssociateSubnetsRequestSchema>

export const InsufficientCapacityExceptionSchema = Type.Any({
  ref: 'InsufficientCapacityException',
})

export type InsufficientCapacityException = Static<typeof InsufficientCapacityExceptionSchema>

export const VpcIdSchema = Type.String({
  ref: 'VpcId',
  pattern: '^vpc-[0-9a-f]+$',
  minLength: 1,
  maxLength: 128,
})

export type VpcId = Static<typeof VpcIdSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '^.*$',
  maxLength: 512,
})

export type Description = Static<typeof DescriptionSchema>

export const ResourceIdSchema = Type.String({
  ref: 'ResourceId',
  pattern: '^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$',
  minLength: 36,
  maxLength: 36,
})

export type ResourceId = Static<typeof ResourceIdSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^.*$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^.*$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'The part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'The part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'A key:value pair associated with an Amazon Web Services resource. The key:value pair can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each Amazon Web Services resource. ',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const KeyIdSchema = Type.String({
  ref: 'KeyId',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 2048,
})

export type KeyId = Static<typeof KeyIdSchema>

export const EncryptionTypeSchema = Type.Union(
  [Type.Literal('CUSTOMER_KMS'), Type.Literal('AWS_OWNED_KMS_KEY')],
  { ref: 'EncryptionType' },
)

export type EncryptionType = Static<typeof EncryptionTypeSchema>

export const EncryptionConfigurationSchema = Type.Object(
  {
    KeyId: Type.Optional(
      Type.Intersect([
        KeyIdSchema,
        Type.Any({
          description:
            "The ID of the Amazon Web Services Key Management Service (KMS) customer managed key. You can use any of the key identifiers that KMS supports, unless you're using a key that's managed by another account. If you're using a key managed by another account, then specify the key ARN. For more information, see <a href=\"https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id\">Key ID</a> in the <i>Amazon Web Services KMS Developer Guide</i>.",
        }),
      ]),
    ),
    Type: Type.Intersect([
      EncryptionTypeSchema,
      Type.Any({
        description:
          'The type of Amazon Web Services KMS key to use for encryption of your Network Firewall resources.',
      }),
    ]),
  },
  {
    ref: 'EncryptionConfiguration',
    description:
      'A complex type that contains optional Amazon Web Services Key Management Service (KMS) encryption settings for your Network Firewall resources. Your data is encrypted by default with an Amazon Web Services owned key that Amazon Web Services owns and manages for you. You can use either the Amazon Web Services owned key, or provide your own customer managed key. To learn more about KMS encryption of your Network Firewall resources, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-encryption-at-rest.html">Encryption at rest with Amazon Web Services Key Managment Service</a> in the <i>Network Firewall Developer Guide</i>.',
  },
)

export type EncryptionConfiguration = Static<typeof EncryptionConfigurationSchema>

export const FirewallSchema = Type.Object(
  {
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
      ]),
    ),
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      ]),
    ),
    FirewallPolicyArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>The relationship of firewall to firewall policy is many to one. Each firewall requires one firewall policy association, and you can use the same firewall policy for multiple firewalls. </p>',
      }),
    ]),
    VpcId: Type.Intersect([
      VpcIdSchema,
      Type.Any({ description: 'The unique identifier of the VPC where the firewall is in use. ' }),
    ]),
    SubnetMappings: Type.Intersect([
      SubnetMappingsSchema,
      Type.Any({
        description:
          'The public subnets that Network Firewall is using for the firewall. Each subnet must belong to a different Availability Zone. ',
      }),
    ]),
    DeleteProtection: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
        }),
      ]),
    ),
    SubnetChangeProtection: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
        }),
      ]),
    ),
    FirewallPolicyChangeProtection: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the firewall.' }),
      ]),
    ),
    FirewallId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The unique identifier for the firewall. ' }),
    ]),
    Tags: Type.Optional(Type.Intersect([TagListSchema, Type.Any({ description: '<p/>' })])),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your firewall.',
        }),
      ]),
    ),
  },
  {
    ref: 'Firewall',
    description:
      "<p>The firewall defines the configuration settings for an Network Firewall firewall. These settings include the firewall policy, the subnets in your VPC to use for the firewall endpoints, and any tags that are attached to the firewall Amazon Web Services resource. </p> <p>The status of the firewall, for example whether it's ready to filter network traffic, is provided in the corresponding <a>FirewallStatus</a>. You can retrieve both objects by calling <a>DescribeFirewall</a>.</p>",
  },
)

export type Firewall = Static<typeof FirewallSchema>

export const FirewallStatusValueSchema = Type.Union(
  [Type.Literal('PROVISIONING'), Type.Literal('DELETING'), Type.Literal('READY')],
  { ref: 'FirewallStatusValue' },
)

export type FirewallStatusValue = Static<typeof FirewallStatusValueSchema>

export const ConfigurationSyncStateSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('IN_SYNC'), Type.Literal('CAPACITY_CONSTRAINED')],
  { ref: 'ConfigurationSyncState' },
)

export type ConfigurationSyncState = Static<typeof ConfigurationSyncStateSchema>

export const AzSubnetSchema = Type.String({
  ref: 'AzSubnet',
  pattern: '^subnet-[0-9a-f]+$',
  minLength: 1,
  maxLength: 128,
})

export type AzSubnet = Static<typeof AzSubnetSchema>

export const EndpointIdSchema = Type.String({ ref: 'EndpointId' })

export type EndpointId = Static<typeof EndpointIdSchema>

export const AttachmentStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('SCALING'),
    Type.Literal('READY'),
  ],
  { ref: 'AttachmentStatus' },
)

export type AttachmentStatus = Static<typeof AttachmentStatusSchema>

export const StatusMessageSchema = Type.String({ ref: 'StatusMessage' })

export type StatusMessage = Static<typeof StatusMessageSchema>

export const AttachmentSchema = Type.Object(
  {
    SubnetId: Type.Optional(
      Type.Intersect([
        AzSubnetSchema,
        Type.Any({
          description:
            "The unique identifier of the subnet that you've specified to be used for a firewall endpoint. ",
        }),
      ]),
    ),
    EndpointId: Type.Optional(
      Type.Intersect([
        EndpointIdSchema,
        Type.Any({
          description:
            'The identifier of the firewall endpoint that Network Firewall has instantiated in the subnet. You use this to identify the firewall endpoint in the VPC route tables, when you redirect the VPC traffic through the endpoint. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AttachmentStatusSchema,
        Type.Any({
          description:
            "The current status of the firewall endpoint in the subnet. This value reflects both the instantiation of the endpoint in the VPC subnet and the sync states that are reported in the <code>Config</code> settings. When this value is <code>READY</code>, the endpoint is available and configured properly to handle network traffic. When the endpoint isn't available for traffic, this value will reflect its state, for example <code>CREATING</code> or <code>DELETING</code>.",
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'If Network Firewall fails to create or delete the firewall endpoint in the subnet, it populates this with the reason for the failure and how to resolve it. Depending on the error, it can take as many as 15 minutes to populate this field. For more information about the errors and solutions available for this field, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/firewall-troubleshooting-endpoint-failures.html">Troubleshooting firewall endpoint failures</a> in the <i>Network Firewall Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Attachment',
    description:
      "The configuration and status for a single subnet that you've specified for use by the Network Firewall firewall. This is part of the <a>FirewallStatus</a>.",
  },
)

export type Attachment = Static<typeof AttachmentSchema>

export const PerObjectSyncStatusSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('IN_SYNC'), Type.Literal('CAPACITY_CONSTRAINED')],
  { ref: 'PerObjectSyncStatus' },
)

export type PerObjectSyncStatus = Static<typeof PerObjectSyncStatusSchema>

export const PerObjectStatusSchema = Type.Object(
  {
    SyncStatus: Type.Optional(
      Type.Intersect([
        PerObjectSyncStatusSchema,
        Type.Any({
          description:
            'Indicates whether this object is in sync with the version indicated in the update token.',
        }),
      ]),
    ),
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            'The current version of the object that is either in sync or pending synchronization. ',
        }),
      ]),
    ),
  },
  {
    ref: 'PerObjectStatus',
    description:
      'Provides configuration status for a single policy or rule group that is used for a firewall endpoint. Network Firewall provides each endpoint with the rules that are configured in the firewall policy. Each time you add a subnet or modify the associated firewall policy, Network Firewall synchronizes the rules in the endpoint, so it can properly filter network traffic. This is part of a <a>SyncState</a> for a firewall.',
  },
)

export type PerObjectStatus = Static<typeof PerObjectStatusSchema>

export const SyncStateConfigSchema = Type.Record(Type.String(), PerObjectStatusSchema, {
  ref: 'SyncStateConfig',
})

export type SyncStateConfig = Static<typeof SyncStateConfigSchema>

export const SyncStateSchema = Type.Object(
  {
    Attachment: Type.Optional(
      Type.Intersect([
        AttachmentSchema,
        Type.Any({
          description:
            "The attachment status of the firewall's association with a single VPC subnet. For each configured subnet, Network Firewall creates the attachment by instantiating the firewall endpoint in the subnet so that it's ready to take traffic. This is part of the <a>FirewallStatus</a>.",
        }),
      ]),
    ),
    Config: Type.Optional(
      Type.Intersect([
        SyncStateConfigSchema,
        Type.Any({
          description:
            'The configuration status of the firewall endpoint in a single VPC subnet. Network Firewall provides each endpoint with the rules that are configured in the firewall policy. Each time you add a subnet or modify the associated firewall policy, Network Firewall synchronizes the rules in the endpoint, so it can properly filter network traffic. This is part of the <a>FirewallStatus</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SyncState',
    description:
      '<p>The status of the firewall endpoint and firewall policy configuration for a single VPC subnet. </p> <p>For each VPC subnet that you associate with a firewall, Network Firewall does the following: </p> <ul> <li> <p>Instantiates a firewall endpoint in the subnet, ready to take traffic.</p> </li> <li> <p>Configures the endpoint with the current firewall policy settings, to provide the filtering behavior for the endpoint.</p> </li> </ul> <p>When you update a firewall, for example to add a subnet association or change a rule group in the firewall policy, the affected sync states reflect out-of-sync or not ready status until the changes are complete. </p>',
  },
)

export type SyncState = Static<typeof SyncStateSchema>

export const SyncStatesSchema = Type.Record(Type.String(), SyncStateSchema, { ref: 'SyncStates' })

export type SyncStates = Static<typeof SyncStatesSchema>

export const CIDRCountSchema = Type.Integer({ ref: 'CIDRCount', minimum: 0, maximum: 1000000 })

export type CIDRCount = Static<typeof CIDRCountSchema>

export const IPSetMetadataSchema = Type.Object(
  {
    ResolvedCIDRCount: Type.Optional(
      Type.Intersect([
        CIDRCountSchema,
        Type.Any({
          description:
            'Describes the total number of CIDR blocks currently in use by the IP set references in a firewall. To determine how many CIDR blocks are available for you to use in a firewall, you can call <code>AvailableCIDRCount</code>.',
        }),
      ]),
    ),
  },
  { ref: 'IPSetMetadata', description: 'General information about the IP set.' },
)

export type IPSetMetadata = Static<typeof IPSetMetadataSchema>

export const IPSetMetadataMapSchema = Type.Record(Type.String(), IPSetMetadataSchema, {
  ref: 'IPSetMetadataMap',
})

export type IPSetMetadataMap = Static<typeof IPSetMetadataMapSchema>

export const CIDRSummarySchema = Type.Object(
  {
    AvailableCIDRCount: Type.Optional(
      Type.Intersect([
        CIDRCountSchema,
        Type.Any({
          description:
            'The number of CIDR blocks available for use by the IP set references in a firewall.',
        }),
      ]),
    ),
    UtilizedCIDRCount: Type.Optional(
      Type.Intersect([
        CIDRCountSchema,
        Type.Any({
          description: 'The number of CIDR blocks used by the IP set references in a firewall.',
        }),
      ]),
    ),
    IPSetReferences: Type.Optional(
      Type.Intersect([
        IPSetMetadataMapSchema,
        Type.Any({ description: 'The list of the IP set references used by a firewall.' }),
      ]),
    ),
  },
  {
    ref: 'CIDRSummary',
    description:
      'Summarizes the CIDR blocks used by the IP set references in a firewall. Network Firewall calculates the number of CIDRs by taking an aggregated count of all CIDRs used by the IP sets you are referencing.',
  },
)

export type CIDRSummary = Static<typeof CIDRSummarySchema>

export const CapacityUsageSummarySchema = Type.Object(
  {
    CIDRs: Type.Optional(
      Type.Intersect([
        CIDRSummarySchema,
        Type.Any({
          description:
            'Describes the capacity usage of the CIDR blocks used by the IP set references in a firewall.',
        }),
      ]),
    ),
  },
  {
    ref: 'CapacityUsageSummary',
    description:
      'The capacity usage summary of the resources used by the <a>ReferenceSets</a> in a firewall.',
  },
)

export type CapacityUsageSummary = Static<typeof CapacityUsageSummarySchema>

export const FirewallStatusSchema = Type.Object(
  {
    Status: Type.Intersect([
      FirewallStatusValueSchema,
      Type.Any({
        description:
          "The readiness of the configured firewall to handle network traffic across all of the Availability Zones where you've configured it. This setting is <code>READY</code> only when the <code>ConfigurationSyncStateSummary</code> value is <code>IN_SYNC</code> and the <code>Attachment</code> <code>Status</code> values for all of the configured subnets are <code>READY</code>. ",
      }),
    ]),
    ConfigurationSyncStateSummary: Type.Intersect([
      ConfigurationSyncStateSchema,
      Type.Any({
        description:
          "<p>The configuration sync state for the firewall. This summarizes the sync states reported in the <code>Config</code> settings for all of the Availability Zones where you have configured the firewall. </p> <p>When you create a firewall or update its configuration, for example by adding a rule group to its firewall policy, Network Firewall distributes the configuration changes to all zones where the firewall is in use. This summary indicates whether the configuration changes have been applied everywhere. </p> <p>This status must be <code>IN_SYNC</code> for the firewall to be ready for use, but it doesn't indicate that the firewall is ready. The <code>Status</code> setting indicates firewall readiness.</p>",
      }),
    ]),
    SyncStates: Type.Optional(
      Type.Intersect([
        SyncStatesSchema,
        Type.Any({
          description:
            "The subnets that you've configured for use by the Network Firewall firewall. This contains one array element per Availability Zone where you've configured a subnet. These objects provide details of the information that is summarized in the <code>ConfigurationSyncStateSummary</code> and <code>Status</code>, broken down by zone and configuration object. ",
        }),
      ]),
    ),
    CapacityUsageSummary: Type.Optional(
      Type.Intersect([
        CapacityUsageSummarySchema,
        Type.Any({
          description:
            "Describes the capacity usage of the resources contained in a firewall's reference sets. Network Firewall calclulates the capacity usage by taking an aggregated count of all of the resources used by all of the reference sets in a firewall.",
        }),
      ]),
    ),
  },
  {
    ref: 'FirewallStatus',
    description:
      'Detailed information about the current status of a <a>Firewall</a>. You can retrieve this for a firewall by calling <a>DescribeFirewall</a> and providing the firewall name and ARN.',
  },
)

export type FirewallStatus = Static<typeof FirewallStatusSchema>

export const CreateFirewallResponseSchema = Type.Object(
  {
    Firewall: Type.Optional(
      Type.Intersect([
        FirewallSchema,
        Type.Any({
          description:
            'The configuration settings for the firewall. These settings include the firewall policy and the subnets in your VPC to use for the firewall endpoints. ',
        }),
      ]),
    ),
    FirewallStatus: Type.Optional(
      Type.Intersect([
        FirewallStatusSchema,
        Type.Any({
          description:
            'Detailed information about the current status of a <a>Firewall</a>. You can retrieve this for a firewall by calling <a>DescribeFirewall</a> and providing the firewall name and ARN.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFirewallResponse' },
)

export type CreateFirewallResponse = Static<typeof CreateFirewallResponseSchema>

export const CreateFirewallRequestSchema = Type.Object(
  {
    FirewallName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
      }),
    ]),
    FirewallPolicyArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the <a>FirewallPolicy</a> that you want to use for the firewall.',
      }),
    ]),
    VpcId: Type.Intersect([
      VpcIdSchema,
      Type.Any({
        description:
          "<p>The unique identifier of the VPC where Network Firewall should create the firewall. </p> <p>You can't change this setting after you create the firewall. </p>",
      }),
    ]),
    SubnetMappings: Type.Intersect([
      SubnetMappingsSchema,
      Type.Any({
        description:
          'The public subnets to use for your Network Firewall firewalls. Each subnet must belong to a different Availability Zone in the VPC. Network Firewall creates a firewall endpoint in each subnet. ',
      }),
    ]),
    DeleteProtection: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
        }),
      ]),
    ),
    SubnetChangeProtection: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
        }),
      ]),
    ),
    FirewallPolicyChangeProtection: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the firewall.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The key:value pairs to associate with the resource.' }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'A complex type that contains settings for encryption of your firewall resources.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFirewallRequest' },
)

export type CreateFirewallRequest = Static<typeof CreateFirewallRequestSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ResourceStatusSchema = Type.Union([Type.Literal('ACTIVE'), Type.Literal('DELETING')], {
  ref: 'ResourceStatus',
})

export type ResourceStatus = Static<typeof ResourceStatusSchema>

export const RuleCapacitySchema = Type.Integer({ ref: 'RuleCapacity' })

export type RuleCapacity = Static<typeof RuleCapacitySchema>

export const NumberOfAssociationsSchema = Type.Integer({ ref: 'NumberOfAssociations' })

export type NumberOfAssociations = Static<typeof NumberOfAssociationsSchema>

export const LastUpdateTimeSchema = Type.String({ ref: 'LastUpdateTime', format: 'date-time' })

export type LastUpdateTime = Static<typeof LastUpdateTimeSchema>

export const FirewallPolicyResponseSchema = Type.Object(
  {
    FirewallPolicyName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          "The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.",
      }),
    ]),
    FirewallPolicyArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          "<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <note> <p>If this response is for a create request that had <code>DryRun</code> set to <code>TRUE</code>, then this ARN is a placeholder that isn't attached to a valid resource.</p> </note>",
      }),
    ]),
    FirewallPolicyId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The unique identifier for the firewall policy. ' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the firewall policy.' }),
      ]),
    ),
    FirewallPolicyStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({
          description:
            "The current status of the firewall policy. You can retrieve this for a firewall policy by calling <a>DescribeFirewallPolicy</a> and providing the firewall policy's name or ARN.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The key:value pairs to associate with the resource.' }),
      ]),
    ),
    ConsumedStatelessRuleCapacity: Type.Optional(
      Type.Intersect([
        RuleCapacitySchema,
        Type.Any({
          description:
            "The number of capacity units currently consumed by the policy's stateless rules.",
        }),
      ]),
    ),
    ConsumedStatefulRuleCapacity: Type.Optional(
      Type.Intersect([
        RuleCapacitySchema,
        Type.Any({
          description:
            "The number of capacity units currently consumed by the policy's stateful rules.",
        }),
      ]),
    ),
    NumberOfAssociations: Type.Optional(
      Type.Intersect([
        NumberOfAssociationsSchema,
        Type.Any({
          description: 'The number of firewalls that are associated with this firewall policy.',
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your firewall policy.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        LastUpdateTimeSchema,
        Type.Any({ description: 'The last time that the firewall policy was changed.' }),
      ]),
    ),
  },
  {
    ref: 'FirewallPolicyResponse',
    description:
      'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
  },
)

export type FirewallPolicyResponse = Static<typeof FirewallPolicyResponseSchema>

export const CreateFirewallPolicyResponseSchema = Type.Object(
  {
    UpdateToken: Type.Intersect([
      UpdateTokenSchema,
      Type.Any({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
    ]),
    FirewallPolicyResponse: Type.Intersect([
      FirewallPolicyResponseSchema,
      Type.Any({
        description:
          'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
      }),
    ]),
  },
  { ref: 'CreateFirewallPolicyResponse' },
)

export type CreateFirewallPolicyResponse = Static<typeof CreateFirewallPolicyResponseSchema>

export const PrioritySchema = Type.Integer({ ref: 'Priority', minimum: 1, maximum: 65535 })

export type Priority = Static<typeof PrioritySchema>

export const StatelessRuleGroupReferenceSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the stateless rule group.' }),
    ]),
    Priority: Type.Intersect([
      PrioritySchema,
      Type.Any({
        description:
          'An integer setting that indicates the order in which to run the stateless rule groups in a single <a>FirewallPolicy</a>. Network Firewall applies each stateless rule group to a packet starting with the group that has the lowest priority setting. You must ensure that the priority settings are unique within each policy.',
      }),
    ]),
  },
  {
    ref: 'StatelessRuleGroupReference',
    description:
      'Identifier for a single stateless rule group, used in a firewall policy to refer to the rule group. ',
  },
)

export type StatelessRuleGroupReference = Static<typeof StatelessRuleGroupReferenceSchema>

export const StatelessRuleGroupReferencesSchema = Type.Array(StatelessRuleGroupReferenceSchema, {
  ref: 'StatelessRuleGroupReferences',
})

export type StatelessRuleGroupReferences = Static<typeof StatelessRuleGroupReferencesSchema>

export const StatelessActionsSchema = Type.Array(CollectionMemberStringSchema, {
  ref: 'StatelessActions',
})

export type StatelessActions = Static<typeof StatelessActionsSchema>

export const ActionNameSchema = Type.String({
  ref: 'ActionName',
  pattern: '^[a-zA-Z0-9]+$',
  minLength: 1,
  maxLength: 128,
})

export type ActionName = Static<typeof ActionNameSchema>

export const DimensionValueSchema = Type.String({
  ref: 'DimensionValue',
  pattern: '^[a-zA-Z0-9-_ ]+$',
  minLength: 1,
  maxLength: 128,
})

export type DimensionValue = Static<typeof DimensionValueSchema>

export const DimensionSchema = Type.Object(
  {
    Value: Type.Intersect([
      DimensionValueSchema,
      Type.Any({ description: 'The value to use in the custom metric dimension.' }),
    ]),
  },
  {
    ref: 'Dimension',
    description:
      '<p>The value to use in an Amazon CloudWatch custom metric dimension. This is used in the <code>PublishMetrics</code> <a>CustomAction</a>. A CloudWatch custom metric dimension is a name/value pair that\'s part of the identity of a metric. </p> <p>Network Firewall sets the dimension name to <code>CustomAction</code> and you provide the dimension value. </p> <p>For more information about CloudWatch custom metric dimensions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#usingDimensions">Publishing Custom Metrics</a> in the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
  },
)

export type Dimension = Static<typeof DimensionSchema>

export const DimensionsSchema = Type.Array(DimensionSchema, {
  ref: 'Dimensions',
  minItems: 1,
  maxItems: 1,
})

export type Dimensions = Static<typeof DimensionsSchema>

export const PublishMetricActionSchema = Type.Object(
  { Dimensions: Type.Intersect([DimensionsSchema, Type.Any({ description: '<p/>' })]) },
  {
    ref: 'PublishMetricAction',
    description:
      'Stateless inspection criteria that publishes the specified metrics to Amazon CloudWatch for the matching packet. This setting defines a CloudWatch dimension value to be published.',
  },
)

export type PublishMetricAction = Static<typeof PublishMetricActionSchema>

export const ActionDefinitionSchema = Type.Object(
  {
    PublishMetricAction: Type.Optional(
      Type.Intersect([
        PublishMetricActionSchema,
        Type.Any({
          description:
            '<p>Stateless inspection criteria that publishes the specified metrics to Amazon CloudWatch for the matching packet. This setting defines a CloudWatch dimension value to be published.</p> <p>You can pair this custom action with any of the standard stateless rule actions. For example, you could pair this in a rule action with the standard action that forwards the packet for stateful inspection. Then, when a packet matches the rule, Network Firewall publishes metrics for the packet and forwards it. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ActionDefinition',
    description:
      'A custom action to use in stateless rule actions settings. This is used in <a>CustomAction</a>.',
  },
)

export type ActionDefinition = Static<typeof ActionDefinitionSchema>

export const CustomActionSchema = Type.Object(
  {
    ActionName: Type.Intersect([
      ActionNameSchema,
      Type.Any({
        description:
          "The descriptive name of the custom action. You can't change the name of a custom action after you create it.",
      }),
    ]),
    ActionDefinition: Type.Intersect([
      ActionDefinitionSchema,
      Type.Any({ description: 'The custom action associated with the action name.' }),
    ]),
  },
  {
    ref: 'CustomAction',
    description:
      "<p>An optional, non-standard action to use for stateless packet handling. You can define this in addition to the standard action that you must specify. </p> <p>You define and name the custom actions that you want to be able to use, and then you reference them by name in your actions settings. </p> <p>You can use custom actions in the following places: </p> <ul> <li> <p>In a rule group's <a>StatelessRulesAndCustomActions</a> specification. The custom actions are available for use by name inside the <code>StatelessRulesAndCustomActions</code> where you define them. You can use them for your stateless rule actions to specify what to do with a packet that matches the rule's match attributes. </p> </li> <li> <p>In a <a>FirewallPolicy</a> specification, in <code>StatelessCustomActions</code>. The custom actions are available for use inside the policy where you define them. You can use them for the policy's default stateless actions settings to specify what to do with packets that don't match any of the policy's stateless rules. </p> </li> </ul>",
  },
)

export type CustomAction = Static<typeof CustomActionSchema>

export const CustomActionsSchema = Type.Array(CustomActionSchema, { ref: 'CustomActions' })

export type CustomActions = Static<typeof CustomActionsSchema>

export const OverrideActionSchema = Type.Literal('DROP_TO_ALERT', { ref: 'OverrideAction' })

export type OverrideAction = Static<typeof OverrideActionSchema>

export const StatefulRuleGroupOverrideSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        OverrideActionSchema,
        Type.Any({
          description:
            'The action that changes the rule group from <code>DROP</code> to <code>ALERT</code>. This only applies to managed rule groups.',
        }),
      ]),
    ),
  },
  {
    ref: 'StatefulRuleGroupOverride',
    description:
      'The setting that allows the policy owner to change the behavior of the rule group within a policy. ',
  },
)

export type StatefulRuleGroupOverride = Static<typeof StatefulRuleGroupOverrideSchema>

export const StatefulRuleGroupReferenceSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the stateful rule group.' }),
    ]),
    Priority: Type.Optional(
      Type.Intersect([
        PrioritySchema,
        Type.Any({
          description:
            "<p>An integer setting that indicates the order in which to run the stateful rule groups in a single <a>FirewallPolicy</a>. This setting only applies to firewall policies that specify the <code>STRICT_ORDER</code> rule order in the stateful engine options settings.</p> <p>Network Firewall evalutes each stateful rule group against a packet starting with the group that has the lowest priority setting. You must ensure that the priority settings are unique within each policy.</p> <p>You can change the priority settings of your rule groups at any time. To make it easier to insert rule groups later, number them so there's a wide range in between, for example use 100, 200, and so on. </p>",
        }),
      ]),
    ),
    Override: Type.Optional(
      Type.Intersect([
        StatefulRuleGroupOverrideSchema,
        Type.Any({
          description:
            'The action that allows the policy owner to override the behavior of the rule group within a policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'StatefulRuleGroupReference',
    description:
      'Identifier for a single stateful rule group, used in a firewall policy to refer to a rule group. ',
  },
)

export type StatefulRuleGroupReference = Static<typeof StatefulRuleGroupReferenceSchema>

export const StatefulRuleGroupReferencesSchema = Type.Array(StatefulRuleGroupReferenceSchema, {
  ref: 'StatefulRuleGroupReferences',
})

export type StatefulRuleGroupReferences = Static<typeof StatefulRuleGroupReferencesSchema>

export const StatefulActionsSchema = Type.Array(CollectionMemberStringSchema, {
  ref: 'StatefulActions',
})

export type StatefulActions = Static<typeof StatefulActionsSchema>

export const RuleOrderSchema = Type.Union(
  [Type.Literal('DEFAULT_ACTION_ORDER'), Type.Literal('STRICT_ORDER')],
  { ref: 'RuleOrder' },
)

export type RuleOrder = Static<typeof RuleOrderSchema>

export const StreamExceptionPolicySchema = Type.Union(
  [Type.Literal('DROP'), Type.Literal('CONTINUE')],
  { ref: 'StreamExceptionPolicy' },
)

export type StreamExceptionPolicy = Static<typeof StreamExceptionPolicySchema>

export const StatefulEngineOptionsSchema = Type.Object(
  {
    RuleOrder: Type.Optional(
      Type.Intersect([
        RuleOrderSchema,
        Type.Any({
          description:
            'Indicates how to manage the order of stateful rule evaluation for the policy. <code>DEFAULT_ACTION_ORDER</code> is the default behavior. Stateful rules are provided to the rule engine as Suricata compatible strings, and Suricata evaluates them based on certain settings. For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html">Evaluation order for stateful rules</a> in the <i>Network Firewall Developer Guide</i>. ',
        }),
      ]),
    ),
    StreamExceptionPolicy: Type.Optional(
      Type.Intersect([
        StreamExceptionPolicySchema,
        Type.Any({
          description:
            "<p>Configures how Network Firewall processes traffic when a network connection breaks midstream. Network connections can break due to disruptions in external networks or within the firewall itself.</p> <ul> <li> <p> <code>DROP</code> - Network Firewall fails closed and drops all subsequent traffic going to the firewall. This is the default behavior.</p> </li> <li> <p> <code>CONTINUE</code> - Network Firewall continues to apply rules to the subsequent traffic without context from traffic before the break. This impacts the behavior of rules that depend on this context. For example, if you have a stateful rule to <code>drop http</code> traffic, Network Firewall won't match the traffic for this rule because the service won't have the context from session initialization defining the application layer protocol as HTTP. However, this behavior is rule dependent—a TCP-layer rule using a <code>flow:stateless</code> rule would still match, as would the <code>aws:drop_strict</code> default action.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'StatefulEngineOptions',
    description:
      'Configuration settings for the handling of the stateful rule groups in a firewall policy. ',
  },
)

export type StatefulEngineOptions = Static<typeof StatefulEngineOptionsSchema>

export const FirewallPolicySchema = Type.Object(
  {
    StatelessRuleGroupReferences: Type.Optional(
      Type.Intersect([
        StatelessRuleGroupReferencesSchema,
        Type.Any({
          description:
            'References to the stateless rule groups that are used in the policy. These define the matching criteria in stateless rules. ',
        }),
      ]),
    ),
    StatelessDefaultActions: Type.Intersect([
      StatelessActionsSchema,
      Type.Any({
        description:
          '<p>The actions to take on a packet if it doesn\'t match any of the stateless rules in the policy. If you want non-matching packets to be forwarded for stateful inspection, specify <code>aws:forward_to_sfe</code>. </p> <p>You must specify one of the standard actions: <code>aws:pass</code>, <code>aws:drop</code>, or <code>aws:forward_to_sfe</code>. In addition, you can specify custom actions that are compatible with your standard section choice.</p> <p>For example, you could specify <code>["aws:pass"]</code> or you could specify <code>["aws:pass", “customActionName”]</code>. For information about compatibility, see the custom action descriptions under <a>CustomAction</a>.</p>',
      }),
    ]),
    StatelessFragmentDefaultActions: Type.Intersect([
      StatelessActionsSchema,
      Type.Any({
        description:
          '<p>The actions to take on a fragmented UDP packet if it doesn\'t match any of the stateless rules in the policy. Network Firewall only manages UDP packet fragments and silently drops packet fragments for other protocols. If you want non-matching fragmented UDP packets to be forwarded for stateful inspection, specify <code>aws:forward_to_sfe</code>. </p> <p>You must specify one of the standard actions: <code>aws:pass</code>, <code>aws:drop</code>, or <code>aws:forward_to_sfe</code>. In addition, you can specify custom actions that are compatible with your standard section choice.</p> <p>For example, you could specify <code>["aws:pass"]</code> or you could specify <code>["aws:pass", “customActionName”]</code>. For information about compatibility, see the custom action descriptions under <a>CustomAction</a>.</p>',
      }),
    ]),
    StatelessCustomActions: Type.Optional(
      Type.Intersect([
        CustomActionsSchema,
        Type.Any({
          description:
            "The custom action definitions that are available for use in the firewall policy's <code>StatelessDefaultActions</code> setting. You name each custom action that you define, and then you can use it by name in your default actions specifications.",
        }),
      ]),
    ),
    StatefulRuleGroupReferences: Type.Optional(
      Type.Intersect([
        StatefulRuleGroupReferencesSchema,
        Type.Any({
          description:
            'References to the stateful rule groups that are used in the policy. These define the inspection criteria in stateful rules. ',
        }),
      ]),
    ),
    StatefulDefaultActions: Type.Optional(
      Type.Intersect([
        StatefulActionsSchema,
        Type.Any({
          description:
            '<p>The default actions to take on a packet that doesn\'t match any stateful rules. The stateful default action is optional, and is only valid when using the strict rule order.</p> <p>Valid values of the stateful default action:</p> <ul> <li> <p>aws:drop_strict</p> </li> <li> <p>aws:drop_established</p> </li> <li> <p>aws:alert_strict</p> </li> <li> <p>aws:alert_established</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html#suricata-strict-rule-evaluation-order.html">Strict evaluation order</a> in the <i>Network Firewall Developer Guide</i>. </p>',
        }),
      ]),
    ),
    StatefulEngineOptions: Type.Optional(
      Type.Intersect([
        StatefulEngineOptionsSchema,
        Type.Any({
          description:
            'Additional options governing how Network Firewall handles stateful rules. The stateful rule groups that you use in your policy must have stateful rule options settings that are compatible with these settings.',
        }),
      ]),
    ),
    TLSInspectionConfigurationArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the TLS inspection configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'FirewallPolicy',
    description:
      '<p>The firewall policy defines the behavior of a firewall using a collection of stateless and stateful rule groups and other settings. You can use one firewall policy for multiple firewalls. </p> <p>This, along with <a>FirewallPolicyResponse</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>.</p>',
  },
)

export type FirewallPolicy = Static<typeof FirewallPolicySchema>

export const CreateFirewallPolicyRequestSchema = Type.Object(
  {
    FirewallPolicyName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          "The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.",
      }),
    ]),
    FirewallPolicy: Type.Intersect([
      FirewallPolicySchema,
      Type.Any({
        description: 'The rule groups and policy actions to use in the firewall policy.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the firewall policy.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The key:value pairs to associate with the resource.' }),
      ]),
    ),
    DryRun: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'A complex type that contains settings for encryption of your firewall policy resources.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFirewallPolicyRequest' },
)

export type CreateFirewallPolicyRequest = Static<typeof CreateFirewallPolicyRequestSchema>

export const RuleGroupTypeSchema = Type.Union(
  [Type.Literal('STATELESS'), Type.Literal('STATEFUL')],
  { ref: 'RuleGroupType' },
)

export type RuleGroupType = Static<typeof RuleGroupTypeSchema>

export const SourceMetadataSchema = Type.Object(
  {
    SourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the rule group that your own rule group is copied from.',
        }),
      ]),
    ),
    SourceUpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            'The update token of the Amazon Web Services managed rule group that your own rule group is copied from. To determine the update token for the managed rule group, call <a href="https://docs.aws.amazon.com/network-firewall/latest/APIReference/API_DescribeRuleGroup.html#networkfirewall-DescribeRuleGroup-response-UpdateToken">DescribeRuleGroup</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceMetadata',
    description:
      'High-level information about the managed rule group that your own rule group is copied from. You can use the the metadata to track version updates made to the originating rule group. You can retrieve all objects for a rule group by calling <a href="https://docs.aws.amazon.com/network-firewall/latest/APIReference/API_DescribeRuleGroup.html">DescribeRuleGroup</a>.',
  },
)

export type SourceMetadata = Static<typeof SourceMetadataSchema>

export const RuleGroupResponseSchema = Type.Object(
  {
    RuleGroupArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          "<p>The Amazon Resource Name (ARN) of the rule group.</p> <note> <p>If this response is for a create request that had <code>DryRun</code> set to <code>TRUE</code>, then this ARN is a placeholder that isn't attached to a valid resource.</p> </note>",
      }),
    ]),
    RuleGroupName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          "The descriptive name of the rule group. You can't change the name of a rule group after you create it.",
      }),
    ]),
    RuleGroupId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The unique identifier for the rule group. ' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the rule group. ' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RuleGroupTypeSchema,
        Type.Any({
          description:
            'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. ',
        }),
      ]),
    ),
    Capacity: Type.Optional(
      Type.Intersect([
        RuleCapacitySchema,
        Type.Any({
          description:
            '<p>The maximum operating resources that this rule group can use. Rule group capacity is fixed at creation. When you update a rule group, you are limited to this capacity. When you reference a rule group from a firewall policy, Network Firewall reserves this capacity for the rule group. </p> <p>You can retrieve the capacity that would be required for a rule group before you create the rule group by calling <a>CreateRuleGroup</a> with <code>DryRun</code> set to <code>TRUE</code>. </p>',
        }),
      ]),
    ),
    RuleGroupStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({
          description: 'Detailed information about the current status of a rule group. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The key:value pairs to associate with the resource.' }),
      ]),
    ),
    ConsumedCapacity: Type.Optional(
      Type.Intersect([
        RuleCapacitySchema,
        Type.Any({
          description: 'The number of capacity units currently consumed by the rule group rules. ',
        }),
      ]),
    ),
    NumberOfAssociations: Type.Optional(
      Type.Intersect([
        NumberOfAssociationsSchema,
        Type.Any({ description: 'The number of firewall policies that use this rule group.' }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your rule group.',
        }),
      ]),
    ),
    SourceMetadata: Type.Optional(
      Type.Intersect([
        SourceMetadataSchema,
        Type.Any({
          description:
            'A complex type that contains metadata about the rule group that your own rule group is copied from. You can use the metadata to track the version updates made to the originating rule group.',
        }),
      ]),
    ),
    SnsTopic: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            'The Amazon resource name (ARN) of the Amazon Simple Notification Service SNS topic that\'s used to record changes to the managed rule group. You can subscribe to the SNS topic to receive notifications when the managed rule group is modified, such as for new versions and for version expiration. For more information, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/welcome.html">Amazon Simple Notification Service Developer Guide.</a>.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        LastUpdateTimeSchema,
        Type.Any({ description: 'The last time that the rule group was changed.' }),
      ]),
    ),
  },
  {
    ref: 'RuleGroupResponse',
    description:
      'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
  },
)

export type RuleGroupResponse = Static<typeof RuleGroupResponseSchema>

export const CreateRuleGroupResponseSchema = Type.Object(
  {
    UpdateToken: Type.Intersect([
      UpdateTokenSchema,
      Type.Any({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
    ]),
    RuleGroupResponse: Type.Intersect([
      RuleGroupResponseSchema,
      Type.Any({
        description:
          'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
      }),
    ]),
  },
  { ref: 'CreateRuleGroupResponse' },
)

export type CreateRuleGroupResponse = Static<typeof CreateRuleGroupResponseSchema>

export const VariableDefinitionSchema = Type.String({
  ref: 'VariableDefinition',
  pattern: '^.*$',
  minLength: 1,
})

export type VariableDefinition = Static<typeof VariableDefinitionSchema>

export const VariableDefinitionListSchema = Type.Array(VariableDefinitionSchema, {
  ref: 'VariableDefinitionList',
})

export type VariableDefinitionList = Static<typeof VariableDefinitionListSchema>

export const IPSetSchema = Type.Object(
  {
    Definition: Type.Intersect([
      VariableDefinitionListSchema,
      Type.Any({ description: 'The list of IP addresses and address ranges, in CIDR notation. ' }),
    ]),
  },
  {
    ref: 'IPSet',
    description:
      'A list of IP addresses and address ranges, in CIDR notation. This is part of a <a>RuleVariables</a>. ',
  },
)

export type IPSet = Static<typeof IPSetSchema>

export const IPSetsSchema = Type.Record(Type.String(), IPSetSchema, { ref: 'IPSets' })

export type IPSets = Static<typeof IPSetsSchema>

export const PortSetSchema = Type.Object(
  {
    Definition: Type.Optional(
      Type.Intersect([
        VariableDefinitionListSchema,
        Type.Any({ description: 'The set of port ranges. ' }),
      ]),
    ),
  },
  { ref: 'PortSet', description: 'A set of port ranges for use in the rules in a rule group. ' },
)

export type PortSet = Static<typeof PortSetSchema>

export const PortSetsSchema = Type.Record(Type.String(), PortSetSchema, { ref: 'PortSets' })

export type PortSets = Static<typeof PortSetsSchema>

export const RuleVariablesSchema = Type.Object(
  {
    IPSets: Type.Optional(
      Type.Intersect([
        IPSetsSchema,
        Type.Any({ description: 'A list of IP addresses and address ranges, in CIDR notation. ' }),
      ]),
    ),
    PortSets: Type.Optional(
      Type.Intersect([PortSetsSchema, Type.Any({ description: 'A list of port ranges. ' })]),
    ),
  },
  {
    ref: 'RuleVariables',
    description:
      'Settings that are available for use in the rules in the <a>RuleGroup</a> where this is defined. ',
  },
)

export type RuleVariables = Static<typeof RuleVariablesSchema>

export const IPSetReferenceSchema = Type.Object(
  {
    ReferenceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the resource that you are referencing in your rule group.',
        }),
      ]),
    ),
  },
  {
    ref: 'IPSetReference',
    description:
      '<p>Configures one or more IP set references for a Suricata-compatible rule group. This is used in <a>CreateRuleGroup</a> or <a>UpdateRuleGroup</a>. An IP set reference is a rule variable that references resources that you create and manage in another Amazon Web Services service, such as an Amazon VPC prefix list. Network Firewall IP set references enable you to dynamically update the contents of your rules. When you create, update, or delete the resource you are referencing in your rule, Network Firewall automatically updates the rule\'s content with the changes. For more information about IP set references in Network Firewall, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/rule-groups-ip-set-references">Using IP set references</a> in the <i>Network Firewall Developer Guide</i>.</p> <p> Network Firewall currently supports <a href="https://docs.aws.amazon.com/vpc/latest/userguide/managed-prefix-lists.html">Amazon VPC prefix lists</a> and <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/rule-groups-ip-set-references.html#rule-groups-referencing-resource-groups">resource groups</a> in IP set references. </p>',
  },
)

export type IPSetReference = Static<typeof IPSetReferenceSchema>

export const IPSetReferenceMapSchema = Type.Record(Type.String(), IPSetReferenceSchema, {
  ref: 'IPSetReferenceMap',
})

export type IPSetReferenceMap = Static<typeof IPSetReferenceMapSchema>

export const ReferenceSetsSchema = Type.Object(
  {
    IPSetReferences: Type.Optional(
      Type.Intersect([
        IPSetReferenceMapSchema,
        Type.Any({ description: 'The list of IP set references.' }),
      ]),
    ),
  },
  { ref: 'ReferenceSets', description: 'Contains a set of IP set references.' },
)

export type ReferenceSets = Static<typeof ReferenceSetsSchema>

export const RulesStringSchema = Type.String({
  ref: 'RulesString',
  minLength: 0,
  maxLength: 2000000,
})

export type RulesString = Static<typeof RulesStringSchema>

export const RuleTargetsSchema = Type.Array(CollectionMemberStringSchema, { ref: 'RuleTargets' })

export type RuleTargets = Static<typeof RuleTargetsSchema>

export const TargetTypeSchema = Type.Union([Type.Literal('TLS_SNI'), Type.Literal('HTTP_HOST')], {
  ref: 'TargetType',
})

export type TargetType = Static<typeof TargetTypeSchema>

export const TargetTypesSchema = Type.Array(TargetTypeSchema, { ref: 'TargetTypes' })

export type TargetTypes = Static<typeof TargetTypesSchema>

export const GeneratedRulesTypeSchema = Type.Union(
  [Type.Literal('ALLOWLIST'), Type.Literal('DENYLIST')],
  { ref: 'GeneratedRulesType' },
)

export type GeneratedRulesType = Static<typeof GeneratedRulesTypeSchema>

export const RulesSourceListSchema = Type.Object(
  {
    Targets: Type.Intersect([
      RuleTargetsSchema,
      Type.Any({
        description:
          "<p>The domains that you want to inspect for in your traffic flows. Valid domain specifications are the following:</p> <ul> <li> <p>Explicit names. For example, <code>abc.example.com</code> matches only the domain <code>abc.example.com</code>.</p> </li> <li> <p>Names that use a domain wildcard, which you indicate with an initial '<code>.</code>'. For example,<code>.example.com</code> matches <code>example.com</code> and matches all subdomains of <code>example.com</code>, such as <code>abc.example.com</code> and <code>www.example.com</code>. </p> </li> </ul>",
      }),
    ]),
    TargetTypes: Type.Intersect([
      TargetTypesSchema,
      Type.Any({
        description:
          'The protocols you want to inspect. Specify <code>TLS_SNI</code> for <code>HTTPS</code>. Specify <code>HTTP_HOST</code> for <code>HTTP</code>. You can specify either or both. ',
      }),
    ]),
    GeneratedRulesType: Type.Intersect([
      GeneratedRulesTypeSchema,
      Type.Any({
        description: 'Whether you want to allow or deny access to the domains in your target list.',
      }),
    ]),
  },
  {
    ref: 'RulesSourceList',
    description:
      '<p>Stateful inspection criteria for a domain list rule group. </p> <p>For HTTPS traffic, domain filtering is SNI-based. It uses the server name indicator extension of the TLS handshake.</p> <p>By default, Network Firewall domain list inspection only includes traffic coming from the VPC where you deploy the firewall. To inspect traffic from IP addresses outside of the deployment VPC, you set the <code>HOME_NET</code> rule variable to include the CIDR range of the deployment VPC plus the other CIDR ranges. For more information, see <a>RuleVariables</a> in this guide and <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/stateful-rule-groups-domain-names.html">Stateful domain list rule groups in Network Firewall</a> in the <i>Network Firewall Developer Guide</i>.</p>',
  },
)

export type RulesSourceList = Static<typeof RulesSourceListSchema>

export const StatefulActionSchema = Type.Union(
  [Type.Literal('PASS'), Type.Literal('DROP'), Type.Literal('ALERT'), Type.Literal('REJECT')],
  { ref: 'StatefulAction' },
)

export type StatefulAction = Static<typeof StatefulActionSchema>

export const StatefulRuleProtocolSchema = Type.Union(
  [
    Type.Literal('IP'),
    Type.Literal('TCP'),
    Type.Literal('UDP'),
    Type.Literal('ICMP'),
    Type.Literal('HTTP'),
    Type.Literal('FTP'),
    Type.Literal('TLS'),
    Type.Literal('SMB'),
    Type.Literal('DNS'),
    Type.Literal('DCERPC'),
    Type.Literal('SSH'),
    Type.Literal('SMTP'),
    Type.Literal('IMAP'),
    Type.Literal('MSN'),
    Type.Literal('KRB5'),
    Type.Literal('IKEV2'),
    Type.Literal('TFTP'),
    Type.Literal('NTP'),
    Type.Literal('DHCP'),
  ],
  { ref: 'StatefulRuleProtocol' },
)

export type StatefulRuleProtocol = Static<typeof StatefulRuleProtocolSchema>

export const SourceSchema = Type.String({
  ref: 'Source',
  pattern: '^.*$',
  minLength: 1,
  maxLength: 1024,
})

export type Source = Static<typeof SourceSchema>

export const PortSchema = Type.String({
  ref: 'Port',
  pattern: '^.*$',
  minLength: 1,
  maxLength: 1024,
})

export type Port = Static<typeof PortSchema>

export const StatefulRuleDirectionSchema = Type.Union(
  [Type.Literal('FORWARD'), Type.Literal('ANY')],
  { ref: 'StatefulRuleDirection' },
)

export type StatefulRuleDirection = Static<typeof StatefulRuleDirectionSchema>

export const DestinationSchema = Type.String({
  ref: 'Destination',
  pattern: '^.*$',
  minLength: 1,
  maxLength: 1024,
})

export type Destination = Static<typeof DestinationSchema>

export const HeaderSchema = Type.Object(
  {
    Protocol: Type.Intersect([
      StatefulRuleProtocolSchema,
      Type.Any({
        description:
          'The protocol to inspect for. To specify all, you can use <code>IP</code>, because all traffic on Amazon Web Services and on the internet is IP.',
      }),
    ]),
    Source: Type.Intersect([
      SourceSchema,
      Type.Any({
        description:
          '<p>The source IP address or address range to inspect for, in CIDR notation. To match with any address, specify <code>ANY</code>. </p> <p>Specify an IP address or a block of IP addresses in Classless Inter-Domain Routing (CIDR) notation. Network Firewall supports all address ranges for IPv4 and IPv6. </p> <p>Examples: </p> <ul> <li> <p>To configure Network Firewall to inspect for the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p>',
      }),
    ]),
    SourcePort: Type.Intersect([
      PortSchema,
      Type.Any({
        description:
          'The source port to inspect for. You can specify an individual port, for example <code>1994</code> and you can specify a port range, for example <code>1990:1994</code>. To match with any port, specify <code>ANY</code>. ',
      }),
    ]),
    Direction: Type.Intersect([
      StatefulRuleDirectionSchema,
      Type.Any({
        description:
          'The direction of traffic flow to inspect. If set to <code>ANY</code>, the inspection matches bidirectional traffic, both from the source to the destination and from the destination to the source. If set to <code>FORWARD</code>, the inspection only matches traffic going from the source to the destination. ',
      }),
    ]),
    Destination: Type.Intersect([
      DestinationSchema,
      Type.Any({
        description:
          '<p>The destination IP address or address range to inspect for, in CIDR notation. To match with any address, specify <code>ANY</code>. </p> <p>Specify an IP address or a block of IP addresses in Classless Inter-Domain Routing (CIDR) notation. Network Firewall supports all address ranges for IPv4 and IPv6. </p> <p>Examples: </p> <ul> <li> <p>To configure Network Firewall to inspect for the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p>',
      }),
    ]),
    DestinationPort: Type.Intersect([
      PortSchema,
      Type.Any({
        description:
          'The destination port to inspect for. You can specify an individual port, for example <code>1994</code> and you can specify a port range, for example <code>1990:1994</code>. To match with any port, specify <code>ANY</code>. ',
      }),
    ]),
  },
  {
    ref: 'Header',
    description:
      'The basic rule criteria for Network Firewall to use to inspect packet headers in stateful traffic flow inspection. Traffic flows that match the criteria are a match for the corresponding <a>StatefulRule</a>. ',
  },
)

export type Header = Static<typeof HeaderSchema>

export const KeywordSchema = Type.String({
  ref: 'Keyword',
  pattern: '.*',
  minLength: 1,
  maxLength: 128,
})

export type Keyword = Static<typeof KeywordSchema>

export const SettingSchema = Type.String({
  ref: 'Setting',
  pattern: '.*',
  minLength: 1,
  maxLength: 8192,
})

export type Setting = Static<typeof SettingSchema>

export const SettingsSchema = Type.Array(SettingSchema, { ref: 'Settings' })

export type Settings = Static<typeof SettingsSchema>

export const RuleOptionSchema = Type.Object(
  {
    Keyword: Type.Intersect([KeywordSchema, Type.Any({ description: '<p/>' })]),
    Settings: Type.Optional(Type.Intersect([SettingsSchema, Type.Any({ description: '<p/>' })])),
  },
  {
    ref: 'RuleOption',
    description:
      'Additional settings for a stateful rule. This is part of the <a>StatefulRule</a> configuration.',
  },
)

export type RuleOption = Static<typeof RuleOptionSchema>

export const RuleOptionsSchema = Type.Array(RuleOptionSchema, { ref: 'RuleOptions' })

export type RuleOptions = Static<typeof RuleOptionsSchema>

export const StatefulRuleSchema = Type.Object(
  {
    Action: Type.Intersect([
      StatefulActionSchema,
      Type.Any({
        description:
          "<p>Defines what Network Firewall should do with the packets in a traffic flow when the flow matches the stateful rule criteria. For all actions, Network Firewall performs the specified action and discontinues stateful inspection of the traffic flow. </p> <p>The actions for a stateful rule are defined as follows: </p> <ul> <li> <p> <b>PASS</b> - Permits the packets to go to the intended destination.</p> </li> <li> <p> <b>DROP</b> - Blocks the packets from going to the intended destination and sends an alert log message, if alert logging is configured in the <a>Firewall</a> <a>LoggingConfiguration</a>. </p> </li> <li> <p> <b>ALERT</b> - Permits the packets to go to the intended destination and sends an alert log message, if alert logging is configured in the <a>Firewall</a> <a>LoggingConfiguration</a>. </p> <p>You can use this action to test a rule that you intend to use to drop traffic. You can enable the rule with <code>ALERT</code> action, verify in the logs that the rule is filtering as you want, then change the action to <code>DROP</code>.</p> </li> <li> <p> <b>REJECT</b> - Drops TCP traffic that matches the conditions of the stateful rule, and sends a TCP reset packet back to sender of the packet. A TCP reset packet is a packet with no payload and a <code>RST</code> bit contained in the TCP header flags. Also sends an alert log mesage if alert logging is configured in the <a>Firewall</a> <a>LoggingConfiguration</a>.</p> <p> <code>REJECT</code> isn't currently available for use with IMAP and FTP protocols.</p> </li> </ul>",
      }),
    ]),
    Header: Type.Intersect([
      HeaderSchema,
      Type.Any({
        description:
          'The stateful inspection criteria for this rule, used to inspect traffic flows. ',
      }),
    ]),
    RuleOptions: Type.Intersect([
      RuleOptionsSchema,
      Type.Any({
        description:
          'Additional options for the rule. These are the Suricata <code>RuleOptions</code> settings.',
      }),
    ]),
  },
  {
    ref: 'StatefulRule',
    description:
      'A single Suricata rules specification, for use in a stateful rule group. Use this option to specify a simple Suricata rule with protocol, source and destination, ports, direction, and rule options. For information about the Suricata <code>Rules</code> format, see <a href="https://suricata.readthedocs.iorules/intro.html#">Rules Format</a>. ',
  },
)

export type StatefulRule = Static<typeof StatefulRuleSchema>

export const StatefulRulesSchema = Type.Array(StatefulRuleSchema, { ref: 'StatefulRules' })

export type StatefulRules = Static<typeof StatefulRulesSchema>

export const AddressDefinitionSchema = Type.String({
  ref: 'AddressDefinition',
  pattern: '^([a-fA-F\\d:\\.]+($|/\\d{1,3}))$',
  minLength: 1,
  maxLength: 255,
})

export type AddressDefinition = Static<typeof AddressDefinitionSchema>

export const AddressSchema = Type.Object(
  {
    AddressDefinition: Type.Intersect([
      AddressDefinitionSchema,
      Type.Any({
        description:
          '<p>Specify an IP address or a block of IP addresses in Classless Inter-Domain Routing (CIDR) notation. Network Firewall supports all address ranges for IPv4 and IPv6. </p> <p>Examples: </p> <ul> <li> <p>To configure Network Firewall to inspect for the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p>',
      }),
    ]),
  },
  {
    ref: 'Address',
    description:
      'A single IP address specification. This is used in the <a>MatchAttributes</a> source and destination specifications.',
  },
)

export type Address = Static<typeof AddressSchema>

export const AddressesSchema = Type.Array(AddressSchema, { ref: 'Addresses' })

export type Addresses = Static<typeof AddressesSchema>

export const PortRangeBoundSchema = Type.Integer({
  ref: 'PortRangeBound',
  minimum: 0,
  maximum: 65535,
})

export type PortRangeBound = Static<typeof PortRangeBoundSchema>

export const PortRangeSchema = Type.Object(
  {
    FromPort: Type.Intersect([
      PortRangeBoundSchema,
      Type.Any({
        description:
          'The lower limit of the port range. This must be less than or equal to the <code>ToPort</code> specification. ',
      }),
    ]),
    ToPort: Type.Intersect([
      PortRangeBoundSchema,
      Type.Any({
        description:
          'The upper limit of the port range. This must be greater than or equal to the <code>FromPort</code> specification. ',
      }),
    ]),
  },
  {
    ref: 'PortRange',
    description:
      'A single port range specification. This is used for source and destination port ranges in the stateless rule <a>MatchAttributes</a>, <code>SourcePorts</code>, and <code>DestinationPorts</code> settings. ',
  },
)

export type PortRange = Static<typeof PortRangeSchema>

export const PortRangesSchema = Type.Array(PortRangeSchema, { ref: 'PortRanges' })

export type PortRanges = Static<typeof PortRangesSchema>

export const ProtocolNumberSchema = Type.Integer({
  ref: 'ProtocolNumber',
  minimum: 0,
  maximum: 255,
})

export type ProtocolNumber = Static<typeof ProtocolNumberSchema>

export const ProtocolNumbersSchema = Type.Array(ProtocolNumberSchema, { ref: 'ProtocolNumbers' })

export type ProtocolNumbers = Static<typeof ProtocolNumbersSchema>

export const TCPFlagSchema = Type.Union(
  [
    Type.Literal('FIN'),
    Type.Literal('SYN'),
    Type.Literal('RST'),
    Type.Literal('PSH'),
    Type.Literal('ACK'),
    Type.Literal('URG'),
    Type.Literal('ECE'),
    Type.Literal('CWR'),
  ],
  { ref: 'TCPFlag' },
)

export type TCPFlag = Static<typeof TCPFlagSchema>

export const FlagsSchema = Type.Array(TCPFlagSchema, { ref: 'Flags' })

export type Flags = Static<typeof FlagsSchema>

export const TCPFlagFieldSchema = Type.Object(
  {
    Flags: Type.Intersect([
      FlagsSchema,
      Type.Any({
        description:
          '<p>Used in conjunction with the <code>Masks</code> setting to define the flags that must be set and flags that must not be set in order for the packet to match. This setting can only specify values that are also specified in the <code>Masks</code> setting.</p> <p>For the flags that are specified in the masks setting, the following must be true for the packet to match: </p> <ul> <li> <p>The ones that are set in this flags setting must be set in the packet. </p> </li> <li> <p>The ones that are not set in this flags setting must also not be set in the packet. </p> </li> </ul>',
      }),
    ]),
    Masks: Type.Optional(
      Type.Intersect([
        FlagsSchema,
        Type.Any({
          description:
            'The set of flags to consider in the inspection. To inspect all flags in the valid values list, leave this with no setting.',
        }),
      ]),
    ),
  },
  {
    ref: 'TCPFlagField',
    description:
      'TCP flags and masks to inspect packets for, used in stateless rules <a>MatchAttributes</a> settings.',
  },
)

export type TCPFlagField = Static<typeof TCPFlagFieldSchema>

export const TCPFlagsSchema = Type.Array(TCPFlagFieldSchema, { ref: 'TCPFlags' })

export type TCPFlags = Static<typeof TCPFlagsSchema>

export const MatchAttributesSchema = Type.Object(
  {
    Sources: Type.Optional(
      Type.Intersect([
        AddressesSchema,
        Type.Any({
          description:
            'The source IP addresses and address ranges to inspect for, in CIDR notation. If not specified, this matches with any source address. ',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        AddressesSchema,
        Type.Any({
          description:
            'The destination IP addresses and address ranges to inspect for, in CIDR notation. If not specified, this matches with any destination address. ',
        }),
      ]),
    ),
    SourcePorts: Type.Optional(
      Type.Intersect([
        PortRangesSchema,
        Type.Any({
          description:
            '<p>The source ports to inspect for. If not specified, this matches with any source port. This setting is only used for protocols 6 (TCP) and 17 (UDP). </p> <p>You can specify individual ports, for example <code>1994</code> and you can specify port ranges, for example <code>1990:1994</code>. </p>',
        }),
      ]),
    ),
    DestinationPorts: Type.Optional(
      Type.Intersect([
        PortRangesSchema,
        Type.Any({
          description:
            '<p>The destination ports to inspect for. If not specified, this matches with any destination port. This setting is only used for protocols 6 (TCP) and 17 (UDP). </p> <p>You can specify individual ports, for example <code>1994</code> and you can specify port ranges, for example <code>1990:1994</code>. </p>',
        }),
      ]),
    ),
    Protocols: Type.Optional(
      Type.Intersect([
        ProtocolNumbersSchema,
        Type.Any({
          description:
            "The protocols to inspect for, specified using each protocol's assigned internet protocol number (IANA). If not specified, this matches with any protocol. ",
        }),
      ]),
    ),
    TCPFlags: Type.Optional(
      Type.Intersect([
        TCPFlagsSchema,
        Type.Any({
          description:
            'The TCP flags and masks to inspect for. If not specified, this matches with any settings. This setting is only used for protocol 6 (TCP).',
        }),
      ]),
    ),
  },
  {
    ref: 'MatchAttributes',
    description:
      'Criteria for Network Firewall to use to inspect an individual packet in stateless rule inspection. Each match attributes set can include one or more items such as IP address, CIDR range, port number, protocol, and TCP flags. ',
  },
)

export type MatchAttributes = Static<typeof MatchAttributesSchema>

export const RuleDefinitionSchema = Type.Object(
  {
    MatchAttributes: Type.Intersect([
      MatchAttributesSchema,
      Type.Any({
        description:
          'Criteria for Network Firewall to use to inspect an individual packet in stateless rule inspection. Each match attributes set can include one or more items such as IP address, CIDR range, port number, protocol, and TCP flags. ',
      }),
    ]),
    Actions: Type.Intersect([
      StatelessActionsSchema,
      Type.Any({
        description:
          "<p>The actions to take on a packet that matches one of the stateless rule definition's match attributes. You must specify a standard action and you can add custom actions. </p> <note> <p>Network Firewall only forwards a packet for stateful rule inspection if you specify <code>aws:forward_to_sfe</code> for a rule that the packet matches, or if the packet doesn't match any stateless rule and you specify <code>aws:forward_to_sfe</code> for the <code>StatelessDefaultActions</code> setting for the <a>FirewallPolicy</a>.</p> </note> <p>For every rule, you must specify exactly one of the following standard actions. </p> <ul> <li> <p> <b>aws:pass</b> - Discontinues all inspection of the packet and permits it to go to its intended destination.</p> </li> <li> <p> <b>aws:drop</b> - Discontinues all inspection of the packet and blocks it from going to its intended destination.</p> </li> <li> <p> <b>aws:forward_to_sfe</b> - Discontinues stateless inspection of the packet and forwards it to the stateful rule engine for inspection. </p> </li> </ul> <p>Additionally, you can specify a custom action. To do this, you define a custom action by name and type, then provide the name you've assigned to the action in this <code>Actions</code> setting. For information about the options, see <a>CustomAction</a>. </p> <p>To provide more than one action in this setting, separate the settings with a comma. For example, if you have a custom <code>PublishMetrics</code> action that you've named <code>MyMetricsAction</code>, then you could specify the standard action <code>aws:pass</code> and the custom action with <code>[“aws:pass”, “MyMetricsAction”]</code>. </p>",
      }),
    ]),
  },
  {
    ref: 'RuleDefinition',
    description:
      "The inspection criteria and action for a single stateless rule. Network Firewall inspects each packet for the specified matching criteria. When a packet matches the criteria, Network Firewall performs the rule's actions on the packet.",
  },
)

export type RuleDefinition = Static<typeof RuleDefinitionSchema>

export const StatelessRuleSchema = Type.Object(
  {
    RuleDefinition: Type.Intersect([
      RuleDefinitionSchema,
      Type.Any({
        description:
          'Defines the stateless 5-tuple packet inspection criteria and the action to take on a packet that matches the criteria. ',
      }),
    ]),
    Priority: Type.Intersect([
      PrioritySchema,
      Type.Any({
        description:
          "<p>Indicates the order in which to run this rule relative to all of the rules that are defined for a stateless rule group. Network Firewall evaluates the rules in a rule group starting with the lowest priority setting. You must ensure that the priority settings are unique for the rule group. </p> <p>Each stateless rule group uses exactly one <code>StatelessRulesAndCustomActions</code> object, and each <code>StatelessRulesAndCustomActions</code> contains exactly one <code>StatelessRules</code> object. To ensure unique priority settings for your rule groups, set unique priorities for the stateless rules that you define inside any single <code>StatelessRules</code> object.</p> <p>You can change the priority settings of your rules at any time. To make it easier to insert rules later, number them so there's a wide range in between, for example use 100, 200, and so on. </p>",
      }),
    ]),
  },
  {
    ref: 'StatelessRule',
    description: 'A single stateless rule. This is used in <a>StatelessRulesAndCustomActions</a>.',
  },
)

export type StatelessRule = Static<typeof StatelessRuleSchema>

export const StatelessRulesSchema = Type.Array(StatelessRuleSchema, { ref: 'StatelessRules' })

export type StatelessRules = Static<typeof StatelessRulesSchema>

export const StatelessRulesAndCustomActionsSchema = Type.Object(
  {
    StatelessRules: Type.Intersect([
      StatelessRulesSchema,
      Type.Any({
        description: 'Defines the set of stateless rules for use in a stateless rule group. ',
      }),
    ]),
    CustomActions: Type.Optional(
      Type.Intersect([
        CustomActionsSchema,
        Type.Any({
          description:
            'Defines an array of individual custom action definitions that are available for use by the stateless rules in this <code>StatelessRulesAndCustomActions</code> specification. You name each custom action that you define, and then you can use it by name in your <a>StatelessRule</a> <a>RuleDefinition</a> <code>Actions</code> specification.',
        }),
      ]),
    ),
  },
  {
    ref: 'StatelessRulesAndCustomActions',
    description:
      'Stateless inspection criteria. Each stateless rule group uses exactly one of these data types to define its stateless rules. ',
  },
)

export type StatelessRulesAndCustomActions = Static<typeof StatelessRulesAndCustomActionsSchema>

export const RulesSourceSchema = Type.Object(
  {
    RulesString: Type.Optional(
      Type.Intersect([
        RulesStringSchema,
        Type.Any({
          description:
            "<p>Stateful inspection criteria, provided in Suricata compatible intrusion prevention system (IPS) rules. Suricata is an open-source network IPS that includes a standard rule-based language for network traffic inspection.</p> <p>These rules contain the inspection criteria and the action to take for traffic that matches the criteria, so this type of rule group doesn't have a separate action setting.</p>",
        }),
      ]),
    ),
    RulesSourceList: Type.Optional(
      Type.Intersect([
        RulesSourceListSchema,
        Type.Any({ description: 'Stateful inspection criteria for a domain list rule group. ' }),
      ]),
    ),
    StatefulRules: Type.Optional(
      Type.Intersect([
        StatefulRulesSchema,
        Type.Any({
          description:
            'An array of individual stateful rules inspection criteria to be used together in a stateful rule group. Use this option to specify simple Suricata rules with protocol, source and destination, ports, direction, and rule options. For information about the Suricata <code>Rules</code> format, see <a href="https://suricata.readthedocs.iorules/intro.html#">Rules Format</a>. ',
        }),
      ]),
    ),
    StatelessRulesAndCustomActions: Type.Optional(
      Type.Intersect([
        StatelessRulesAndCustomActionsSchema,
        Type.Any({
          description: 'Stateless inspection criteria to be used in a stateless rule group. ',
        }),
      ]),
    ),
  },
  {
    ref: 'RulesSource',
    description:
      'The stateless or stateful rules definitions for use in a single rule group. Each rule group requires a single <code>RulesSource</code>. You can use an instance of this for either stateless rules or stateful rules. ',
  },
)

export type RulesSource = Static<typeof RulesSourceSchema>

export const StatefulRuleOptionsSchema = Type.Object(
  {
    RuleOrder: Type.Optional(
      Type.Intersect([
        RuleOrderSchema,
        Type.Any({
          description:
            'Indicates how to manage the order of the rule evaluation for the rule group. <code>DEFAULT_ACTION_ORDER</code> is the default behavior. Stateful rules are provided to the rule engine as Suricata compatible strings, and Suricata evaluates them based on certain settings. For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html">Evaluation order for stateful rules</a> in the <i>Network Firewall Developer Guide</i>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'StatefulRuleOptions',
    description:
      'Additional options governing how Network Firewall handles the rule group. You can only use these for stateful rule groups.',
  },
)

export type StatefulRuleOptions = Static<typeof StatefulRuleOptionsSchema>

export const RuleGroupSchema = Type.Object(
  {
    RuleVariables: Type.Optional(
      Type.Intersect([
        RuleVariablesSchema,
        Type.Any({
          description:
            'Settings that are available for use in the rules in the rule group. You can only use these for stateful rule groups. ',
        }),
      ]),
    ),
    ReferenceSets: Type.Optional(
      Type.Intersect([
        ReferenceSetsSchema,
        Type.Any({ description: "The list of a rule group's reference sets." }),
      ]),
    ),
    RulesSource: Type.Intersect([
      RulesSourceSchema,
      Type.Any({ description: 'The stateful rules or stateless rules for the rule group. ' }),
    ]),
    StatefulRuleOptions: Type.Optional(
      Type.Intersect([
        StatefulRuleOptionsSchema,
        Type.Any({
          description:
            'Additional options governing how Network Firewall handles stateful rules. The policies where you use your stateful rule group must have stateful rule options settings that are compatible with these settings.',
        }),
      ]),
    ),
  },
  {
    ref: 'RuleGroup',
    description:
      '<p>The object that defines the rules in a rule group. This, along with <a>RuleGroupResponse</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. </p> <p>Network Firewall uses a rule group to inspect and control network traffic. You define stateless rule groups to inspect individual packets and you define stateful rule groups to inspect packets in the context of their traffic flow. </p> <p>To use a rule group, you include it by reference in an Network Firewall firewall policy, then you use the policy in a firewall. You can reference a rule group from more than one firewall policy, and you can use a firewall policy in more than one firewall. </p>',
  },
)

export type RuleGroup = Static<typeof RuleGroupSchema>

export const CreateRuleGroupRequestSchema = Type.Object(
  {
    RuleGroupName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          "The descriptive name of the rule group. You can't change the name of a rule group after you create it.",
      }),
    ]),
    RuleGroup: Type.Optional(
      Type.Intersect([
        RuleGroupSchema,
        Type.Any({
          description:
            '<p>An object that defines the rule group rules. </p> <note> <p>You must provide either this rule group setting or a <code>Rules</code> setting, but not both. </p> </note>',
        }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        RulesStringSchema,
        Type.Any({
          description:
            '<p>A string containing stateful rule group rules specifications in Suricata flat format, with one rule per line. Use this to import your existing Suricata compatible rule groups. </p> <note> <p>You must provide either this rules setting or a populated <code>RuleGroup</code> setting, but not both. </p> </note> <p>You can provide your rule group specification in Suricata flat format through this setting when you create or update your rule group. The call response returns a <a>RuleGroup</a> object that Network Firewall has populated from your string. </p>',
        }),
      ]),
    ),
    Type: Type.Intersect([
      RuleGroupTypeSchema,
      Type.Any({
        description:
          'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. ',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the rule group. ' }),
      ]),
    ),
    Capacity: Type.Intersect([
      RuleCapacitySchema,
      Type.Any({
        description:
          '<p>The maximum operating resources that this rule group can use. Rule group capacity is fixed at creation. When you update a rule group, you are limited to this capacity. When you reference a rule group from a firewall policy, Network Firewall reserves this capacity for the rule group. </p> <p>You can retrieve the capacity that would be required for a rule group before you create the rule group by calling <a>CreateRuleGroup</a> with <code>DryRun</code> set to <code>TRUE</code>. </p> <note> <p>You can\'t change or exceed this capacity when you update the rule group, so leave room for your rule group to grow. </p> </note> <p> <b>Capacity for a stateless rule group</b> </p> <p>For a stateless rule group, the capacity required is the sum of the capacity requirements of the individual rules that you expect to have in the rule group. </p> <p>To calculate the capacity requirement of a single rule, multiply the capacity requirement values of each of the rule\'s match settings:</p> <ul> <li> <p>A match setting with no criteria specified has a value of 1. </p> </li> <li> <p>A match setting with <code>Any</code> specified has a value of 1. </p> </li> <li> <p>All other match settings have a value equal to the number of elements provided in the setting. For example, a protocol setting ["UDP"] and a source setting ["10.0.0.0/24"] each have a value of 1. A protocol setting ["UDP","TCP"] has a value of 2. A source setting ["10.0.0.0/24","10.0.0.1/24","10.0.0.2/24"] has a value of 3. </p> </li> </ul> <p>A rule with no criteria specified in any of its match settings has a capacity requirement of 1. A rule with protocol setting ["UDP","TCP"], source setting ["10.0.0.0/24","10.0.0.1/24","10.0.0.2/24"], and a single specification or no specification for each of the other match settings has a capacity requirement of 6. </p> <p> <b>Capacity for a stateful rule group</b> </p> <p>For a stateful rule group, the minimum capacity required is the number of individual rules that you expect to have in the rule group. </p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The key:value pairs to associate with the resource.' }),
      ]),
    ),
    DryRun: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'A complex type that contains settings for encryption of your rule group resources.',
        }),
      ]),
    ),
    SourceMetadata: Type.Optional(
      Type.Intersect([
        SourceMetadataSchema,
        Type.Any({
          description:
            'A complex type that contains metadata about the rule group that your own rule group is copied from. You can use the metadata to keep track of updates made to the originating rule group.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRuleGroupRequest' },
)

export type CreateRuleGroupRequest = Static<typeof CreateRuleGroupRequestSchema>

export const StatusReasonSchema = Type.String({
  ref: 'StatusReason',
  pattern: '^[a-zA-Z0-9- ]+$',
  minLength: 1,
  maxLength: 256,
})

export type StatusReason = Static<typeof StatusReasonSchema>

export const TlsCertificateDataSchema = Type.Object(
  {
    CertificateArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the certificate.' }),
      ]),
    ),
    CertificateSerial: Type.Optional(
      Type.Intersect([
        CollectionMemberStringSchema,
        Type.Any({ description: 'The serial number of the certificate.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CollectionMemberStringSchema,
        Type.Any({ description: 'The status of the certificate.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusReasonSchema,
        Type.Any({
          description:
            'Contains details about the certificate status, including information about certificate errors.',
        }),
      ]),
    ),
  },
  {
    ref: 'TlsCertificateData',
    description: 'Contains metadata about an Certificate Manager certificate.',
  },
)

export type TlsCertificateData = Static<typeof TlsCertificateDataSchema>

export const CertificatesSchema = Type.Array(TlsCertificateDataSchema, { ref: 'Certificates' })

export type Certificates = Static<typeof CertificatesSchema>

export const TLSInspectionConfigurationResponseSchema = Type.Object(
  {
    TLSInspectionConfigurationArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the TLS inspection configuration.',
      }),
    ]),
    TLSInspectionConfigurationName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
      }),
    ]),
    TLSInspectionConfigurationId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'A unique identifier for the TLS inspection configuration. This ID is returned in the responses to create and list commands. You provide it to operations such as update and delete.',
      }),
    ]),
    TLSInspectionConfigurationStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({
          description:
            'Detailed information about the current status of a <a>TLSInspectionConfiguration</a>. You can retrieve this for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a> and providing the TLS inspection configuration name and ARN.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the TLS inspection configuration. ' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The key:value pairs to associate with the resource.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        LastUpdateTimeSchema,
        Type.Any({
          description: 'The last time that the TLS inspection configuration was changed.',
        }),
      ]),
    ),
    NumberOfAssociations: Type.Optional(
      Type.Intersect([
        NumberOfAssociationsSchema,
        Type.Any({
          description:
            'The number of firewall policies that use this TLS inspection configuration.',
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your TLS inspection configuration.',
        }),
      ]),
    ),
    Certificates: Type.Optional(
      Type.Intersect([
        CertificatesSchema,
        Type.Any({
          description:
            'A list of the certificates associated with the TLS inspection configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'TLSInspectionConfigurationResponse',
    description:
      'The high-level properties of a TLS inspection configuration. This, along with the <code>TLSInspectionConfiguration</code>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <code>DescribeTLSInspectionConfiguration</code>.',
  },
)

export type TLSInspectionConfigurationResponse = Static<
  typeof TLSInspectionConfigurationResponseSchema
>

export const CreateTLSInspectionConfigurationResponseSchema = Type.Object(
  {
    UpdateToken: Type.Intersect([
      UpdateTokenSchema,
      Type.Any({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
    ]),
    TLSInspectionConfigurationResponse: Type.Intersect([
      TLSInspectionConfigurationResponseSchema,
      Type.Any({
        description:
          'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
      }),
    ]),
  },
  { ref: 'CreateTLSInspectionConfigurationResponse' },
)

export type CreateTLSInspectionConfigurationResponse = Static<
  typeof CreateTLSInspectionConfigurationResponseSchema
>

export const ServerCertificateSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Certificate Manager SSL/TLS server certificate.',
        }),
      ]),
    ),
  },
  {
    ref: 'ServerCertificate',
    description:
      'Any Certificate Manager Secure Sockets Layer/Transport Layer Security (SSL/TLS) server certificate that\'s associated with a <a>ServerCertificateConfiguration</a> used in a <a>TLSInspectionConfiguration</a>. You must request or import a SSL/TLS certificate into ACM for each domain Network Firewall needs to decrypt and inspect. Network Firewall uses the SSL/TLS certificates to decrypt specified inbound SSL/TLS traffic going to your firewall. For information about working with certificates in Certificate Manager, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-public.html">Request a public certificate </a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing certificates</a> in the <i>Certificate Manager User Guide</i>.',
  },
)

export type ServerCertificate = Static<typeof ServerCertificateSchema>

export const ServerCertificatesSchema = Type.Array(ServerCertificateSchema, {
  ref: 'ServerCertificates',
})

export type ServerCertificates = Static<typeof ServerCertificatesSchema>

export const ServerCertificateScopeSchema = Type.Object(
  {
    Sources: Type.Optional(
      Type.Intersect([
        AddressesSchema,
        Type.Any({
          description:
            'The source IP addresses and address ranges to decrypt for inspection, in CIDR notation. If not specified, this matches with any source address.',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        AddressesSchema,
        Type.Any({
          description:
            'The destination IP addresses and address ranges to decrypt for inspection, in CIDR notation. If not specified, this matches with any destination address.',
        }),
      ]),
    ),
    SourcePorts: Type.Optional(
      Type.Intersect([
        PortRangesSchema,
        Type.Any({
          description:
            '<p>The source ports to decrypt for inspection, in Transmission Control Protocol (TCP) format. If not specified, this matches with any source port.</p> <p>You can specify individual ports, for example <code>1994</code>, and you can specify port ranges, such as <code>1990:1994</code>.</p>',
        }),
      ]),
    ),
    DestinationPorts: Type.Optional(
      Type.Intersect([
        PortRangesSchema,
        Type.Any({
          description:
            '<p>The destination ports to decrypt for inspection, in Transmission Control Protocol (TCP) format. If not specified, this matches with any destination port.</p> <p>You can specify individual ports, for example <code>1994</code>, and you can specify port ranges, such as <code>1990:1994</code>.</p>',
        }),
      ]),
    ),
    Protocols: Type.Optional(
      Type.Intersect([
        ProtocolNumbersSchema,
        Type.Any({
          description:
            "The protocols to decrypt for inspection, specified using each protocol's assigned internet protocol number (IANA). Network Firewall currently supports only TCP.",
        }),
      ]),
    ),
  },
  {
    ref: 'ServerCertificateScope',
    description:
      'Settings that define the Secure Sockets Layer/Transport Layer Security (SSL/TLS) traffic that Network Firewall should decrypt for inspection by the stateful rule engine.',
  },
)

export type ServerCertificateScope = Static<typeof ServerCertificateScopeSchema>

export const ServerCertificateScopesSchema = Type.Array(ServerCertificateScopeSchema, {
  ref: 'ServerCertificateScopes',
})

export type ServerCertificateScopes = Static<typeof ServerCertificateScopesSchema>

export const ServerCertificateConfigurationSchema = Type.Object(
  {
    ServerCertificates: Type.Optional(
      Type.Intersect([
        ServerCertificatesSchema,
        Type.Any({
          description:
            "The list of a server certificate configuration's Certificate Manager SSL/TLS certificates.",
        }),
      ]),
    ),
    Scopes: Type.Optional(
      Type.Intersect([
        ServerCertificateScopesSchema,
        Type.Any({ description: "A list of a server certificate configuration's scopes." }),
      ]),
    ),
  },
  {
    ref: 'ServerCertificateConfiguration',
    description:
      '<p>Configures the associated Certificate Manager Secure Sockets Layer/Transport Layer Security (SSL/TLS) server certificates and scope settings Network Firewall uses to decrypt traffic in a <a>TLSInspectionConfiguration</a>. For information about working with SSL/TLS certificates for TLS inspection, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection-certificate-requirements.html"> Requirements for using SSL/TLS server certficiates with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p> <note> <p>If a server certificate that\'s associated with your <a>TLSInspectionConfiguration</a> is revoked, deleted, or expired it can result in client-side TLS errors.</p> </note>',
  },
)

export type ServerCertificateConfiguration = Static<typeof ServerCertificateConfigurationSchema>

export const ServerCertificateConfigurationsSchema = Type.Array(
  ServerCertificateConfigurationSchema,
  { ref: 'ServerCertificateConfigurations' },
)

export type ServerCertificateConfigurations = Static<typeof ServerCertificateConfigurationsSchema>

export const TLSInspectionConfigurationSchema = Type.Object(
  {
    ServerCertificateConfigurations: Type.Optional(
      Type.Intersect([
        ServerCertificateConfigurationsSchema,
        Type.Any({
          description:
            'Lists the server certificate configurations that are associated with the TLS configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'TLSInspectionConfiguration',
    description:
      '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
  },
)

export type TLSInspectionConfiguration = Static<typeof TLSInspectionConfigurationSchema>

export const CreateTLSInspectionConfigurationRequestSchema = Type.Object(
  {
    TLSInspectionConfigurationName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
      }),
    ]),
    TLSInspectionConfiguration: Type.Intersect([
      TLSInspectionConfigurationSchema,
      Type.Any({
        description:
          '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the TLS inspection configuration. ' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The key:value pairs to associate with the resource.' }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(EncryptionConfigurationSchema),
  },
  { ref: 'CreateTLSInspectionConfigurationRequest' },
)

export type CreateTLSInspectionConfigurationRequest = Static<
  typeof CreateTLSInspectionConfigurationRequestSchema
>

export const DeleteFirewallResponseSchema = Type.Object(
  { Firewall: Type.Optional(FirewallSchema), FirewallStatus: Type.Optional(FirewallStatusSchema) },
  { ref: 'DeleteFirewallResponse' },
)

export type DeleteFirewallResponse = Static<typeof DeleteFirewallResponseSchema>

export const DeleteFirewallRequestSchema = Type.Object(
  {
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteFirewallRequest' },
)

export type DeleteFirewallRequest = Static<typeof DeleteFirewallRequestSchema>

export const UnsupportedOperationExceptionSchema = Type.Any({
  ref: 'UnsupportedOperationException',
})

export type UnsupportedOperationException = Static<typeof UnsupportedOperationExceptionSchema>

export const DeleteFirewallPolicyResponseSchema = Type.Object(
  {
    FirewallPolicyResponse: Type.Intersect([
      FirewallPolicyResponseSchema,
      Type.Any({
        description:
          'The object containing the definition of the <a>FirewallPolicyResponse</a> that you asked to delete. ',
      }),
    ]),
  },
  { ref: 'DeleteFirewallPolicyResponse' },
)

export type DeleteFirewallPolicyResponse = Static<typeof DeleteFirewallPolicyResponseSchema>

export const DeleteFirewallPolicyRequestSchema = Type.Object(
  {
    FirewallPolicyName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    FirewallPolicyArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteFirewallPolicyRequest' },
)

export type DeleteFirewallPolicyRequest = Static<typeof DeleteFirewallPolicyRequestSchema>

export const DeleteResourcePolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteResourcePolicyResponse' },
)

export type DeleteResourcePolicyResponse = Static<typeof DeleteResourcePolicyResponseSchema>

export const DeleteResourcePolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the rule group or firewall policy whose resource policy you want to delete. ',
      }),
    ]),
  },
  { ref: 'DeleteResourcePolicyRequest' },
)

export type DeleteResourcePolicyRequest = Static<typeof DeleteResourcePolicyRequestSchema>

export const InvalidResourcePolicyExceptionSchema = Type.Any({
  ref: 'InvalidResourcePolicyException',
})

export type InvalidResourcePolicyException = Static<typeof InvalidResourcePolicyExceptionSchema>

export const DeleteRuleGroupResponseSchema = Type.Object(
  {
    RuleGroupResponse: Type.Intersect([
      RuleGroupResponseSchema,
      Type.Any({
        description:
          'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
      }),
    ]),
  },
  { ref: 'DeleteRuleGroupResponse' },
)

export type DeleteRuleGroupResponse = Static<typeof DeleteRuleGroupResponseSchema>

export const DeleteRuleGroupRequestSchema = Type.Object(
  {
    RuleGroupName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    RuleGroupArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RuleGroupTypeSchema,
        Type.Any({
          description:
            '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteRuleGroupRequest' },
)

export type DeleteRuleGroupRequest = Static<typeof DeleteRuleGroupRequestSchema>

export const DeleteTLSInspectionConfigurationResponseSchema = Type.Object(
  {
    TLSInspectionConfigurationResponse: Type.Intersect([
      TLSInspectionConfigurationResponseSchema,
      Type.Any({
        description:
          'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
      }),
    ]),
  },
  { ref: 'DeleteTLSInspectionConfigurationResponse' },
)

export type DeleteTLSInspectionConfigurationResponse = Static<
  typeof DeleteTLSInspectionConfigurationResponseSchema
>

export const DeleteTLSInspectionConfigurationRequestSchema = Type.Object(
  {
    TLSInspectionConfigurationArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the TLS inspection configuration.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    TLSInspectionConfigurationName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
  },
  { ref: 'DeleteTLSInspectionConfigurationRequest' },
)

export type DeleteTLSInspectionConfigurationRequest = Static<
  typeof DeleteTLSInspectionConfigurationRequestSchema
>

export const DescribeFirewallResponseSchema = Type.Object(
  {
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
    Firewall: Type.Optional(
      Type.Intersect([
        FirewallSchema,
        Type.Any({
          description:
            'The configuration settings for the firewall. These settings include the firewall policy and the subnets in your VPC to use for the firewall endpoints. ',
        }),
      ]),
    ),
    FirewallStatus: Type.Optional(
      Type.Intersect([
        FirewallStatusSchema,
        Type.Any({
          description:
            'Detailed information about the current status of a <a>Firewall</a>. You can retrieve this for a firewall by calling <a>DescribeFirewall</a> and providing the firewall name and ARN.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFirewallResponse' },
)

export type DescribeFirewallResponse = Static<typeof DescribeFirewallResponseSchema>

export const DescribeFirewallRequestSchema = Type.Object(
  {
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFirewallRequest' },
)

export type DescribeFirewallRequest = Static<typeof DescribeFirewallRequestSchema>

export const DescribeFirewallPolicyResponseSchema = Type.Object(
  {
    UpdateToken: Type.Intersect([
      UpdateTokenSchema,
      Type.Any({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
    ]),
    FirewallPolicyResponse: Type.Intersect([
      FirewallPolicyResponseSchema,
      Type.Any({
        description:
          'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
      }),
    ]),
    FirewallPolicy: Type.Optional(
      Type.Intersect([
        FirewallPolicySchema,
        Type.Any({ description: 'The policy for the specified firewall policy. ' }),
      ]),
    ),
  },
  { ref: 'DescribeFirewallPolicyResponse' },
)

export type DescribeFirewallPolicyResponse = Static<typeof DescribeFirewallPolicyResponseSchema>

export const DescribeFirewallPolicyRequestSchema = Type.Object(
  {
    FirewallPolicyName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    FirewallPolicyArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFirewallPolicyRequest' },
)

export type DescribeFirewallPolicyRequest = Static<typeof DescribeFirewallPolicyRequestSchema>

export const LogTypeSchema = Type.Union([Type.Literal('ALERT'), Type.Literal('FLOW')], {
  ref: 'LogType',
})

export type LogType = Static<typeof LogTypeSchema>

export const LogDestinationTypeSchema = Type.Union(
  [Type.Literal('S3'), Type.Literal('CloudWatchLogs'), Type.Literal('KinesisDataFirehose')],
  { ref: 'LogDestinationType' },
)

export type LogDestinationType = Static<typeof LogDestinationTypeSchema>

export const HashMapValueSchema = Type.String({
  ref: 'HashMapValue',
  pattern: '[\\s\\S]*$',
  minLength: 1,
  maxLength: 1024,
})

export type HashMapValue = Static<typeof HashMapValueSchema>

export const LogDestinationMapSchema = Type.Record(Type.String(), HashMapValueSchema, {
  ref: 'LogDestinationMap',
})

export type LogDestinationMap = Static<typeof LogDestinationMapSchema>

export const LogDestinationConfigSchema = Type.Object(
  {
    LogType: Type.Intersect([
      LogTypeSchema,
      Type.Any({
        description:
          'The type of log to send. Alert logs report traffic that matches a <a>StatefulRule</a> with an action setting that sends an alert log message. Flow logs are standard network traffic flow logs. ',
      }),
    ]),
    LogDestinationType: Type.Intersect([
      LogDestinationTypeSchema,
      Type.Any({
        description:
          'The type of storage destination to send these logs to. You can send logs to an Amazon S3 bucket, a CloudWatch log group, or a Kinesis Data Firehose delivery stream.',
      }),
    ]),
    LogDestination: Type.Intersect([
      LogDestinationMapSchema,
      Type.Any({
        description:
          '<p>The named location for the logs, provided in a key:value mapping that is specific to the chosen destination type. </p> <ul> <li> <p>For an Amazon S3 bucket, provide the name of the bucket, with key <code>bucketName</code>, and optionally provide a prefix, with key <code>prefix</code>. The following example specifies an Amazon S3 bucket named <code>DOC-EXAMPLE-BUCKET</code> and the prefix <code>alerts</code>: </p> <p> <code>"LogDestination": { "bucketName": "DOC-EXAMPLE-BUCKET", "prefix": "alerts" }</code> </p> </li> <li> <p>For a CloudWatch log group, provide the name of the CloudWatch log group, with key <code>logGroup</code>. The following example specifies a log group named <code>alert-log-group</code>: </p> <p> <code>"LogDestination": { "logGroup": "alert-log-group" }</code> </p> </li> <li> <p>For a Kinesis Data Firehose delivery stream, provide the name of the delivery stream, with key <code>deliveryStream</code>. The following example specifies a delivery stream named <code>alert-delivery-stream</code>: </p> <p> <code>"LogDestination": { "deliveryStream": "alert-delivery-stream" }</code> </p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'LogDestinationConfig',
    description:
      '<p>Defines where Network Firewall sends logs for the firewall for one log type. This is used in <a>LoggingConfiguration</a>. You can send each type of log to an Amazon S3 bucket, a CloudWatch log group, or a Kinesis Data Firehose delivery stream.</p> <p>Network Firewall generates logs for stateful rule groups. You can save alert and flow log types. The stateful rules engine records flow logs for all network traffic that it receives. It records alert logs for traffic that matches stateful rules that have the rule action set to <code>DROP</code> or <code>ALERT</code>. </p>',
  },
)

export type LogDestinationConfig = Static<typeof LogDestinationConfigSchema>

export const LogDestinationConfigsSchema = Type.Array(LogDestinationConfigSchema, {
  ref: 'LogDestinationConfigs',
})

export type LogDestinationConfigs = Static<typeof LogDestinationConfigsSchema>

export const LoggingConfigurationSchema = Type.Object(
  {
    LogDestinationConfigs: Type.Intersect([
      LogDestinationConfigsSchema,
      Type.Any({
        description:
          'Defines the logging destinations for the logs for a firewall. Network Firewall generates logs for stateful rule groups. ',
      }),
    ]),
  },
  {
    ref: 'LoggingConfiguration',
    description: 'Defines how Network Firewall performs logging for a <a>Firewall</a>. ',
  },
)

export type LoggingConfiguration = Static<typeof LoggingConfigurationSchema>

export const DescribeLoggingConfigurationResponseSchema = Type.Object(
  {
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      ]),
    ),
    LoggingConfiguration: Type.Optional(LoggingConfigurationSchema),
  },
  { ref: 'DescribeLoggingConfigurationResponse' },
)

export type DescribeLoggingConfigurationResponse = Static<
  typeof DescribeLoggingConfigurationResponseSchema
>

export const DescribeLoggingConfigurationRequestSchema = Type.Object(
  {
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
  },
  { ref: 'DescribeLoggingConfigurationRequest' },
)

export type DescribeLoggingConfigurationRequest = Static<
  typeof DescribeLoggingConfigurationRequestSchema
>

export const PolicyStringSchema = Type.String({
  ref: 'PolicyString',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 395000,
})

export type PolicyString = Static<typeof PolicyStringSchema>

export const DescribeResourcePolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicyStringSchema,
        Type.Any({ description: 'The IAM policy for the resource. ' }),
      ]),
    ),
  },
  { ref: 'DescribeResourcePolicyResponse' },
)

export type DescribeResourcePolicyResponse = Static<typeof DescribeResourcePolicyResponseSchema>

export const DescribeResourcePolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the rule group or firewall policy whose resource policy you want to retrieve. ',
      }),
    ]),
  },
  { ref: 'DescribeResourcePolicyRequest' },
)

export type DescribeResourcePolicyRequest = Static<typeof DescribeResourcePolicyRequestSchema>

export const DescribeRuleGroupResponseSchema = Type.Object(
  {
    UpdateToken: Type.Intersect([
      UpdateTokenSchema,
      Type.Any({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
    ]),
    RuleGroup: Type.Optional(
      Type.Intersect([
        RuleGroupSchema,
        Type.Any({
          description:
            '<p>The object that defines the rules in a rule group. This, along with <a>RuleGroupResponse</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. </p> <p>Network Firewall uses a rule group to inspect and control network traffic. You define stateless rule groups to inspect individual packets and you define stateful rule groups to inspect packets in the context of their traffic flow. </p> <p>To use a rule group, you include it by reference in an Network Firewall firewall policy, then you use the policy in a firewall. You can reference a rule group from more than one firewall policy, and you can use a firewall policy in more than one firewall. </p>',
        }),
      ]),
    ),
    RuleGroupResponse: Type.Intersect([
      RuleGroupResponseSchema,
      Type.Any({
        description:
          'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
      }),
    ]),
  },
  { ref: 'DescribeRuleGroupResponse' },
)

export type DescribeRuleGroupResponse = Static<typeof DescribeRuleGroupResponseSchema>

export const DescribeRuleGroupRequestSchema = Type.Object(
  {
    RuleGroupName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    RuleGroupArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RuleGroupTypeSchema,
        Type.Any({
          description:
            '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRuleGroupRequest' },
)

export type DescribeRuleGroupRequest = Static<typeof DescribeRuleGroupRequestSchema>

export const DescribeRuleGroupMetadataResponseSchema = Type.Object(
  {
    RuleGroupArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
      }),
    ]),
    RuleGroupName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Returns the metadata objects for the specified rule group. ' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RuleGroupTypeSchema,
        Type.Any({
          description:
            '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        }),
      ]),
    ),
    Capacity: Type.Optional(
      Type.Intersect([
        RuleCapacitySchema,
        Type.Any({
          description:
            '<p>The maximum operating resources that this rule group can use. Rule group capacity is fixed at creation. When you update a rule group, you are limited to this capacity. When you reference a rule group from a firewall policy, Network Firewall reserves this capacity for the rule group. </p> <p>You can retrieve the capacity that would be required for a rule group before you create the rule group by calling <a>CreateRuleGroup</a> with <code>DryRun</code> set to <code>TRUE</code>. </p>',
        }),
      ]),
    ),
    StatefulRuleOptions: Type.Optional(StatefulRuleOptionsSchema),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        LastUpdateTimeSchema,
        Type.Any({ description: 'The last time that the rule group was changed.' }),
      ]),
    ),
  },
  { ref: 'DescribeRuleGroupMetadataResponse' },
)

export type DescribeRuleGroupMetadataResponse = Static<
  typeof DescribeRuleGroupMetadataResponseSchema
>

export const DescribeRuleGroupMetadataRequestSchema = Type.Object(
  {
    RuleGroupName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    RuleGroupArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RuleGroupTypeSchema,
        Type.Any({
          description:
            '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRuleGroupMetadataRequest' },
)

export type DescribeRuleGroupMetadataRequest = Static<typeof DescribeRuleGroupMetadataRequestSchema>

export const DescribeTLSInspectionConfigurationResponseSchema = Type.Object(
  {
    UpdateToken: Type.Intersect([
      UpdateTokenSchema,
      Type.Any({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
    ]),
    TLSInspectionConfiguration: Type.Optional(
      Type.Intersect([
        TLSInspectionConfigurationSchema,
        Type.Any({
          description:
            '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
        }),
      ]),
    ),
    TLSInspectionConfigurationResponse: Type.Intersect([
      TLSInspectionConfigurationResponseSchema,
      Type.Any({
        description:
          'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
      }),
    ]),
  },
  { ref: 'DescribeTLSInspectionConfigurationResponse' },
)

export type DescribeTLSInspectionConfigurationResponse = Static<
  typeof DescribeTLSInspectionConfigurationResponseSchema
>

export const DescribeTLSInspectionConfigurationRequestSchema = Type.Object(
  {
    TLSInspectionConfigurationArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the TLS inspection configuration.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    TLSInspectionConfigurationName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
  },
  { ref: 'DescribeTLSInspectionConfigurationRequest' },
)

export type DescribeTLSInspectionConfigurationRequest = Static<
  typeof DescribeTLSInspectionConfigurationRequestSchema
>

export const DisassociateSubnetsResponseSchema = Type.Object(
  {
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
      ]),
    ),
    SubnetMappings: Type.Optional(
      Type.Intersect([
        SubnetMappingsSchema,
        Type.Any({ description: 'The IDs of the subnets that are associated with the firewall. ' }),
      ]),
    ),
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
  },
  { ref: 'DisassociateSubnetsResponse' },
)

export type DisassociateSubnetsResponse = Static<typeof DisassociateSubnetsResponseSchema>

export const AzSubnetsSchema = Type.Array(AzSubnetSchema, { ref: 'AzSubnets' })

export type AzSubnets = Static<typeof AzSubnetsSchema>

export const DisassociateSubnetsRequestSchema = Type.Object(
  {
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    SubnetIds: Type.Intersect([
      AzSubnetsSchema,
      Type.Any({
        description: 'The unique identifiers for the subnets that you want to disassociate. ',
      }),
    ]),
  },
  { ref: 'DisassociateSubnetsRequest' },
)

export type DisassociateSubnetsRequest = Static<typeof DisassociateSubnetsRequestSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '[0-9A-Za-z:\\/+=]+$',
  minLength: 1,
  maxLength: 2048,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const FirewallPolicyMetadataSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.",
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall policy.' }),
      ]),
    ),
  },
  {
    ref: 'FirewallPolicyMetadata',
    description:
      'High-level information about a firewall policy, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a firewall policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
  },
)

export type FirewallPolicyMetadata = Static<typeof FirewallPolicyMetadataSchema>

export const FirewallPoliciesSchema = Type.Array(FirewallPolicyMetadataSchema, {
  ref: 'FirewallPolicies',
})

export type FirewallPolicies = Static<typeof FirewallPoliciesSchema>

export const ListFirewallPoliciesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
    FirewallPolicies: Type.Optional(
      Type.Intersect([
        FirewallPoliciesSchema,
        Type.Any({
          description:
            'The metadata for the firewall policies. Depending on your setting for max results and the number of firewall policies that you have, this might not be the full list. ',
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallPoliciesResponse' },
)

export type ListFirewallPoliciesResponse = Static<typeof ListFirewallPoliciesResponseSchema>

export const PaginationMaxResultsSchema = Type.Integer({
  ref: 'PaginationMaxResults',
  minimum: 1,
  maximum: 100,
})

export type PaginationMaxResults = Static<typeof PaginationMaxResultsSchema>

export const ListFirewallPoliciesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallPoliciesRequest' },
)

export type ListFirewallPoliciesRequest = Static<typeof ListFirewallPoliciesRequestSchema>

export const FirewallMetadataSchema = Type.Object(
  {
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
      ]),
    ),
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      ]),
    ),
  },
  {
    ref: 'FirewallMetadata',
    description:
      'High-level information about a firewall, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a firewall.',
  },
)

export type FirewallMetadata = Static<typeof FirewallMetadataSchema>

export const FirewallsSchema = Type.Array(FirewallMetadataSchema, { ref: 'Firewalls' })

export type Firewalls = Static<typeof FirewallsSchema>

export const ListFirewallsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
    Firewalls: Type.Optional(
      Type.Intersect([
        FirewallsSchema,
        Type.Any({
          description:
            'The firewall metadata objects for the VPCs that you specified. Depending on your setting for max results and the number of firewalls you have, a single call might not be the full list. ',
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallsResponse' },
)

export type ListFirewallsResponse = Static<typeof ListFirewallsResponseSchema>

export const VpcIdsSchema = Type.Array(VpcIdSchema, { ref: 'VpcIds' })

export type VpcIds = Static<typeof VpcIdsSchema>

export const ListFirewallsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
    VpcIds: Type.Optional(
      Type.Intersect([
        VpcIdsSchema,
        Type.Any({
          description:
            'The unique identifiers of the VPCs that you want Network Firewall to retrieve the firewalls for. Leave this blank to retrieve all firewalls that you have defined.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListFirewallsRequest' },
)

export type ListFirewallsRequest = Static<typeof ListFirewallsRequestSchema>

export const RuleGroupMetadataSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the rule group. You can't change the name of a rule group after you create it.",
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the rule group.' }),
      ]),
    ),
  },
  {
    ref: 'RuleGroupMetadata',
    description:
      'High-level information about a rule group, returned by <a>ListRuleGroups</a>. You can use the information provided in the metadata to retrieve and manage a rule group.',
  },
)

export type RuleGroupMetadata = Static<typeof RuleGroupMetadataSchema>

export const RuleGroupsSchema = Type.Array(RuleGroupMetadataSchema, { ref: 'RuleGroups' })

export type RuleGroups = Static<typeof RuleGroupsSchema>

export const ListRuleGroupsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
    RuleGroups: Type.Optional(
      Type.Intersect([
        RuleGroupsSchema,
        Type.Any({
          description:
            "The rule group metadata objects that you've defined. Depending on your setting for max results and the number of rule groups, this might not be the full list. ",
        }),
      ]),
    ),
  },
  { ref: 'ListRuleGroupsResponse' },
)

export type ListRuleGroupsResponse = Static<typeof ListRuleGroupsResponseSchema>

export const ResourceManagedStatusSchema = Type.Union(
  [Type.Literal('MANAGED'), Type.Literal('ACCOUNT')],
  { ref: 'ResourceManagedStatus' },
)

export type ResourceManagedStatus = Static<typeof ResourceManagedStatusSchema>

export const ResourceManagedTypeSchema = Type.Union(
  [Type.Literal('AWS_MANAGED_THREAT_SIGNATURES'), Type.Literal('AWS_MANAGED_DOMAIN_LISTS')],
  { ref: 'ResourceManagedType' },
)

export type ResourceManagedType = Static<typeof ResourceManagedTypeSchema>

export const ListRuleGroupsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
    Scope: Type.Optional(
      Type.Intersect([
        ResourceManagedStatusSchema,
        Type.Any({
          description:
            'The scope of the request. The default setting of <code>ACCOUNT</code> or a setting of <code>NULL</code> returns all of the rule groups in your account. A setting of <code>MANAGED</code> returns all available managed rule groups.',
        }),
      ]),
    ),
    ManagedType: Type.Optional(
      Type.Intersect([
        ResourceManagedTypeSchema,
        Type.Any({
          description:
            'Indicates the general category of the Amazon Web Services managed rule group.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RuleGroupTypeSchema,
        Type.Any({
          description:
            'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules.',
        }),
      ]),
    ),
  },
  { ref: 'ListRuleGroupsRequest' },
)

export type ListRuleGroupsRequest = Static<typeof ListRuleGroupsRequestSchema>

export const TLSInspectionConfigurationMetadataSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the TLS inspection configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'TLSInspectionConfigurationMetadata',
    description:
      'High-level information about a TLS inspection configuration, returned by <code>ListTLSInspectionConfigurations</code>. You can use the information provided in the metadata to retrieve and manage a TLS configuration.',
  },
)

export type TLSInspectionConfigurationMetadata = Static<
  typeof TLSInspectionConfigurationMetadataSchema
>

export const TLSInspectionConfigurationsSchema = Type.Array(
  TLSInspectionConfigurationMetadataSchema,
  { ref: 'TLSInspectionConfigurations' },
)

export type TLSInspectionConfigurations = Static<typeof TLSInspectionConfigurationsSchema>

export const ListTLSInspectionConfigurationsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
    TLSInspectionConfigurations: Type.Optional(
      Type.Intersect([
        TLSInspectionConfigurationsSchema,
        Type.Any({
          description:
            "The TLS inspection configuration metadata objects that you've defined. Depending on your setting for max results and the number of TLS inspection configurations, this might not be the full list.",
        }),
      ]),
    ),
  },
  { ref: 'ListTLSInspectionConfigurationsResponse' },
)

export type ListTLSInspectionConfigurationsResponse = Static<
  typeof ListTLSInspectionConfigurationsResponseSchema
>

export const ListTLSInspectionConfigurationsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListTLSInspectionConfigurationsRequest' },
)

export type ListTLSInspectionConfigurationsRequest = Static<
  typeof ListTLSInspectionConfigurationsRequestSchema
>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags that are associated with the resource. ' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TagsPaginationMaxResultsSchema = Type.Integer({
  ref: 'TagsPaginationMaxResults',
  minimum: 0,
  maximum: 100,
})

export type TagsPaginationMaxResults = Static<typeof TagsPaginationMaxResultsSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        TagsPaginationMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutResourcePolicyResponseSchema = Type.Object({}, { ref: 'PutResourcePolicyResponse' })

export type PutResourcePolicyResponse = Static<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the account that you want to share rule groups and firewall policies with.',
      }),
    ]),
    Policy: Type.Intersect([
      PolicyStringSchema,
      Type.Any({
        description:
          '<p>The IAM policy statement that lists the accounts that you want to share your rule group or firewall policy with and the operations that you want the accounts to be able to perform. </p> <p>For a rule group resource, you can specify the following operations in the Actions section of the statement:</p> <ul> <li> <p>network-firewall:CreateFirewallPolicy</p> </li> <li> <p>network-firewall:UpdateFirewallPolicy</p> </li> <li> <p>network-firewall:ListRuleGroups</p> </li> </ul> <p>For a firewall policy resource, you can specify the following operations in the Actions section of the statement:</p> <ul> <li> <p>network-firewall:CreateFirewall</p> </li> <li> <p>network-firewall:UpdateFirewall</p> </li> <li> <p>network-firewall:AssociateFirewallPolicy</p> </li> <li> <p>network-firewall:ListFirewallPolicies</p> </li> </ul> <p>In the Resource section of the statement, you specify the ARNs for the rule groups and firewall policies that you want to share with the account that you specified in <code>Arn</code>.</p>',
      }),
    ]),
  },
  { ref: 'PutResourcePolicyRequest' },
)

export type PutResourcePolicyRequest = Static<typeof PutResourcePolicyRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
    Tags: Type.Intersect([TagListSchema, Type.Any({ description: '<p/>' })]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
    TagKeys: Type.Intersect([TagKeyListSchema, Type.Any({ description: '<p/>' })]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateFirewallDeleteProtectionResponseSchema = Type.Object(
  {
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
      ]),
    ),
    DeleteProtection: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
        }),
      ]),
    ),
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateFirewallDeleteProtectionResponse' },
)

export type UpdateFirewallDeleteProtectionResponse = Static<
  typeof UpdateFirewallDeleteProtectionResponseSchema
>

export const UpdateFirewallDeleteProtectionRequestSchema = Type.Object(
  {
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    DeleteProtection: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
      }),
    ]),
  },
  { ref: 'UpdateFirewallDeleteProtectionRequest' },
)

export type UpdateFirewallDeleteProtectionRequest = Static<
  typeof UpdateFirewallDeleteProtectionRequestSchema
>

export const ResourceOwnerCheckExceptionSchema = Type.Any({ ref: 'ResourceOwnerCheckException' })

export type ResourceOwnerCheckException = Static<typeof ResourceOwnerCheckExceptionSchema>

export const UpdateFirewallDescriptionResponseSchema = Type.Object(
  {
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the firewall.' }),
      ]),
    ),
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateFirewallDescriptionResponse' },
)

export type UpdateFirewallDescriptionResponse = Static<
  typeof UpdateFirewallDescriptionResponseSchema
>

export const UpdateFirewallDescriptionRequestSchema = Type.Object(
  {
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'The new description for the firewall. If you omit this setting, Network Firewall removes the description for the firewall.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFirewallDescriptionRequest' },
)

export type UpdateFirewallDescriptionRequest = Static<typeof UpdateFirewallDescriptionRequestSchema>

export const UpdateFirewallEncryptionConfigurationResponseSchema = Type.Object(
  {
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
      ]),
    ),
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(EncryptionConfigurationSchema),
  },
  { ref: 'UpdateFirewallEncryptionConfigurationResponse' },
)

export type UpdateFirewallEncryptionConfigurationResponse = Static<
  typeof UpdateFirewallEncryptionConfigurationResponseSchema
>

export const UpdateFirewallEncryptionConfigurationRequestSchema = Type.Object(
  {
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(EncryptionConfigurationSchema),
  },
  { ref: 'UpdateFirewallEncryptionConfigurationRequest' },
)

export type UpdateFirewallEncryptionConfigurationRequest = Static<
  typeof UpdateFirewallEncryptionConfigurationRequestSchema
>

export const UpdateFirewallPolicyResponseSchema = Type.Object(
  {
    UpdateToken: Type.Intersect([
      UpdateTokenSchema,
      Type.Any({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
    ]),
    FirewallPolicyResponse: Type.Intersect([
      FirewallPolicyResponseSchema,
      Type.Any({
        description:
          'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
      }),
    ]),
  },
  { ref: 'UpdateFirewallPolicyResponse' },
)

export type UpdateFirewallPolicyResponse = Static<typeof UpdateFirewallPolicyResponseSchema>

export const UpdateFirewallPolicyRequestSchema = Type.Object(
  {
    UpdateToken: Type.Intersect([
      UpdateTokenSchema,
      Type.Any({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
    ]),
    FirewallPolicyArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    FirewallPolicyName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    FirewallPolicy: Type.Intersect([
      FirewallPolicySchema,
      Type.Any({ description: 'The updated firewall policy to use for the firewall. ' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the firewall policy.' }),
      ]),
    ),
    DryRun: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'A complex type that contains settings for encryption of your firewall policy resources.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFirewallPolicyRequest' },
)

export type UpdateFirewallPolicyRequest = Static<typeof UpdateFirewallPolicyRequestSchema>

export const UpdateFirewallPolicyChangeProtectionResponseSchema = Type.Object(
  {
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
      ]),
    ),
    FirewallPolicyChangeProtection: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFirewallPolicyChangeProtectionResponse' },
)

export type UpdateFirewallPolicyChangeProtectionResponse = Static<
  typeof UpdateFirewallPolicyChangeProtectionResponseSchema
>

export const UpdateFirewallPolicyChangeProtectionRequestSchema = Type.Object(
  {
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    FirewallPolicyChangeProtection: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
      }),
    ]),
  },
  { ref: 'UpdateFirewallPolicyChangeProtectionRequest' },
)

export type UpdateFirewallPolicyChangeProtectionRequest = Static<
  typeof UpdateFirewallPolicyChangeProtectionRequestSchema
>

export const UpdateLoggingConfigurationResponseSchema = Type.Object(
  {
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
      ]),
    ),
    LoggingConfiguration: Type.Optional(LoggingConfigurationSchema),
  },
  { ref: 'UpdateLoggingConfigurationResponse' },
)

export type UpdateLoggingConfigurationResponse = Static<
  typeof UpdateLoggingConfigurationResponseSchema
>

export const UpdateLoggingConfigurationRequestSchema = Type.Object(
  {
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    LoggingConfiguration: Type.Optional(
      Type.Intersect([
        LoggingConfigurationSchema,
        Type.Any({
          description:
            'Defines how Network Firewall performs logging for a firewall. If you omit this setting, Network Firewall disables logging for the firewall.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLoggingConfigurationRequest' },
)

export type UpdateLoggingConfigurationRequest = Static<
  typeof UpdateLoggingConfigurationRequestSchema
>

export const LogDestinationPermissionExceptionSchema = Type.Any({
  ref: 'LogDestinationPermissionException',
})

export type LogDestinationPermissionException = Static<
  typeof LogDestinationPermissionExceptionSchema
>

export const UpdateRuleGroupResponseSchema = Type.Object(
  {
    UpdateToken: Type.Intersect([
      UpdateTokenSchema,
      Type.Any({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
    ]),
    RuleGroupResponse: Type.Intersect([
      RuleGroupResponseSchema,
      Type.Any({
        description:
          'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
      }),
    ]),
  },
  { ref: 'UpdateRuleGroupResponse' },
)

export type UpdateRuleGroupResponse = Static<typeof UpdateRuleGroupResponseSchema>

export const UpdateRuleGroupRequestSchema = Type.Object(
  {
    UpdateToken: Type.Intersect([
      UpdateTokenSchema,
      Type.Any({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
    ]),
    RuleGroupArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    RuleGroupName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    RuleGroup: Type.Optional(
      Type.Intersect([
        RuleGroupSchema,
        Type.Any({
          description:
            '<p>An object that defines the rule group rules. </p> <note> <p>You must provide either this rule group setting or a <code>Rules</code> setting, but not both. </p> </note>',
        }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        RulesStringSchema,
        Type.Any({
          description:
            '<p>A string containing stateful rule group rules specifications in Suricata flat format, with one rule per line. Use this to import your existing Suricata compatible rule groups. </p> <note> <p>You must provide either this rules setting or a populated <code>RuleGroup</code> setting, but not both. </p> </note> <p>You can provide your rule group specification in Suricata flat format through this setting when you create or update your rule group. The call response returns a <a>RuleGroup</a> object that Network Firewall has populated from your string. </p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RuleGroupTypeSchema,
        Type.Any({
          description:
            '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the rule group. ' }),
      ]),
    ),
    DryRun: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'A complex type that contains settings for encryption of your rule group resources.',
        }),
      ]),
    ),
    SourceMetadata: Type.Optional(
      Type.Intersect([
        SourceMetadataSchema,
        Type.Any({
          description:
            'A complex type that contains metadata about the rule group that your own rule group is copied from. You can use the metadata to keep track of updates made to the originating rule group.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRuleGroupRequest' },
)

export type UpdateRuleGroupRequest = Static<typeof UpdateRuleGroupRequestSchema>

export const UpdateSubnetChangeProtectionResponseSchema = Type.Object(
  {
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
      ]),
    ),
    SubnetChangeProtection: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSubnetChangeProtectionResponse' },
)

export type UpdateSubnetChangeProtectionResponse = Static<
  typeof UpdateSubnetChangeProtectionResponseSchema
>

export const UpdateSubnetChangeProtectionRequestSchema = Type.Object(
  {
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
    FirewallArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
      ]),
    ),
    FirewallName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
      ]),
    ),
    SubnetChangeProtection: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
      }),
    ]),
  },
  { ref: 'UpdateSubnetChangeProtectionRequest' },
)

export type UpdateSubnetChangeProtectionRequest = Static<
  typeof UpdateSubnetChangeProtectionRequestSchema
>

export const UpdateTLSInspectionConfigurationResponseSchema = Type.Object(
  {
    UpdateToken: Type.Intersect([
      UpdateTokenSchema,
      Type.Any({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
    ]),
    TLSInspectionConfigurationResponse: Type.Intersect([
      TLSInspectionConfigurationResponseSchema,
      Type.Any({
        description:
          'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
      }),
    ]),
  },
  { ref: 'UpdateTLSInspectionConfigurationResponse' },
)

export type UpdateTLSInspectionConfigurationResponse = Static<
  typeof UpdateTLSInspectionConfigurationResponseSchema
>

export const UpdateTLSInspectionConfigurationRequestSchema = Type.Object(
  {
    TLSInspectionConfigurationArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the TLS inspection configuration.',
        }),
      ]),
    ),
    TLSInspectionConfigurationName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
        }),
      ]),
    ),
    TLSInspectionConfiguration: Type.Intersect([
      TLSInspectionConfigurationSchema,
      Type.Any({
        description:
          '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the TLS inspection configuration. ' }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your TLS inspection configuration.',
        }),
      ]),
    ),
    UpdateToken: Type.Intersect([
      UpdateTokenSchema,
      Type.Any({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
    ]),
  },
  { ref: 'UpdateTLSInspectionConfigurationRequest' },
)

export type UpdateTLSInspectionConfigurationRequest = Static<
  typeof UpdateTLSInspectionConfigurationRequestSchema
>

export const AvailabilityZoneSchema = Type.String({ ref: 'AvailabilityZone' })

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const HashMapKeySchema = Type.String({
  ref: 'HashMapKey',
  pattern: '^[0-9A-Za-z.\\-_@\\/]+$',
  minLength: 3,
  maxLength: 50,
})

export type HashMapKey = Static<typeof HashMapKeySchema>

export const IPSetArnSchema = Type.String({ ref: 'IPSetArn' })

export type IPSetArn = Static<typeof IPSetArnSchema>

export const IPSetReferenceNameSchema = Type.String({
  ref: 'IPSetReferenceName',
  pattern: '^[A-Za-z][A-Za-z0-9_]*$',
  minLength: 1,
  maxLength: 32,
})

export type IPSetReferenceName = Static<typeof IPSetReferenceNameSchema>

export const RuleVariableNameSchema = Type.String({
  ref: 'RuleVariableName',
  pattern: '^[A-Za-z][A-Za-z0-9_]*$',
  minLength: 1,
  maxLength: 32,
})

export type RuleVariableName = Static<typeof RuleVariableNameSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
