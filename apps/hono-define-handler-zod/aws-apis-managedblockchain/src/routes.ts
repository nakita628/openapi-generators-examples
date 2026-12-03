import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResourceIdStringSchema = z.string().min(1).max(32)

export type ResourceIdString = z.infer<typeof ResourceIdStringSchema>

export const AccessorBillingTokenStringSchema = z.string().length(42)

export type AccessorBillingTokenString = z.infer<typeof AccessorBillingTokenStringSchema>

export const CreateAccessorOutputSchema = z.object({
  AccessorId: z
    .intersection(
      ResourceIdStringSchema,
      z.any().meta({ description: 'The unique identifier of the accessor.' }),
    )
    .exactOptional(),
  BillingToken: z
    .intersection(
      AccessorBillingTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'The billing token is a property of the Accessor. Use this token to make Ethereum API calls to your Ethereum node. The billing token is used to track your accessor object for billing Ethereum API requests made to your Ethereum nodes.',
        }),
    )
    .exactOptional(),
})

export type CreateAccessorOutput = z.infer<typeof CreateAccessorOutputSchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ResourceLimitExceededExceptionSchema = z.any()

export type ResourceLimitExceededException = z.infer<typeof ResourceLimitExceededExceptionSchema>

export const InternalServiceErrorExceptionSchema = z.any()

export type InternalServiceErrorException = z.infer<typeof InternalServiceErrorExceptionSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const CreateMemberOutputSchema = z.object({
  MemberId: z
    .intersection(
      ResourceIdStringSchema,
      z.any().meta({ description: 'The unique identifier of the member.' }),
    )
    .exactOptional(),
})

export type CreateMemberOutput = z.infer<typeof CreateMemberOutputSchema>

export const NetworkMemberNameStringSchema = z
  .string()
  .regex(/^(?!-|[0-9])(?!.*-$)(?!.*?--)[a-zA-Z0-9-]+$/)
  .min(1)
  .max(64)

export type NetworkMemberNameString = z.infer<typeof NetworkMemberNameStringSchema>

export const DescriptionStringSchema = z.string().max(128)

export type DescriptionString = z.infer<typeof DescriptionStringSchema>

export const UsernameStringSchema = z
  .string()
  .regex(/^[a-zA-Z][a-zA-Z0-9]*$/)
  .min(1)
  .max(16)

export type UsernameString = z.infer<typeof UsernameStringSchema>

