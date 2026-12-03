import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResourceArnSchema = z
  .string()
  .regex(/^arn:aws.*/)
  .min(1)
  .max(256)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ResourceNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-]+$/)
  .min(1)
  .max(128)

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const UpdateTokenSchema = z
  .string()
  .regex(/^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$/)
  .min(1)
  .max(1024)

export type UpdateToken = z.infer<typeof UpdateTokenSchema>

export const AssociateFirewallPolicyResponseSchema = z.object({
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
    )
    .exactOptional(),
  FirewallPolicyArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall policy.' }),
    )
    .exactOptional(),
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
})

export type AssociateFirewallPolicyResponse = z.infer<typeof AssociateFirewallPolicyResponseSchema>

export const AssociateFirewallPolicyRequestSchema = z.object({
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  FirewallPolicyArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall policy.' }),
  ),
})

export type AssociateFirewallPolicyRequest = z.infer<typeof AssociateFirewallPolicyRequestSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const InvalidTokenExceptionSchema = z.any()

export type InvalidTokenException = z.infer<typeof InvalidTokenExceptionSchema>

export const InvalidOperationExceptionSchema = z.any()

export type InvalidOperationException = z.infer<typeof InvalidOperationExceptionSchema>

export const CollectionMemberStringSchema = z.string()

export type CollectionMemberString = z.infer<typeof CollectionMemberStringSchema>

export const IPAddressTypeSchema = z.enum(['DUALSTACK', 'IPV4', 'IPV6'])

export type IPAddressType = z.infer<typeof IPAddressTypeSchema>

export const SubnetMappingSchema = z
  .object({
    SubnetId: z.intersection(
      CollectionMemberStringSchema,
      z.any().meta({ description: 'The unique identifier for the subnet. ' }),
    ),
    IPAddressType: z
      .intersection(
        IPAddressTypeSchema,
        z
          .any()
          .meta({
            description:
              "The subnet's IP address type. You can't change the IP address type after you create the subnet.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The ID for a subnet that you want to associate with the firewall. This is used with <a>CreateFirewall</a> and <a>AssociateSubnets</a>. Network Firewall creates an instance of the associated firewall in each subnet that you specify, to filter traffic in the subnet's Availability Zone.",
  })

export type SubnetMapping = z.infer<typeof SubnetMappingSchema>

export const SubnetMappingsSchema = z.array(SubnetMappingSchema)

export type SubnetMappings = z.infer<typeof SubnetMappingsSchema>

export const AssociateSubnetsResponseSchema = z.object({
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
    )
    .exactOptional(),
  SubnetMappings: z
    .intersection(
      SubnetMappingsSchema,
      z
        .any()
        .meta({ description: 'The IDs of the subnets that are associated with the firewall. ' }),
    )
    .exactOptional(),
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
})

export type AssociateSubnetsResponse = z.infer<typeof AssociateSubnetsResponseSchema>

export const AssociateSubnetsRequestSchema = z.object({
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  SubnetMappings: z.intersection(
    SubnetMappingsSchema,
    z
      .any()
      .meta({
        description: 'The IDs of the subnets that you want to associate with the firewall. ',
      }),
  ),
})

export type AssociateSubnetsRequest = z.infer<typeof AssociateSubnetsRequestSchema>

export const InsufficientCapacityExceptionSchema = z.any()

export type InsufficientCapacityException = z.infer<typeof InsufficientCapacityExceptionSchema>

export const VpcIdSchema = z
  .string()
  .regex(/^vpc-[0-9a-f]+$/)
  .min(1)
  .max(128)

export type VpcId = z.infer<typeof VpcIdSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const DescriptionSchema = z.string().regex(/^.*$/).max(512)

export type Description = z.infer<typeof DescriptionSchema>

export const ResourceIdSchema = z
  .string()
  .regex(/^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$/)
  .length(36)

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const TagKeySchema = z.string().regex(/^.*$/).min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().regex(/^.*$/).min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'The part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'The part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
        }),
    ),
  })
  .meta({
    description:
      'A key:value pair associated with an Amazon Web Services resource. The key:value pair can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each Amazon Web Services resource. ',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(1).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const KeyIdSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(2048)

export type KeyId = z.infer<typeof KeyIdSchema>

export const EncryptionTypeSchema = z.enum(['CUSTOMER_KMS', 'AWS_OWNED_KMS_KEY'])

export type EncryptionType = z.infer<typeof EncryptionTypeSchema>

export const EncryptionConfigurationSchema = z
  .object({
    KeyId: z
      .intersection(
        KeyIdSchema,
        z
          .any()
          .meta({
            description:
              "The ID of the Amazon Web Services Key Management Service (KMS) customer managed key. You can use any of the key identifiers that KMS supports, unless you're using a key that's managed by another account. If you're using a key managed by another account, then specify the key ARN. For more information, see <a href=\"https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id\">Key ID</a> in the <i>Amazon Web Services KMS Developer Guide</i>.",
          }),
      )
      .exactOptional(),
    Type: z.intersection(
      EncryptionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of Amazon Web Services KMS key to use for encryption of your Network Firewall resources.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains optional Amazon Web Services Key Management Service (KMS) encryption settings for your Network Firewall resources. Your data is encrypted by default with an Amazon Web Services owned key that Amazon Web Services owns and manages for you. You can use either the Amazon Web Services owned key, or provide your own customer managed key. To learn more about KMS encryption of your Network Firewall resources, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-encryption-at-rest.html">Encryption at rest with Amazon Web Services Key Managment Service</a> in the <i>Network Firewall Developer Guide</i>.',
  })

export type EncryptionConfiguration = z.infer<typeof EncryptionConfigurationSchema>

export const FirewallSchema = z
  .object({
    FirewallName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
          }),
      )
      .exactOptional(),
    FirewallArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      )
      .exactOptional(),
    FirewallPolicyArn: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>The relationship of firewall to firewall policy is many to one. Each firewall requires one firewall policy association, and you can use the same firewall policy for multiple firewalls. </p>',
        }),
    ),
    VpcId: z.intersection(
      VpcIdSchema,
      z
        .any()
        .meta({ description: 'The unique identifier of the VPC where the firewall is in use. ' }),
    ),
    SubnetMappings: z.intersection(
      SubnetMappingsSchema,
      z
        .any()
        .meta({
          description:
            'The public subnets that Network Firewall is using for the firewall. Each subnet must belong to a different Availability Zone. ',
        }),
    ),
    DeleteProtection: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
          }),
      )
      .exactOptional(),
    SubnetChangeProtection: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
          }),
      )
      .exactOptional(),
    FirewallPolicyChangeProtection: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the firewall.' }),
      )
      .exactOptional(),
    FirewallId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The unique identifier for the firewall. ' }),
    ),
    Tags: z.intersection(TagListSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
    EncryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your firewall.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The firewall defines the configuration settings for an Network Firewall firewall. These settings include the firewall policy, the subnets in your VPC to use for the firewall endpoints, and any tags that are attached to the firewall Amazon Web Services resource. </p> <p>The status of the firewall, for example whether it's ready to filter network traffic, is provided in the corresponding <a>FirewallStatus</a>. You can retrieve both objects by calling <a>DescribeFirewall</a>.</p>",
  })

export type Firewall = z.infer<typeof FirewallSchema>

export const FirewallStatusValueSchema = z.enum(['PROVISIONING', 'DELETING', 'READY'])

export type FirewallStatusValue = z.infer<typeof FirewallStatusValueSchema>

export const ConfigurationSyncStateSchema = z.enum(['PENDING', 'IN_SYNC', 'CAPACITY_CONSTRAINED'])

export type ConfigurationSyncState = z.infer<typeof ConfigurationSyncStateSchema>

export const AzSubnetSchema = z
  .string()
  .regex(/^subnet-[0-9a-f]+$/)
  .min(1)
  .max(128)

export type AzSubnet = z.infer<typeof AzSubnetSchema>

export const EndpointIdSchema = z.string()

export type EndpointId = z.infer<typeof EndpointIdSchema>

export const AttachmentStatusSchema = z.enum(['CREATING', 'DELETING', 'SCALING', 'READY'])

export type AttachmentStatus = z.infer<typeof AttachmentStatusSchema>

export const StatusMessageSchema = z.string()

export type StatusMessage = z.infer<typeof StatusMessageSchema>