export const PasswordStringSchema = z
  .string()
  .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?!.*[@'\\"\/])[a-zA-Z0-9\S]*$/)
  .min(8)
  .max(32)

export type PasswordString = z.infer<typeof PasswordStringSchema>

export const MemberFabricConfigurationSchema = z
  .object({
    AdminUsername: z.intersection(
      UsernameStringSchema,
      z.any().meta({ description: "The user name for the member's initial administrative user." }),
    ),
    AdminPassword: z.intersection(
      PasswordStringSchema,
      z
        .any()
        .meta({
          description:
            "The password for the member's initial administrative user. The <code>AdminPassword</code> must be at least 8 characters long and no more than 32 characters. It must contain at least one uppercase letter, one lowercase letter, and one digit. It cannot have a single quotation mark (‘), a double quotation marks (“), a forward slash(/), a backward slash(\\), @, or a space.",
        }),
    ),
  })
  .meta({
    description:
      'Configuration properties for Hyperledger Fabric for a member in a Managed Blockchain network that is using the Hyperledger Fabric framework.',
  })

export type MemberFabricConfiguration = z.infer<typeof MemberFabricConfigurationSchema>

export const MemberFrameworkConfigurationSchema = z
  .object({
    Fabric: z
      .intersection(
        MemberFabricConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Attributes of Hyperledger Fabric for a member on a Managed Blockchain network that uses Hyperledger Fabric.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration properties relevant to a member for the blockchain framework that the Managed Blockchain network uses.',
  })

export type MemberFrameworkConfiguration = z.infer<typeof MemberFrameworkConfigurationSchema>

export const EnabledSchema = z.boolean()

export type Enabled = z.infer<typeof EnabledSchema>

export const LogConfigurationSchema = z
  .object({
    Enabled: z
      .intersection(
        EnabledSchema,
        z.any().meta({ description: 'Indicates whether logging is enabled.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A configuration for logging events.' })

export type LogConfiguration = z.infer<typeof LogConfigurationSchema>

export const LogConfigurationsSchema = z
  .object({
    Cloudwatch: z
      .intersection(
        LogConfigurationSchema,
        z.any().meta({ description: 'Parameters for publishing logs to Amazon CloudWatch Logs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A collection of log configurations.' })

export type LogConfigurations = z.infer<typeof LogConfigurationsSchema>

export const MemberFabricLogPublishingConfigurationSchema = z
  .object({
    CaLogs: z
      .intersection(
        LogConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              "Configuration properties for logging events associated with a member's Certificate Authority (CA). CA logs help you determine when a member in your account joins the network, or when new peers register with a member CA.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
  })

export type MemberFabricLogPublishingConfiguration = z.infer<
  typeof MemberFabricLogPublishingConfigurationSchema
>

export const MemberLogPublishingConfigurationSchema = z
  .object({
    Fabric: z
      .intersection(
        MemberFabricLogPublishingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
  })

export type MemberLogPublishingConfiguration = z.infer<
  typeof MemberLogPublishingConfigurationSchema
>

export const InputTagMapSchema = z.record(z.string(), TagValueSchema)

export type InputTagMap = z.infer<typeof InputTagMapSchema>

export const ArnStringSchema = z
  .string()
  .regex(/^arn:.+:.+:.+:.+:.+/)
  .min(1)
  .max(1011)

export type ArnString = z.infer<typeof ArnStringSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceNotReadyExceptionSchema = z.any()

export type ResourceNotReadyException = z.infer<typeof ResourceNotReadyExceptionSchema>

export const CreateNetworkOutputSchema = z.object({
  NetworkId: z
    .intersection(
      ResourceIdStringSchema,
      z.any().meta({ description: 'The unique identifier for the network.' }),
    )
    .exactOptional(),
  MemberId: z
    .intersection(
      ResourceIdStringSchema,
      z
        .any()
        .meta({ description: 'The unique identifier for the first member within the network.' }),
    )
    .exactOptional(),
})

export type CreateNetworkOutput = z.infer<typeof CreateNetworkOutputSchema>

export const EditionSchema = z.enum(['STARTER', 'STANDARD'])

export type Edition = z.infer<typeof EditionSchema>

export const NetworkFabricConfigurationSchema = z
  .object({
    Edition: z.intersection(
      EditionSchema,
      z
        .any()
        .meta({
          description:
            'The edition of Amazon Managed Blockchain that the network uses. For more information, see <a href="http://aws.amazon.com/managed-blockchain/pricing/">Amazon Managed Blockchain Pricing</a>.',
        }),
    ),
  })
  .meta({ description: 'Hyperledger Fabric configuration properties for the network.' })

export type NetworkFabricConfiguration = z.infer<typeof NetworkFabricConfigurationSchema>

export const ThresholdPercentageIntSchema = z.int().min(0).max(100)

export type ThresholdPercentageInt = z.infer<typeof ThresholdPercentageIntSchema>

export const ProposalDurationIntSchema = z.int().min(1).max(168)

export type ProposalDurationInt = z.infer<typeof ProposalDurationIntSchema>

export const ThresholdComparatorSchema = z.enum(['GREATER_THAN', 'GREATER_THAN_OR_EQUAL_TO'])

export type ThresholdComparator = z.infer<typeof ThresholdComparatorSchema>

export const ApprovalThresholdPolicySchema = z
  .object({
    ThresholdPercentage: z
      .intersection(
        ThresholdPercentageIntSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of votes among all members that must be <code>YES</code> for a proposal to be approved. For example, a <code>ThresholdPercentage</code> value of <code>50</code> indicates 50%. The <code>ThresholdComparator</code> determines the precise comparison. If a <code>ThresholdPercentage</code> value of <code>50</code> is specified on a network with 10 members, along with a <code>ThresholdComparator</code> value of <code>GREATER_THAN</code>, this indicates that 6 <code>YES</code> votes are required for the proposal to be approved.',
          }),
      )
      .exactOptional(),
    ProposalDurationInHours: z
      .intersection(
        ProposalDurationIntSchema,
        z
          .any()
          .meta({
            description:
              "The duration from the time that a proposal is created until it expires. If members cast neither the required number of <code>YES</code> votes to approve the proposal nor the number of <code>NO</code> votes required to reject it before the duration expires, the proposal is <code>EXPIRED</code> and <code>ProposalActions</code> aren't carried out.",
          }),
      )
      .exactOptional(),
    ThresholdComparator: z
      .intersection(
        ThresholdComparatorSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the vote percentage must be greater than the <code>ThresholdPercentage</code> or must be greater than or equal to the <code>ThreholdPercentage</code> to be approved.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A policy type that defines the voting rules for the network. The rules decide if a proposal is approved. Approval may be based on criteria such as the percentage of <code>YES</code> votes and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.</p> <p>Applies only to Hyperledger Fabric.</p>',
  })

export type ApprovalThresholdPolicy = z.infer<typeof ApprovalThresholdPolicySchema>

export const CreateNodeOutputSchema = z.object({
  NodeId: z
    .intersection(
      ResourceIdStringSchema,
      z.any().meta({ description: 'The unique identifier of the node.' }),
    )
    .exactOptional(),
})

export type CreateNodeOutput = z.infer<typeof CreateNodeOutputSchema>

export const InstanceTypeStringSchema = z.string()

export type InstanceTypeString = z.infer<typeof InstanceTypeStringSchema>

export const AvailabilityZoneStringSchema = z.string()

export type AvailabilityZoneString = z.infer<typeof AvailabilityZoneStringSchema>

export const NodeFabricLogPublishingConfigurationSchema = z
  .object({
    ChaincodeLogs: z
      .intersection(
        LogConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'Configuration properties for logging events associated with chaincode execution on a peer node. Chaincode logs contain the results of instantiating, invoking, and querying the chaincode. A peer can run multiple instances of chaincode. When enabled, a log stream is created for all chaincodes, with an individual log stream for each chaincode.',
          }),
      )
      .exactOptional(),
    PeerLogs: z
      .intersection(
        LogConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'Configuration properties for a peer node log. Peer node logs contain messages generated when your client submits transaction proposals to peer nodes, requests to join channels, enrolls an admin peer, and lists the chaincode instances on a peer node. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration properties for logging events associated with a peer node owned by a member in a Managed Blockchain network.',
  })

export type NodeFabricLogPublishingConfiguration = z.infer<
  typeof NodeFabricLogPublishingConfigurationSchema
>

export const NodeLogPublishingConfigurationSchema = z
  .object({
    Fabric: z
      .intersection(
        NodeFabricLogPublishingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration properties for logging events associated with a node that is owned by a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
  })

export type NodeLogPublishingConfiguration = z.infer<typeof NodeLogPublishingConfigurationSchema>

export const StateDBTypeSchema = z.enum(['LevelDB', 'CouchDB'])

export type StateDBType = z.infer<typeof StateDBTypeSchema>

export const CreateProposalOutputSchema = z.object({
  ProposalId: z
    .intersection(
      ResourceIdStringSchema,
      z.any().meta({ description: 'The unique identifier of the proposal.' }),
    )
    .exactOptional(),
})

export type CreateProposalOutput = z.infer<typeof CreateProposalOutputSchema>

export const PrincipalStringSchema = z.string()

export type PrincipalString = z.infer<typeof PrincipalStringSchema>

export const InviteActionSchema = z
  .object({
    Principal: z.intersection(
      PrincipalStringSchema,
      z.any().meta({ description: 'The Amazon Web Services account ID to invite.' }),
    ),
  })
  .meta({
    description:
      '<p>An action to invite a specific Amazon Web Services account to create a member and join the network. The <code>InviteAction</code> is carried out when a <code>Proposal</code> is <code>APPROVED</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
  })

export type InviteAction = z.infer<typeof InviteActionSchema>

export const InviteActionListSchema = z.array(InviteActionSchema)

export type InviteActionList = z.infer<typeof InviteActionListSchema>

export const RemoveActionSchema = z
  .object({
    MemberId: z.intersection(
      ResourceIdStringSchema,
      z.any().meta({ description: 'The unique identifier of the member to remove.' }),
    ),
  })
  .meta({
    description:
      '<p>An action to remove a member from a Managed Blockchain network as the result of a removal proposal that is <code>APPROVED</code>. The member and all associated resources are deleted from the network.</p> <p>Applies only to Hyperledger Fabric.</p>',
  })

export type RemoveAction = z.infer<typeof RemoveActionSchema>

export const RemoveActionListSchema = z.array(RemoveActionSchema)

export type RemoveActionList = z.infer<typeof RemoveActionListSchema>

export const DeleteAccessorOutputSchema = z.object({})

export type DeleteAccessorOutput = z.infer<typeof DeleteAccessorOutputSchema>

export const DeleteMemberOutputSchema = z.object({})

export type DeleteMemberOutput = z.infer<typeof DeleteMemberOutputSchema>

export const DeleteNodeOutputSchema = z.object({})

export type DeleteNodeOutput = z.infer<typeof DeleteNodeOutputSchema>

export const AccessorTypeSchema = z.literal('BILLING_TOKEN')

export type AccessorType = z.infer<typeof AccessorTypeSchema>

export const AccessorStatusSchema = z.enum(['AVAILABLE', 'PENDING_DELETION', 'DELETED'])

export type AccessorStatus = z.infer<typeof AccessorStatusSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const OutputTagMapSchema = z.record(z.string(), TagValueSchema)

export type OutputTagMap = z.infer<typeof OutputTagMapSchema>

export const AccessorSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: 'The unique identifier of the accessor.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        AccessorTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the accessor.</p> <note> <p>Currently, accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    BillingToken: z
      .intersection(
        AccessorBillingTokenStringSchema,
        z
          .any()
          .meta({
            description:
              'The billing token is a property of the accessor. Use this token to make Ethereum API calls to your Ethereum node. The billing token is used to track your accessor object for billing Ethereum API requests made to your Ethereum nodes.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AccessorStatusSchema,
        z.any().meta({ description: 'The current status of the accessor.' }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The creation date and time of the accessor.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the accessor. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        OutputTagMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>The tags assigned to the Accessor.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The properties of the Accessor.' })

export type Accessor = z.infer<typeof AccessorSchema>

export const GetAccessorOutputSchema = z.object({
  Accessor: z
    .intersection(AccessorSchema, z.any().meta({ description: 'The properties of the accessor.' }))
    .exactOptional(),
})

export type GetAccessorOutput = z.infer<typeof GetAccessorOutputSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const MemberFabricAttributesSchema = z
  .object({
    AdminUsername: z
      .intersection(
        UsernameStringSchema,
        z
          .any()
          .meta({
            description: 'The user name for the initial administrator user for the member.',
          }),
      )
      .exactOptional(),
    CaEndpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: "The endpoint used to access the member's certificate authority." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Attributes of Hyperledger Fabric for a member in a Managed Blockchain network using the Hyperledger Fabric framework.',
  })

export type MemberFabricAttributes = z.infer<typeof MemberFabricAttributesSchema>

export const MemberFrameworkAttributesSchema = z
  .object({
    Fabric: z
      .intersection(
        MemberFabricAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Attributes of Hyperledger Fabric relevant to a member on a Managed Blockchain network that uses Hyperledger Fabric.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Attributes relevant to a member for the blockchain framework that the Managed Blockchain network uses.',
  })

export type MemberFrameworkAttributes = z.infer<typeof MemberFrameworkAttributesSchema>

export const MemberStatusSchema = z.enum([
  'CREATING',
  'AVAILABLE',
  'CREATE_FAILED',
  'UPDATING',
  'DELETING',
  'DELETED',
  'INACCESSIBLE_ENCRYPTION_KEY',
])

export type MemberStatus = z.infer<typeof MemberStatusSchema>

export const MemberSchema = z
  .object({
    NetworkId: z
      .intersection(
        ResourceIdStringSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier of the network to which the member belongs.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: 'The unique identifier of the member.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NetworkMemberNameStringSchema,
        z.any().meta({ description: 'The name of the member.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'An optional description for the member.' }),
      )
      .exactOptional(),
    FrameworkAttributes: z
      .intersection(
        MemberFrameworkAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Attributes relevant to a member for the blockchain framework that the Managed Blockchain network uses.',
          }),
      )
      .exactOptional(),
    LogPublishingConfiguration: z
      .intersection(
        MemberLogPublishingConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Configuration properties for logging events associated with a member.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        MemberStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of a member.</p> <ul> <li> <p> <code>CREATING</code> - The Amazon Web Services account is in the process of creating a member.</p> </li> <li> <p> <code>AVAILABLE</code> - The member has been created and can participate in the network.</p> </li> <li> <p> <code>CREATE_FAILED</code> - The Amazon Web Services account attempted to create a member and creation failed.</p> </li> <li> <p> <code>UPDATING</code> - The member is in the process of being updated.</p> </li> <li> <p> <code>DELETING</code> - The member and all associated resources are in the process of being deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>DELETED</code> - The member can no longer participate on the network and all associated resources are deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_KEY</code> - The member is impaired and might not function as expected because it cannot access the specified customer managed key in KMS for encryption at rest. Either the KMS key was disabled or deleted, or the grants on the key were revoked.</p> <p>The effect of disabling or deleting a key or of revoking a grant isn't immediate. It might take some time for the member resource to discover that the key is inaccessible. When a resource is in this state, we recommend deleting and recreating the resource.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the member was created.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        OutputTagMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>Tags assigned to the member. Tags consist of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the member. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
          }),
      )
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) that the member uses for encryption at rest. If the value of this parameter is <code>"AWS Owned KMS Key"</code>, the member uses an Amazon Web Services owned KMS key for encryption. This parameter is inherited by the nodes that this member owns.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Member configuration properties.</p> <p>Applies only to Hyperledger Fabric.</p>',
  })

export type Member = z.infer<typeof MemberSchema>

export const GetMemberOutputSchema = z.object({
  Member: z
    .intersection(MemberSchema, z.any().meta({ description: 'The properties of a member.' }))
    .exactOptional(),
})

export type GetMemberOutput = z.infer<typeof GetMemberOutputSchema>

export const NameStringSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(64)

export type NameString = z.infer<typeof NameStringSchema>

export const FrameworkSchema = z.enum(['HYPERLEDGER_FABRIC', 'ETHEREUM'])

export type Framework = z.infer<typeof FrameworkSchema>

export const FrameworkVersionStringSchema = z.string().min(1).max(8)

export type FrameworkVersionString = z.infer<typeof FrameworkVersionStringSchema>

export const NetworkFabricAttributesSchema = z
  .object({
    OrderingServiceEndpoint: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The endpoint of the ordering service for the network.' }),
      )
      .exactOptional(),
    Edition: z
      .intersection(
        EditionSchema,
        z
          .any()
          .meta({
            description:
              'The edition of Amazon Managed Blockchain that Hyperledger Fabric uses. For more information, see <a href="http://aws.amazon.com/managed-blockchain/pricing/">Amazon Managed Blockchain Pricing</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Attributes of Hyperledger Fabric for a network.' })

export type NetworkFabricAttributes = z.infer<typeof NetworkFabricAttributesSchema>

export const NetworkEthereumAttributesSchema = z
  .object({
    ChainId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Ethereum <code>CHAIN_ID</code> associated with the Ethereum network. Chain IDs are as follows:</p> <ul> <li> <p>mainnet = <code>1</code> </p> </li> <li> <p>goerli = <code>5</code> </p> </li> <li> <p>rinkeby = <code>4</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Attributes of Ethereum for a network. ' })

export type NetworkEthereumAttributes = z.infer<typeof NetworkEthereumAttributesSchema>

export const NetworkFrameworkAttributesSchema = z
  .object({
    Fabric: z
      .intersection(
        NetworkFabricAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Attributes of Hyperledger Fabric for a Managed Blockchain network that uses Hyperledger Fabric.',
          }),
      )
      .exactOptional(),
    Ethereum: z
      .intersection(
        NetworkEthereumAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Attributes of an Ethereum network for Managed Blockchain resources participating in an Ethereum network. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Attributes relevant to the network for the blockchain framework that the network uses.',
  })

export type NetworkFrameworkAttributes = z.infer<typeof NetworkFrameworkAttributesSchema>

export const VotingPolicySchema = z
  .object({
    ApprovalThresholdPolicy: z
      .intersection(
        ApprovalThresholdPolicySchema,
        z
          .any()
          .meta({
            description:
              'Defines the rules for the network for voting on proposals, such as the percentage of <code>YES</code> votes required for the proposal to be approved and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> The voting rules for the network to decide if a proposal is accepted </p> <p>Applies only to Hyperledger Fabric.</p>',
  })

export type VotingPolicy = z.infer<typeof VotingPolicySchema>

export const NetworkStatusSchema = z.enum([
  'CREATING',
  'AVAILABLE',
  'CREATE_FAILED',
  'DELETING',
  'DELETED',
])

export type NetworkStatus = z.infer<typeof NetworkStatusSchema>

export const NetworkSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: 'The unique identifier of the network.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The name of the network.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'Attributes of the blockchain framework for the network.' }),
      )
      .exactOptional(),
    Framework: z
      .intersection(
        FrameworkSchema,
        z.any().meta({ description: 'The blockchain framework that the network uses.' }),
      )
      .exactOptional(),
    FrameworkVersion: z
      .intersection(
        FrameworkVersionStringSchema,
        z
          .any()
          .meta({ description: 'The version of the blockchain framework that the network uses.' }),
      )
      .exactOptional(),
    FrameworkAttributes: z
      .intersection(
        NetworkFrameworkAttributesSchema,
        z
          .any()
          .meta({ description: 'Attributes of the blockchain framework that the network uses.' }),
      )
      .exactOptional(),
    VpcEndpointServiceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The VPC endpoint service name of the VPC endpoint service of the network. Members use the VPC endpoint service name to create a VPC endpoint to access network resources.',
          }),
      )
      .exactOptional(),
    VotingPolicy: z
      .intersection(
        VotingPolicySchema,
        z
          .any()
          .meta({
            description:
              'The voting rules that the network uses to decide if a proposal is accepted.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        NetworkStatusSchema,
        z.any().meta({ description: 'The current status of the network.' }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the network was created.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        OutputTagMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>Tags assigned to the network. Each tag consists of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the network. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Network configuration properties.' })

export type Network = z.infer<typeof NetworkSchema>

export const GetNetworkOutputSchema = z.object({
  Network: z
    .intersection(
      NetworkSchema,
      z.any().meta({ description: 'An object containing network configuration parameters.' }),
    )
    .exactOptional(),
})

export type GetNetworkOutput = z.infer<typeof GetNetworkOutputSchema>

export const NodeFabricAttributesSchema = z
  .object({
    PeerEndpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint that identifies the peer node for all services except peer channel-based event services.',
          }),
      )
      .exactOptional(),
    PeerEventEndpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint that identifies the peer node for peer channel-based event services.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Attributes of Hyperledger Fabric for a peer node on a Hyperledger Fabric network on Managed Blockchain.',
  })

export type NodeFabricAttributes = z.infer<typeof NodeFabricAttributesSchema>

export const NodeEthereumAttributesSchema = z
  .object({
    HttpEndpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint on which the Ethereum node listens to run Ethereum API methods over HTTP connections from a client. Use this endpoint in client code for smart contracts when using an HTTP connection. Connections to this endpoint are authenticated using <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.',
          }),
      )
      .exactOptional(),
    WebSocketEndpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint on which the Ethereum node listens to run Ethereum JSON-RPC methods over WebSocket connections from a client. Use this endpoint in client code for smart contracts when using a WebSocket connection. Connections to this endpoint are authenticated using <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Attributes of an Ethereum node.' })

export type NodeEthereumAttributes = z.infer<typeof NodeEthereumAttributesSchema>

export const NodeFrameworkAttributesSchema = z
  .object({
    Fabric: z
      .intersection(
        NodeFabricAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Attributes of Hyperledger Fabric for a peer node on a Managed Blockchain network that uses Hyperledger Fabric.',
          }),
      )
      .exactOptional(),
    Ethereum: z
      .intersection(
        NodeEthereumAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Attributes of Ethereum for a node on a Managed Blockchain network that uses Ethereum. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Attributes relevant to a node on a Managed Blockchain network for the blockchain framework that the network uses.',
  })

export type NodeFrameworkAttributes = z.infer<typeof NodeFrameworkAttributesSchema>

export const NodeStatusSchema = z.enum([
  'CREATING',
  'AVAILABLE',
  'UNHEALTHY',
  'CREATE_FAILED',
  'UPDATING',
  'DELETING',
  'DELETED',
  'FAILED',
  'INACCESSIBLE_ENCRYPTION_KEY',
])

export type NodeStatus = z.infer<typeof NodeStatusSchema>

export const NodeSchema = z
  .object({
    NetworkId: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: 'The unique identifier of the network that the node is on.' }),
      )
      .exactOptional(),
    MemberId: z
      .intersection(
        ResourceIdStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier of the member to which the node belongs.</p> <p>Applies only to Hyperledger Fabric.</p>',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: 'The unique identifier of the node.' }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        InstanceTypeStringSchema,
        z.any().meta({ description: 'The instance type of the node.' }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        AvailabilityZoneStringSchema,
        z
          .any()
          .meta({
            description:
              'The Availability Zone in which the node exists. Required for Ethereum nodes. ',
          }),
      )
      .exactOptional(),
    FrameworkAttributes: z
      .intersection(
        NodeFrameworkAttributesSchema,
        z.any().meta({ description: 'Attributes of the blockchain framework being used.' }),
      )
      .exactOptional(),
    LogPublishingConfiguration: z
      .intersection(
        NodeLogPublishingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
          }),
      )
      .exactOptional(),
    StateDB: z
      .intersection(
        StateDBTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state database that the node uses. Values are <code>LevelDB</code> or <code>CouchDB</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        NodeStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the node.</p> <ul> <li> <p> <code>CREATING</code> - The Amazon Web Services account is in the process of creating a node.</p> </li> <li> <p> <code>AVAILABLE</code> - The node has been created and can participate in the network.</p> </li> <li> <p> <code>UNHEALTHY</code> - The node is impaired and might not function as expected. Amazon Managed Blockchain automatically finds nodes in this state and tries to recover them. If a node is recoverable, it returns to <code>AVAILABLE</code>. Otherwise, it moves to <code>FAILED</code> status.</p> </li> <li> <p> <code>CREATE_FAILED</code> - The Amazon Web Services account attempted to create a node and creation failed.</p> </li> <li> <p> <code>UPDATING</code> - The node is in the process of being updated.</p> </li> <li> <p> <code>DELETING</code> - The node is in the process of being deleted.</p> </li> <li> <p> <code>DELETED</code> - The node can no longer participate on the network.</p> </li> <li> <p> <code>FAILED</code> - The node is no longer functional, cannot be recovered, and must be deleted.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_KEY</code> - The node is impaired and might not function as expected because it cannot access the specified customer managed key in KMS for encryption at rest. Either the KMS key was disabled or deleted, or the grants on the key were revoked.</p> <p>The effect of disabling or deleting a key or of revoking a grant isn't immediate. It might take some time for the node resource to discover that the key is inaccessible. When a resource is in this state, we recommend deleting and recreating the resource.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the node was created.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        OutputTagMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>Tags assigned to the node. Each tag consists of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the node. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
          }),
      )
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) that the node uses for encryption at rest. If the value of this parameter is <code>"AWS Owned KMS Key"</code>, the node uses an Amazon Web Services owned KMS key for encryption. The node inherits this parameter from the member that it belongs to.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Applies only to Hyperledger Fabric.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration properties of a node.' })

export type Node = z.infer<typeof NodeSchema>

export const GetNodeOutputSchema = z.object({
  Node: z
    .intersection(
      NodeSchema,
      z.any().meta({ description: 'Properties of the node configuration.' }),
    )
    .exactOptional(),
})

export type GetNodeOutput = z.infer<typeof GetNodeOutputSchema>

export const ProposalActionsSchema = z
  .object({
    Invitations: z
      .intersection(
        InviteActionListSchema,
        z
          .any()
          .meta({
            description:
              ' The actions to perform for an <code>APPROVED</code> proposal to invite an Amazon Web Services account to create a member and join the network. ',
          }),
      )
      .exactOptional(),
    Removals: z
      .intersection(
        RemoveActionListSchema,
        z
          .any()
          .meta({
            description:
              ' The actions to perform for an <code>APPROVED</code> proposal to remove a member from the network, which deletes the member and all associated member resources from the network. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> The actions to carry out if a proposal is <code>APPROVED</code>. </p> <p>Applies only to Hyperledger Fabric.</p>',
  })

export type ProposalActions = z.infer<typeof ProposalActionsSchema>

export const ProposalStatusSchema = z.enum([
  'IN_PROGRESS',
  'APPROVED',
  'REJECTED',
  'EXPIRED',
  'ACTION_FAILED',
])

export type ProposalStatus = z.infer<typeof ProposalStatusSchema>

export const VoteCountSchema = z.int()

export type VoteCount = z.infer<typeof VoteCountSchema>

export const ProposalSchema = z
  .object({
    ProposalId: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: 'The unique identifier of the proposal.' }),
      )
      .exactOptional(),
    NetworkId: z
      .intersection(
        ResourceIdStringSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier of the network for which the proposal is made.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'The description of the proposal.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        ProposalActionsSchema,
        z
          .any()
          .meta({
            description:
              'The actions to perform on the network if the proposal is <code>APPROVED</code>.',
          }),
      )
      .exactOptional(),
    ProposedByMemberId: z
      .intersection(
        ResourceIdStringSchema,
        z
          .any()
          .meta({ description: 'The unique identifier of the member that created the proposal.' }),
      )
      .exactOptional(),
    ProposedByMemberName: z
      .intersection(
        NetworkMemberNameStringSchema,
        z.any().meta({ description: 'The name of the member that created the proposal.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ProposalStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the proposal. Values are as follows:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - The proposal is active and open for member voting.</p> </li> <li> <p> <code>APPROVED</code> - The proposal was approved with sufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified proposal actions are carried out.</p> </li> <li> <p> <code>REJECTED</code> - The proposal was rejected with insufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>EXPIRED</code> - Members didn't cast the number of votes required to determine the proposal outcome before the proposal expired. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>ACTION_FAILED</code> - One or more of the specified <code>ProposalActions</code> in a proposal that was approved couldn't be completed because of an error. The <code>ACTION_FAILED</code> status occurs even if only one ProposalAction fails and other actions are successful.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The date and time that the proposal was created. ' }),
      )
      .exactOptional(),
    ExpirationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              " The date and time that the proposal expires. This is the <code>CreationDate</code> plus the <code>ProposalDurationInHours</code> that is specified in the <code>ProposalThresholdPolicy</code>. After this date and time, if members haven't cast enough votes to determine the outcome according to the voting policy, the proposal is <code>EXPIRED</code> and <code>Actions</code> aren't carried out. ",
          }),
      )
      .exactOptional(),
    YesVoteCount: z
      .intersection(
        VoteCountSchema,
        z
          .any()
          .meta({
            description:
              ' The current total of <code>YES</code> votes cast on the proposal by members. ',
          }),
      )
      .exactOptional(),
    NoVoteCount: z
      .intersection(
        VoteCountSchema,
        z
          .any()
          .meta({
            description:
              ' The current total of <code>NO</code> votes cast on the proposal by members. ',
          }),
      )
      .exactOptional(),
    OutstandingVoteCount: z
      .intersection(
        VoteCountSchema,
        z
          .any()
          .meta({
            description:
              ' The number of votes remaining to be cast on the proposal by members. In other words, the number of members minus the sum of <code>YES</code> votes and <code>NO</code> votes. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        OutputTagMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>Tags assigned to the proposal. Each tag consists of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the proposal. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Properties of a proposal on a Managed Blockchain network.</p> <p>Applies only to Hyperledger Fabric.</p>',
  })

export type Proposal = z.infer<typeof ProposalSchema>

export const GetProposalOutputSchema = z.object({
  Proposal: z
    .intersection(ProposalSchema, z.any().meta({ description: 'Information about a proposal.' }))
    .exactOptional(),
})

export type GetProposalOutput = z.infer<typeof GetProposalOutputSchema>

export const AccessorSummarySchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: 'The unique identifier of the accessor.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        AccessorTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the accessor.</p> <note> <p>Currently accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AccessorStatusSchema,
        z.any().meta({ description: 'The current status of the accessor.' }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The creation date and time of the accessor.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the accessor. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of accessor properties.' })

export type AccessorSummary = z.infer<typeof AccessorSummarySchema>

export const AccessorSummaryListSchema = z.array(AccessorSummarySchema)

export type AccessorSummaryList = z.infer<typeof AccessorSummaryListSchema>

export const PaginationTokenSchema = z.string().max(128)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ListAccessorsOutputSchema = z.object({
  Accessors: z
    .intersection(
      AccessorSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'An array of AccessorSummary objects that contain configuration properties for each accessor.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description: ' The pagination token that indicates the next set of results to retrieve. ',
        }),
    )
    .exactOptional(),
})

export type ListAccessorsOutput = z.infer<typeof ListAccessorsOutputSchema>

export const InvitationStatusSchema = z.enum([
  'PENDING',
  'ACCEPTED',
  'ACCEPTING',
  'REJECTED',
  'EXPIRED',
])

export type InvitationStatus = z.infer<typeof InvitationStatusSchema>

export const NetworkSummarySchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: 'The unique identifier of the network.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The name of the network.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'An optional description of the network.' }),
      )
      .exactOptional(),
    Framework: z
      .intersection(
        FrameworkSchema,
        z.any().meta({ description: 'The blockchain framework that the network uses.' }),
      )
      .exactOptional(),
    FrameworkVersion: z
      .intersection(
        FrameworkVersionStringSchema,
        z
          .any()
          .meta({ description: 'The version of the blockchain framework that the network uses.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        NetworkStatusSchema,
        z.any().meta({ description: 'The current status of the network.' }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the network was created.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the network. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of network configuration properties.' })

export type NetworkSummary = z.infer<typeof NetworkSummarySchema>

export const InvitationSchema = z
  .object({
    InvitationId: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: 'The unique identifier for the invitation.' }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the invitation was created.' }),
      )
      .exactOptional(),
    ExpirationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the invitation expires. This is the <code>CreationDate</code> plus the <code>ProposalDurationInHours</code> that is specified in the <code>ProposalThresholdPolicy</code>. After this date and time, the invitee can no longer create a member and join the network using this <code>InvitationId</code>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InvitationStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the invitation:</p> <ul> <li> <p> <code>PENDING</code> - The invitee hasn't created a member to join the network, and the invitation hasn't yet expired.</p> </li> <li> <p> <code>ACCEPTING</code> - The invitee has begun creating a member, and creation hasn't yet completed.</p> </li> <li> <p> <code>ACCEPTED</code> - The invitee created a member and joined the network using the <code>InvitationID</code>.</p> </li> <li> <p> <code>REJECTED</code> - The invitee rejected the invitation.</p> </li> <li> <p> <code>EXPIRED</code> - The invitee neither created a member nor rejected the invitation before the <code>ExpirationDate</code>.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    NetworkSummary: NetworkSummarySchema.exactOptional(),
    Arn: z
      .intersection(
        ArnStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the invitation. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An invitation to an Amazon Web Services account to create a member and join the network.</p> <p>Applies only to Hyperledger Fabric.</p>',
  })

export type Invitation = z.infer<typeof InvitationSchema>

export const InvitationListSchema = z.array(InvitationSchema)

export type InvitationList = z.infer<typeof InvitationListSchema>

export const ListInvitationsOutputSchema = z.object({
  Invitations: z
    .intersection(
      InvitationListSchema,
      z.any().meta({ description: 'The invitations for the network.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
    )
    .exactOptional(),
})

export type ListInvitationsOutput = z.infer<typeof ListInvitationsOutputSchema>

export const IsOwnedSchema = z.boolean()

export type IsOwned = z.infer<typeof IsOwnedSchema>

export const MemberSummarySchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: 'The unique identifier of the member.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NetworkMemberNameStringSchema,
        z.any().meta({ description: 'The name of the member.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'An optional description of the member.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        MemberStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the member.</p> <ul> <li> <p> <code>CREATING</code> - The Amazon Web Services account is in the process of creating a member.</p> </li> <li> <p> <code>AVAILABLE</code> - The member has been created and can participate in the network.</p> </li> <li> <p> <code>CREATE_FAILED</code> - The Amazon Web Services account attempted to create a member and creation failed.</p> </li> <li> <p> <code>UPDATING</code> - The member is in the process of being updated.</p> </li> <li> <p> <code>DELETING</code> - The member and all associated resources are in the process of being deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>DELETED</code> - The member can no longer participate on the network and all associated resources are deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_KEY</code> - The member is impaired and might not function as expected because it cannot access the specified customer managed key in Key Management Service (KMS) for encryption at rest. Either the KMS key was disabled or deleted, or the grants on the key were revoked.</p> <p>The effect of disabling or deleting a key or of revoking a grant isn't immediate. It might take some time for the member resource to discover that the key is inaccessible. When a resource is in this state, we recommend deleting and recreating the resource.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the member was created.' }),
      )
      .exactOptional(),
    IsOwned: z
      .intersection(
        IsOwnedSchema,
        z
          .any()
          .meta({
            description:
              'An indicator of whether the member is owned by your Amazon Web Services account or a different Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the member. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A summary of configuration properties for a member.</p> <p>Applies only to Hyperledger Fabric.</p>',
  })

export type MemberSummary = z.infer<typeof MemberSummarySchema>

export const MemberSummaryListSchema = z.array(MemberSummarySchema)

export type MemberSummaryList = z.infer<typeof MemberSummaryListSchema>

export const ListMembersOutputSchema = z.object({
  Members: z
    .intersection(
      MemberSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>MemberSummary</code> objects. Each object contains details about a network member.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
    )
    .exactOptional(),
})

export type ListMembersOutput = z.infer<typeof ListMembersOutputSchema>

export const NetworkSummaryListSchema = z.array(NetworkSummarySchema)

export type NetworkSummaryList = z.infer<typeof NetworkSummaryListSchema>

export const ListNetworksOutputSchema = z.object({
  Networks: z
    .intersection(
      NetworkSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>NetworkSummary</code> objects that contain configuration properties for each network.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
    )
    .exactOptional(),
})

export type ListNetworksOutput = z.infer<typeof ListNetworksOutputSchema>

export const NodeSummarySchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: 'The unique identifier of the node.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(NodeStatusSchema, z.any().meta({ description: 'The status of the node.' }))
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the node was created.' }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        AvailabilityZoneStringSchema,
        z.any().meta({ description: 'The Availability Zone in which the node exists.' }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        InstanceTypeStringSchema,
        z.any().meta({ description: 'The EC2 instance type for the node.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the node. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of configuration properties for a node.' })

export type NodeSummary = z.infer<typeof NodeSummarySchema>

export const NodeSummaryListSchema = z.array(NodeSummarySchema)

export type NodeSummaryList = z.infer<typeof NodeSummaryListSchema>

export const ListNodesOutputSchema = z.object({
  Nodes: z
    .intersection(
      NodeSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>NodeSummary</code> objects that contain configuration properties for each node.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
    )
    .exactOptional(),
})

export type ListNodesOutput = z.infer<typeof ListNodesOutputSchema>

export const VoteValueSchema = z.enum(['YES', 'NO'])

export type VoteValue = z.infer<typeof VoteValueSchema>

export const VoteSummarySchema = z
  .object({
    Vote: z
      .intersection(
        VoteValueSchema,
        z
          .any()
          .meta({ description: ' The vote value, either <code>YES</code> or <code>NO</code>. ' }),
      )
      .exactOptional(),
    MemberName: z
      .intersection(
        NetworkMemberNameStringSchema,
        z.any().meta({ description: ' The name of the member that cast the vote. ' }),
      )
      .exactOptional(),
    MemberId: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: ' The unique identifier of the member that cast the vote. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Properties of an individual vote that a member cast for a proposal. </p> <p>Applies only to Hyperledger Fabric.</p>',
  })

export type VoteSummary = z.infer<typeof VoteSummarySchema>

export const ProposalVoteListSchema = z.array(VoteSummarySchema)

export type ProposalVoteList = z.infer<typeof ProposalVoteListSchema>

export const ListProposalVotesOutputSchema = z.object({
  ProposalVotes: z
    .intersection(ProposalVoteListSchema, z.any().meta({ description: ' The list of votes. ' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description: ' The pagination token that indicates the next set of results to retrieve. ',
        }),
    )
    .exactOptional(),
})

export type ListProposalVotesOutput = z.infer<typeof ListProposalVotesOutputSchema>

export const ProposalSummarySchema = z
  .object({
    ProposalId: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: ' The unique identifier of the proposal. ' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: ' The description of the proposal. ' }),
      )
      .exactOptional(),
    ProposedByMemberId: z
      .intersection(
        ResourceIdStringSchema,
        z
          .any()
          .meta({
            description: ' The unique identifier of the member that created the proposal. ',
          }),
      )
      .exactOptional(),
    ProposedByMemberName: z
      .intersection(
        NetworkMemberNameStringSchema,
        z.any().meta({ description: ' The name of the member that created the proposal. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ProposalStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the proposal. Values are as follows:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - The proposal is active and open for member voting.</p> </li> <li> <p> <code>APPROVED</code> - The proposal was approved with sufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified proposal actions are carried out.</p> </li> <li> <p> <code>REJECTED</code> - The proposal was rejected with insufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>EXPIRED</code> - Members didn't cast the number of votes required to determine the proposal outcome before the proposal expired. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>ACTION_FAILED</code> - One or more of the specified <code>ProposalActions</code> in a proposal that was approved couldn't be completed because of an error.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The date and time that the proposal was created. ' }),
      )
      .exactOptional(),
    ExpirationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              " The date and time that the proposal expires. This is the <code>CreationDate</code> plus the <code>ProposalDurationInHours</code> that is specified in the <code>ProposalThresholdPolicy</code>. After this date and time, if members haven't cast enough votes to determine the outcome according to the voting policy, the proposal is <code>EXPIRED</code> and <code>Actions</code> aren't carried out. ",
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the proposal. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: '<p>Properties of a proposal.</p> <p>Applies only to Hyperledger Fabric.</p>',
  })

export type ProposalSummary = z.infer<typeof ProposalSummarySchema>

export const ProposalSummaryListSchema = z.array(ProposalSummarySchema)

export type ProposalSummaryList = z.infer<typeof ProposalSummaryListSchema>

export const ListProposalsOutputSchema = z.object({
  Proposals: z
    .intersection(
      ProposalSummaryListSchema,
      z.any().meta({ description: 'The summary of each proposal made on the network.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
    )
    .exactOptional(),
})

export type ListProposalsOutput = z.infer<typeof ListProposalsOutputSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      OutputTagMapSchema,
      z.any().meta({ description: 'The tags assigned to the resource.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const RejectInvitationOutputSchema = z.object({})

export type RejectInvitationOutput = z.infer<typeof RejectInvitationOutputSchema>

export const IllegalActionExceptionSchema = z.any()

export type IllegalActionException = z.infer<typeof IllegalActionExceptionSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateMemberOutputSchema = z.object({})

export type UpdateMemberOutput = z.infer<typeof UpdateMemberOutputSchema>

export const UpdateNodeOutputSchema = z.object({})

export type UpdateNodeOutput = z.infer<typeof UpdateNodeOutputSchema>

export const VoteOnProposalOutputSchema = z.object({})

export type VoteOnProposalOutput = z.infer<typeof VoteOnProposalOutputSchema>

export const AccessorListMaxResultsSchema = z.int().min(1).max(50)

export type AccessorListMaxResults = z.infer<typeof AccessorListMaxResultsSchema>

export const ClientRequestTokenStringSchema = z.string().min(1).max(64)

export type ClientRequestTokenString = z.infer<typeof ClientRequestTokenStringSchema>

export const CreateAccessorInputSchema = z.object({
  ClientRequestToken: z.intersection(
    ClientRequestTokenStringSchema,
    z
      .any()
      .meta({
        description:
          'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI.',
      }),
  ),
  AccessorType: z.intersection(
    AccessorTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The type of accessor.</p> <note> <p>Currently, accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
      }),
  ),
  Tags: z
    .intersection(
      InputTagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Tags to assign to the Accessor.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateAccessorInput = z.infer<typeof CreateAccessorInputSchema>

export const MemberConfigurationSchema = z
  .object({
    Name: z.intersection(
      NetworkMemberNameStringSchema,
      z.any().meta({ description: 'The name of the member.' }),
    ),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'An optional description of the member.' }),
      )
      .exactOptional(),
    FrameworkConfiguration: z.intersection(
      MemberFrameworkConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration properties of the blockchain framework relevant to the member.',
        }),
    ),
    LogPublishingConfiguration: z
      .intersection(
        MemberLogPublishingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        InputTagMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        ArnStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
  })

export type MemberConfiguration = z.infer<typeof MemberConfigurationSchema>

export const CreateMemberInputSchema = z.object({
  ClientRequestToken: z.intersection(
    ClientRequestTokenStringSchema,
    z
      .any()
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
      }),
  ),
  InvitationId: z.intersection(
    ResourceIdStringSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier of the invitation that is sent to the member to join the network.',
      }),
  ),
  MemberConfiguration: z.intersection(
    MemberConfigurationSchema,
    z.any().meta({ description: 'Member configuration parameters.' }),
  ),
})

export type CreateMemberInput = z.infer<typeof CreateMemberInputSchema>

export const NetworkFrameworkConfigurationSchema = z
  .object({
    Fabric: z
      .intersection(
        NetworkFabricConfigurationSchema,
        z
          .any()
          .meta({
            description:
              ' Hyperledger Fabric configuration properties for a Managed Blockchain network that uses Hyperledger Fabric. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Configuration properties relevant to the network for the blockchain framework that the network uses. ',
  })

export type NetworkFrameworkConfiguration = z.infer<typeof NetworkFrameworkConfigurationSchema>

export const CreateNetworkInputSchema = z.object({
  ClientRequestToken: z.intersection(
    ClientRequestTokenStringSchema,
    z
      .any()
      .meta({
        description:
          'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI. ',
      }),
  ),
  Name: z.intersection(NameStringSchema, z.any().meta({ description: 'The name of the network.' })),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'An optional description for the network.' }),
    )
    .exactOptional(),
  Framework: z.intersection(
    FrameworkSchema,
    z.any().meta({ description: 'The blockchain framework that the network uses.' }),
  ),
  FrameworkVersion: z.intersection(
    FrameworkVersionStringSchema,
    z.any().meta({ description: 'The version of the blockchain framework that the network uses.' }),
  ),
  FrameworkConfiguration: z
    .intersection(
      NetworkFrameworkConfigurationSchema,
      z
        .any()
        .meta({
          description:
            ' Configuration properties of the blockchain framework relevant to the network configuration. ',
        }),
    )
    .exactOptional(),
  VotingPolicy: z.intersection(
    VotingPolicySchema,
    z
      .any()
      .meta({
        description:
          ' The voting rules used by the network to determine if a proposal is approved. ',
      }),
  ),
  MemberConfiguration: z.intersection(
    MemberConfigurationSchema,
    z
      .any()
      .meta({ description: 'Configuration properties for the first member within the network.' }),
  ),
  Tags: z
    .intersection(
      InputTagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Tags to assign to the network.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateNetworkInput = z.infer<typeof CreateNetworkInputSchema>

export const NodeConfigurationSchema = z
  .object({
    InstanceType: z.intersection(
      InstanceTypeStringSchema,
      z.any().meta({ description: 'The Amazon Managed Blockchain instance type for the node.' }),
    ),
    AvailabilityZone: z
      .intersection(
        AvailabilityZoneStringSchema,
        z
          .any()
          .meta({
            description:
              'The Availability Zone in which the node exists. Required for Ethereum nodes. ',
          }),
      )
      .exactOptional(),
    LogPublishingConfiguration: z
      .intersection(
        NodeLogPublishingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain. ',
          }),
      )
      .exactOptional(),
    StateDB: z
      .intersection(
        StateDBTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state database that the node uses. Values are <code>LevelDB</code> or <code>CouchDB</code>. When using an Amazon Managed Blockchain network with Hyperledger Fabric version 1.4 or later, the default is <code>CouchDB</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration properties of a node.' })

export type NodeConfiguration = z.infer<typeof NodeConfigurationSchema>

export const CreateNodeInputSchema = z.object({
  ClientRequestToken: z.intersection(
    ClientRequestTokenStringSchema,
    z
      .any()
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
      }),
  ),
  MemberId: z
    .intersection(
      ResourceIdStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The unique identifier of the member that owns this node.</p> <p>Applies only to Hyperledger Fabric.</p>',
        }),
    )
    .exactOptional(),
  NodeConfiguration: z.intersection(
    NodeConfigurationSchema,
    z.any().meta({ description: 'The properties of a node configuration.' }),
  ),
  Tags: z
    .intersection(
      InputTagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Tags to assign to the node.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateNodeInput = z.infer<typeof CreateNodeInputSchema>

export const CreateProposalInputSchema = z.object({
  ClientRequestToken: z.intersection(
    ClientRequestTokenStringSchema,
    z
      .any()
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
      }),
  ),
  MemberId: z.intersection(
    ResourceIdStringSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier of the member that is creating the proposal. This identifier is especially useful for identifying the member making the proposal when multiple members exist in a single Amazon Web Services account.',
      }),
  ),
  Actions: z.intersection(
    ProposalActionsSchema,
    z
      .any()
      .meta({
        description:
          'The type of actions proposed, such as inviting a member or removing a member. The types of <code>Actions</code> in a proposal are mutually exclusive. For example, a proposal with <code>Invitations</code> actions cannot also contain <code>Removals</code> actions.',
      }),
  ),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z
        .any()
        .meta({
          description:
            'A description for the proposal that is visible to voting members, for example, "Proposal to add Example Corp. as member."',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      InputTagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Tags to assign to the proposal.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateProposalInput = z.infer<typeof CreateProposalInputSchema>

export const DeleteAccessorInputSchema = z.object({})

export type DeleteAccessorInput = z.infer<typeof DeleteAccessorInputSchema>

export const DeleteMemberInputSchema = z.object({})

export type DeleteMemberInput = z.infer<typeof DeleteMemberInputSchema>

export const DeleteNodeInputSchema = z.object({})

export type DeleteNodeInput = z.infer<typeof DeleteNodeInputSchema>

export const GetAccessorInputSchema = z.object({})

export type GetAccessorInput = z.infer<typeof GetAccessorInputSchema>

export const GetMemberInputSchema = z.object({})

export type GetMemberInput = z.infer<typeof GetMemberInputSchema>

export const GetNetworkInputSchema = z.object({})

export type GetNetworkInput = z.infer<typeof GetNetworkInputSchema>

export const GetNodeInputSchema = z.object({})

export type GetNodeInput = z.infer<typeof GetNodeInputSchema>

export const GetProposalInputSchema = z.object({})

export type GetProposalInput = z.infer<typeof GetProposalInputSchema>

export const ListAccessorsInputSchema = z.object({})

export type ListAccessorsInput = z.infer<typeof ListAccessorsInputSchema>

export const ProposalListMaxResultsSchema = z.int().min(1).max(100)

export type ProposalListMaxResults = z.infer<typeof ProposalListMaxResultsSchema>

export const ListInvitationsInputSchema = z.object({})

export type ListInvitationsInput = z.infer<typeof ListInvitationsInputSchema>

export const MemberListMaxResultsSchema = z.int().min(1).max(20)

export type MemberListMaxResults = z.infer<typeof MemberListMaxResultsSchema>

export const ListMembersInputSchema = z.object({})

export type ListMembersInput = z.infer<typeof ListMembersInputSchema>

export const NetworkListMaxResultsSchema = z.int().min(1).max(10)

export type NetworkListMaxResults = z.infer<typeof NetworkListMaxResultsSchema>

export const ListNetworksInputSchema = z.object({})

export type ListNetworksInput = z.infer<typeof ListNetworksInputSchema>

export const NodeListMaxResultsSchema = z.int().min(1).max(20)

export type NodeListMaxResults = z.infer<typeof NodeListMaxResultsSchema>

export const ListNodesInputSchema = z.object({})

export type ListNodesInput = z.infer<typeof ListNodesInputSchema>

export const ListProposalVotesInputSchema = z.object({})

export type ListProposalVotesInput = z.infer<typeof ListProposalVotesInputSchema>

export const ListProposalsInputSchema = z.object({})

export type ListProposalsInput = z.infer<typeof ListProposalsInputSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const RejectInvitationInputSchema = z.object({})

export type RejectInvitationInput = z.infer<typeof RejectInvitationInputSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    InputTagMapSchema,
    z
      .any()
      .meta({
        description:
          'The tags to assign to the specified resource. Tag values can be empty, for example, <code>"MyTagKey" : ""</code>. You can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateMemberInputSchema = z.object({
  LogPublishingConfiguration: z
    .intersection(
      MemberLogPublishingConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Configuration properties for publishing to Amazon CloudWatch Logs.',
        }),
    )
    .exactOptional(),
})

export type UpdateMemberInput = z.infer<typeof UpdateMemberInputSchema>

export const UpdateNodeInputSchema = z.object({
  MemberId: z
    .intersection(
      ResourceIdStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The unique identifier of the member that owns the node.</p> <p>Applies only to Hyperledger Fabric.</p>',
        }),
    )
    .exactOptional(),
  LogPublishingConfiguration: z
    .intersection(
      NodeLogPublishingConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Configuration properties for publishing to Amazon CloudWatch Logs.',
        }),
    )
    .exactOptional(),
})

export type UpdateNodeInput = z.infer<typeof UpdateNodeInputSchema>

export const VoteOnProposalInputSchema = z.object({
  VoterMemberId: z.intersection(
    ResourceIdStringSchema,
    z.any().meta({ description: 'The unique identifier of the member casting the vote. ' }),
  ),
  Vote: z.intersection(VoteValueSchema, z.any().meta({ description: ' The value of the vote. ' })),
})

export type VoteOnProposalInput = z.infer<typeof VoteOnProposalInputSchema>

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

export const getAccessorsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    nextToken: z.string().max(128).exactOptional(),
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
  }),
  response: ListAccessorsOutputSchema,
})

export const postAccessorsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ClientRequestToken: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI.',
      }),
    AccessorType: z
      .literal('BILLING_TOKEN')
      .meta({
        description:
          '<p>The type of accessor.</p> <note> <p>Currently, accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
      }),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          '<p>Tags to assign to the Accessor.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
      })
      .exactOptional(),
  }),
  response: CreateAccessorOutputSchema,
})

export const getAccessorsAccessorIdHandler = defineHandler({
  param: z.object({ AccessorId: z.string().min(1).max(32) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAccessorOutputSchema,
})

export const deleteAccessorsAccessorIdHandler = defineHandler({
  param: z.object({ AccessorId: z.string().min(1).max(32) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteAccessorOutputSchema,
})

export const getNetworksNetworkIdMembersHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32) }),
  query: z.object({
    name: z.string().exactOptional(),
    status: z
      .enum([
        'CREATING',
        'AVAILABLE',
        'CREATE_FAILED',
        'UPDATING',
        'DELETING',
        'DELETED',
        'INACCESSIBLE_ENCRYPTION_KEY',
      ])
      .exactOptional(),
    isOwned: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(20),
      )
      .exactOptional(),
    nextToken: z.string().max(128).exactOptional(),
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
  }),
  response: ListMembersOutputSchema,
})

export const postNetworksNetworkIdMembersHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ClientRequestToken: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
      }),
    InvitationId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'The unique identifier of the invitation that is sent to the member to join the network.',
      }),
    MemberConfiguration: z
      .object({
        Name: z
          .intersection(
            NetworkMemberNameStringSchema,
            z.any().meta({ description: 'The name of the member.' }),
          )
          .exactOptional(),
        Description: z
          .intersection(
            DescriptionStringSchema,
            z.any().meta({ description: 'An optional description of the member.' }),
          )
          .exactOptional(),
        FrameworkConfiguration: z
          .intersection(
            MemberFrameworkConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'Configuration properties of the blockchain framework relevant to the member.',
              }),
          )
          .exactOptional(),
        LogPublishingConfiguration: z
          .intersection(
            MemberLogPublishingConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
              }),
          )
          .exactOptional(),
        Tags: z
          .intersection(
            InputTagMapSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
              }),
          )
          .exactOptional(),
        KmsKeyArn: z
          .intersection(
            ArnStringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
      }),
  }),
  response: CreateMemberOutputSchema,
})