export const AttachmentSchema = z
  .object({
    SubnetId: z
      .intersection(
        AzSubnetSchema,
        z
          .any()
          .meta({
            description:
              "The unique identifier of the subnet that you've specified to be used for a firewall endpoint. ",
          }),
      )
      .exactOptional(),
    EndpointId: z
      .intersection(
        EndpointIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the firewall endpoint that Network Firewall has instantiated in the subnet. You use this to identify the firewall endpoint in the VPC route tables, when you redirect the VPC traffic through the endpoint. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AttachmentStatusSchema,
        z
          .any()
          .meta({
            description:
              "The current status of the firewall endpoint in the subnet. This value reflects both the instantiation of the endpoint in the VPC subnet and the sync states that are reported in the <code>Config</code> settings. When this value is <code>READY</code>, the endpoint is available and configured properly to handle network traffic. When the endpoint isn't available for traffic, this value will reflect its state, for example <code>CREATING</code> or <code>DELETING</code>.",
          }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({
            description:
              'If Network Firewall fails to create or delete the firewall endpoint in the subnet, it populates this with the reason for the failure and how to resolve it. Depending on the error, it can take as many as 15 minutes to populate this field. For more information about the errors and solutions available for this field, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/firewall-troubleshooting-endpoint-failures.html">Troubleshooting firewall endpoint failures</a> in the <i>Network Firewall Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The configuration and status for a single subnet that you've specified for use by the Network Firewall firewall. This is part of the <a>FirewallStatus</a>.",
  })

export type Attachment = z.infer<typeof AttachmentSchema>

export const PerObjectSyncStatusSchema = z.enum(['PENDING', 'IN_SYNC', 'CAPACITY_CONSTRAINED'])

export type PerObjectSyncStatus = z.infer<typeof PerObjectSyncStatusSchema>

export const PerObjectStatusSchema = z
  .object({
    SyncStatus: z
      .intersection(
        PerObjectSyncStatusSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether this object is in sync with the version indicated in the update token.',
          }),
      )
      .exactOptional(),
    UpdateToken: z
      .intersection(
        UpdateTokenSchema,
        z
          .any()
          .meta({
            description:
              'The current version of the object that is either in sync or pending synchronization. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides configuration status for a single policy or rule group that is used for a firewall endpoint. Network Firewall provides each endpoint with the rules that are configured in the firewall policy. Each time you add a subnet or modify the associated firewall policy, Network Firewall synchronizes the rules in the endpoint, so it can properly filter network traffic. This is part of a <a>SyncState</a> for a firewall.',
  })

export type PerObjectStatus = z.infer<typeof PerObjectStatusSchema>

export const SyncStateConfigSchema = z.record(z.string(), PerObjectStatusSchema)

export type SyncStateConfig = z.infer<typeof SyncStateConfigSchema>

export const SyncStateSchema = z
  .object({
    Attachment: z
      .intersection(
        AttachmentSchema,
        z
          .any()
          .meta({
            description:
              "The attachment status of the firewall's association with a single VPC subnet. For each configured subnet, Network Firewall creates the attachment by instantiating the firewall endpoint in the subnet so that it's ready to take traffic. This is part of the <a>FirewallStatus</a>.",
          }),
      )
      .exactOptional(),
    Config: z
      .intersection(
        SyncStateConfigSchema,
        z
          .any()
          .meta({
            description:
              'The configuration status of the firewall endpoint in a single VPC subnet. Network Firewall provides each endpoint with the rules that are configured in the firewall policy. Each time you add a subnet or modify the associated firewall policy, Network Firewall synchronizes the rules in the endpoint, so it can properly filter network traffic. This is part of the <a>FirewallStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The status of the firewall endpoint and firewall policy configuration for a single VPC subnet. </p> <p>For each VPC subnet that you associate with a firewall, Network Firewall does the following: </p> <ul> <li> <p>Instantiates a firewall endpoint in the subnet, ready to take traffic.</p> </li> <li> <p>Configures the endpoint with the current firewall policy settings, to provide the filtering behavior for the endpoint.</p> </li> </ul> <p>When you update a firewall, for example to add a subnet association or change a rule group in the firewall policy, the affected sync states reflect out-of-sync or not ready status until the changes are complete. </p>',
  })

export type SyncState = z.infer<typeof SyncStateSchema>

export const SyncStatesSchema = z.record(z.string(), SyncStateSchema)

export type SyncStates = z.infer<typeof SyncStatesSchema>

export const CIDRCountSchema = z.int().min(0).max(1000000)

export type CIDRCount = z.infer<typeof CIDRCountSchema>

export const IPSetMetadataSchema = z
  .object({
    ResolvedCIDRCount: z
      .intersection(
        CIDRCountSchema,
        z
          .any()
          .meta({
            description:
              'Describes the total number of CIDR blocks currently in use by the IP set references in a firewall. To determine how many CIDR blocks are available for you to use in a firewall, you can call <code>AvailableCIDRCount</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'General information about the IP set.' })

export type IPSetMetadata = z.infer<typeof IPSetMetadataSchema>

export const IPSetMetadataMapSchema = z.record(z.string(), IPSetMetadataSchema)

export type IPSetMetadataMap = z.infer<typeof IPSetMetadataMapSchema>

export const CIDRSummarySchema = z
  .object({
    AvailableCIDRCount: z
      .intersection(
        CIDRCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of CIDR blocks available for use by the IP set references in a firewall.',
          }),
      )
      .exactOptional(),
    UtilizedCIDRCount: z
      .intersection(
        CIDRCountSchema,
        z
          .any()
          .meta({
            description: 'The number of CIDR blocks used by the IP set references in a firewall.',
          }),
      )
      .exactOptional(),
    IPSetReferences: z
      .intersection(
        IPSetMetadataMapSchema,
        z.any().meta({ description: 'The list of the IP set references used by a firewall.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summarizes the CIDR blocks used by the IP set references in a firewall. Network Firewall calculates the number of CIDRs by taking an aggregated count of all CIDRs used by the IP sets you are referencing.',
  })

export type CIDRSummary = z.infer<typeof CIDRSummarySchema>

export const CapacityUsageSummarySchema = z
  .object({
    CIDRs: z
      .intersection(
        CIDRSummarySchema,
        z
          .any()
          .meta({
            description:
              'Describes the capacity usage of the CIDR blocks used by the IP set references in a firewall.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The capacity usage summary of the resources used by the <a>ReferenceSets</a> in a firewall.',
  })

export type CapacityUsageSummary = z.infer<typeof CapacityUsageSummarySchema>

export const FirewallStatusSchema = z
  .object({
    Status: z.intersection(
      FirewallStatusValueSchema,
      z
        .any()
        .meta({
          description:
            "The readiness of the configured firewall to handle network traffic across all of the Availability Zones where you've configured it. This setting is <code>READY</code> only when the <code>ConfigurationSyncStateSummary</code> value is <code>IN_SYNC</code> and the <code>Attachment</code> <code>Status</code> values for all of the configured subnets are <code>READY</code>. ",
        }),
    ),
    ConfigurationSyncStateSummary: z.intersection(
      ConfigurationSyncStateSchema,
      z
        .any()
        .meta({
          description:
            "<p>The configuration sync state for the firewall. This summarizes the sync states reported in the <code>Config</code> settings for all of the Availability Zones where you have configured the firewall. </p> <p>When you create a firewall or update its configuration, for example by adding a rule group to its firewall policy, Network Firewall distributes the configuration changes to all zones where the firewall is in use. This summary indicates whether the configuration changes have been applied everywhere. </p> <p>This status must be <code>IN_SYNC</code> for the firewall to be ready for use, but it doesn't indicate that the firewall is ready. The <code>Status</code> setting indicates firewall readiness.</p>",
        }),
    ),
    SyncStates: z
      .intersection(
        SyncStatesSchema,
        z
          .any()
          .meta({
            description:
              "The subnets that you've configured for use by the Network Firewall firewall. This contains one array element per Availability Zone where you've configured a subnet. These objects provide details of the information that is summarized in the <code>ConfigurationSyncStateSummary</code> and <code>Status</code>, broken down by zone and configuration object. ",
          }),
      )
      .exactOptional(),
    CapacityUsageSummary: z
      .intersection(
        CapacityUsageSummarySchema,
        z
          .any()
          .meta({
            description:
              "Describes the capacity usage of the resources contained in a firewall's reference sets. Network Firewall calclulates the capacity usage by taking an aggregated count of all of the resources used by all of the reference sets in a firewall.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Detailed information about the current status of a <a>Firewall</a>. You can retrieve this for a firewall by calling <a>DescribeFirewall</a> and providing the firewall name and ARN.',
  })

export type FirewallStatus = z.infer<typeof FirewallStatusSchema>

export const CreateFirewallResponseSchema = z.object({
  Firewall: z
    .intersection(
      FirewallSchema,
      z
        .any()
        .meta({
          description:
            'The configuration settings for the firewall. These settings include the firewall policy and the subnets in your VPC to use for the firewall endpoints. ',
        }),
    )
    .exactOptional(),
  FirewallStatus: z
    .intersection(
      FirewallStatusSchema,
      z
        .any()
        .meta({
          description:
            'Detailed information about the current status of a <a>Firewall</a>. You can retrieve this for a firewall by calling <a>DescribeFirewall</a> and providing the firewall name and ARN.',
        }),
    )
    .exactOptional(),
})

export type CreateFirewallResponse = z.infer<typeof CreateFirewallResponseSchema>

export const CreateFirewallRequestSchema = z.object({
  FirewallName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
      }),
  ),
  FirewallPolicyArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the <a>FirewallPolicy</a> that you want to use for the firewall.',
      }),
  ),
  VpcId: z.intersection(
    VpcIdSchema,
    z
      .any()
      .meta({
        description:
          "<p>The unique identifier of the VPC where Network Firewall should create the firewall. </p> <p>You can't change this setting after you create the firewall. </p>",
      }),
  ),
  SubnetMappings: z.intersection(
    SubnetMappingsSchema,
    z
      .any()
      .meta({
        description:
          'The public subnets to use for your Network Firewall firewalls. Each subnet must belong to a different Availability Zone in the VPC. Network Firewall creates a firewall endpoint in each subnet. ',
      }),
  ),
  DeleteProtection: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
        }),
    )
    .exactOptional(),
  SubnetChangeProtection: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
        }),
    )
    .exactOptional(),
  FirewallPolicyChangeProtection: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the firewall.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The key:value pairs to associate with the resource.' }),
    )
    .exactOptional(),
  EncryptionConfiguration: z
    .intersection(
      EncryptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains settings for encryption of your firewall resources.',
        }),
    )
    .exactOptional(),
})

export type CreateFirewallRequest = z.infer<typeof CreateFirewallRequestSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ResourceStatusSchema = z.enum(['ACTIVE', 'DELETING'])

export type ResourceStatus = z.infer<typeof ResourceStatusSchema>

export const RuleCapacitySchema = z.int()

export type RuleCapacity = z.infer<typeof RuleCapacitySchema>

export const NumberOfAssociationsSchema = z.int()

export type NumberOfAssociations = z.infer<typeof NumberOfAssociationsSchema>

export const LastUpdateTimeSchema = z.iso.datetime({ offset: true })

export type LastUpdateTime = z.infer<typeof LastUpdateTimeSchema>

export const FirewallPolicyResponseSchema = z
  .object({
    FirewallPolicyName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.",
        }),
    ),
    FirewallPolicyArn: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <note> <p>If this response is for a create request that had <code>DryRun</code> set to <code>TRUE</code>, then this ARN is a placeholder that isn't attached to a valid resource.</p> </note>",
        }),
    ),
    FirewallPolicyId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The unique identifier for the firewall policy. ' }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the firewall policy.' }),
      )
      .exactOptional(),
    FirewallPolicyStatus: z
      .intersection(
        ResourceStatusSchema,
        z
          .any()
          .meta({
            description:
              "The current status of the firewall policy. You can retrieve this for a firewall policy by calling <a>DescribeFirewallPolicy</a> and providing the firewall policy's name or ARN.",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The key:value pairs to associate with the resource.' }),
      )
      .exactOptional(),
    ConsumedStatelessRuleCapacity: z
      .intersection(
        RuleCapacitySchema,
        z
          .any()
          .meta({
            description:
              "The number of capacity units currently consumed by the policy's stateless rules.",
          }),
      )
      .exactOptional(),
    ConsumedStatefulRuleCapacity: z
      .intersection(
        RuleCapacitySchema,
        z
          .any()
          .meta({
            description:
              "The number of capacity units currently consumed by the policy's stateful rules.",
          }),
      )
      .exactOptional(),
    NumberOfAssociations: z
      .intersection(
        NumberOfAssociationsSchema,
        z
          .any()
          .meta({
            description: 'The number of firewalls that are associated with this firewall policy.',
          }),
      )
      .exactOptional(),
    EncryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your firewall policy.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        LastUpdateTimeSchema,
        z.any().meta({ description: 'The last time that the firewall policy was changed.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
  })

export type FirewallPolicyResponse = z.infer<typeof FirewallPolicyResponseSchema>

export const CreateFirewallPolicyResponseSchema = z.object({
  UpdateToken: z.intersection(
    UpdateTokenSchema,
    z
      .any()
      .meta({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
  ),
  FirewallPolicyResponse: z.intersection(
    FirewallPolicyResponseSchema,
    z
      .any()
      .meta({
        description:
          'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
      }),
  ),
})

export type CreateFirewallPolicyResponse = z.infer<typeof CreateFirewallPolicyResponseSchema>

export const PrioritySchema = z.int().min(1).max(65535)

export type Priority = z.infer<typeof PrioritySchema>

export const StatelessRuleGroupReferenceSchema = z
  .object({
    ResourceArn: z.intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the stateless rule group.' }),
    ),
    Priority: z.intersection(
      PrioritySchema,
      z
        .any()
        .meta({
          description:
            'An integer setting that indicates the order in which to run the stateless rule groups in a single <a>FirewallPolicy</a>. Network Firewall applies each stateless rule group to a packet starting with the group that has the lowest priority setting. You must ensure that the priority settings are unique within each policy.',
        }),
    ),
  })
  .meta({
    description:
      'Identifier for a single stateless rule group, used in a firewall policy to refer to the rule group. ',
  })

export type StatelessRuleGroupReference = z.infer<typeof StatelessRuleGroupReferenceSchema>

export const StatelessRuleGroupReferencesSchema = z.array(StatelessRuleGroupReferenceSchema)

export type StatelessRuleGroupReferences = z.infer<typeof StatelessRuleGroupReferencesSchema>

export const StatelessActionsSchema = z.array(CollectionMemberStringSchema)

export type StatelessActions = z.infer<typeof StatelessActionsSchema>

export const ActionNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]+$/)
  .min(1)
  .max(128)

export type ActionName = z.infer<typeof ActionNameSchema>

export const DimensionValueSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_ ]+$/)
  .min(1)
  .max(128)

export type DimensionValue = z.infer<typeof DimensionValueSchema>

export const DimensionSchema = z
  .object({
    Value: z.intersection(
      DimensionValueSchema,
      z.any().meta({ description: 'The value to use in the custom metric dimension.' }),
    ),
  })
  .meta({
    description:
      '<p>The value to use in an Amazon CloudWatch custom metric dimension. This is used in the <code>PublishMetrics</code> <a>CustomAction</a>. A CloudWatch custom metric dimension is a name/value pair that\'s part of the identity of a metric. </p> <p>Network Firewall sets the dimension name to <code>CustomAction</code> and you provide the dimension value. </p> <p>For more information about CloudWatch custom metric dimensions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#usingDimensions">Publishing Custom Metrics</a> in the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
  })

export type Dimension = z.infer<typeof DimensionSchema>

export const DimensionsSchema = z.array(DimensionSchema).length(1)

export type Dimensions = z.infer<typeof DimensionsSchema>

export const PublishMetricActionSchema = z
  .object({ Dimensions: z.intersection(DimensionsSchema, z.any().meta({ description: '<p/>' })) })
  .meta({
    description:
      'Stateless inspection criteria that publishes the specified metrics to Amazon CloudWatch for the matching packet. This setting defines a CloudWatch dimension value to be published.',
  })

export type PublishMetricAction = z.infer<typeof PublishMetricActionSchema>

export const ActionDefinitionSchema = z
  .object({
    PublishMetricAction: z
      .intersection(
        PublishMetricActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Stateless inspection criteria that publishes the specified metrics to Amazon CloudWatch for the matching packet. This setting defines a CloudWatch dimension value to be published.</p> <p>You can pair this custom action with any of the standard stateless rule actions. For example, you could pair this in a rule action with the standard action that forwards the packet for stateful inspection. Then, when a packet matches the rule, Network Firewall publishes metrics for the packet and forwards it. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A custom action to use in stateless rule actions settings. This is used in <a>CustomAction</a>.',
  })

export type ActionDefinition = z.infer<typeof ActionDefinitionSchema>

export const CustomActionSchema = z
  .object({
    ActionName: z.intersection(
      ActionNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the custom action. You can't change the name of a custom action after you create it.",
        }),
    ),
    ActionDefinition: z.intersection(
      ActionDefinitionSchema,
      z.any().meta({ description: 'The custom action associated with the action name.' }),
    ),
  })
  .meta({
    description:
      "<p>An optional, non-standard action to use for stateless packet handling. You can define this in addition to the standard action that you must specify. </p> <p>You define and name the custom actions that you want to be able to use, and then you reference them by name in your actions settings. </p> <p>You can use custom actions in the following places: </p> <ul> <li> <p>In a rule group's <a>StatelessRulesAndCustomActions</a> specification. The custom actions are available for use by name inside the <code>StatelessRulesAndCustomActions</code> where you define them. You can use them for your stateless rule actions to specify what to do with a packet that matches the rule's match attributes. </p> </li> <li> <p>In a <a>FirewallPolicy</a> specification, in <code>StatelessCustomActions</code>. The custom actions are available for use inside the policy where you define them. You can use them for the policy's default stateless actions settings to specify what to do with packets that don't match any of the policy's stateless rules. </p> </li> </ul>",
  })

export type CustomAction = z.infer<typeof CustomActionSchema>

export const CustomActionsSchema = z.array(CustomActionSchema)

export type CustomActions = z.infer<typeof CustomActionsSchema>

export const OverrideActionSchema = z.literal('DROP_TO_ALERT')

export type OverrideAction = z.infer<typeof OverrideActionSchema>

export const StatefulRuleGroupOverrideSchema = z
  .object({
    Action: z
      .intersection(
        OverrideActionSchema,
        z
          .any()
          .meta({
            description:
              'The action that changes the rule group from <code>DROP</code> to <code>ALERT</code>. This only applies to managed rule groups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The setting that allows the policy owner to change the behavior of the rule group within a policy. ',
  })

export type StatefulRuleGroupOverride = z.infer<typeof StatefulRuleGroupOverrideSchema>

export const StatefulRuleGroupReferenceSchema = z
  .object({
    ResourceArn: z.intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the stateful rule group.' }),
    ),
    Priority: z
      .intersection(
        PrioritySchema,
        z
          .any()
          .meta({
            description:
              "<p>An integer setting that indicates the order in which to run the stateful rule groups in a single <a>FirewallPolicy</a>. This setting only applies to firewall policies that specify the <code>STRICT_ORDER</code> rule order in the stateful engine options settings.</p> <p>Network Firewall evalutes each stateful rule group against a packet starting with the group that has the lowest priority setting. You must ensure that the priority settings are unique within each policy.</p> <p>You can change the priority settings of your rule groups at any time. To make it easier to insert rule groups later, number them so there's a wide range in between, for example use 100, 200, and so on. </p>",
          }),
      )
      .exactOptional(),
    Override: z
      .intersection(
        StatefulRuleGroupOverrideSchema,
        z
          .any()
          .meta({
            description:
              'The action that allows the policy owner to override the behavior of the rule group within a policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Identifier for a single stateful rule group, used in a firewall policy to refer to a rule group. ',
  })

export type StatefulRuleGroupReference = z.infer<typeof StatefulRuleGroupReferenceSchema>

export const StatefulRuleGroupReferencesSchema = z.array(StatefulRuleGroupReferenceSchema)

export type StatefulRuleGroupReferences = z.infer<typeof StatefulRuleGroupReferencesSchema>

export const StatefulActionsSchema = z.array(CollectionMemberStringSchema)

export type StatefulActions = z.infer<typeof StatefulActionsSchema>

export const RuleOrderSchema = z.enum(['DEFAULT_ACTION_ORDER', 'STRICT_ORDER'])

export type RuleOrder = z.infer<typeof RuleOrderSchema>

export const StreamExceptionPolicySchema = z.enum(['DROP', 'CONTINUE'])

export type StreamExceptionPolicy = z.infer<typeof StreamExceptionPolicySchema>

export const StatefulEngineOptionsSchema = z
  .object({
    RuleOrder: z
      .intersection(
        RuleOrderSchema,
        z
          .any()
          .meta({
            description:
              'Indicates how to manage the order of stateful rule evaluation for the policy. <code>DEFAULT_ACTION_ORDER</code> is the default behavior. Stateful rules are provided to the rule engine as Suricata compatible strings, and Suricata evaluates them based on certain settings. For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html">Evaluation order for stateful rules</a> in the <i>Network Firewall Developer Guide</i>. ',
          }),
      )
      .exactOptional(),
    StreamExceptionPolicy: z
      .intersection(
        StreamExceptionPolicySchema,
        z
          .any()
          .meta({
            description:
              "<p>Configures how Network Firewall processes traffic when a network connection breaks midstream. Network connections can break due to disruptions in external networks or within the firewall itself.</p> <ul> <li> <p> <code>DROP</code> - Network Firewall fails closed and drops all subsequent traffic going to the firewall. This is the default behavior.</p> </li> <li> <p> <code>CONTINUE</code> - Network Firewall continues to apply rules to the subsequent traffic without context from traffic before the break. This impacts the behavior of rules that depend on this context. For example, if you have a stateful rule to <code>drop http</code> traffic, Network Firewall won't match the traffic for this rule because the service won't have the context from session initialization defining the application layer protocol as HTTP. However, this behavior is rule dependent—a TCP-layer rule using a <code>flow:stateless</code> rule would still match, as would the <code>aws:drop_strict</code> default action.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration settings for the handling of the stateful rule groups in a firewall policy. ',
  })

export type StatefulEngineOptions = z.infer<typeof StatefulEngineOptionsSchema>

export const FirewallPolicySchema = z
  .object({
    StatelessRuleGroupReferences: z
      .intersection(
        StatelessRuleGroupReferencesSchema,
        z
          .any()
          .meta({
            description:
              'References to the stateless rule groups that are used in the policy. These define the matching criteria in stateless rules. ',
          }),
      )
      .exactOptional(),
    StatelessDefaultActions: z.intersection(
      StatelessActionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The actions to take on a packet if it doesn\'t match any of the stateless rules in the policy. If you want non-matching packets to be forwarded for stateful inspection, specify <code>aws:forward_to_sfe</code>. </p> <p>You must specify one of the standard actions: <code>aws:pass</code>, <code>aws:drop</code>, or <code>aws:forward_to_sfe</code>. In addition, you can specify custom actions that are compatible with your standard section choice.</p> <p>For example, you could specify <code>["aws:pass"]</code> or you could specify <code>["aws:pass", “customActionName”]</code>. For information about compatibility, see the custom action descriptions under <a>CustomAction</a>.</p>',
        }),
    ),
    StatelessFragmentDefaultActions: z.intersection(
      StatelessActionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The actions to take on a fragmented UDP packet if it doesn\'t match any of the stateless rules in the policy. Network Firewall only manages UDP packet fragments and silently drops packet fragments for other protocols. If you want non-matching fragmented UDP packets to be forwarded for stateful inspection, specify <code>aws:forward_to_sfe</code>. </p> <p>You must specify one of the standard actions: <code>aws:pass</code>, <code>aws:drop</code>, or <code>aws:forward_to_sfe</code>. In addition, you can specify custom actions that are compatible with your standard section choice.</p> <p>For example, you could specify <code>["aws:pass"]</code> or you could specify <code>["aws:pass", “customActionName”]</code>. For information about compatibility, see the custom action descriptions under <a>CustomAction</a>.</p>',
        }),
    ),
    StatelessCustomActions: z
      .intersection(
        CustomActionsSchema,
        z
          .any()
          .meta({
            description:
              "The custom action definitions that are available for use in the firewall policy's <code>StatelessDefaultActions</code> setting. You name each custom action that you define, and then you can use it by name in your default actions specifications.",
          }),
      )
      .exactOptional(),
    StatefulRuleGroupReferences: z
      .intersection(
        StatefulRuleGroupReferencesSchema,
        z
          .any()
          .meta({
            description:
              'References to the stateful rule groups that are used in the policy. These define the inspection criteria in stateful rules. ',
          }),
      )
      .exactOptional(),
    StatefulDefaultActions: z
      .intersection(
        StatefulActionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default actions to take on a packet that doesn\'t match any stateful rules. The stateful default action is optional, and is only valid when using the strict rule order.</p> <p>Valid values of the stateful default action:</p> <ul> <li> <p>aws:drop_strict</p> </li> <li> <p>aws:drop_established</p> </li> <li> <p>aws:alert_strict</p> </li> <li> <p>aws:alert_established</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html#suricata-strict-rule-evaluation-order.html">Strict evaluation order</a> in the <i>Network Firewall Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    StatefulEngineOptions: z
      .intersection(
        StatefulEngineOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Additional options governing how Network Firewall handles stateful rules. The stateful rule groups that you use in your policy must have stateful rule options settings that are compatible with these settings.',
          }),
      )
      .exactOptional(),
    TLSInspectionConfigurationArn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the TLS inspection configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The firewall policy defines the behavior of a firewall using a collection of stateless and stateful rule groups and other settings. You can use one firewall policy for multiple firewalls. </p> <p>This, along with <a>FirewallPolicyResponse</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>.</p>',
  })

export type FirewallPolicy = z.infer<typeof FirewallPolicySchema>

export const CreateFirewallPolicyRequestSchema = z.object({
  FirewallPolicyName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.",
      }),
  ),
  FirewallPolicy: z.intersection(
    FirewallPolicySchema,
    z
      .any()
      .meta({ description: 'The rule groups and policy actions to use in the firewall policy.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the firewall policy.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The key:value pairs to associate with the resource.' }),
    )
    .exactOptional(),
  DryRun: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
        }),
    )
    .exactOptional(),
  EncryptionConfiguration: z
    .intersection(
      EncryptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains settings for encryption of your firewall policy resources.',
        }),
    )
    .exactOptional(),
})

export type CreateFirewallPolicyRequest = z.infer<typeof CreateFirewallPolicyRequestSchema>

export const RuleGroupTypeSchema = z.enum(['STATELESS', 'STATEFUL'])

export type RuleGroupType = z.infer<typeof RuleGroupTypeSchema>

export const SourceMetadataSchema = z
  .object({
    SourceArn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the rule group that your own rule group is copied from.',
          }),
      )
      .exactOptional(),
    SourceUpdateToken: z
      .intersection(
        UpdateTokenSchema,
        z
          .any()
          .meta({
            description:
              'The update token of the Amazon Web Services managed rule group that your own rule group is copied from. To determine the update token for the managed rule group, call <a href="https://docs.aws.amazon.com/network-firewall/latest/APIReference/API_DescribeRuleGroup.html#networkfirewall-DescribeRuleGroup-response-UpdateToken">DescribeRuleGroup</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'High-level information about the managed rule group that your own rule group is copied from. You can use the the metadata to track version updates made to the originating rule group. You can retrieve all objects for a rule group by calling <a href="https://docs.aws.amazon.com/network-firewall/latest/APIReference/API_DescribeRuleGroup.html">DescribeRuleGroup</a>.',
  })

export type SourceMetadata = z.infer<typeof SourceMetadataSchema>

export const RuleGroupResponseSchema = z
  .object({
    RuleGroupArn: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Amazon Resource Name (ARN) of the rule group.</p> <note> <p>If this response is for a create request that had <code>DryRun</code> set to <code>TRUE</code>, then this ARN is a placeholder that isn't attached to a valid resource.</p> </note>",
        }),
    ),
    RuleGroupName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the rule group. You can't change the name of a rule group after you create it.",
        }),
    ),
    RuleGroupId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The unique identifier for the rule group. ' }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the rule group. ' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        RuleGroupTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. ',
          }),
      )
      .exactOptional(),
    Capacity: z
      .intersection(
        RuleCapacitySchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum operating resources that this rule group can use. Rule group capacity is fixed at creation. When you update a rule group, you are limited to this capacity. When you reference a rule group from a firewall policy, Network Firewall reserves this capacity for the rule group. </p> <p>You can retrieve the capacity that would be required for a rule group before you create the rule group by calling <a>CreateRuleGroup</a> with <code>DryRun</code> set to <code>TRUE</code>. </p>',
          }),
      )
      .exactOptional(),
    RuleGroupStatus: z
      .intersection(
        ResourceStatusSchema,
        z
          .any()
          .meta({ description: 'Detailed information about the current status of a rule group. ' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The key:value pairs to associate with the resource.' }),
      )
      .exactOptional(),
    ConsumedCapacity: z
      .intersection(
        RuleCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The number of capacity units currently consumed by the rule group rules. ',
          }),
      )
      .exactOptional(),
    NumberOfAssociations: z
      .intersection(
        NumberOfAssociationsSchema,
        z.any().meta({ description: 'The number of firewall policies that use this rule group.' }),
      )
      .exactOptional(),
    EncryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your rule group.',
          }),
      )
      .exactOptional(),
    SourceMetadata: z
      .intersection(
        SourceMetadataSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains metadata about the rule group that your own rule group is copied from. You can use the metadata to track the version updates made to the originating rule group.',
          }),
      )
      .exactOptional(),
    SnsTopic: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon resource name (ARN) of the Amazon Simple Notification Service SNS topic that\'s used to record changes to the managed rule group. You can subscribe to the SNS topic to receive notifications when the managed rule group is modified, such as for new versions and for version expiration. For more information, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/welcome.html">Amazon Simple Notification Service Developer Guide.</a>.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        LastUpdateTimeSchema,
        z.any().meta({ description: 'The last time that the rule group was changed.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
  })

export type RuleGroupResponse = z.infer<typeof RuleGroupResponseSchema>