export const getNetworksHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    framework: z.enum(['HYPERLEDGER_FABRIC', 'ETHEREUM']).exactOptional(),
    status: z
      .enum(['CREATING', 'AVAILABLE', 'CREATE_FAILED', 'DELETING', 'DELETED'])
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10),
      )
      .exactOptional(),
    nextToken: z.string().max(128).exactOptional(),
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
  }),
  response: ListNetworksOutputSchema,
})

export const postNetworksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ClientRequestToken: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI. ',
      }),
    Name: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(64)
      .meta({ description: 'The name of the network.' }),
    Description: z
      .string()
      .max(128)
      .meta({ description: 'An optional description for the network.' })
      .exactOptional(),
    Framework: z
      .enum(['HYPERLEDGER_FABRIC', 'ETHEREUM'])
      .meta({ description: 'The blockchain framework that the network uses.' }),
    FrameworkVersion: z
      .string()
      .min(1)
      .max(8)
      .meta({ description: 'The version of the blockchain framework that the network uses.' }),
    FrameworkConfiguration: z
      .object({
        Fabric: z
          .intersection(
            NetworkFabricConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  ' Hyperledger Fabric configuration properties for a Managed Blockchain network that uses Hyperledger Fabric. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' Configuration properties relevant to the network for the blockchain framework that the network uses. ',
      })
      .exactOptional(),
    VotingPolicy: z
      .object({
        ApprovalThresholdPolicy: z
          .intersection(
            ApprovalThresholdPolicySchema,
            z
              .any()
              .meta({
                description:
                  'Defines the rules for the network for voting on proposals, such as the percentage of <code>YES</code> votes required for the proposal to be approved and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p> The voting rules for the network to decide if a proposal is accepted </p> <p>Applies only to Hyperledger Fabric.</p>',
      }),
    MemberConfiguration: z
      .object({
        Name: z
          .intersection(
            NetworkMemberNameStringSchema,
            z.any().meta({ description: 'The name of the member.' }),
          )
          .exactOptional(),
        Description: z
          .intersection(
            DescriptionStringSchema,
            z.any().meta({ description: 'An optional description of the member.' }),
          )
          .exactOptional(),
        FrameworkConfiguration: z
          .intersection(
            MemberFrameworkConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'Configuration properties of the blockchain framework relevant to the member.',
              }),
          )
          .exactOptional(),
        LogPublishingConfiguration: z
          .intersection(
            MemberLogPublishingConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
              }),
          )
          .exactOptional(),
        Tags: z
          .intersection(
            InputTagMapSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
              }),
          )
          .exactOptional(),
        KmsKeyArn: z
          .intersection(
            ArnStringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
      }),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          '<p>Tags to assign to the network.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
      })
      .exactOptional(),
  }),
  response: CreateNetworkOutputSchema,
})

export const getNetworksNetworkIdNodesHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32) }),
  query: z.object({
    memberId: z.string().min(1).max(32).exactOptional(),
    status: z
      .enum([
        'CREATING',
        'AVAILABLE',
        'UNHEALTHY',
        'CREATE_FAILED',
        'UPDATING',
        'DELETING',
        'DELETED',
        'FAILED',
        'INACCESSIBLE_ENCRYPTION_KEY',
      ])
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(20),
      )
      .exactOptional(),
    nextToken: z.string().max(128).exactOptional(),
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
  }),
  response: ListNodesOutputSchema,
})

export const postNetworksNetworkIdNodesHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ClientRequestToken: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
      }),
    MemberId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          '<p>The unique identifier of the member that owns this node.</p> <p>Applies only to Hyperledger Fabric.</p>',
      })
      .exactOptional(),
    NodeConfiguration: z
      .object({
        InstanceType: z
          .intersection(
            InstanceTypeStringSchema,
            z
              .any()
              .meta({ description: 'The Amazon Managed Blockchain instance type for the node.' }),
          )
          .exactOptional(),
        AvailabilityZone: z
          .intersection(
            AvailabilityZoneStringSchema,
            z
              .any()
              .meta({
                description:
                  'The Availability Zone in which the node exists. Required for Ethereum nodes. ',
              }),
          )
          .exactOptional(),
        LogPublishingConfiguration: z
          .intersection(
            NodeLogPublishingConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain. ',
              }),
          )
          .exactOptional(),
        StateDB: z
          .intersection(
            StateDBTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The state database that the node uses. Values are <code>LevelDB</code> or <code>CouchDB</code>. When using an Amazon Managed Blockchain network with Hyperledger Fabric version 1.4 or later, the default is <code>CouchDB</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configuration properties of a node.' }),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          '<p>Tags to assign to the node.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
      })
      .exactOptional(),
  }),
  response: CreateNodeOutputSchema,
})

export const getNetworksNetworkIdProposalsHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32) }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().max(128).exactOptional(),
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
  }),
  response: ListProposalsOutputSchema,
})

export const postNetworksNetworkIdProposalsHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ClientRequestToken: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
      }),
    MemberId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'The unique identifier of the member that is creating the proposal. This identifier is especially useful for identifying the member making the proposal when multiple members exist in a single Amazon Web Services account.',
      }),
    Actions: z
      .object({
        Invitations: z
          .intersection(
            InviteActionListSchema,
            z
              .any()
              .meta({
                description:
                  ' The actions to perform for an <code>APPROVED</code> proposal to invite an Amazon Web Services account to create a member and join the network. ',
              }),
          )
          .exactOptional(),
        Removals: z
          .intersection(
            RemoveActionListSchema,
            z
              .any()
              .meta({
                description:
                  ' The actions to perform for an <code>APPROVED</code> proposal to remove a member from the network, which deletes the member and all associated member resources from the network. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p> The actions to carry out if a proposal is <code>APPROVED</code>. </p> <p>Applies only to Hyperledger Fabric.</p>',
      }),
    Description: z
      .string()
      .max(128)
      .meta({
        description:
          'A description for the proposal that is visible to voting members, for example, "Proposal to add Example Corp. as member."',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          '<p>Tags to assign to the proposal.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
      })
      .exactOptional(),
  }),
  response: CreateProposalOutputSchema,
})