export const CreateRuleGroupResponseSchema = z.object({
  UpdateToken: z.intersection(
    UpdateTokenSchema,
    z
      .any()
      .meta({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
  ),
  RuleGroupResponse: z.intersection(
    RuleGroupResponseSchema,
    z
      .any()
      .meta({
        description:
          'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
      }),
  ),
})

export type CreateRuleGroupResponse = z.infer<typeof CreateRuleGroupResponseSchema>

export const VariableDefinitionSchema = z.string().regex(/^.*$/).min(1)

export type VariableDefinition = z.infer<typeof VariableDefinitionSchema>

export const VariableDefinitionListSchema = z.array(VariableDefinitionSchema)

export type VariableDefinitionList = z.infer<typeof VariableDefinitionListSchema>

export const IPSetSchema = z
  .object({
    Definition: z.intersection(
      VariableDefinitionListSchema,
      z
        .any()
        .meta({ description: 'The list of IP addresses and address ranges, in CIDR notation. ' }),
    ),
  })
  .meta({
    description:
      'A list of IP addresses and address ranges, in CIDR notation. This is part of a <a>RuleVariables</a>. ',
  })

export type IPSet = z.infer<typeof IPSetSchema>

export const IPSetsSchema = z.record(z.string(), IPSetSchema)

export type IPSets = z.infer<typeof IPSetsSchema>

export const PortSetSchema = z
  .object({
    Definition: z
      .intersection(
        VariableDefinitionListSchema,
        z.any().meta({ description: 'The set of port ranges. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A set of port ranges for use in the rules in a rule group. ' })

export type PortSet = z.infer<typeof PortSetSchema>

export const PortSetsSchema = z.record(z.string(), PortSetSchema)

export type PortSets = z.infer<typeof PortSetsSchema>

export const RuleVariablesSchema = z
  .object({
    IPSets: z
      .intersection(
        IPSetsSchema,
        z
          .any()
          .meta({ description: 'A list of IP addresses and address ranges, in CIDR notation. ' }),
      )
      .exactOptional(),
    PortSets: z
      .intersection(PortSetsSchema, z.any().meta({ description: 'A list of port ranges. ' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Settings that are available for use in the rules in the <a>RuleGroup</a> where this is defined. ',
  })

export type RuleVariables = z.infer<typeof RuleVariablesSchema>

export const IPSetReferenceSchema = z
  .object({
    ReferenceArn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource that you are referencing in your rule group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Configures one or more IP set references for a Suricata-compatible rule group. This is used in <a>CreateRuleGroup</a> or <a>UpdateRuleGroup</a>. An IP set reference is a rule variable that references resources that you create and manage in another Amazon Web Services service, such as an Amazon VPC prefix list. Network Firewall IP set references enable you to dynamically update the contents of your rules. When you create, update, or delete the resource you are referencing in your rule, Network Firewall automatically updates the rule\'s content with the changes. For more information about IP set references in Network Firewall, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/rule-groups-ip-set-references">Using IP set references</a> in the <i>Network Firewall Developer Guide</i>.</p> <p> Network Firewall currently supports <a href="https://docs.aws.amazon.com/vpc/latest/userguide/managed-prefix-lists.html">Amazon VPC prefix lists</a> and <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/rule-groups-ip-set-references.html#rule-groups-referencing-resource-groups">resource groups</a> in IP set references. </p>',
  })

export type IPSetReference = z.infer<typeof IPSetReferenceSchema>

export const IPSetReferenceMapSchema = z.record(z.string(), IPSetReferenceSchema)

export type IPSetReferenceMap = z.infer<typeof IPSetReferenceMapSchema>

export const ReferenceSetsSchema = z
  .object({
    IPSetReferences: z
      .intersection(
        IPSetReferenceMapSchema,
        z.any().meta({ description: 'The list of IP set references.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a set of IP set references.' })

export type ReferenceSets = z.infer<typeof ReferenceSetsSchema>

export const RulesStringSchema = z.string().min(0).max(2000000)

export type RulesString = z.infer<typeof RulesStringSchema>

export const RuleTargetsSchema = z.array(CollectionMemberStringSchema)

export type RuleTargets = z.infer<typeof RuleTargetsSchema>

export const TargetTypeSchema = z.enum(['TLS_SNI', 'HTTP_HOST'])

export type TargetType = z.infer<typeof TargetTypeSchema>

export const TargetTypesSchema = z.array(TargetTypeSchema)

export type TargetTypes = z.infer<typeof TargetTypesSchema>

export const GeneratedRulesTypeSchema = z.enum(['ALLOWLIST', 'DENYLIST'])

export type GeneratedRulesType = z.infer<typeof GeneratedRulesTypeSchema>

export const RulesSourceListSchema = z
  .object({
    Targets: z.intersection(
      RuleTargetsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The domains that you want to inspect for in your traffic flows. Valid domain specifications are the following:</p> <ul> <li> <p>Explicit names. For example, <code>abc.example.com</code> matches only the domain <code>abc.example.com</code>.</p> </li> <li> <p>Names that use a domain wildcard, which you indicate with an initial '<code>.</code>'. For example,<code>.example.com</code> matches <code>example.com</code> and matches all subdomains of <code>example.com</code>, such as <code>abc.example.com</code> and <code>www.example.com</code>. </p> </li> </ul>",
        }),
    ),
    TargetTypes: z.intersection(
      TargetTypesSchema,
      z
        .any()
        .meta({
          description:
            'The protocols you want to inspect. Specify <code>TLS_SNI</code> for <code>HTTPS</code>. Specify <code>HTTP_HOST</code> for <code>HTTP</code>. You can specify either or both. ',
        }),
    ),
    GeneratedRulesType: z.intersection(
      GeneratedRulesTypeSchema,
      z
        .any()
        .meta({
          description:
            'Whether you want to allow or deny access to the domains in your target list.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Stateful inspection criteria for a domain list rule group. </p> <p>For HTTPS traffic, domain filtering is SNI-based. It uses the server name indicator extension of the TLS handshake.</p> <p>By default, Network Firewall domain list inspection only includes traffic coming from the VPC where you deploy the firewall. To inspect traffic from IP addresses outside of the deployment VPC, you set the <code>HOME_NET</code> rule variable to include the CIDR range of the deployment VPC plus the other CIDR ranges. For more information, see <a>RuleVariables</a> in this guide and <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/stateful-rule-groups-domain-names.html">Stateful domain list rule groups in Network Firewall</a> in the <i>Network Firewall Developer Guide</i>.</p>',
  })

export type RulesSourceList = z.infer<typeof RulesSourceListSchema>

export const StatefulActionSchema = z.enum(['PASS', 'DROP', 'ALERT', 'REJECT'])

export type StatefulAction = z.infer<typeof StatefulActionSchema>

export const StatefulRuleProtocolSchema = z.enum([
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

export type StatefulRuleProtocol = z.infer<typeof StatefulRuleProtocolSchema>

export const SourceSchema = z.string().regex(/^.*$/).min(1).max(1024)

export type Source = z.infer<typeof SourceSchema>

export const PortSchema = z.string().regex(/^.*$/).min(1).max(1024)

export type Port = z.infer<typeof PortSchema>

export const StatefulRuleDirectionSchema = z.enum(['FORWARD', 'ANY'])

export type StatefulRuleDirection = z.infer<typeof StatefulRuleDirectionSchema>

export const DestinationSchema = z.string().regex(/^.*$/).min(1).max(1024)

export type Destination = z.infer<typeof DestinationSchema>

export const HeaderSchema = z
  .object({
    Protocol: z.intersection(
      StatefulRuleProtocolSchema,
      z
        .any()
        .meta({
          description:
            'The protocol to inspect for. To specify all, you can use <code>IP</code>, because all traffic on Amazon Web Services and on the internet is IP.',
        }),
    ),
    Source: z.intersection(
      SourceSchema,
      z
        .any()
        .meta({
          description:
            '<p>The source IP address or address range to inspect for, in CIDR notation. To match with any address, specify <code>ANY</code>. </p> <p>Specify an IP address or a block of IP addresses in Classless Inter-Domain Routing (CIDR) notation. Network Firewall supports all address ranges for IPv4 and IPv6. </p> <p>Examples: </p> <ul> <li> <p>To configure Network Firewall to inspect for the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p>',
        }),
    ),
    SourcePort: z.intersection(
      PortSchema,
      z
        .any()
        .meta({
          description:
            'The source port to inspect for. You can specify an individual port, for example <code>1994</code> and you can specify a port range, for example <code>1990:1994</code>. To match with any port, specify <code>ANY</code>. ',
        }),
    ),
    Direction: z.intersection(
      StatefulRuleDirectionSchema,
      z
        .any()
        .meta({
          description:
            'The direction of traffic flow to inspect. If set to <code>ANY</code>, the inspection matches bidirectional traffic, both from the source to the destination and from the destination to the source. If set to <code>FORWARD</code>, the inspection only matches traffic going from the source to the destination. ',
        }),
    ),
    Destination: z.intersection(
      DestinationSchema,
      z
        .any()
        .meta({
          description:
            '<p>The destination IP address or address range to inspect for, in CIDR notation. To match with any address, specify <code>ANY</code>. </p> <p>Specify an IP address or a block of IP addresses in Classless Inter-Domain Routing (CIDR) notation. Network Firewall supports all address ranges for IPv4 and IPv6. </p> <p>Examples: </p> <ul> <li> <p>To configure Network Firewall to inspect for the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p>',
        }),
    ),
    DestinationPort: z.intersection(
      PortSchema,
      z
        .any()
        .meta({
          description:
            'The destination port to inspect for. You can specify an individual port, for example <code>1994</code> and you can specify a port range, for example <code>1990:1994</code>. To match with any port, specify <code>ANY</code>. ',
        }),
    ),
  })
  .meta({
    description:
      'The basic rule criteria for Network Firewall to use to inspect packet headers in stateful traffic flow inspection. Traffic flows that match the criteria are a match for the corresponding <a>StatefulRule</a>. ',
  })

export type Header = z.infer<typeof HeaderSchema>

export const KeywordSchema = z.string().regex(/.*/).min(1).max(128)

export type Keyword = z.infer<typeof KeywordSchema>

export const SettingSchema = z.string().regex(/.*/).min(1).max(8192)

export type Setting = z.infer<typeof SettingSchema>

export const SettingsSchema = z.array(SettingSchema)

export type Settings = z.infer<typeof SettingsSchema>

export const RuleOptionSchema = z
  .object({
    Keyword: z.intersection(KeywordSchema, z.any().meta({ description: '<p/>' })),
    Settings: z.intersection(SettingsSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  })
  .meta({
    description:
      'Additional settings for a stateful rule. This is part of the <a>StatefulRule</a> configuration.',
  })

export type RuleOption = z.infer<typeof RuleOptionSchema>

export const RuleOptionsSchema = z.array(RuleOptionSchema)

export type RuleOptions = z.infer<typeof RuleOptionsSchema>

export const StatefulRuleSchema = z
  .object({
    Action: z.intersection(
      StatefulActionSchema,
      z
        .any()
        .meta({
          description:
            "<p>Defines what Network Firewall should do with the packets in a traffic flow when the flow matches the stateful rule criteria. For all actions, Network Firewall performs the specified action and discontinues stateful inspection of the traffic flow. </p> <p>The actions for a stateful rule are defined as follows: </p> <ul> <li> <p> <b>PASS</b> - Permits the packets to go to the intended destination.</p> </li> <li> <p> <b>DROP</b> - Blocks the packets from going to the intended destination and sends an alert log message, if alert logging is configured in the <a>Firewall</a> <a>LoggingConfiguration</a>. </p> </li> <li> <p> <b>ALERT</b> - Permits the packets to go to the intended destination and sends an alert log message, if alert logging is configured in the <a>Firewall</a> <a>LoggingConfiguration</a>. </p> <p>You can use this action to test a rule that you intend to use to drop traffic. You can enable the rule with <code>ALERT</code> action, verify in the logs that the rule is filtering as you want, then change the action to <code>DROP</code>.</p> </li> <li> <p> <b>REJECT</b> - Drops TCP traffic that matches the conditions of the stateful rule, and sends a TCP reset packet back to sender of the packet. A TCP reset packet is a packet with no payload and a <code>RST</code> bit contained in the TCP header flags. Also sends an alert log mesage if alert logging is configured in the <a>Firewall</a> <a>LoggingConfiguration</a>.</p> <p> <code>REJECT</code> isn't currently available for use with IMAP and FTP protocols.</p> </li> </ul>",
        }),
    ),
    Header: z.intersection(
      HeaderSchema,
      z
        .any()
        .meta({
          description:
            'The stateful inspection criteria for this rule, used to inspect traffic flows. ',
        }),
    ),
    RuleOptions: z.intersection(
      RuleOptionsSchema,
      z
        .any()
        .meta({
          description:
            'Additional options for the rule. These are the Suricata <code>RuleOptions</code> settings.',
        }),
    ),
  })
  .meta({
    description:
      'A single Suricata rules specification, for use in a stateful rule group. Use this option to specify a simple Suricata rule with protocol, source and destination, ports, direction, and rule options. For information about the Suricata <code>Rules</code> format, see <a href="https://suricata.readthedocs.iorules/intro.html#">Rules Format</a>. ',
  })

export type StatefulRule = z.infer<typeof StatefulRuleSchema>

export const StatefulRulesSchema = z.array(StatefulRuleSchema)

export type StatefulRules = z.infer<typeof StatefulRulesSchema>

export const AddressDefinitionSchema = z
  .string()
  .regex(/^([a-fA-F\d:\.]+($|\/\d{1,3}))$/)
  .min(1)
  .max(255)

export type AddressDefinition = z.infer<typeof AddressDefinitionSchema>

export const AddressSchema = z
  .object({
    AddressDefinition: z.intersection(
      AddressDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify an IP address or a block of IP addresses in Classless Inter-Domain Routing (CIDR) notation. Network Firewall supports all address ranges for IPv4 and IPv6. </p> <p>Examples: </p> <ul> <li> <p>To configure Network Firewall to inspect for the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure Network Firewall to inspect for IP addresses from 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p>',
        }),
    ),
  })
  .meta({
    description:
      'A single IP address specification. This is used in the <a>MatchAttributes</a> source and destination specifications.',
  })

export type Address = z.infer<typeof AddressSchema>

export const AddressesSchema = z.array(AddressSchema)

export type Addresses = z.infer<typeof AddressesSchema>

export const PortRangeBoundSchema = z.int().min(0).max(65535)

export type PortRangeBound = z.infer<typeof PortRangeBoundSchema>

export const PortRangeSchema = z
  .object({
    FromPort: z.intersection(
      PortRangeBoundSchema,
      z
        .any()
        .meta({
          description:
            'The lower limit of the port range. This must be less than or equal to the <code>ToPort</code> specification. ',
        }),
    ),
    ToPort: z.intersection(
      PortRangeBoundSchema,
      z
        .any()
        .meta({
          description:
            'The upper limit of the port range. This must be greater than or equal to the <code>FromPort</code> specification. ',
        }),
    ),
  })
  .meta({
    description:
      'A single port range specification. This is used for source and destination port ranges in the stateless rule <a>MatchAttributes</a>, <code>SourcePorts</code>, and <code>DestinationPorts</code> settings. ',
  })

export type PortRange = z.infer<typeof PortRangeSchema>

export const PortRangesSchema = z.array(PortRangeSchema)

export type PortRanges = z.infer<typeof PortRangesSchema>

export const ProtocolNumberSchema = z.int().min(0).max(255)

export type ProtocolNumber = z.infer<typeof ProtocolNumberSchema>

export const ProtocolNumbersSchema = z.array(ProtocolNumberSchema)

export type ProtocolNumbers = z.infer<typeof ProtocolNumbersSchema>

export const TCPFlagSchema = z.enum(['FIN', 'SYN', 'RST', 'PSH', 'ACK', 'URG', 'ECE', 'CWR'])

export type TCPFlag = z.infer<typeof TCPFlagSchema>

export const FlagsSchema = z.array(TCPFlagSchema)

export type Flags = z.infer<typeof FlagsSchema>

export const TCPFlagFieldSchema = z
  .object({
    Flags: z.intersection(
      FlagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Used in conjunction with the <code>Masks</code> setting to define the flags that must be set and flags that must not be set in order for the packet to match. This setting can only specify values that are also specified in the <code>Masks</code> setting.</p> <p>For the flags that are specified in the masks setting, the following must be true for the packet to match: </p> <ul> <li> <p>The ones that are set in this flags setting must be set in the packet. </p> </li> <li> <p>The ones that are not set in this flags setting must also not be set in the packet. </p> </li> </ul>',
        }),
    ),
    Masks: z
      .intersection(
        FlagsSchema,
        z
          .any()
          .meta({
            description:
              'The set of flags to consider in the inspection. To inspect all flags in the valid values list, leave this with no setting.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'TCP flags and masks to inspect packets for, used in stateless rules <a>MatchAttributes</a> settings.',
  })

export type TCPFlagField = z.infer<typeof TCPFlagFieldSchema>

export const TCPFlagsSchema = z.array(TCPFlagFieldSchema)

export type TCPFlags = z.infer<typeof TCPFlagsSchema>

export const MatchAttributesSchema = z
  .object({
    Sources: z
      .intersection(
        AddressesSchema,
        z
          .any()
          .meta({
            description:
              'The source IP addresses and address ranges to inspect for, in CIDR notation. If not specified, this matches with any source address. ',
          }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        AddressesSchema,
        z
          .any()
          .meta({
            description:
              'The destination IP addresses and address ranges to inspect for, in CIDR notation. If not specified, this matches with any destination address. ',
          }),
      )
      .exactOptional(),
    SourcePorts: z
      .intersection(
        PortRangesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The source ports to inspect for. If not specified, this matches with any source port. This setting is only used for protocols 6 (TCP) and 17 (UDP). </p> <p>You can specify individual ports, for example <code>1994</code> and you can specify port ranges, for example <code>1990:1994</code>. </p>',
          }),
      )
      .exactOptional(),
    DestinationPorts: z
      .intersection(
        PortRangesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The destination ports to inspect for. If not specified, this matches with any destination port. This setting is only used for protocols 6 (TCP) and 17 (UDP). </p> <p>You can specify individual ports, for example <code>1994</code> and you can specify port ranges, for example <code>1990:1994</code>. </p>',
          }),
      )
      .exactOptional(),
    Protocols: z
      .intersection(
        ProtocolNumbersSchema,
        z
          .any()
          .meta({
            description:
              "The protocols to inspect for, specified using each protocol's assigned internet protocol number (IANA). If not specified, this matches with any protocol. ",
          }),
      )
      .exactOptional(),
    TCPFlags: z
      .intersection(
        TCPFlagsSchema,
        z
          .any()
          .meta({
            description:
              'The TCP flags and masks to inspect for. If not specified, this matches with any settings. This setting is only used for protocol 6 (TCP).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Criteria for Network Firewall to use to inspect an individual packet in stateless rule inspection. Each match attributes set can include one or more items such as IP address, CIDR range, port number, protocol, and TCP flags. ',
  })

export type MatchAttributes = z.infer<typeof MatchAttributesSchema>

export const RuleDefinitionSchema = z
  .object({
    MatchAttributes: z.intersection(
      MatchAttributesSchema,
      z
        .any()
        .meta({
          description:
            'Criteria for Network Firewall to use to inspect an individual packet in stateless rule inspection. Each match attributes set can include one or more items such as IP address, CIDR range, port number, protocol, and TCP flags. ',
        }),
    ),
    Actions: z.intersection(
      StatelessActionsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The actions to take on a packet that matches one of the stateless rule definition's match attributes. You must specify a standard action and you can add custom actions. </p> <note> <p>Network Firewall only forwards a packet for stateful rule inspection if you specify <code>aws:forward_to_sfe</code> for a rule that the packet matches, or if the packet doesn't match any stateless rule and you specify <code>aws:forward_to_sfe</code> for the <code>StatelessDefaultActions</code> setting for the <a>FirewallPolicy</a>.</p> </note> <p>For every rule, you must specify exactly one of the following standard actions. </p> <ul> <li> <p> <b>aws:pass</b> - Discontinues all inspection of the packet and permits it to go to its intended destination.</p> </li> <li> <p> <b>aws:drop</b> - Discontinues all inspection of the packet and blocks it from going to its intended destination.</p> </li> <li> <p> <b>aws:forward_to_sfe</b> - Discontinues stateless inspection of the packet and forwards it to the stateful rule engine for inspection. </p> </li> </ul> <p>Additionally, you can specify a custom action. To do this, you define a custom action by name and type, then provide the name you've assigned to the action in this <code>Actions</code> setting. For information about the options, see <a>CustomAction</a>. </p> <p>To provide more than one action in this setting, separate the settings with a comma. For example, if you have a custom <code>PublishMetrics</code> action that you've named <code>MyMetricsAction</code>, then you could specify the standard action <code>aws:pass</code> and the custom action with <code>[“aws:pass”, “MyMetricsAction”]</code>. </p>",
        }),
    ),
  })
  .meta({
    description:
      "The inspection criteria and action for a single stateless rule. Network Firewall inspects each packet for the specified matching criteria. When a packet matches the criteria, Network Firewall performs the rule's actions on the packet.",
  })

export type RuleDefinition = z.infer<typeof RuleDefinitionSchema>

export const StatelessRuleSchema = z
  .object({
    RuleDefinition: z.intersection(
      RuleDefinitionSchema,
      z
        .any()
        .meta({
          description:
            'Defines the stateless 5-tuple packet inspection criteria and the action to take on a packet that matches the criteria. ',
        }),
    ),
    Priority: z.intersection(
      PrioritySchema,
      z
        .any()
        .meta({
          description:
            "<p>Indicates the order in which to run this rule relative to all of the rules that are defined for a stateless rule group. Network Firewall evaluates the rules in a rule group starting with the lowest priority setting. You must ensure that the priority settings are unique for the rule group. </p> <p>Each stateless rule group uses exactly one <code>StatelessRulesAndCustomActions</code> object, and each <code>StatelessRulesAndCustomActions</code> contains exactly one <code>StatelessRules</code> object. To ensure unique priority settings for your rule groups, set unique priorities for the stateless rules that you define inside any single <code>StatelessRules</code> object.</p> <p>You can change the priority settings of your rules at any time. To make it easier to insert rules later, number them so there's a wide range in between, for example use 100, 200, and so on. </p>",
        }),
    ),
  })
  .meta({
    description: 'A single stateless rule. This is used in <a>StatelessRulesAndCustomActions</a>.',
  })

export type StatelessRule = z.infer<typeof StatelessRuleSchema>

export const StatelessRulesSchema = z.array(StatelessRuleSchema)

export type StatelessRules = z.infer<typeof StatelessRulesSchema>

export const StatelessRulesAndCustomActionsSchema = z
  .object({
    StatelessRules: z.intersection(
      StatelessRulesSchema,
      z
        .any()
        .meta({
          description: 'Defines the set of stateless rules for use in a stateless rule group. ',
        }),
    ),
    CustomActions: z
      .intersection(
        CustomActionsSchema,
        z
          .any()
          .meta({
            description:
              'Defines an array of individual custom action definitions that are available for use by the stateless rules in this <code>StatelessRulesAndCustomActions</code> specification. You name each custom action that you define, and then you can use it by name in your <a>StatelessRule</a> <a>RuleDefinition</a> <code>Actions</code> specification.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Stateless inspection criteria. Each stateless rule group uses exactly one of these data types to define its stateless rules. ',
  })

export type StatelessRulesAndCustomActions = z.infer<typeof StatelessRulesAndCustomActionsSchema>

export const RulesSourceSchema = z
  .object({
    RulesString: z
      .intersection(
        RulesStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>Stateful inspection criteria, provided in Suricata compatible intrusion prevention system (IPS) rules. Suricata is an open-source network IPS that includes a standard rule-based language for network traffic inspection.</p> <p>These rules contain the inspection criteria and the action to take for traffic that matches the criteria, so this type of rule group doesn't have a separate action setting.</p>",
          }),
      )
      .exactOptional(),
    RulesSourceList: z
      .intersection(
        RulesSourceListSchema,
        z
          .any()
          .meta({ description: 'Stateful inspection criteria for a domain list rule group. ' }),
      )
      .exactOptional(),
    StatefulRules: z
      .intersection(
        StatefulRulesSchema,
        z
          .any()
          .meta({
            description:
              'An array of individual stateful rules inspection criteria to be used together in a stateful rule group. Use this option to specify simple Suricata rules with protocol, source and destination, ports, direction, and rule options. For information about the Suricata <code>Rules</code> format, see <a href="https://suricata.readthedocs.iorules/intro.html#">Rules Format</a>. ',
          }),
      )
      .exactOptional(),
    StatelessRulesAndCustomActions: z
      .intersection(
        StatelessRulesAndCustomActionsSchema,
        z
          .any()
          .meta({
            description: 'Stateless inspection criteria to be used in a stateless rule group. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The stateless or stateful rules definitions for use in a single rule group. Each rule group requires a single <code>RulesSource</code>. You can use an instance of this for either stateless rules or stateful rules. ',
  })

export type RulesSource = z.infer<typeof RulesSourceSchema>

export const StatefulRuleOptionsSchema = z
  .object({
    RuleOrder: z
      .intersection(
        RuleOrderSchema,
        z
          .any()
          .meta({
            description:
              'Indicates how to manage the order of the rule evaluation for the rule group. <code>DEFAULT_ACTION_ORDER</code> is the default behavior. Stateful rules are provided to the rule engine as Suricata compatible strings, and Suricata evaluates them based on certain settings. For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html">Evaluation order for stateful rules</a> in the <i>Network Firewall Developer Guide</i>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Additional options governing how Network Firewall handles the rule group. You can only use these for stateful rule groups.',
  })

export type StatefulRuleOptions = z.infer<typeof StatefulRuleOptionsSchema>

export const RuleGroupSchema = z
  .object({
    RuleVariables: z
      .intersection(
        RuleVariablesSchema,
        z
          .any()
          .meta({
            description:
              'Settings that are available for use in the rules in the rule group. You can only use these for stateful rule groups. ',
          }),
      )
      .exactOptional(),
    ReferenceSets: z
      .intersection(
        ReferenceSetsSchema,
        z.any().meta({ description: "The list of a rule group's reference sets." }),
      )
      .exactOptional(),
    RulesSource: z.intersection(
      RulesSourceSchema,
      z.any().meta({ description: 'The stateful rules or stateless rules for the rule group. ' }),
    ),
    StatefulRuleOptions: z
      .intersection(
        StatefulRuleOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Additional options governing how Network Firewall handles stateful rules. The policies where you use your stateful rule group must have stateful rule options settings that are compatible with these settings.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The object that defines the rules in a rule group. This, along with <a>RuleGroupResponse</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. </p> <p>Network Firewall uses a rule group to inspect and control network traffic. You define stateless rule groups to inspect individual packets and you define stateful rule groups to inspect packets in the context of their traffic flow. </p> <p>To use a rule group, you include it by reference in an Network Firewall firewall policy, then you use the policy in a firewall. You can reference a rule group from more than one firewall policy, and you can use a firewall policy in more than one firewall. </p>',
  })

export type RuleGroup = z.infer<typeof RuleGroupSchema>

export const CreateRuleGroupRequestSchema = z.object({
  RuleGroupName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "The descriptive name of the rule group. You can't change the name of a rule group after you create it.",
      }),
  ),
  RuleGroup: z
    .intersection(
      RuleGroupSchema,
      z
        .any()
        .meta({
          description:
            '<p>An object that defines the rule group rules. </p> <note> <p>You must provide either this rule group setting or a <code>Rules</code> setting, but not both. </p> </note>',
        }),
    )
    .exactOptional(),
  Rules: z
    .intersection(
      RulesStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A string containing stateful rule group rules specifications in Suricata flat format, with one rule per line. Use this to import your existing Suricata compatible rule groups. </p> <note> <p>You must provide either this rules setting or a populated <code>RuleGroup</code> setting, but not both. </p> </note> <p>You can provide your rule group specification in Suricata flat format through this setting when you create or update your rule group. The call response returns a <a>RuleGroup</a> object that Network Firewall has populated from your string. </p>',
        }),
    )
    .exactOptional(),
  Type: z.intersection(
    RuleGroupTypeSchema,
    z
      .any()
      .meta({
        description:
          'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. ',
      }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the rule group. ' }),
    )
    .exactOptional(),
  Capacity: z.intersection(
    RuleCapacitySchema,
    z
      .any()
      .meta({
        description:
          '<p>The maximum operating resources that this rule group can use. Rule group capacity is fixed at creation. When you update a rule group, you are limited to this capacity. When you reference a rule group from a firewall policy, Network Firewall reserves this capacity for the rule group. </p> <p>You can retrieve the capacity that would be required for a rule group before you create the rule group by calling <a>CreateRuleGroup</a> with <code>DryRun</code> set to <code>TRUE</code>. </p> <note> <p>You can\'t change or exceed this capacity when you update the rule group, so leave room for your rule group to grow. </p> </note> <p> <b>Capacity for a stateless rule group</b> </p> <p>For a stateless rule group, the capacity required is the sum of the capacity requirements of the individual rules that you expect to have in the rule group. </p> <p>To calculate the capacity requirement of a single rule, multiply the capacity requirement values of each of the rule\'s match settings:</p> <ul> <li> <p>A match setting with no criteria specified has a value of 1. </p> </li> <li> <p>A match setting with <code>Any</code> specified has a value of 1. </p> </li> <li> <p>All other match settings have a value equal to the number of elements provided in the setting. For example, a protocol setting ["UDP"] and a source setting ["10.0.0.0/24"] each have a value of 1. A protocol setting ["UDP","TCP"] has a value of 2. A source setting ["10.0.0.0/24","10.0.0.1/24","10.0.0.2/24"] has a value of 3. </p> </li> </ul> <p>A rule with no criteria specified in any of its match settings has a capacity requirement of 1. A rule with protocol setting ["UDP","TCP"], source setting ["10.0.0.0/24","10.0.0.1/24","10.0.0.2/24"], and a single specification or no specification for each of the other match settings has a capacity requirement of 6. </p> <p> <b>Capacity for a stateful rule group</b> </p> <p>For a stateful rule group, the minimum capacity required is the number of individual rules that you expect to have in the rule group. </p>',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The key:value pairs to associate with the resource.' }),
    )
    .exactOptional(),
  DryRun: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
        }),
    )
    .exactOptional(),
  EncryptionConfiguration: z
    .intersection(
      EncryptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains settings for encryption of your rule group resources.',
        }),
    )
    .exactOptional(),
  SourceMetadata: z
    .intersection(
      SourceMetadataSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains metadata about the rule group that your own rule group is copied from. You can use the metadata to keep track of updates made to the originating rule group.',
        }),
    )
    .exactOptional(),
})

export type CreateRuleGroupRequest = z.infer<typeof CreateRuleGroupRequestSchema>

export const StatusReasonSchema = z
  .string()
  .regex(/^[a-zA-Z0-9- ]+$/)
  .min(1)
  .max(256)

export type StatusReason = z.infer<typeof StatusReasonSchema>

export const TlsCertificateDataSchema = z
  .object({
    CertificateArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the certificate.' }),
      )
      .exactOptional(),
    CertificateSerial: z
      .intersection(
        CollectionMemberStringSchema,
        z.any().meta({ description: 'The serial number of the certificate.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CollectionMemberStringSchema,
        z.any().meta({ description: 'The status of the certificate.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StatusReasonSchema,
        z
          .any()
          .meta({
            description:
              'Contains details about the certificate status, including information about certificate errors.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata about an Certificate Manager certificate.' })

export type TlsCertificateData = z.infer<typeof TlsCertificateDataSchema>

export const CertificatesSchema = z.array(TlsCertificateDataSchema)

export type Certificates = z.infer<typeof CertificatesSchema>

export const TLSInspectionConfigurationResponseSchema = z
  .object({
    TLSInspectionConfigurationArn: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the TLS inspection configuration.',
        }),
    ),
    TLSInspectionConfigurationName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
        }),
    ),
    TLSInspectionConfigurationId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the TLS inspection configuration. This ID is returned in the responses to create and list commands. You provide it to operations such as update and delete.',
        }),
    ),
    TLSInspectionConfigurationStatus: z
      .intersection(
        ResourceStatusSchema,
        z
          .any()
          .meta({
            description:
              'Detailed information about the current status of a <a>TLSInspectionConfiguration</a>. You can retrieve this for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a> and providing the TLS inspection configuration name and ARN.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the TLS inspection configuration. ' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The key:value pairs to associate with the resource.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        LastUpdateTimeSchema,
        z
          .any()
          .meta({
            description: 'The last time that the TLS inspection configuration was changed.',
          }),
      )
      .exactOptional(),
    NumberOfAssociations: z
      .intersection(
        NumberOfAssociationsSchema,
        z
          .any()
          .meta({
            description:
              'The number of firewall policies that use this TLS inspection configuration.',
          }),
      )
      .exactOptional(),
    EncryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your TLS inspection configuration.',
          }),
      )
      .exactOptional(),
    Certificates: z
      .intersection(
        CertificatesSchema,
        z
          .any()
          .meta({
            description:
              'A list of the certificates associated with the TLS inspection configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The high-level properties of a TLS inspection configuration. This, along with the <code>TLSInspectionConfiguration</code>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <code>DescribeTLSInspectionConfiguration</code>.',
  })

export type TLSInspectionConfigurationResponse = z.infer<
  typeof TLSInspectionConfigurationResponseSchema
>

export const CreateTLSInspectionConfigurationResponseSchema = z.object({
  UpdateToken: z.intersection(
    UpdateTokenSchema,
    z
      .any()
      .meta({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
  ),
  TLSInspectionConfigurationResponse: z.intersection(
    TLSInspectionConfigurationResponseSchema,
    z
      .any()
      .meta({
        description:
          'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
      }),
  ),
})

export type CreateTLSInspectionConfigurationResponse = z.infer<
  typeof CreateTLSInspectionConfigurationResponseSchema
>

export const ServerCertificateSchema = z
  .object({
    ResourceArn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Certificate Manager SSL/TLS server certificate.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Any Certificate Manager Secure Sockets Layer/Transport Layer Security (SSL/TLS) server certificate that\'s associated with a <a>ServerCertificateConfiguration</a> used in a <a>TLSInspectionConfiguration</a>. You must request or import a SSL/TLS certificate into ACM for each domain Network Firewall needs to decrypt and inspect. Network Firewall uses the SSL/TLS certificates to decrypt specified inbound SSL/TLS traffic going to your firewall. For information about working with certificates in Certificate Manager, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-public.html">Request a public certificate </a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing certificates</a> in the <i>Certificate Manager User Guide</i>.',
  })

export type ServerCertificate = z.infer<typeof ServerCertificateSchema>

export const ServerCertificatesSchema = z.array(ServerCertificateSchema)

export type ServerCertificates = z.infer<typeof ServerCertificatesSchema>

export const ServerCertificateScopeSchema = z
  .object({
    Sources: z
      .intersection(
        AddressesSchema,
        z
          .any()
          .meta({
            description:
              'The source IP addresses and address ranges to decrypt for inspection, in CIDR notation. If not specified, this matches with any source address.',
          }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        AddressesSchema,
        z
          .any()
          .meta({
            description:
              'The destination IP addresses and address ranges to decrypt for inspection, in CIDR notation. If not specified, this matches with any destination address.',
          }),
      )
      .exactOptional(),
    SourcePorts: z
      .intersection(
        PortRangesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The source ports to decrypt for inspection, in Transmission Control Protocol (TCP) format. If not specified, this matches with any source port.</p> <p>You can specify individual ports, for example <code>1994</code>, and you can specify port ranges, such as <code>1990:1994</code>.</p>',
          }),
      )
      .exactOptional(),
    DestinationPorts: z
      .intersection(
        PortRangesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The destination ports to decrypt for inspection, in Transmission Control Protocol (TCP) format. If not specified, this matches with any destination port.</p> <p>You can specify individual ports, for example <code>1994</code>, and you can specify port ranges, such as <code>1990:1994</code>.</p>',
          }),
      )
      .exactOptional(),
    Protocols: z
      .intersection(
        ProtocolNumbersSchema,
        z
          .any()
          .meta({
            description:
              "The protocols to decrypt for inspection, specified using each protocol's assigned internet protocol number (IANA). Network Firewall currently supports only TCP.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings that define the Secure Sockets Layer/Transport Layer Security (SSL/TLS) traffic that Network Firewall should decrypt for inspection by the stateful rule engine.',
  })

export type ServerCertificateScope = z.infer<typeof ServerCertificateScopeSchema>

export const ServerCertificateScopesSchema = z.array(ServerCertificateScopeSchema)

export type ServerCertificateScopes = z.infer<typeof ServerCertificateScopesSchema>

export const ServerCertificateConfigurationSchema = z
  .object({
    ServerCertificates: z
      .intersection(
        ServerCertificatesSchema,
        z
          .any()
          .meta({
            description:
              "The list of a server certificate configuration's Certificate Manager SSL/TLS certificates.",
          }),
      )
      .exactOptional(),
    Scopes: z
      .intersection(
        ServerCertificateScopesSchema,
        z.any().meta({ description: "A list of a server certificate configuration's scopes." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Configures the associated Certificate Manager Secure Sockets Layer/Transport Layer Security (SSL/TLS) server certificates and scope settings Network Firewall uses to decrypt traffic in a <a>TLSInspectionConfiguration</a>. For information about working with SSL/TLS certificates for TLS inspection, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection-certificate-requirements.html"> Requirements for using SSL/TLS server certficiates with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p> <note> <p>If a server certificate that\'s associated with your <a>TLSInspectionConfiguration</a> is revoked, deleted, or expired it can result in client-side TLS errors.</p> </note>',
  })

export type ServerCertificateConfiguration = z.infer<typeof ServerCertificateConfigurationSchema>

export const ServerCertificateConfigurationsSchema = z.array(ServerCertificateConfigurationSchema)

export type ServerCertificateConfigurations = z.infer<typeof ServerCertificateConfigurationsSchema>

export const TLSInspectionConfigurationSchema = z
  .object({
    ServerCertificateConfigurations: z
      .intersection(
        ServerCertificateConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'Lists the server certificate configurations that are associated with the TLS configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
  })

export type TLSInspectionConfiguration = z.infer<typeof TLSInspectionConfigurationSchema>

export const CreateTLSInspectionConfigurationRequestSchema = z.object({
  TLSInspectionConfigurationName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
      }),
  ),
  TLSInspectionConfiguration: z.intersection(
    TLSInspectionConfigurationSchema,
    z
      .any()
      .meta({
        description:
          '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
      }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the TLS inspection configuration. ' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The key:value pairs to associate with the resource.' }),
    )
    .exactOptional(),
  EncryptionConfiguration: EncryptionConfigurationSchema.exactOptional(),
})

export type CreateTLSInspectionConfigurationRequest = z.infer<
  typeof CreateTLSInspectionConfigurationRequestSchema
>

export const DeleteFirewallResponseSchema = z.object({
  Firewall: FirewallSchema.exactOptional(),
  FirewallStatus: FirewallStatusSchema.exactOptional(),
})

export type DeleteFirewallResponse = z.infer<typeof DeleteFirewallResponseSchema>

export const DeleteFirewallRequestSchema = z.object({
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
})

export type DeleteFirewallRequest = z.infer<typeof DeleteFirewallRequestSchema>

export const UnsupportedOperationExceptionSchema = z.any()

export type UnsupportedOperationException = z.infer<typeof UnsupportedOperationExceptionSchema>

export const DeleteFirewallPolicyResponseSchema = z.object({
  FirewallPolicyResponse: z.intersection(
    FirewallPolicyResponseSchema,
    z
      .any()
      .meta({
        description:
          'The object containing the definition of the <a>FirewallPolicyResponse</a> that you asked to delete. ',
      }),
  ),
})

export type DeleteFirewallPolicyResponse = z.infer<typeof DeleteFirewallPolicyResponseSchema>

export const DeleteFirewallPolicyRequestSchema = z.object({
  FirewallPolicyName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  FirewallPolicyArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
})

export type DeleteFirewallPolicyRequest = z.infer<typeof DeleteFirewallPolicyRequestSchema>

export const DeleteResourcePolicyResponseSchema = z.object({})

export type DeleteResourcePolicyResponse = z.infer<typeof DeleteResourcePolicyResponseSchema>

export const DeleteResourcePolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the rule group or firewall policy whose resource policy you want to delete. ',
      }),
  ),
})

export type DeleteResourcePolicyRequest = z.infer<typeof DeleteResourcePolicyRequestSchema>

export const InvalidResourcePolicyExceptionSchema = z.any()

export type InvalidResourcePolicyException = z.infer<typeof InvalidResourcePolicyExceptionSchema>

export const DeleteRuleGroupResponseSchema = z.object({
  RuleGroupResponse: z.intersection(
    RuleGroupResponseSchema,
    z
      .any()
      .meta({
        description:
          'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
      }),
  ),
})

export type DeleteRuleGroupResponse = z.infer<typeof DeleteRuleGroupResponseSchema>

export const DeleteRuleGroupRequestSchema = z.object({
  RuleGroupName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  RuleGroupArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      RuleGroupTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type DeleteRuleGroupRequest = z.infer<typeof DeleteRuleGroupRequestSchema>

export const DeleteTLSInspectionConfigurationResponseSchema = z.object({
  TLSInspectionConfigurationResponse: z.intersection(
    TLSInspectionConfigurationResponseSchema,
    z
      .any()
      .meta({
        description:
          'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
      }),
  ),
})

export type DeleteTLSInspectionConfigurationResponse = z.infer<
  typeof DeleteTLSInspectionConfigurationResponseSchema
>

export const DeleteTLSInspectionConfigurationRequestSchema = z.object({
  TLSInspectionConfigurationArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the TLS inspection configuration.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  TLSInspectionConfigurationName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
})

export type DeleteTLSInspectionConfigurationRequest = z.infer<
  typeof DeleteTLSInspectionConfigurationRequestSchema
>

export const DescribeFirewallResponseSchema = z.object({
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
  Firewall: z
    .intersection(
      FirewallSchema,
      z
        .any()
        .meta({
          description:
            'The configuration settings for the firewall. These settings include the firewall policy and the subnets in your VPC to use for the firewall endpoints. ',
        }),
    )
    .exactOptional(),
  FirewallStatus: z
    .intersection(
      FirewallStatusSchema,
      z
        .any()
        .meta({
          description:
            'Detailed information about the current status of a <a>Firewall</a>. You can retrieve this for a firewall by calling <a>DescribeFirewall</a> and providing the firewall name and ARN.',
        }),
    )
    .exactOptional(),
})

export type DescribeFirewallResponse = z.infer<typeof DescribeFirewallResponseSchema>

export const DescribeFirewallRequestSchema = z.object({
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
})

export type DescribeFirewallRequest = z.infer<typeof DescribeFirewallRequestSchema>

export const DescribeFirewallPolicyResponseSchema = z.object({
  UpdateToken: z.intersection(
    UpdateTokenSchema,
    z
      .any()
      .meta({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
  ),
  FirewallPolicyResponse: z.intersection(
    FirewallPolicyResponseSchema,
    z
      .any()
      .meta({
        description:
          'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
      }),
  ),
  FirewallPolicy: z
    .intersection(
      FirewallPolicySchema,
      z.any().meta({ description: 'The policy for the specified firewall policy. ' }),
    )
    .exactOptional(),
})

export type DescribeFirewallPolicyResponse = z.infer<typeof DescribeFirewallPolicyResponseSchema>

export const DescribeFirewallPolicyRequestSchema = z.object({
  FirewallPolicyName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  FirewallPolicyArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
})

export type DescribeFirewallPolicyRequest = z.infer<typeof DescribeFirewallPolicyRequestSchema>

export const LogTypeSchema = z.enum(['ALERT', 'FLOW'])

export type LogType = z.infer<typeof LogTypeSchema>

export const LogDestinationTypeSchema = z.enum(['S3', 'CloudWatchLogs', 'KinesisDataFirehose'])

export type LogDestinationType = z.infer<typeof LogDestinationTypeSchema>

export const HashMapValueSchema = z
  .string()
  .regex(/[\s\S]*$/)
  .min(1)
  .max(1024)

export type HashMapValue = z.infer<typeof HashMapValueSchema>

export const LogDestinationMapSchema = z.record(z.string(), HashMapValueSchema)

export type LogDestinationMap = z.infer<typeof LogDestinationMapSchema>

export const LogDestinationConfigSchema = z
  .object({
    LogType: z.intersection(
      LogTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of log to send. Alert logs report traffic that matches a <a>StatefulRule</a> with an action setting that sends an alert log message. Flow logs are standard network traffic flow logs. ',
        }),
    ),
    LogDestinationType: z.intersection(
      LogDestinationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of storage destination to send these logs to. You can send logs to an Amazon S3 bucket, a CloudWatch log group, or a Kinesis Data Firehose delivery stream.',
        }),
    ),
    LogDestination: z.intersection(
      LogDestinationMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>The named location for the logs, provided in a key:value mapping that is specific to the chosen destination type. </p> <ul> <li> <p>For an Amazon S3 bucket, provide the name of the bucket, with key <code>bucketName</code>, and optionally provide a prefix, with key <code>prefix</code>. The following example specifies an Amazon S3 bucket named <code>DOC-EXAMPLE-BUCKET</code> and the prefix <code>alerts</code>: </p> <p> <code>"LogDestination": { "bucketName": "DOC-EXAMPLE-BUCKET", "prefix": "alerts" }</code> </p> </li> <li> <p>For a CloudWatch log group, provide the name of the CloudWatch log group, with key <code>logGroup</code>. The following example specifies a log group named <code>alert-log-group</code>: </p> <p> <code>"LogDestination": { "logGroup": "alert-log-group" }</code> </p> </li> <li> <p>For a Kinesis Data Firehose delivery stream, provide the name of the delivery stream, with key <code>deliveryStream</code>. The following example specifies a delivery stream named <code>alert-delivery-stream</code>: </p> <p> <code>"LogDestination": { "deliveryStream": "alert-delivery-stream" }</code> </p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Defines where Network Firewall sends logs for the firewall for one log type. This is used in <a>LoggingConfiguration</a>. You can send each type of log to an Amazon S3 bucket, a CloudWatch log group, or a Kinesis Data Firehose delivery stream.</p> <p>Network Firewall generates logs for stateful rule groups. You can save alert and flow log types. The stateful rules engine records flow logs for all network traffic that it receives. It records alert logs for traffic that matches stateful rules that have the rule action set to <code>DROP</code> or <code>ALERT</code>. </p>',
  })

export type LogDestinationConfig = z.infer<typeof LogDestinationConfigSchema>

export const LogDestinationConfigsSchema = z.array(LogDestinationConfigSchema)

export type LogDestinationConfigs = z.infer<typeof LogDestinationConfigsSchema>

export const LoggingConfigurationSchema = z
  .object({
    LogDestinationConfigs: z.intersection(
      LogDestinationConfigsSchema,
      z
        .any()
        .meta({
          description:
            'Defines the logging destinations for the logs for a firewall. Network Firewall generates logs for stateful rule groups. ',
        }),
    ),
  })
  .meta({ description: 'Defines how Network Firewall performs logging for a <a>Firewall</a>. ' })

export type LoggingConfiguration = z.infer<typeof LoggingConfigurationSchema>

export const DescribeLoggingConfigurationResponseSchema = z.object({
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
    )
    .exactOptional(),
  LoggingConfiguration: LoggingConfigurationSchema.exactOptional(),
})

export type DescribeLoggingConfigurationResponse = z.infer<
  typeof DescribeLoggingConfigurationResponseSchema
>

export const DescribeLoggingConfigurationRequestSchema = z.object({
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
})

export type DescribeLoggingConfigurationRequest = z.infer<
  typeof DescribeLoggingConfigurationRequestSchema
>

export const PolicyStringSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(395000)

export type PolicyString = z.infer<typeof PolicyStringSchema>

export const DescribeResourcePolicyResponseSchema = z.object({
  Policy: z
    .intersection(
      PolicyStringSchema,
      z.any().meta({ description: 'The IAM policy for the resource. ' }),
    )
    .exactOptional(),
})

export type DescribeResourcePolicyResponse = z.infer<typeof DescribeResourcePolicyResponseSchema>

export const DescribeResourcePolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the rule group or firewall policy whose resource policy you want to retrieve. ',
      }),
  ),
})

export type DescribeResourcePolicyRequest = z.infer<typeof DescribeResourcePolicyRequestSchema>

export const DescribeRuleGroupResponseSchema = z.object({
  UpdateToken: z.intersection(
    UpdateTokenSchema,
    z
      .any()
      .meta({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
  ),
  RuleGroup: z
    .intersection(
      RuleGroupSchema,
      z
        .any()
        .meta({
          description:
            '<p>The object that defines the rules in a rule group. This, along with <a>RuleGroupResponse</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. </p> <p>Network Firewall uses a rule group to inspect and control network traffic. You define stateless rule groups to inspect individual packets and you define stateful rule groups to inspect packets in the context of their traffic flow. </p> <p>To use a rule group, you include it by reference in an Network Firewall firewall policy, then you use the policy in a firewall. You can reference a rule group from more than one firewall policy, and you can use a firewall policy in more than one firewall. </p>',
        }),
    )
    .exactOptional(),
  RuleGroupResponse: z.intersection(
    RuleGroupResponseSchema,
    z
      .any()
      .meta({
        description:
          'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
      }),
  ),
})

export type DescribeRuleGroupResponse = z.infer<typeof DescribeRuleGroupResponseSchema>

export const DescribeRuleGroupRequestSchema = z.object({
  RuleGroupName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  RuleGroupArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      RuleGroupTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type DescribeRuleGroupRequest = z.infer<typeof DescribeRuleGroupRequestSchema>

export const DescribeRuleGroupMetadataResponseSchema = z.object({
  RuleGroupArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
      }),
  ),
  RuleGroupName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
      }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'Returns the metadata objects for the specified rule group. ' }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      RuleGroupTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        }),
    )
    .exactOptional(),
  Capacity: z
    .intersection(
      RuleCapacitySchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum operating resources that this rule group can use. Rule group capacity is fixed at creation. When you update a rule group, you are limited to this capacity. When you reference a rule group from a firewall policy, Network Firewall reserves this capacity for the rule group. </p> <p>You can retrieve the capacity that would be required for a rule group before you create the rule group by calling <a>CreateRuleGroup</a> with <code>DryRun</code> set to <code>TRUE</code>. </p>',
        }),
    )
    .exactOptional(),
  StatefulRuleOptions: StatefulRuleOptionsSchema.exactOptional(),
  LastModifiedTime: z
    .intersection(
      LastUpdateTimeSchema,
      z.any().meta({ description: 'The last time that the rule group was changed.' }),
    )
    .exactOptional(),
})

export type DescribeRuleGroupMetadataResponse = z.infer<
  typeof DescribeRuleGroupMetadataResponseSchema
>

export const DescribeRuleGroupMetadataRequestSchema = z.object({
  RuleGroupName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  RuleGroupArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      RuleGroupTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type DescribeRuleGroupMetadataRequest = z.infer<
  typeof DescribeRuleGroupMetadataRequestSchema
>

export const DescribeTLSInspectionConfigurationResponseSchema = z.object({
  UpdateToken: z.intersection(
    UpdateTokenSchema,
    z
      .any()
      .meta({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
  ),
  TLSInspectionConfiguration: z
    .intersection(
      TLSInspectionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  TLSInspectionConfigurationResponse: z.intersection(
    TLSInspectionConfigurationResponseSchema,
    z
      .any()
      .meta({
        description:
          'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
      }),
  ),
})

export type DescribeTLSInspectionConfigurationResponse = z.infer<
  typeof DescribeTLSInspectionConfigurationResponseSchema
>

export const DescribeTLSInspectionConfigurationRequestSchema = z.object({
  TLSInspectionConfigurationArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the TLS inspection configuration.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  TLSInspectionConfigurationName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
})

export type DescribeTLSInspectionConfigurationRequest = z.infer<
  typeof DescribeTLSInspectionConfigurationRequestSchema
>

export const DisassociateSubnetsResponseSchema = z.object({
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
    )
    .exactOptional(),
  SubnetMappings: z
    .intersection(
      SubnetMappingsSchema,
      z
        .any()
        .meta({ description: 'The IDs of the subnets that are associated with the firewall. ' }),
    )
    .exactOptional(),
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
})

export type DisassociateSubnetsResponse = z.infer<typeof DisassociateSubnetsResponseSchema>

export const AzSubnetsSchema = z.array(AzSubnetSchema)

export type AzSubnets = z.infer<typeof AzSubnetsSchema>

export const DisassociateSubnetsRequestSchema = z.object({
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  SubnetIds: z.intersection(
    AzSubnetsSchema,
    z
      .any()
      .meta({
        description: 'The unique identifiers for the subnets that you want to disassociate. ',
      }),
  ),
})

export type DisassociateSubnetsRequest = z.infer<typeof DisassociateSubnetsRequestSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/[0-9A-Za-z:\/+=]+$/)
  .min(1)
  .max(2048)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const FirewallPolicyMetadataSchema = z
  .object({
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.",
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall policy.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'High-level information about a firewall policy, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a firewall policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
  })

export type FirewallPolicyMetadata = z.infer<typeof FirewallPolicyMetadataSchema>

export const FirewallPoliciesSchema = z.array(FirewallPolicyMetadataSchema)

export type FirewallPolicies = z.infer<typeof FirewallPoliciesSchema>

export const ListFirewallPoliciesResponseSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
  FirewallPolicies: z
    .intersection(
      FirewallPoliciesSchema,
      z
        .any()
        .meta({
          description:
            'The metadata for the firewall policies. Depending on your setting for max results and the number of firewall policies that you have, this might not be the full list. ',
        }),
    )
    .exactOptional(),
})

export type ListFirewallPoliciesResponse = z.infer<typeof ListFirewallPoliciesResponseSchema>

export const PaginationMaxResultsSchema = z.int().min(1).max(100)

export type PaginationMaxResults = z.infer<typeof PaginationMaxResultsSchema>

export const ListFirewallPoliciesRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PaginationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListFirewallPoliciesRequest = z.infer<typeof ListFirewallPoliciesRequestSchema>

export const FirewallMetadataSchema = z
  .object({
    FirewallName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
          }),
      )
      .exactOptional(),
    FirewallArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'High-level information about a firewall, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a firewall.',
  })