export const getNetworksNetworkIdMembersMemberIdHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32), memberId: z.string().min(1).max(32) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetMemberOutputSchema,
})

export const deleteNetworksNetworkIdMembersMemberIdHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32), memberId: z.string().min(1).max(32) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteMemberOutputSchema,
})

export const patchNetworksNetworkIdMembersMemberIdHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32), memberId: z.string().min(1).max(32) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    LogPublishingConfiguration: z
      .object({
        Fabric: z
          .intersection(
            MemberFabricLogPublishingConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
      })
      .exactOptional(),
  }),
  response: UpdateMemberOutputSchema,
})

export const getNetworksNetworkIdNodesNodeIdHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32), nodeId: z.string().min(1).max(32) }),
  query: z.object({ memberId: z.string().min(1).max(32).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetNodeOutputSchema,
})

export const deleteNetworksNetworkIdNodesNodeIdHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32), nodeId: z.string().min(1).max(32) }),
  query: z.object({ memberId: z.string().min(1).max(32).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteNodeOutputSchema,
})

export const patchNetworksNetworkIdNodesNodeIdHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32), nodeId: z.string().min(1).max(32) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MemberId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          '<p>The unique identifier of the member that owns the node.</p> <p>Applies only to Hyperledger Fabric.</p>',
      })
      .exactOptional(),
    LogPublishingConfiguration: z
      .object({
        Fabric: z
          .intersection(
            NodeFabricLogPublishingConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'Configuration properties for logging events associated with a node that is owned by a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
      })
      .exactOptional(),
  }),
  response: UpdateNodeOutputSchema,
})