export type FirewallMetadata = z.infer<typeof FirewallMetadataSchema>

export const FirewallsSchema = z.array(FirewallMetadataSchema)

export type Firewalls = z.infer<typeof FirewallsSchema>

export const ListFirewallsResponseSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
  Firewalls: z
    .intersection(
      FirewallsSchema,
      z
        .any()
        .meta({
          description:
            'The firewall metadata objects for the VPCs that you specified. Depending on your setting for max results and the number of firewalls you have, a single call might not be the full list. ',
        }),
    )
    .exactOptional(),
})

export type ListFirewallsResponse = z.infer<typeof ListFirewallsResponseSchema>

export const VpcIdsSchema = z.array(VpcIdSchema)

export type VpcIds = z.infer<typeof VpcIdsSchema>

export const ListFirewallsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
  VpcIds: z
    .intersection(
      VpcIdsSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifiers of the VPCs that you want Network Firewall to retrieve the firewalls for. Leave this blank to retrieve all firewalls that you have defined.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PaginationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListFirewallsRequest = z.infer<typeof ListFirewallsRequestSchema>

export const RuleGroupMetadataSchema = z
  .object({
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "The descriptive name of the rule group. You can't change the name of a rule group after you create it.",
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the rule group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'High-level information about a rule group, returned by <a>ListRuleGroups</a>. You can use the information provided in the metadata to retrieve and manage a rule group.',
  })

export type RuleGroupMetadata = z.infer<typeof RuleGroupMetadataSchema>

export const RuleGroupsSchema = z.array(RuleGroupMetadataSchema)

export type RuleGroups = z.infer<typeof RuleGroupsSchema>

export const ListRuleGroupsResponseSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
  RuleGroups: z
    .intersection(
      RuleGroupsSchema,
      z
        .any()
        .meta({
          description:
            "The rule group metadata objects that you've defined. Depending on your setting for max results and the number of rule groups, this might not be the full list. ",
        }),
    )
    .exactOptional(),
})

export type ListRuleGroupsResponse = z.infer<typeof ListRuleGroupsResponseSchema>

export const ResourceManagedStatusSchema = z.enum(['MANAGED', 'ACCOUNT'])

export type ResourceManagedStatus = z.infer<typeof ResourceManagedStatusSchema>

export const ResourceManagedTypeSchema = z.enum([
  'AWS_MANAGED_THREAT_SIGNATURES',
  'AWS_MANAGED_DOMAIN_LISTS',
])

export type ResourceManagedType = z.infer<typeof ResourceManagedTypeSchema>

export const ListRuleGroupsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PaginationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
  Scope: z
    .intersection(
      ResourceManagedStatusSchema,
      z
        .any()
        .meta({
          description:
            'The scope of the request. The default setting of <code>ACCOUNT</code> or a setting of <code>NULL</code> returns all of the rule groups in your account. A setting of <code>MANAGED</code> returns all available managed rule groups.',
        }),
    )
    .exactOptional(),
  ManagedType: z
    .intersection(
      ResourceManagedTypeSchema,
      z
        .any()
        .meta({
          description:
            'Indicates the general category of the Amazon Web Services managed rule group.',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      RuleGroupTypeSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules.',
        }),
    )
    .exactOptional(),
})

export type ListRuleGroupsRequest = z.infer<typeof ListRuleGroupsRequestSchema>

export const TLSInspectionConfigurationMetadataSchema = z
  .object({
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the TLS inspection configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'High-level information about a TLS inspection configuration, returned by <code>ListTLSInspectionConfigurations</code>. You can use the information provided in the metadata to retrieve and manage a TLS configuration.',
  })

export type TLSInspectionConfigurationMetadata = z.infer<
  typeof TLSInspectionConfigurationMetadataSchema
>

export const TLSInspectionConfigurationsSchema = z.array(TLSInspectionConfigurationMetadataSchema)

export type TLSInspectionConfigurations = z.infer<typeof TLSInspectionConfigurationsSchema>

export const ListTLSInspectionConfigurationsResponseSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
  TLSInspectionConfigurations: z
    .intersection(
      TLSInspectionConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            "The TLS inspection configuration metadata objects that you've defined. Depending on your setting for max results and the number of TLS inspection configurations, this might not be the full list.",
        }),
    )
    .exactOptional(),
})

export type ListTLSInspectionConfigurationsResponse = z.infer<
  typeof ListTLSInspectionConfigurationsResponseSchema
>

export const ListTLSInspectionConfigurationsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PaginationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListTLSInspectionConfigurationsRequest = z.infer<
  typeof ListTLSInspectionConfigurationsRequestSchema
>

export const ListTagsForResourceResponseSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags that are associated with the resource. ' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TagsPaginationMaxResultsSchema = z.int().min(0).max(100)

export type TagsPaginationMaxResults = z.infer<typeof TagsPaginationMaxResultsSchema>

export const ListTagsForResourceRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Network Firewall returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      TagsPaginationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of objects that you want Network Firewall to return for this request. If more objects are available, in the response, Network Firewall provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutResourcePolicyResponseSchema = z.object({})

export type PutResourcePolicyResponse = z.infer<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the account that you want to share rule groups and firewall policies with.',
      }),
  ),
  Policy: z.intersection(
    PolicyStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The IAM policy statement that lists the accounts that you want to share your rule group or firewall policy with and the operations that you want the accounts to be able to perform. </p> <p>For a rule group resource, you can specify the following operations in the Actions section of the statement:</p> <ul> <li> <p>network-firewall:CreateFirewallPolicy</p> </li> <li> <p>network-firewall:UpdateFirewallPolicy</p> </li> <li> <p>network-firewall:ListRuleGroups</p> </li> </ul> <p>For a firewall policy resource, you can specify the following operations in the Actions section of the statement:</p> <ul> <li> <p>network-firewall:CreateFirewall</p> </li> <li> <p>network-firewall:UpdateFirewall</p> </li> <li> <p>network-firewall:AssociateFirewallPolicy</p> </li> <li> <p>network-firewall:ListFirewallPolicies</p> </li> </ul> <p>In the Resource section of the statement, you specify the ARNs for the rule groups and firewall policies that you want to share with the account that you specified in <code>Arn</code>.</p>',
      }),
  ),
})

export type PutResourcePolicyRequest = z.infer<typeof PutResourcePolicyRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ),
  Tags: z.intersection(TagListSchema, z.any().meta({ description: '<p/>' })),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ),
  TagKeys: z.intersection(TagKeyListSchema, z.any().meta({ description: '<p/>' })),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateFirewallDeleteProtectionResponseSchema = z.object({
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
    )
    .exactOptional(),
  DeleteProtection: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
        }),
    )
    .exactOptional(),
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
})

export type UpdateFirewallDeleteProtectionResponse = z.infer<
  typeof UpdateFirewallDeleteProtectionResponseSchema
>

export const UpdateFirewallDeleteProtectionRequestSchema = z.object({
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  DeleteProtection: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          'A flag indicating whether it is possible to delete the firewall. A setting of <code>TRUE</code> indicates that the firewall is protected against deletion. Use this setting to protect against accidentally deleting a firewall that is in use. When you create a firewall, the operation initializes this flag to <code>TRUE</code>.',
      }),
  ),
})

export type UpdateFirewallDeleteProtectionRequest = z.infer<
  typeof UpdateFirewallDeleteProtectionRequestSchema
>

export const ResourceOwnerCheckExceptionSchema = z.any()

export type ResourceOwnerCheckException = z.infer<typeof ResourceOwnerCheckExceptionSchema>

export const UpdateFirewallDescriptionResponseSchema = z.object({
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the firewall.' }),
    )
    .exactOptional(),
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
})

export type UpdateFirewallDescriptionResponse = z.infer<
  typeof UpdateFirewallDescriptionResponseSchema
>

export const UpdateFirewallDescriptionRequestSchema = z.object({
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description:
            'The new description for the firewall. If you omit this setting, Network Firewall removes the description for the firewall.',
        }),
    )
    .exactOptional(),
})

export type UpdateFirewallDescriptionRequest = z.infer<
  typeof UpdateFirewallDescriptionRequestSchema
>

export const UpdateFirewallEncryptionConfigurationResponseSchema = z.object({
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
    )
    .exactOptional(),
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
  EncryptionConfiguration: EncryptionConfigurationSchema.exactOptional(),
})

export type UpdateFirewallEncryptionConfigurationResponse = z.infer<
  typeof UpdateFirewallEncryptionConfigurationResponseSchema
>

export const UpdateFirewallEncryptionConfigurationRequestSchema = z.object({
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
    )
    .exactOptional(),
  EncryptionConfiguration: EncryptionConfigurationSchema.exactOptional(),
})

export type UpdateFirewallEncryptionConfigurationRequest = z.infer<
  typeof UpdateFirewallEncryptionConfigurationRequestSchema
>

export const UpdateFirewallPolicyResponseSchema = z.object({
  UpdateToken: z.intersection(
    UpdateTokenSchema,
    z
      .any()
      .meta({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
  ),
  FirewallPolicyResponse: z.intersection(
    FirewallPolicyResponseSchema,
    z
      .any()
      .meta({
        description:
          'The high-level properties of a firewall policy. This, along with the <a>FirewallPolicy</a>, define the policy. You can retrieve all objects for a firewall policy by calling <a>DescribeFirewallPolicy</a>. ',
      }),
  ),
})

export type UpdateFirewallPolicyResponse = z.infer<typeof UpdateFirewallPolicyResponseSchema>

export const UpdateFirewallPolicyRequestSchema = z.object({
  UpdateToken: z.intersection(
    UpdateTokenSchema,
    z
      .any()
      .meta({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the firewall policy. The token marks the state of the policy resource at the time of the request. </p> <p>To make changes to the policy, you provide the token in your request. Network Firewall uses the token to ensure that the policy hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall policy again to get a current copy of it with current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
  ),
  FirewallPolicyArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall policy.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  FirewallPolicyName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the firewall policy. You can't change the name of a firewall policy after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  FirewallPolicy: z.intersection(
    FirewallPolicySchema,
    z.any().meta({ description: 'The updated firewall policy to use for the firewall. ' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the firewall policy.' }),
    )
    .exactOptional(),
  DryRun: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
        }),
    )
    .exactOptional(),
  EncryptionConfiguration: z
    .intersection(
      EncryptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains settings for encryption of your firewall policy resources.',
        }),
    )
    .exactOptional(),
})

export type UpdateFirewallPolicyRequest = z.infer<typeof UpdateFirewallPolicyRequestSchema>

export const UpdateFirewallPolicyChangeProtectionResponseSchema = z.object({
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
    )
    .exactOptional(),
  FirewallPolicyChangeProtection: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
        }),
    )
    .exactOptional(),
})

export type UpdateFirewallPolicyChangeProtectionResponse = z.infer<
  typeof UpdateFirewallPolicyChangeProtectionResponseSchema
>

export const UpdateFirewallPolicyChangeProtectionRequestSchema = z.object({
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  FirewallPolicyChangeProtection: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          'A setting indicating whether the firewall is protected against a change to the firewall policy association. Use this setting to protect against accidentally modifying the firewall policy for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
      }),
  ),
})

export type UpdateFirewallPolicyChangeProtectionRequest = z.infer<
  typeof UpdateFirewallPolicyChangeProtectionRequestSchema