export const getNetworksNetworkIdHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetNetworkOutputSchema,
})

export const getNetworksNetworkIdProposalsProposalIdHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32), proposalId: z.string().min(1).max(32) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetProposalOutputSchema,
})

export const getNetworksNetworkIdProposalsProposalIdVotesHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32), proposalId: z.string().min(1).max(32) }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().max(128).exactOptional(),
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
  }),
  response: ListProposalVotesOutputSchema,
})

export const postNetworksNetworkIdProposalsProposalIdVotesHandler = defineHandler({
  param: z.object({ networkId: z.string().min(1).max(32), proposalId: z.string().min(1).max(32) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    VoterMemberId: z
      .string()
      .min(1)
      .max(32)
      .meta({ description: 'The unique identifier of the member casting the vote. ' }),
    Vote: z.enum(['YES', 'NO']).meta({ description: ' The value of the vote. ' }),
  }),
  response: VoteOnProposalOutputSchema,
})

export const getInvitationsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().max(128).exactOptional(),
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
  }),
  response: ListInvitationsOutputSchema,
})

export const deleteInvitationsInvitationIdHandler = defineHandler({
  param: z.object({ invitationId: z.string().min(1).max(32) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RejectInvitationOutputSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:.+:.+:.+:.+:.+/)
      .min(1)
      .max(1011),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:.+:.+:.+:.+:.+/)
      .min(1)
      .max(1011),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The tags to assign to the specified resource. Tag values can be empty, for example, <code>"MyTagKey" : ""</code>. You can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:.+:.+:.+:.+:.+/)
      .min(1)
      .max(1011),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(0).max(200),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