>

export const UpdateLoggingConfigurationResponseSchema = z.object({
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
    )
    .exactOptional(),
  LoggingConfiguration: LoggingConfigurationSchema.exactOptional(),
})

export type UpdateLoggingConfigurationResponse = z.infer<
  typeof UpdateLoggingConfigurationResponseSchema
>

export const UpdateLoggingConfigurationRequestSchema = z.object({
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  LoggingConfiguration: z
    .intersection(
      LoggingConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Defines how Network Firewall performs logging for a firewall. If you omit this setting, Network Firewall disables logging for the firewall.',
        }),
    )
    .exactOptional(),
})

export type UpdateLoggingConfigurationRequest = z.infer<
  typeof UpdateLoggingConfigurationRequestSchema
>

export const LogDestinationPermissionExceptionSchema = z.any()

export type LogDestinationPermissionException = z.infer<
  typeof LogDestinationPermissionExceptionSchema
>

export const UpdateRuleGroupResponseSchema = z.object({
  UpdateToken: z.intersection(
    UpdateTokenSchema,
    z
      .any()
      .meta({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
  ),
  RuleGroupResponse: z.intersection(
    RuleGroupResponseSchema,
    z
      .any()
      .meta({
        description:
          'The high-level properties of a rule group. This, along with the <a>RuleGroup</a>, define the rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
      }),
  ),
})

export type UpdateRuleGroupResponse = z.infer<typeof UpdateRuleGroupResponseSchema>

export const UpdateRuleGroupRequestSchema = z.object({
  UpdateToken: z.intersection(
    UpdateTokenSchema,
    z
      .any()
      .meta({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the rule group. The token marks the state of the rule group resource at the time of the request. </p> <p>To make changes to the rule group, you provide the token in your request. Network Firewall uses the token to ensure that the rule group hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the rule group again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
  ),
  RuleGroupArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the rule group.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  RuleGroupName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the rule group. You can't change the name of a rule group after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  RuleGroup: z
    .intersection(
      RuleGroupSchema,
      z
        .any()
        .meta({
          description:
            '<p>An object that defines the rule group rules. </p> <note> <p>You must provide either this rule group setting or a <code>Rules</code> setting, but not both. </p> </note>',
        }),
    )
    .exactOptional(),
  Rules: z
    .intersection(
      RulesStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A string containing stateful rule group rules specifications in Suricata flat format, with one rule per line. Use this to import your existing Suricata compatible rule groups. </p> <note> <p>You must provide either this rules setting or a populated <code>RuleGroup</code> setting, but not both. </p> </note> <p>You can provide your rule group specification in Suricata flat format through this setting when you create or update your rule group. The call response returns a <a>RuleGroup</a> object that Network Firewall has populated from your string. </p>',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      RuleGroupTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules. </p> <note> <p>This setting is required for requests that do not include the <code>RuleGroupARN</code>.</p> </note>',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the rule group. ' }),
    )
    .exactOptional(),
  DryRun: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>Indicates whether you want Network Firewall to just check the validity of the request, rather than run the request. </p> <p>If set to <code>TRUE</code>, Network Firewall checks whether the request can run successfully, but doesn't actually make the requested changes. The call returns the value that the request would return if you ran it with dry run set to <code>FALSE</code>, but doesn't make additions or changes to your resources. This option allows you to make sure that you have the required permissions to run the request and that your request parameters are valid. </p> <p>If set to <code>FALSE</code>, Network Firewall makes the requested changes to your resources. </p>",
        }),
    )
    .exactOptional(),
  EncryptionConfiguration: z
    .intersection(
      EncryptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains settings for encryption of your rule group resources.',
        }),
    )
    .exactOptional(),
  SourceMetadata: z
    .intersection(
      SourceMetadataSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains metadata about the rule group that your own rule group is copied from. You can use the metadata to keep track of updates made to the originating rule group.',
        }),
    )
    .exactOptional(),
})

export type UpdateRuleGroupRequest = z.infer<typeof UpdateRuleGroupRequestSchema>

export const UpdateSubnetChangeProtectionResponseSchema = z.object({
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the firewall.' }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the firewall. You can't change the name of a firewall after you create it.",
        }),
    )
    .exactOptional(),
  SubnetChangeProtection: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
        }),
    )
    .exactOptional(),
})

export type UpdateSubnetChangeProtectionResponse = z.infer<
  typeof UpdateSubnetChangeProtectionResponseSchema
>

export const UpdateSubnetChangeProtectionRequestSchema = z.object({
  UpdateToken: z
    .intersection(
      UpdateTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>An optional token that you can use for optimistic locking. Network Firewall returns a token to your requests that access the firewall. The token marks the state of the firewall resource at the time of the request. </p> <p>To make an unconditional change to the firewall, omit the token in your update request. Without the token, Network Firewall performs your updates regardless of whether the firewall has changed since you last retrieved it.</p> <p>To make a conditional change to the firewall, provide the token in your update request. Network Firewall uses the token to ensure that the firewall hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the firewall again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
    )
    .exactOptional(),
  FirewallArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the firewall.</p> <p>You must specify the ARN or the name, and you can specify both. </p>',
        }),
    )
    .exactOptional(),
  FirewallName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The descriptive name of the firewall. You can't change the name of a firewall after you create it.</p> <p>You must specify the ARN or the name, and you can specify both. </p>",
        }),
    )
    .exactOptional(),
  SubnetChangeProtection: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          'A setting indicating whether the firewall is protected against changes to the subnet associations. Use this setting to protect against accidentally modifying the subnet associations for a firewall that is in use. When you create a firewall, the operation initializes this setting to <code>TRUE</code>.',
      }),
  ),
})

export type UpdateSubnetChangeProtectionRequest = z.infer<
  typeof UpdateSubnetChangeProtectionRequestSchema
>

export const UpdateTLSInspectionConfigurationResponseSchema = z.object({
  UpdateToken: z.intersection(
    UpdateTokenSchema,
    z
      .any()
      .meta({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
  ),
  TLSInspectionConfigurationResponse: z.intersection(
    TLSInspectionConfigurationResponseSchema,
    z
      .any()
      .meta({
        description:
          'The high-level properties of a TLS inspection configuration. This, along with the <a>TLSInspectionConfiguration</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. ',
      }),
  ),
})

export type UpdateTLSInspectionConfigurationResponse = z.infer<
  typeof UpdateTLSInspectionConfigurationResponseSchema
>

export const UpdateTLSInspectionConfigurationRequestSchema = z.object({
  TLSInspectionConfigurationArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the TLS inspection configuration.',
        }),
    )
    .exactOptional(),
  TLSInspectionConfigurationName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the TLS inspection configuration. You can't change the name of a TLS inspection configuration after you create it.",
        }),
    )
    .exactOptional(),
  TLSInspectionConfiguration: z.intersection(
    TLSInspectionConfigurationSchema,
    z
      .any()
      .meta({
        description:
          '<p>The object that defines a TLS inspection configuration. This, along with <a>TLSInspectionConfigurationResponse</a>, define the TLS inspection configuration. You can retrieve all objects for a TLS inspection configuration by calling <a>DescribeTLSInspectionConfiguration</a>. </p> <p>Network Firewall uses a TLS inspection configuration to decrypt traffic. Network Firewall re-encrypts the traffic before sending it to its destination.</p> <p>To use a TLS inspection configuration, you add it to a Network Firewall firewall policy, then you apply the firewall policy to a firewall. Network Firewall acts as a proxy service to decrypt and inspect inbound traffic. You can reference a TLS inspection configuration from more than one firewall policy, and you can use a firewall policy in more than one firewall. For more information about using TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>.</p>',
      }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the TLS inspection configuration. ' }),
    )
    .exactOptional(),
  EncryptionConfiguration: z
    .intersection(
      EncryptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains the Amazon Web Services KMS encryption configuration settings for your TLS inspection configuration.',
        }),
    )
    .exactOptional(),
  UpdateToken: z.intersection(
    UpdateTokenSchema,
    z
      .any()
      .meta({
        description:
          "<p>A token used for optimistic locking. Network Firewall returns a token to your requests that access the TLS inspection configuration. The token marks the state of the TLS inspection configuration resource at the time of the request. </p> <p>To make changes to the TLS inspection configuration, you provide the token in your request. Network Firewall uses the token to ensure that the TLS inspection configuration hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the TLS inspection configuration again to get a current copy of it with a current token. Reapply your changes as needed, then try the operation again using the new token. </p>",
      }),
  ),
})

export type UpdateTLSInspectionConfigurationRequest = z.infer<
  typeof UpdateTLSInspectionConfigurationRequestSchema
>

export const AvailabilityZoneSchema = z.string()

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const HashMapKeySchema = z
  .string()
  .regex(/^[0-9A-Za-z.\-_@\/]+$/)
  .min(3)
  .max(50)

export type HashMapKey = z.infer<typeof HashMapKeySchema>

export const IPSetArnSchema = z.string()

export type IPSetArn = z.infer<typeof IPSetArnSchema>

export const IPSetReferenceNameSchema = z
  .string()
  .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
  .min(1)
  .max(32)

export type IPSetReferenceName = z.infer<typeof IPSetReferenceNameSchema>

export const RuleVariableNameSchema = z
  .string()
  .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
  .min(1)
  .max(32)

export type RuleVariableName = z.infer<typeof RuleVariableNameSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetNetworkFirewall20201112AssociateFirewallPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.AssociateFirewallPolicy'),
  }),
  json: AssociateFirewallPolicyRequestSchema,
  response: AssociateFirewallPolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112AssociateSubnetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.AssociateSubnets'),
  }),
  json: AssociateSubnetsRequestSchema,
  response: AssociateSubnetsResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112CreateFirewallHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.CreateFirewall'),
  }),
  json: CreateFirewallRequestSchema,
  response: CreateFirewallResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112CreateFirewallPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.CreateFirewallPolicy'),
  }),
  json: CreateFirewallPolicyRequestSchema,
  response: CreateFirewallPolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112CreateRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.CreateRuleGroup'),
  }),
  json: CreateRuleGroupRequestSchema,
  response: CreateRuleGroupResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('NetworkFirewall_20201112.CreateTLSInspectionConfiguration'),
    }),
    json: CreateTLSInspectionConfigurationRequestSchema,
    response: CreateTLSInspectionConfigurationResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112DeleteFirewallHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.DeleteFirewall'),
  }),
  json: DeleteFirewallRequestSchema,
  response: DeleteFirewallResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DeleteFirewallPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.DeleteFirewallPolicy'),
  }),
  json: DeleteFirewallPolicyRequestSchema,
  response: DeleteFirewallPolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DeleteResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.DeleteResourcePolicy'),
  }),
  json: DeleteResourcePolicyRequestSchema,
  response: DeleteResourcePolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DeleteRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.DeleteRuleGroup'),
  }),
  json: DeleteRuleGroupRequestSchema,
  response: DeleteRuleGroupResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('NetworkFirewall_20201112.DeleteTLSInspectionConfiguration'),
    }),
    json: DeleteTLSInspectionConfigurationRequestSchema,
    response: DeleteTLSInspectionConfigurationResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112DescribeFirewallHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.DescribeFirewall'),
  }),
  json: DescribeFirewallRequestSchema,
  response: DescribeFirewallResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DescribeFirewallPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.DescribeFirewallPolicy'),
  }),
  json: DescribeFirewallPolicyRequestSchema,
  response: DescribeFirewallPolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('NetworkFirewall_20201112.DescribeLoggingConfiguration'),
    }),
    json: DescribeLoggingConfigurationRequestSchema,
    response: DescribeLoggingConfigurationResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112DescribeResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.DescribeResourcePolicy'),
  }),
  json: DescribeResourcePolicyRequestSchema,
  response: DescribeResourcePolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DescribeRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.DescribeRuleGroup'),
  }),
  json: DescribeRuleGroupRequestSchema,
  response: DescribeRuleGroupResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.DescribeRuleGroupMetadata'),
  }),
  json: DescribeRuleGroupMetadataRequestSchema,
  response: DescribeRuleGroupMetadataResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('NetworkFirewall_20201112.DescribeTLSInspectionConfiguration'),
    }),
    json: DescribeTLSInspectionConfigurationRequestSchema,
    response: DescribeTLSInspectionConfigurationResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112DisassociateSubnetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.DisassociateSubnets'),
  }),
  json: DisassociateSubnetsRequestSchema,
  response: DisassociateSubnetsResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112ListFirewallPoliciesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.ListFirewallPolicies'),
  }),
  json: ListFirewallPoliciesRequestSchema,
  response: ListFirewallPoliciesResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112ListFirewallsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.ListFirewalls'),
  }),
  json: ListFirewallsRequestSchema,
  response: ListFirewallsResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112ListRuleGroupsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.ListRuleGroups'),
  }),
  json: ListRuleGroupsRequestSchema,
  response: ListRuleGroupsResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('NetworkFirewall_20201112.ListTLSInspectionConfigurations'),
    }),
    json: ListTLSInspectionConfigurationsRequestSchema,
    response: ListTLSInspectionConfigurationsResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112ListTagsForResourceHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112PutResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.PutResourcePolicy'),
  }),
  json: PutResourcePolicyRequestSchema,
  response: PutResourcePolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('NetworkFirewall_20201112.UpdateFirewallDeleteProtection'),
    }),
    json: UpdateFirewallDeleteProtectionRequestSchema,
    response: UpdateFirewallDeleteProtectionResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.UpdateFirewallDescription'),
  }),
  json: UpdateFirewallDescriptionRequestSchema,
  response: UpdateFirewallDescriptionResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration'),
    }),
    json: UpdateFirewallEncryptionConfigurationRequestSchema,
    response: UpdateFirewallEncryptionConfigurationResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.UpdateFirewallPolicy'),
  }),
  json: UpdateFirewallPolicyRequestSchema,
  response: UpdateFirewallPolicyResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection'),
    }),
    json: UpdateFirewallPolicyChangeProtectionRequestSchema,
    response: UpdateFirewallPolicyChangeProtectionResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('NetworkFirewall_20201112.UpdateLoggingConfiguration'),
    }),
    json: UpdateLoggingConfigurationRequestSchema,
    response: UpdateLoggingConfigurationResponseSchema,
  },
)

export const postXAmzTargetNetworkFirewall20201112UpdateRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('NetworkFirewall_20201112.UpdateRuleGroup'),
  }),
  json: UpdateRuleGroupRequestSchema,
  response: UpdateRuleGroupResponseSchema,
})

export const postXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('NetworkFirewall_20201112.UpdateSubnetChangeProtection'),
    }),
    json: UpdateSubnetChangeProtectionRequestSchema,
    response: UpdateSubnetChangeProtectionResponseSchema,
  })

export const postXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('NetworkFirewall_20201112.UpdateTLSInspectionConfiguration'),
    }),
    json: UpdateTLSInspectionConfigurationRequestSchema,
    response: UpdateTLSInspectionConfigurationResponseSchema,
  })
