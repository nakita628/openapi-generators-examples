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

export const ResourceIdStringSchema = Type.String({
  ref: 'ResourceIdString',
  minLength: 1,
  maxLength: 32,
})

export type ResourceIdString = Static<typeof ResourceIdStringSchema>

export const AccessorBillingTokenStringSchema = Type.String({
  ref: 'AccessorBillingTokenString',
  minLength: 42,
  maxLength: 42,
})

export type AccessorBillingTokenString = Static<typeof AccessorBillingTokenStringSchema>

export const CreateAccessorOutputSchema = Type.Object(
  {
    AccessorId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the accessor.' }),
      ]),
    ),
    BillingToken: Type.Optional(
      Type.Intersect([
        AccessorBillingTokenStringSchema,
        Type.Any({
          description:
            'The billing token is a property of the Accessor. Use this token to make Ethereum API calls to your Ethereum node. The billing token is used to track your accessor object for billing Ethereum API requests made to your Ethereum nodes.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAccessorOutput' },
)

export type CreateAccessorOutput = Static<typeof CreateAccessorOutputSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ResourceLimitExceededExceptionSchema = Type.Any({
  ref: 'ResourceLimitExceededException',
})

export type ResourceLimitExceededException = Static<typeof ResourceLimitExceededExceptionSchema>

export const InternalServiceErrorExceptionSchema = Type.Any({
  ref: 'InternalServiceErrorException',
})

export type InternalServiceErrorException = Static<typeof InternalServiceErrorExceptionSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const CreateMemberOutputSchema = Type.Object(
  {
    MemberId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the member.' }),
      ]),
    ),
  },
  { ref: 'CreateMemberOutput' },
)

export type CreateMemberOutput = Static<typeof CreateMemberOutputSchema>

export const NetworkMemberNameStringSchema = Type.String({
  ref: 'NetworkMemberNameString',
  pattern: '^(?!-|[0-9])(?!.*-$)(?!.*?--)[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 64,
})

export type NetworkMemberNameString = Static<typeof NetworkMemberNameStringSchema>

export const DescriptionStringSchema = Type.String({ ref: 'DescriptionString', maxLength: 128 })

export type DescriptionString = Static<typeof DescriptionStringSchema>

export const UsernameStringSchema = Type.String({
  ref: 'UsernameString',
  pattern: '^[a-zA-Z][a-zA-Z0-9]*$',
  minLength: 1,
  maxLength: 16,
})

export type UsernameString = Static<typeof UsernameStringSchema>

export const PasswordStringSchema = Type.String({
  ref: 'PasswordString',
  pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?!.*[@\'\\\\"/])[a-zA-Z0-9\\S]*$',
  minLength: 8,
  maxLength: 32,
})

export type PasswordString = Static<typeof PasswordStringSchema>

export const MemberFabricConfigurationSchema = Type.Object(
  {
    AdminUsername: Type.Intersect([
      UsernameStringSchema,
      Type.Any({ description: "The user name for the member's initial administrative user." }),
    ]),
    AdminPassword: Type.Intersect([
      PasswordStringSchema,
      Type.Any({
        description:
          "The password for the member's initial administrative user. The <code>AdminPassword</code> must be at least 8 characters long and no more than 32 characters. It must contain at least one uppercase letter, one lowercase letter, and one digit. It cannot have a single quotation mark (‘), a double quotation marks (“), a forward slash(/), a backward slash(\\), @, or a space.",
      }),
    ]),
  },
  {
    ref: 'MemberFabricConfiguration',
    description:
      'Configuration properties for Hyperledger Fabric for a member in a Managed Blockchain network that is using the Hyperledger Fabric framework.',
  },
)

export type MemberFabricConfiguration = Static<typeof MemberFabricConfigurationSchema>

export const MemberFrameworkConfigurationSchema = Type.Object(
  {
    Fabric: Type.Optional(
      Type.Intersect([
        MemberFabricConfigurationSchema,
        Type.Any({
          description:
            'Attributes of Hyperledger Fabric for a member on a Managed Blockchain network that uses Hyperledger Fabric.',
        }),
      ]),
    ),
  },
  {
    ref: 'MemberFrameworkConfiguration',
    description:
      'Configuration properties relevant to a member for the blockchain framework that the Managed Blockchain network uses.',
  },
)

export type MemberFrameworkConfiguration = Static<typeof MemberFrameworkConfigurationSchema>

export const EnabledSchema = Type.Boolean({ ref: 'Enabled' })

export type Enabled = Static<typeof EnabledSchema>

export const LogConfigurationSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({ description: 'Indicates whether logging is enabled.' }),
      ]),
    ),
  },
  { ref: 'LogConfiguration', description: 'A configuration for logging events.' },
)

export type LogConfiguration = Static<typeof LogConfigurationSchema>

export const LogConfigurationsSchema = Type.Object(
  {
    Cloudwatch: Type.Optional(
      Type.Intersect([
        LogConfigurationSchema,
        Type.Any({ description: 'Parameters for publishing logs to Amazon CloudWatch Logs.' }),
      ]),
    ),
  },
  { ref: 'LogConfigurations', description: 'A collection of log configurations.' },
)

export type LogConfigurations = Static<typeof LogConfigurationsSchema>

export const MemberFabricLogPublishingConfigurationSchema = Type.Object(
  {
    CaLogs: Type.Optional(
      Type.Intersect([
        LogConfigurationsSchema,
        Type.Any({
          description:
            "Configuration properties for logging events associated with a member's Certificate Authority (CA). CA logs help you determine when a member in your account joins the network, or when new peers register with a member CA.",
        }),
      ]),
    ),
  },
  {
    ref: 'MemberFabricLogPublishingConfiguration',
    description:
      'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
  },
)

export type MemberFabricLogPublishingConfiguration = Static<
  typeof MemberFabricLogPublishingConfigurationSchema
>

export const MemberLogPublishingConfigurationSchema = Type.Object(
  {
    Fabric: Type.Optional(
      Type.Intersect([
        MemberFabricLogPublishingConfigurationSchema,
        Type.Any({
          description:
            'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
        }),
      ]),
    ),
  },
  {
    ref: 'MemberLogPublishingConfiguration',
    description:
      'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
  },
)

export type MemberLogPublishingConfiguration = Static<typeof MemberLogPublishingConfigurationSchema>

export const InputTagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'InputTagMap',
  minProperties: 0,
  maxProperties: 50,
})

export type InputTagMap = Static<typeof InputTagMapSchema>

export const ArnStringSchema = Type.String({
  ref: 'ArnString',
  pattern: '^arn:.+:.+:.+:.+:.+',
  minLength: 1,
  maxLength: 1011,
})

export type ArnString = Static<typeof ArnStringSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceNotReadyExceptionSchema = Type.Any({ ref: 'ResourceNotReadyException' })

export type ResourceNotReadyException = Static<typeof ResourceNotReadyExceptionSchema>

export const CreateNetworkOutputSchema = Type.Object(
  {
    NetworkId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier for the network.' }),
      ]),
    ),
    MemberId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier for the first member within the network.' }),
      ]),
    ),
  },
  { ref: 'CreateNetworkOutput' },
)

export type CreateNetworkOutput = Static<typeof CreateNetworkOutputSchema>

export const EditionSchema = Type.Union([Type.Literal('STARTER'), Type.Literal('STANDARD')], {
  ref: 'Edition',
})

export type Edition = Static<typeof EditionSchema>

export const NetworkFabricConfigurationSchema = Type.Object(
  {
    Edition: Type.Intersect([
      EditionSchema,
      Type.Any({
        description:
          'The edition of Amazon Managed Blockchain that the network uses. For more information, see <a href="http://aws.amazon.com/managed-blockchain/pricing/">Amazon Managed Blockchain Pricing</a>.',
      }),
    ]),
  },
  {
    ref: 'NetworkFabricConfiguration',
    description: 'Hyperledger Fabric configuration properties for the network.',
  },
)

export type NetworkFabricConfiguration = Static<typeof NetworkFabricConfigurationSchema>

export const ThresholdPercentageIntSchema = Type.Integer({
  ref: 'ThresholdPercentageInt',
  minimum: 0,
  maximum: 100,
})

export type ThresholdPercentageInt = Static<typeof ThresholdPercentageIntSchema>

export const ProposalDurationIntSchema = Type.Integer({
  ref: 'ProposalDurationInt',
  minimum: 1,
  maximum: 168,
})

export type ProposalDurationInt = Static<typeof ProposalDurationIntSchema>

export const ThresholdComparatorSchema = Type.Union(
  [Type.Literal('GREATER_THAN'), Type.Literal('GREATER_THAN_OR_EQUAL_TO')],
  { ref: 'ThresholdComparator' },
)

export type ThresholdComparator = Static<typeof ThresholdComparatorSchema>

export const ApprovalThresholdPolicySchema = Type.Object(
  {
    ThresholdPercentage: Type.Optional(
      Type.Intersect([
        ThresholdPercentageIntSchema,
        Type.Any({
          description:
            'The percentage of votes among all members that must be <code>YES</code> for a proposal to be approved. For example, a <code>ThresholdPercentage</code> value of <code>50</code> indicates 50%. The <code>ThresholdComparator</code> determines the precise comparison. If a <code>ThresholdPercentage</code> value of <code>50</code> is specified on a network with 10 members, along with a <code>ThresholdComparator</code> value of <code>GREATER_THAN</code>, this indicates that 6 <code>YES</code> votes are required for the proposal to be approved.',
        }),
      ]),
    ),
    ProposalDurationInHours: Type.Optional(
      Type.Intersect([
        ProposalDurationIntSchema,
        Type.Any({
          description:
            "The duration from the time that a proposal is created until it expires. If members cast neither the required number of <code>YES</code> votes to approve the proposal nor the number of <code>NO</code> votes required to reject it before the duration expires, the proposal is <code>EXPIRED</code> and <code>ProposalActions</code> aren't carried out.",
        }),
      ]),
    ),
    ThresholdComparator: Type.Optional(
      Type.Intersect([
        ThresholdComparatorSchema,
        Type.Any({
          description:
            'Determines whether the vote percentage must be greater than the <code>ThresholdPercentage</code> or must be greater than or equal to the <code>ThreholdPercentage</code> to be approved.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApprovalThresholdPolicy',
    description:
      '<p>A policy type that defines the voting rules for the network. The rules decide if a proposal is approved. Approval may be based on criteria such as the percentage of <code>YES</code> votes and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export type ApprovalThresholdPolicy = Static<typeof ApprovalThresholdPolicySchema>

export const CreateNodeOutputSchema = Type.Object(
  {
    NodeId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the node.' }),
      ]),
    ),
  },
  { ref: 'CreateNodeOutput' },
)

export type CreateNodeOutput = Static<typeof CreateNodeOutputSchema>

export const InstanceTypeStringSchema = Type.String({ ref: 'InstanceTypeString' })

export type InstanceTypeString = Static<typeof InstanceTypeStringSchema>

export const AvailabilityZoneStringSchema = Type.String({ ref: 'AvailabilityZoneString' })

export type AvailabilityZoneString = Static<typeof AvailabilityZoneStringSchema>

export const NodeFabricLogPublishingConfigurationSchema = Type.Object(
  {
    ChaincodeLogs: Type.Optional(
      Type.Intersect([
        LogConfigurationsSchema,
        Type.Any({
          description:
            'Configuration properties for logging events associated with chaincode execution on a peer node. Chaincode logs contain the results of instantiating, invoking, and querying the chaincode. A peer can run multiple instances of chaincode. When enabled, a log stream is created for all chaincodes, with an individual log stream for each chaincode.',
        }),
      ]),
    ),
    PeerLogs: Type.Optional(
      Type.Intersect([
        LogConfigurationsSchema,
        Type.Any({
          description:
            'Configuration properties for a peer node log. Peer node logs contain messages generated when your client submits transaction proposals to peer nodes, requests to join channels, enrolls an admin peer, and lists the chaincode instances on a peer node. ',
        }),
      ]),
    ),
  },
  {
    ref: 'NodeFabricLogPublishingConfiguration',
    description:
      'Configuration properties for logging events associated with a peer node owned by a member in a Managed Blockchain network.',
  },
)

export type NodeFabricLogPublishingConfiguration = Static<
  typeof NodeFabricLogPublishingConfigurationSchema
>

export const NodeLogPublishingConfigurationSchema = Type.Object(
  {
    Fabric: Type.Optional(
      Type.Intersect([
        NodeFabricLogPublishingConfigurationSchema,
        Type.Any({
          description:
            'Configuration properties for logging events associated with a node that is owned by a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
        }),
      ]),
    ),
  },
  {
    ref: 'NodeLogPublishingConfiguration',
    description:
      'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
  },
)

export type NodeLogPublishingConfiguration = Static<typeof NodeLogPublishingConfigurationSchema>

export const StateDBTypeSchema = Type.Union([Type.Literal('LevelDB'), Type.Literal('CouchDB')], {
  ref: 'StateDBType',
})

export type StateDBType = Static<typeof StateDBTypeSchema>

export const CreateProposalOutputSchema = Type.Object(
  {
    ProposalId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the proposal.' }),
      ]),
    ),
  },
  { ref: 'CreateProposalOutput' },
)

export type CreateProposalOutput = Static<typeof CreateProposalOutputSchema>

export const PrincipalStringSchema = Type.String({ ref: 'PrincipalString' })

export type PrincipalString = Static<typeof PrincipalStringSchema>

export const InviteActionSchema = Type.Object(
  {
    Principal: Type.Intersect([
      PrincipalStringSchema,
      Type.Any({ description: 'The Amazon Web Services account ID to invite.' }),
    ]),
  },
  {
    ref: 'InviteAction',
    description:
      '<p>An action to invite a specific Amazon Web Services account to create a member and join the network. The <code>InviteAction</code> is carried out when a <code>Proposal</code> is <code>APPROVED</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export type InviteAction = Static<typeof InviteActionSchema>

export const InviteActionListSchema = Type.Array(InviteActionSchema, { ref: 'InviteActionList' })

export type InviteActionList = Static<typeof InviteActionListSchema>

export const RemoveActionSchema = Type.Object(
  {
    MemberId: Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({ description: 'The unique identifier of the member to remove.' }),
    ]),
  },
  {
    ref: 'RemoveAction',
    description:
      '<p>An action to remove a member from a Managed Blockchain network as the result of a removal proposal that is <code>APPROVED</code>. The member and all associated resources are deleted from the network.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export type RemoveAction = Static<typeof RemoveActionSchema>

export const RemoveActionListSchema = Type.Array(RemoveActionSchema, { ref: 'RemoveActionList' })

export type RemoveActionList = Static<typeof RemoveActionListSchema>

export const DeleteAccessorOutputSchema = Type.Object({}, { ref: 'DeleteAccessorOutput' })

export type DeleteAccessorOutput = Static<typeof DeleteAccessorOutputSchema>

export const DeleteMemberOutputSchema = Type.Object({}, { ref: 'DeleteMemberOutput' })

export type DeleteMemberOutput = Static<typeof DeleteMemberOutputSchema>

export const DeleteNodeOutputSchema = Type.Object({}, { ref: 'DeleteNodeOutput' })

export type DeleteNodeOutput = Static<typeof DeleteNodeOutputSchema>

export const AccessorTypeSchema = Type.Literal('BILLING_TOKEN', { ref: 'AccessorType' })

export type AccessorType = Static<typeof AccessorTypeSchema>

export const AccessorStatusSchema = Type.Union(
  [Type.Literal('AVAILABLE'), Type.Literal('PENDING_DELETION'), Type.Literal('DELETED')],
  { ref: 'AccessorStatus' },
)

export type AccessorStatus = Static<typeof AccessorStatusSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const OutputTagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'OutputTagMap',
  minProperties: 0,
  maxProperties: 200,
})

export type OutputTagMap = Static<typeof OutputTagMapSchema>

export const AccessorSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the accessor.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        AccessorTypeSchema,
        Type.Any({
          description:
            '<p>The type of the accessor.</p> <note> <p>Currently, accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
        }),
      ]),
    ),
    BillingToken: Type.Optional(
      Type.Intersect([
        AccessorBillingTokenStringSchema,
        Type.Any({
          description:
            'The billing token is a property of the accessor. Use this token to make Ethereum API calls to your Ethereum node. The billing token is used to track your accessor object for billing Ethereum API requests made to your Ethereum nodes.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AccessorStatusSchema,
        Type.Any({ description: 'The current status of the accessor.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The creation date and time of the accessor.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the accessor. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        OutputTagMapSchema,
        Type.Any({
          description:
            '<p>The tags assigned to the Accessor.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'Accessor', description: 'The properties of the Accessor.' },
)

export type Accessor = Static<typeof AccessorSchema>

export const GetAccessorOutputSchema = Type.Object(
  {
    Accessor: Type.Optional(
      Type.Intersect([
        AccessorSchema,
        Type.Any({ description: 'The properties of the accessor.' }),
      ]),
    ),
  },
  { ref: 'GetAccessorOutput' },
)

export type GetAccessorOutput = Static<typeof GetAccessorOutputSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const MemberFabricAttributesSchema = Type.Object(
  {
    AdminUsername: Type.Optional(
      Type.Intersect([
        UsernameStringSchema,
        Type.Any({
          description: 'The user name for the initial administrator user for the member.',
        }),
      ]),
    ),
    CaEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The endpoint used to access the member's certificate authority.",
        }),
      ]),
    ),
  },
  {
    ref: 'MemberFabricAttributes',
    description:
      'Attributes of Hyperledger Fabric for a member in a Managed Blockchain network using the Hyperledger Fabric framework.',
  },
)

export type MemberFabricAttributes = Static<typeof MemberFabricAttributesSchema>

export const MemberFrameworkAttributesSchema = Type.Object(
  {
    Fabric: Type.Optional(
      Type.Intersect([
        MemberFabricAttributesSchema,
        Type.Any({
          description:
            'Attributes of Hyperledger Fabric relevant to a member on a Managed Blockchain network that uses Hyperledger Fabric.',
        }),
      ]),
    ),
  },
  {
    ref: 'MemberFrameworkAttributes',
    description:
      'Attributes relevant to a member for the blockchain framework that the Managed Blockchain network uses.',
  },
)

export type MemberFrameworkAttributes = Static<typeof MemberFrameworkAttributesSchema>

export const MemberStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
    Type.Literal('INACCESSIBLE_ENCRYPTION_KEY'),
  ],
  { ref: 'MemberStatus' },
)

export type MemberStatus = Static<typeof MemberStatusSchema>

export const MemberSchema = Type.Object(
  {
    NetworkId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({
          description: 'The unique identifier of the network to which the member belongs.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the member.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NetworkMemberNameStringSchema,
        Type.Any({ description: 'The name of the member.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'An optional description for the member.' }),
      ]),
    ),
    FrameworkAttributes: Type.Optional(
      Type.Intersect([
        MemberFrameworkAttributesSchema,
        Type.Any({
          description:
            'Attributes relevant to a member for the blockchain framework that the Managed Blockchain network uses.',
        }),
      ]),
    ),
    LogPublishingConfiguration: Type.Optional(
      Type.Intersect([
        MemberLogPublishingConfigurationSchema,
        Type.Any({
          description: 'Configuration properties for logging events associated with a member.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        MemberStatusSchema,
        Type.Any({
          description:
            "<p>The status of a member.</p> <ul> <li> <p> <code>CREATING</code> - The Amazon Web Services account is in the process of creating a member.</p> </li> <li> <p> <code>AVAILABLE</code> - The member has been created and can participate in the network.</p> </li> <li> <p> <code>CREATE_FAILED</code> - The Amazon Web Services account attempted to create a member and creation failed.</p> </li> <li> <p> <code>UPDATING</code> - The member is in the process of being updated.</p> </li> <li> <p> <code>DELETING</code> - The member and all associated resources are in the process of being deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>DELETED</code> - The member can no longer participate on the network and all associated resources are deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_KEY</code> - The member is impaired and might not function as expected because it cannot access the specified customer managed key in KMS for encryption at rest. Either the KMS key was disabled or deleted, or the grants on the key were revoked.</p> <p>The effect of disabling or deleting a key or of revoking a grant isn't immediate. It might take some time for the member resource to discover that the key is inaccessible. When a resource is in this state, we recommend deleting and recreating the resource.</p> </li> </ul>",
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the member was created.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        OutputTagMapSchema,
        Type.Any({
          description:
            '<p>Tags assigned to the member. Tags consist of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the member. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) that the member uses for encryption at rest. If the value of this parameter is <code>"AWS Owned KMS Key"</code>, the member uses an Amazon Web Services owned KMS key for encryption. This parameter is inherited by the nodes that this member owns.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Member',
    description:
      '<p>Member configuration properties.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export type Member = Static<typeof MemberSchema>

export const GetMemberOutputSchema = Type.Object(
  {
    Member: Type.Optional(
      Type.Intersect([MemberSchema, Type.Any({ description: 'The properties of a member.' })]),
    ),
  },
  { ref: 'GetMemberOutput' },
)

export type GetMemberOutput = Static<typeof GetMemberOutputSchema>

export const NameStringSchema = Type.String({
  ref: 'NameString',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 64,
})

export type NameString = Static<typeof NameStringSchema>

export const FrameworkSchema = Type.Union(
  [Type.Literal('HYPERLEDGER_FABRIC'), Type.Literal('ETHEREUM')],
  { ref: 'Framework' },
)

export type Framework = Static<typeof FrameworkSchema>

export const FrameworkVersionStringSchema = Type.String({
  ref: 'FrameworkVersionString',
  minLength: 1,
  maxLength: 8,
})

export type FrameworkVersionString = Static<typeof FrameworkVersionStringSchema>

export const NetworkFabricAttributesSchema = Type.Object(
  {
    OrderingServiceEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The endpoint of the ordering service for the network.' }),
      ]),
    ),
    Edition: Type.Optional(
      Type.Intersect([
        EditionSchema,
        Type.Any({
          description:
            'The edition of Amazon Managed Blockchain that Hyperledger Fabric uses. For more information, see <a href="http://aws.amazon.com/managed-blockchain/pricing/">Amazon Managed Blockchain Pricing</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkFabricAttributes',
    description: 'Attributes of Hyperledger Fabric for a network.',
  },
)

export type NetworkFabricAttributes = Static<typeof NetworkFabricAttributesSchema>

export const NetworkEthereumAttributesSchema = Type.Object(
  {
    ChainId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Ethereum <code>CHAIN_ID</code> associated with the Ethereum network. Chain IDs are as follows:</p> <ul> <li> <p>mainnet = <code>1</code> </p> </li> <li> <p>goerli = <code>5</code> </p> </li> <li> <p>rinkeby = <code>4</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'NetworkEthereumAttributes', description: 'Attributes of Ethereum for a network. ' },
)

export type NetworkEthereumAttributes = Static<typeof NetworkEthereumAttributesSchema>

export const NetworkFrameworkAttributesSchema = Type.Object(
  {
    Fabric: Type.Optional(
      Type.Intersect([
        NetworkFabricAttributesSchema,
        Type.Any({
          description:
            'Attributes of Hyperledger Fabric for a Managed Blockchain network that uses Hyperledger Fabric.',
        }),
      ]),
    ),
    Ethereum: Type.Optional(
      Type.Intersect([
        NetworkEthereumAttributesSchema,
        Type.Any({
          description:
            'Attributes of an Ethereum network for Managed Blockchain resources participating in an Ethereum network. ',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkFrameworkAttributes',
    description:
      'Attributes relevant to the network for the blockchain framework that the network uses.',
  },
)

export type NetworkFrameworkAttributes = Static<typeof NetworkFrameworkAttributesSchema>

export const VotingPolicySchema = Type.Object(
  {
    ApprovalThresholdPolicy: Type.Optional(
      Type.Intersect([
        ApprovalThresholdPolicySchema,
        Type.Any({
          description:
            'Defines the rules for the network for voting on proposals, such as the percentage of <code>YES</code> votes required for the proposal to be approved and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.',
        }),
      ]),
    ),
  },
  {
    ref: 'VotingPolicy',
    description:
      '<p> The voting rules for the network to decide if a proposal is accepted </p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export type VotingPolicy = Static<typeof VotingPolicySchema>

export const NetworkStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'NetworkStatus' },
)

export type NetworkStatus = Static<typeof NetworkStatusSchema>

export const NetworkSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the network.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the network.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'Attributes of the blockchain framework for the network.' }),
      ]),
    ),
    Framework: Type.Optional(
      Type.Intersect([
        FrameworkSchema,
        Type.Any({ description: 'The blockchain framework that the network uses.' }),
      ]),
    ),
    FrameworkVersion: Type.Optional(
      Type.Intersect([
        FrameworkVersionStringSchema,
        Type.Any({ description: 'The version of the blockchain framework that the network uses.' }),
      ]),
    ),
    FrameworkAttributes: Type.Optional(
      Type.Intersect([
        NetworkFrameworkAttributesSchema,
        Type.Any({ description: 'Attributes of the blockchain framework that the network uses.' }),
      ]),
    ),
    VpcEndpointServiceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The VPC endpoint service name of the VPC endpoint service of the network. Members use the VPC endpoint service name to create a VPC endpoint to access network resources.',
        }),
      ]),
    ),
    VotingPolicy: Type.Optional(
      Type.Intersect([
        VotingPolicySchema,
        Type.Any({
          description:
            'The voting rules that the network uses to decide if a proposal is accepted.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        NetworkStatusSchema,
        Type.Any({ description: 'The current status of the network.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the network was created.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        OutputTagMapSchema,
        Type.Any({
          description:
            '<p>Tags assigned to the network. Each tag consists of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the network. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
  },
  { ref: 'Network', description: 'Network configuration properties.' },
)

export type Network = Static<typeof NetworkSchema>

export const GetNetworkOutputSchema = Type.Object(
  {
    Network: Type.Optional(
      Type.Intersect([
        NetworkSchema,
        Type.Any({ description: 'An object containing network configuration parameters.' }),
      ]),
    ),
  },
  { ref: 'GetNetworkOutput' },
)

export type GetNetworkOutput = Static<typeof GetNetworkOutputSchema>

export const NodeFabricAttributesSchema = Type.Object(
  {
    PeerEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The endpoint that identifies the peer node for all services except peer channel-based event services.',
        }),
      ]),
    ),
    PeerEventEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The endpoint that identifies the peer node for peer channel-based event services.',
        }),
      ]),
    ),
  },
  {
    ref: 'NodeFabricAttributes',
    description:
      'Attributes of Hyperledger Fabric for a peer node on a Hyperledger Fabric network on Managed Blockchain.',
  },
)

export type NodeFabricAttributes = Static<typeof NodeFabricAttributesSchema>

export const NodeEthereumAttributesSchema = Type.Object(
  {
    HttpEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The endpoint on which the Ethereum node listens to run Ethereum API methods over HTTP connections from a client. Use this endpoint in client code for smart contracts when using an HTTP connection. Connections to this endpoint are authenticated using <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.',
        }),
      ]),
    ),
    WebSocketEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The endpoint on which the Ethereum node listens to run Ethereum JSON-RPC methods over WebSocket connections from a client. Use this endpoint in client code for smart contracts when using a WebSocket connection. Connections to this endpoint are authenticated using <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.',
        }),
      ]),
    ),
  },
  { ref: 'NodeEthereumAttributes', description: 'Attributes of an Ethereum node.' },
)

export type NodeEthereumAttributes = Static<typeof NodeEthereumAttributesSchema>

export const NodeFrameworkAttributesSchema = Type.Object(
  {
    Fabric: Type.Optional(
      Type.Intersect([
        NodeFabricAttributesSchema,
        Type.Any({
          description:
            'Attributes of Hyperledger Fabric for a peer node on a Managed Blockchain network that uses Hyperledger Fabric.',
        }),
      ]),
    ),
    Ethereum: Type.Optional(
      Type.Intersect([
        NodeEthereumAttributesSchema,
        Type.Any({
          description:
            'Attributes of Ethereum for a node on a Managed Blockchain network that uses Ethereum. ',
        }),
      ]),
    ),
  },
  {
    ref: 'NodeFrameworkAttributes',
    description:
      'Attributes relevant to a node on a Managed Blockchain network for the blockchain framework that the network uses.',
  },
)

export type NodeFrameworkAttributes = Static<typeof NodeFrameworkAttributesSchema>

export const NodeStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('UNHEALTHY'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
    Type.Literal('FAILED'),
    Type.Literal('INACCESSIBLE_ENCRYPTION_KEY'),
  ],
  { ref: 'NodeStatus' },
)

export type NodeStatus = Static<typeof NodeStatusSchema>

export const NodeSchema = Type.Object(
  {
    NetworkId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the network that the node is on.' }),
      ]),
    ),
    MemberId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({
          description:
            '<p>The unique identifier of the member to which the node belongs.</p> <p>Applies only to Hyperledger Fabric.</p>',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the node.' }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        InstanceTypeStringSchema,
        Type.Any({ description: 'The instance type of the node.' }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        AvailabilityZoneStringSchema,
        Type.Any({
          description:
            'The Availability Zone in which the node exists. Required for Ethereum nodes. ',
        }),
      ]),
    ),
    FrameworkAttributes: Type.Optional(
      Type.Intersect([
        NodeFrameworkAttributesSchema,
        Type.Any({ description: 'Attributes of the blockchain framework being used.' }),
      ]),
    ),
    LogPublishingConfiguration: Type.Optional(
      Type.Intersect([
        NodeLogPublishingConfigurationSchema,
        Type.Any({
          description:
            'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
        }),
      ]),
    ),
    StateDB: Type.Optional(
      Type.Intersect([
        StateDBTypeSchema,
        Type.Any({
          description:
            '<p>The state database that the node uses. Values are <code>LevelDB</code> or <code>CouchDB</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        NodeStatusSchema,
        Type.Any({
          description:
            "<p>The status of the node.</p> <ul> <li> <p> <code>CREATING</code> - The Amazon Web Services account is in the process of creating a node.</p> </li> <li> <p> <code>AVAILABLE</code> - The node has been created and can participate in the network.</p> </li> <li> <p> <code>UNHEALTHY</code> - The node is impaired and might not function as expected. Amazon Managed Blockchain automatically finds nodes in this state and tries to recover them. If a node is recoverable, it returns to <code>AVAILABLE</code>. Otherwise, it moves to <code>FAILED</code> status.</p> </li> <li> <p> <code>CREATE_FAILED</code> - The Amazon Web Services account attempted to create a node and creation failed.</p> </li> <li> <p> <code>UPDATING</code> - The node is in the process of being updated.</p> </li> <li> <p> <code>DELETING</code> - The node is in the process of being deleted.</p> </li> <li> <p> <code>DELETED</code> - The node can no longer participate on the network.</p> </li> <li> <p> <code>FAILED</code> - The node is no longer functional, cannot be recovered, and must be deleted.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_KEY</code> - The node is impaired and might not function as expected because it cannot access the specified customer managed key in KMS for encryption at rest. Either the KMS key was disabled or deleted, or the grants on the key were revoked.</p> <p>The effect of disabling or deleting a key or of revoking a grant isn't immediate. It might take some time for the node resource to discover that the key is inaccessible. When a resource is in this state, we recommend deleting and recreating the resource.</p> </li> </ul>",
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the node was created.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        OutputTagMapSchema,
        Type.Any({
          description:
            '<p>Tags assigned to the node. Each tag consists of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the node. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) that the node uses for encryption at rest. If the value of this parameter is <code>"AWS Owned KMS Key"</code>, the node uses an Amazon Web Services owned KMS key for encryption. The node inherits this parameter from the member that it belongs to.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Applies only to Hyperledger Fabric.</p>',
        }),
      ]),
    ),
  },
  { ref: 'Node', description: 'Configuration properties of a node.' },
)

export type Node = Static<typeof NodeSchema>

export const GetNodeOutputSchema = Type.Object(
  {
    Node: Type.Optional(
      Type.Intersect([
        NodeSchema,
        Type.Any({ description: 'Properties of the node configuration.' }),
      ]),
    ),
  },
  { ref: 'GetNodeOutput' },
)

export type GetNodeOutput = Static<typeof GetNodeOutputSchema>

export const ProposalActionsSchema = Type.Object(
  {
    Invitations: Type.Optional(
      Type.Intersect([
        InviteActionListSchema,
        Type.Any({
          description:
            ' The actions to perform for an <code>APPROVED</code> proposal to invite an Amazon Web Services account to create a member and join the network. ',
        }),
      ]),
    ),
    Removals: Type.Optional(
      Type.Intersect([
        RemoveActionListSchema,
        Type.Any({
          description:
            ' The actions to perform for an <code>APPROVED</code> proposal to remove a member from the network, which deletes the member and all associated member resources from the network. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ProposalActions',
    description:
      '<p> The actions to carry out if a proposal is <code>APPROVED</code>. </p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export type ProposalActions = Static<typeof ProposalActionsSchema>

export const ProposalStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('APPROVED'),
    Type.Literal('REJECTED'),
    Type.Literal('EXPIRED'),
    Type.Literal('ACTION_FAILED'),
  ],
  { ref: 'ProposalStatus' },
)

export type ProposalStatus = Static<typeof ProposalStatusSchema>

export const VoteCountSchema = Type.Integer({ ref: 'VoteCount' })

export type VoteCount = Static<typeof VoteCountSchema>

export const ProposalSchema = Type.Object(
  {
    ProposalId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the proposal.' }),
      ]),
    ),
    NetworkId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({
          description: 'The unique identifier of the network for which the proposal is made.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The description of the proposal.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        ProposalActionsSchema,
        Type.Any({
          description:
            'The actions to perform on the network if the proposal is <code>APPROVED</code>.',
        }),
      ]),
    ),
    ProposedByMemberId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the member that created the proposal.' }),
      ]),
    ),
    ProposedByMemberName: Type.Optional(
      Type.Intersect([
        NetworkMemberNameStringSchema,
        Type.Any({ description: 'The name of the member that created the proposal.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ProposalStatusSchema,
        Type.Any({
          description:
            "<p>The status of the proposal. Values are as follows:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - The proposal is active and open for member voting.</p> </li> <li> <p> <code>APPROVED</code> - The proposal was approved with sufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified proposal actions are carried out.</p> </li> <li> <p> <code>REJECTED</code> - The proposal was rejected with insufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>EXPIRED</code> - Members didn't cast the number of votes required to determine the proposal outcome before the proposal expired. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>ACTION_FAILED</code> - One or more of the specified <code>ProposalActions</code> in a proposal that was approved couldn't be completed because of an error. The <code>ACTION_FAILED</code> status occurs even if only one ProposalAction fails and other actions are successful.</p> </li> </ul>",
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The date and time that the proposal was created. ' }),
      ]),
    ),
    ExpirationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            " The date and time that the proposal expires. This is the <code>CreationDate</code> plus the <code>ProposalDurationInHours</code> that is specified in the <code>ProposalThresholdPolicy</code>. After this date and time, if members haven't cast enough votes to determine the outcome according to the voting policy, the proposal is <code>EXPIRED</code> and <code>Actions</code> aren't carried out. ",
        }),
      ]),
    ),
    YesVoteCount: Type.Optional(
      Type.Intersect([
        VoteCountSchema,
        Type.Any({
          description:
            ' The current total of <code>YES</code> votes cast on the proposal by members. ',
        }),
      ]),
    ),
    NoVoteCount: Type.Optional(
      Type.Intersect([
        VoteCountSchema,
        Type.Any({
          description:
            ' The current total of <code>NO</code> votes cast on the proposal by members. ',
        }),
      ]),
    ),
    OutstandingVoteCount: Type.Optional(
      Type.Intersect([
        VoteCountSchema,
        Type.Any({
          description:
            ' The number of votes remaining to be cast on the proposal by members. In other words, the number of members minus the sum of <code>YES</code> votes and <code>NO</code> votes. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        OutputTagMapSchema,
        Type.Any({
          description:
            '<p>Tags assigned to the proposal. Each tag consists of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the proposal. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Proposal',
    description:
      '<p>Properties of a proposal on a Managed Blockchain network.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export type Proposal = Static<typeof ProposalSchema>

export const GetProposalOutputSchema = Type.Object(
  {
    Proposal: Type.Optional(
      Type.Intersect([ProposalSchema, Type.Any({ description: 'Information about a proposal.' })]),
    ),
  },
  { ref: 'GetProposalOutput' },
)

export type GetProposalOutput = Static<typeof GetProposalOutputSchema>

export const AccessorSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the accessor.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        AccessorTypeSchema,
        Type.Any({
          description:
            '<p>The type of the accessor.</p> <note> <p>Currently accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AccessorStatusSchema,
        Type.Any({ description: 'The current status of the accessor.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The creation date and time of the accessor.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the accessor. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
  },
  { ref: 'AccessorSummary', description: 'A summary of accessor properties.' },
)

export type AccessorSummary = Static<typeof AccessorSummarySchema>

export const AccessorSummaryListSchema = Type.Array(AccessorSummarySchema, {
  ref: 'AccessorSummaryList',
})

export type AccessorSummaryList = Static<typeof AccessorSummaryListSchema>

export const PaginationTokenSchema = Type.String({ ref: 'PaginationToken', maxLength: 128 })

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListAccessorsOutputSchema = Type.Object(
  {
    Accessors: Type.Optional(
      Type.Intersect([
        AccessorSummaryListSchema,
        Type.Any({
          description:
            'An array of AccessorSummary objects that contain configuration properties for each accessor.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: ' The pagination token that indicates the next set of results to retrieve. ',
        }),
      ]),
    ),
  },
  { ref: 'ListAccessorsOutput' },
)

export type ListAccessorsOutput = Static<typeof ListAccessorsOutputSchema>

export const InvitationStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('ACCEPTED'),
    Type.Literal('ACCEPTING'),
    Type.Literal('REJECTED'),
    Type.Literal('EXPIRED'),
  ],
  { ref: 'InvitationStatus' },
)

export type InvitationStatus = Static<typeof InvitationStatusSchema>

export const NetworkSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the network.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the network.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'An optional description of the network.' }),
      ]),
    ),
    Framework: Type.Optional(
      Type.Intersect([
        FrameworkSchema,
        Type.Any({ description: 'The blockchain framework that the network uses.' }),
      ]),
    ),
    FrameworkVersion: Type.Optional(
      Type.Intersect([
        FrameworkVersionStringSchema,
        Type.Any({ description: 'The version of the blockchain framework that the network uses.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        NetworkStatusSchema,
        Type.Any({ description: 'The current status of the network.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the network was created.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the network. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
  },
  { ref: 'NetworkSummary', description: 'A summary of network configuration properties.' },
)

export type NetworkSummary = Static<typeof NetworkSummarySchema>

export const InvitationSchema = Type.Object(
  {
    InvitationId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier for the invitation.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the invitation was created.' }),
      ]),
    ),
    ExpirationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the invitation expires. This is the <code>CreationDate</code> plus the <code>ProposalDurationInHours</code> that is specified in the <code>ProposalThresholdPolicy</code>. After this date and time, the invitee can no longer create a member and join the network using this <code>InvitationId</code>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InvitationStatusSchema,
        Type.Any({
          description:
            "<p>The status of the invitation:</p> <ul> <li> <p> <code>PENDING</code> - The invitee hasn't created a member to join the network, and the invitation hasn't yet expired.</p> </li> <li> <p> <code>ACCEPTING</code> - The invitee has begun creating a member, and creation hasn't yet completed.</p> </li> <li> <p> <code>ACCEPTED</code> - The invitee created a member and joined the network using the <code>InvitationID</code>.</p> </li> <li> <p> <code>REJECTED</code> - The invitee rejected the invitation.</p> </li> <li> <p> <code>EXPIRED</code> - The invitee neither created a member nor rejected the invitation before the <code>ExpirationDate</code>.</p> </li> </ul>",
        }),
      ]),
    ),
    NetworkSummary: Type.Optional(NetworkSummarySchema),
    Arn: Type.Optional(
      Type.Intersect([
        ArnStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the invitation. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Invitation',
    description:
      '<p>An invitation to an Amazon Web Services account to create a member and join the network.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export type Invitation = Static<typeof InvitationSchema>

export const InvitationListSchema = Type.Array(InvitationSchema, { ref: 'InvitationList' })

export type InvitationList = Static<typeof InvitationListSchema>

export const ListInvitationsOutputSchema = Type.Object(
  {
    Invitations: Type.Optional(
      Type.Intersect([
        InvitationListSchema,
        Type.Any({ description: 'The invitations for the network.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListInvitationsOutput' },
)

export type ListInvitationsOutput = Static<typeof ListInvitationsOutputSchema>

export const IsOwnedSchema = Type.Boolean({ ref: 'IsOwned' })

export type IsOwned = Static<typeof IsOwnedSchema>

export const MemberSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the member.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NetworkMemberNameStringSchema,
        Type.Any({ description: 'The name of the member.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'An optional description of the member.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        MemberStatusSchema,
        Type.Any({
          description:
            "<p>The status of the member.</p> <ul> <li> <p> <code>CREATING</code> - The Amazon Web Services account is in the process of creating a member.</p> </li> <li> <p> <code>AVAILABLE</code> - The member has been created and can participate in the network.</p> </li> <li> <p> <code>CREATE_FAILED</code> - The Amazon Web Services account attempted to create a member and creation failed.</p> </li> <li> <p> <code>UPDATING</code> - The member is in the process of being updated.</p> </li> <li> <p> <code>DELETING</code> - The member and all associated resources are in the process of being deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>DELETED</code> - The member can no longer participate on the network and all associated resources are deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_KEY</code> - The member is impaired and might not function as expected because it cannot access the specified customer managed key in Key Management Service (KMS) for encryption at rest. Either the KMS key was disabled or deleted, or the grants on the key were revoked.</p> <p>The effect of disabling or deleting a key or of revoking a grant isn't immediate. It might take some time for the member resource to discover that the key is inaccessible. When a resource is in this state, we recommend deleting and recreating the resource.</p> </li> </ul>",
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the member was created.' }),
      ]),
    ),
    IsOwned: Type.Optional(
      Type.Intersect([
        IsOwnedSchema,
        Type.Any({
          description:
            'An indicator of whether the member is owned by your Amazon Web Services account or a different Amazon Web Services account.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the member. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'MemberSummary',
    description:
      '<p>A summary of configuration properties for a member.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export type MemberSummary = Static<typeof MemberSummarySchema>

export const MemberSummaryListSchema = Type.Array(MemberSummarySchema, { ref: 'MemberSummaryList' })

export type MemberSummaryList = Static<typeof MemberSummaryListSchema>

export const ListMembersOutputSchema = Type.Object(
  {
    Members: Type.Optional(
      Type.Intersect([
        MemberSummaryListSchema,
        Type.Any({
          description:
            'An array of <code>MemberSummary</code> objects. Each object contains details about a network member.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListMembersOutput' },
)

export type ListMembersOutput = Static<typeof ListMembersOutputSchema>

export const NetworkSummaryListSchema = Type.Array(NetworkSummarySchema, {
  ref: 'NetworkSummaryList',
})

export type NetworkSummaryList = Static<typeof NetworkSummaryListSchema>

export const ListNetworksOutputSchema = Type.Object(
  {
    Networks: Type.Optional(
      Type.Intersect([
        NetworkSummaryListSchema,
        Type.Any({
          description:
            'An array of <code>NetworkSummary</code> objects that contain configuration properties for each network.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListNetworksOutput' },
)

export type ListNetworksOutput = Static<typeof ListNetworksOutputSchema>

export const NodeSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The unique identifier of the node.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([NodeStatusSchema, Type.Any({ description: 'The status of the node.' })]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the node was created.' }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        AvailabilityZoneStringSchema,
        Type.Any({ description: 'The Availability Zone in which the node exists.' }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        InstanceTypeStringSchema,
        Type.Any({ description: 'The EC2 instance type for the node.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the node. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
  },
  { ref: 'NodeSummary', description: 'A summary of configuration properties for a node.' },
)

export type NodeSummary = Static<typeof NodeSummarySchema>

export const NodeSummaryListSchema = Type.Array(NodeSummarySchema, { ref: 'NodeSummaryList' })

export type NodeSummaryList = Static<typeof NodeSummaryListSchema>

export const ListNodesOutputSchema = Type.Object(
  {
    Nodes: Type.Optional(
      Type.Intersect([
        NodeSummaryListSchema,
        Type.Any({
          description:
            'An array of <code>NodeSummary</code> objects that contain configuration properties for each node.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListNodesOutput' },
)

export type ListNodesOutput = Static<typeof ListNodesOutputSchema>

export const VoteValueSchema = Type.Union([Type.Literal('YES'), Type.Literal('NO')], {
  ref: 'VoteValue',
})

export type VoteValue = Static<typeof VoteValueSchema>

export const VoteSummarySchema = Type.Object(
  {
    Vote: Type.Optional(
      Type.Intersect([
        VoteValueSchema,
        Type.Any({ description: ' The vote value, either <code>YES</code> or <code>NO</code>. ' }),
      ]),
    ),
    MemberName: Type.Optional(
      Type.Intersect([
        NetworkMemberNameStringSchema,
        Type.Any({ description: ' The name of the member that cast the vote. ' }),
      ]),
    ),
    MemberId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: ' The unique identifier of the member that cast the vote. ' }),
      ]),
    ),
  },
  {
    ref: 'VoteSummary',
    description:
      '<p> Properties of an individual vote that a member cast for a proposal. </p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export type VoteSummary = Static<typeof VoteSummarySchema>

export const ProposalVoteListSchema = Type.Array(VoteSummarySchema, { ref: 'ProposalVoteList' })

export type ProposalVoteList = Static<typeof ProposalVoteListSchema>

export const ListProposalVotesOutputSchema = Type.Object(
  {
    ProposalVotes: Type.Optional(
      Type.Intersect([ProposalVoteListSchema, Type.Any({ description: ' The list of votes. ' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: ' The pagination token that indicates the next set of results to retrieve. ',
        }),
      ]),
    ),
  },
  { ref: 'ListProposalVotesOutput' },
)

export type ListProposalVotesOutput = Static<typeof ListProposalVotesOutputSchema>

export const ProposalSummarySchema = Type.Object(
  {
    ProposalId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: ' The unique identifier of the proposal. ' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: ' The description of the proposal. ' }),
      ]),
    ),
    ProposedByMemberId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({
          description: ' The unique identifier of the member that created the proposal. ',
        }),
      ]),
    ),
    ProposedByMemberName: Type.Optional(
      Type.Intersect([
        NetworkMemberNameStringSchema,
        Type.Any({ description: ' The name of the member that created the proposal. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ProposalStatusSchema,
        Type.Any({
          description:
            "<p>The status of the proposal. Values are as follows:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - The proposal is active and open for member voting.</p> </li> <li> <p> <code>APPROVED</code> - The proposal was approved with sufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified proposal actions are carried out.</p> </li> <li> <p> <code>REJECTED</code> - The proposal was rejected with insufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>EXPIRED</code> - Members didn't cast the number of votes required to determine the proposal outcome before the proposal expired. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>ACTION_FAILED</code> - One or more of the specified <code>ProposalActions</code> in a proposal that was approved couldn't be completed because of an error.</p> </li> </ul>",
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The date and time that the proposal was created. ' }),
      ]),
    ),
    ExpirationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            " The date and time that the proposal expires. This is the <code>CreationDate</code> plus the <code>ProposalDurationInHours</code> that is specified in the <code>ProposalThresholdPolicy</code>. After this date and time, if members haven't cast enough votes to determine the outcome according to the voting policy, the proposal is <code>EXPIRED</code> and <code>Actions</code> aren't carried out. ",
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the proposal. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProposalSummary',
    description: '<p>Properties of a proposal.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export type ProposalSummary = Static<typeof ProposalSummarySchema>

export const ProposalSummaryListSchema = Type.Array(ProposalSummarySchema, {
  ref: 'ProposalSummaryList',
})

export type ProposalSummaryList = Static<typeof ProposalSummaryListSchema>

export const ListProposalsOutputSchema = Type.Object(
  {
    Proposals: Type.Optional(
      Type.Intersect([
        ProposalSummaryListSchema,
        Type.Any({ description: 'The summary of each proposal made on the network.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'The pagination token that indicates the next set of results to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListProposalsOutput' },
)

export type ListProposalsOutput = Static<typeof ListProposalsOutputSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        OutputTagMapSchema,
        Type.Any({ description: 'The tags assigned to the resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const RejectInvitationOutputSchema = Type.Object({}, { ref: 'RejectInvitationOutput' })

export type RejectInvitationOutput = Static<typeof RejectInvitationOutputSchema>

export const IllegalActionExceptionSchema = Type.Any({ ref: 'IllegalActionException' })

export type IllegalActionException = Static<typeof IllegalActionExceptionSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const UpdateMemberOutputSchema = Type.Object({}, { ref: 'UpdateMemberOutput' })

export type UpdateMemberOutput = Static<typeof UpdateMemberOutputSchema>

export const UpdateNodeOutputSchema = Type.Object({}, { ref: 'UpdateNodeOutput' })

export type UpdateNodeOutput = Static<typeof UpdateNodeOutputSchema>

export const VoteOnProposalOutputSchema = Type.Object({}, { ref: 'VoteOnProposalOutput' })

export type VoteOnProposalOutput = Static<typeof VoteOnProposalOutputSchema>

export const AccessorListMaxResultsSchema = Type.Integer({
  ref: 'AccessorListMaxResults',
  minimum: 1,
  maximum: 50,
})

export type AccessorListMaxResults = Static<typeof AccessorListMaxResultsSchema>

export const ClientRequestTokenStringSchema = Type.String({
  ref: 'ClientRequestTokenString',
  minLength: 1,
  maxLength: 64,
})

export type ClientRequestTokenString = Static<typeof ClientRequestTokenStringSchema>

export const CreateAccessorInputSchema = Type.Object(
  {
    ClientRequestToken: Type.Intersect([
      ClientRequestTokenStringSchema,
      Type.Any({
        description:
          'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI.',
      }),
    ]),
    AccessorType: Type.Intersect([
      AccessorTypeSchema,
      Type.Any({
        description:
          '<p>The type of accessor.</p> <note> <p>Currently, accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagMapSchema,
        Type.Any({
          description:
            '<p>Tags to assign to the Accessor.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateAccessorInput' },
)

export type CreateAccessorInput = Static<typeof CreateAccessorInputSchema>

export const MemberConfigurationSchema = Type.Object(
  {
    Name: Type.Intersect([
      NetworkMemberNameStringSchema,
      Type.Any({ description: 'The name of the member.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'An optional description of the member.' }),
      ]),
    ),
    FrameworkConfiguration: Type.Intersect([
      MemberFrameworkConfigurationSchema,
      Type.Any({
        description: 'Configuration properties of the blockchain framework relevant to the member.',
      }),
    ]),
    LogPublishingConfiguration: Type.Optional(
      Type.Intersect([
        MemberLogPublishingConfigurationSchema,
        Type.Any({
          description:
            'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagMapSchema,
        Type.Any({
          description:
            '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        ArnStringSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'MemberConfiguration',
    description:
      '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export type MemberConfiguration = Static<typeof MemberConfigurationSchema>

export const CreateMemberInputSchema = Type.Object(
  {
    ClientRequestToken: Type.Intersect([
      ClientRequestTokenStringSchema,
      Type.Any({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
      }),
    ]),
    InvitationId: Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({
        description:
          'The unique identifier of the invitation that is sent to the member to join the network.',
      }),
    ]),
    MemberConfiguration: Type.Intersect([
      MemberConfigurationSchema,
      Type.Any({ description: 'Member configuration parameters.' }),
    ]),
  },
  { ref: 'CreateMemberInput' },
)

export type CreateMemberInput = Static<typeof CreateMemberInputSchema>

export const NetworkFrameworkConfigurationSchema = Type.Object(
  {
    Fabric: Type.Optional(
      Type.Intersect([
        NetworkFabricConfigurationSchema,
        Type.Any({
          description:
            ' Hyperledger Fabric configuration properties for a Managed Blockchain network that uses Hyperledger Fabric. ',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkFrameworkConfiguration',
    description:
      ' Configuration properties relevant to the network for the blockchain framework that the network uses. ',
  },
)

export type NetworkFrameworkConfiguration = Static<typeof NetworkFrameworkConfigurationSchema>

export const CreateNetworkInputSchema = Type.Object(
  {
    ClientRequestToken: Type.Intersect([
      ClientRequestTokenStringSchema,
      Type.Any({
        description:
          'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI. ',
      }),
    ]),
    Name: Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the network.' })]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'An optional description for the network.' }),
      ]),
    ),
    Framework: Type.Intersect([
      FrameworkSchema,
      Type.Any({ description: 'The blockchain framework that the network uses.' }),
    ]),
    FrameworkVersion: Type.Intersect([
      FrameworkVersionStringSchema,
      Type.Any({ description: 'The version of the blockchain framework that the network uses.' }),
    ]),
    FrameworkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkFrameworkConfigurationSchema,
        Type.Any({
          description:
            ' Configuration properties of the blockchain framework relevant to the network configuration. ',
        }),
      ]),
    ),
    VotingPolicy: Type.Intersect([
      VotingPolicySchema,
      Type.Any({
        description:
          ' The voting rules used by the network to determine if a proposal is approved. ',
      }),
    ]),
    MemberConfiguration: Type.Intersect([
      MemberConfigurationSchema,
      Type.Any({
        description: 'Configuration properties for the first member within the network.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagMapSchema,
        Type.Any({
          description:
            '<p>Tags to assign to the network.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateNetworkInput' },
)

export type CreateNetworkInput = Static<typeof CreateNetworkInputSchema>

export const NodeConfigurationSchema = Type.Object(
  {
    InstanceType: Type.Intersect([
      InstanceTypeStringSchema,
      Type.Any({ description: 'The Amazon Managed Blockchain instance type for the node.' }),
    ]),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        AvailabilityZoneStringSchema,
        Type.Any({
          description:
            'The Availability Zone in which the node exists. Required for Ethereum nodes. ',
        }),
      ]),
    ),
    LogPublishingConfiguration: Type.Optional(
      Type.Intersect([
        NodeLogPublishingConfigurationSchema,
        Type.Any({
          description:
            'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain. ',
        }),
      ]),
    ),
    StateDB: Type.Optional(
      Type.Intersect([
        StateDBTypeSchema,
        Type.Any({
          description:
            '<p>The state database that the node uses. Values are <code>LevelDB</code> or <code>CouchDB</code>. When using an Amazon Managed Blockchain network with Hyperledger Fabric version 1.4 or later, the default is <code>CouchDB</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
        }),
      ]),
    ),
  },
  { ref: 'NodeConfiguration', description: 'Configuration properties of a node.' },
)

export type NodeConfiguration = Static<typeof NodeConfigurationSchema>

export const CreateNodeInputSchema = Type.Object(
  {
    ClientRequestToken: Type.Intersect([
      ClientRequestTokenStringSchema,
      Type.Any({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
      }),
    ]),
    MemberId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({
          description:
            '<p>The unique identifier of the member that owns this node.</p> <p>Applies only to Hyperledger Fabric.</p>',
        }),
      ]),
    ),
    NodeConfiguration: Type.Intersect([
      NodeConfigurationSchema,
      Type.Any({ description: 'The properties of a node configuration.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagMapSchema,
        Type.Any({
          description:
            '<p>Tags to assign to the node.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateNodeInput' },
)

export type CreateNodeInput = Static<typeof CreateNodeInputSchema>

export const CreateProposalInputSchema = Type.Object(
  {
    ClientRequestToken: Type.Intersect([
      ClientRequestTokenStringSchema,
      Type.Any({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
      }),
    ]),
    MemberId: Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({
        description:
          'The unique identifier of the member that is creating the proposal. This identifier is especially useful for identifying the member making the proposal when multiple members exist in a single Amazon Web Services account.',
      }),
    ]),
    Actions: Type.Intersect([
      ProposalActionsSchema,
      Type.Any({
        description:
          'The type of actions proposed, such as inviting a member or removing a member. The types of <code>Actions</code> in a proposal are mutually exclusive. For example, a proposal with <code>Invitations</code> actions cannot also contain <code>Removals</code> actions.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({
          description:
            'A description for the proposal that is visible to voting members, for example, "Proposal to add Example Corp. as member."',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagMapSchema,
        Type.Any({
          description:
            '<p>Tags to assign to the proposal.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateProposalInput' },
)

export type CreateProposalInput = Static<typeof CreateProposalInputSchema>

export const DeleteAccessorInputSchema = Type.Object({}, { ref: 'DeleteAccessorInput' })

export type DeleteAccessorInput = Static<typeof DeleteAccessorInputSchema>

export const DeleteMemberInputSchema = Type.Object({}, { ref: 'DeleteMemberInput' })

export type DeleteMemberInput = Static<typeof DeleteMemberInputSchema>

export const DeleteNodeInputSchema = Type.Object({}, { ref: 'DeleteNodeInput' })

export type DeleteNodeInput = Static<typeof DeleteNodeInputSchema>

export const GetAccessorInputSchema = Type.Object({}, { ref: 'GetAccessorInput' })

export type GetAccessorInput = Static<typeof GetAccessorInputSchema>

export const GetMemberInputSchema = Type.Object({}, { ref: 'GetMemberInput' })

export type GetMemberInput = Static<typeof GetMemberInputSchema>

export const GetNetworkInputSchema = Type.Object({}, { ref: 'GetNetworkInput' })

export type GetNetworkInput = Static<typeof GetNetworkInputSchema>

export const GetNodeInputSchema = Type.Object({}, { ref: 'GetNodeInput' })

export type GetNodeInput = Static<typeof GetNodeInputSchema>

export const GetProposalInputSchema = Type.Object({}, { ref: 'GetProposalInput' })

export type GetProposalInput = Static<typeof GetProposalInputSchema>

export const ListAccessorsInputSchema = Type.Object({}, { ref: 'ListAccessorsInput' })

export type ListAccessorsInput = Static<typeof ListAccessorsInputSchema>

export const ProposalListMaxResultsSchema = Type.Integer({
  ref: 'ProposalListMaxResults',
  minimum: 1,
  maximum: 100,
})

export type ProposalListMaxResults = Static<typeof ProposalListMaxResultsSchema>

export const ListInvitationsInputSchema = Type.Object({}, { ref: 'ListInvitationsInput' })

export type ListInvitationsInput = Static<typeof ListInvitationsInputSchema>

export const MemberListMaxResultsSchema = Type.Integer({
  ref: 'MemberListMaxResults',
  minimum: 1,
  maximum: 20,
})

export type MemberListMaxResults = Static<typeof MemberListMaxResultsSchema>

export const ListMembersInputSchema = Type.Object({}, { ref: 'ListMembersInput' })

export type ListMembersInput = Static<typeof ListMembersInputSchema>

export const NetworkListMaxResultsSchema = Type.Integer({
  ref: 'NetworkListMaxResults',
  minimum: 1,
  maximum: 10,
})

export type NetworkListMaxResults = Static<typeof NetworkListMaxResultsSchema>

export const ListNetworksInputSchema = Type.Object({}, { ref: 'ListNetworksInput' })

export type ListNetworksInput = Static<typeof ListNetworksInputSchema>

export const NodeListMaxResultsSchema = Type.Integer({
  ref: 'NodeListMaxResults',
  minimum: 1,
  maximum: 20,
})

export type NodeListMaxResults = Static<typeof NodeListMaxResultsSchema>

export const ListNodesInputSchema = Type.Object({}, { ref: 'ListNodesInput' })

export type ListNodesInput = Static<typeof ListNodesInputSchema>

export const ListProposalVotesInputSchema = Type.Object({}, { ref: 'ListProposalVotesInput' })

export type ListProposalVotesInput = Static<typeof ListProposalVotesInputSchema>

export const ListProposalsInputSchema = Type.Object({}, { ref: 'ListProposalsInput' })

export type ListProposalsInput = Static<typeof ListProposalsInputSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const RejectInvitationInputSchema = Type.Object({}, { ref: 'RejectInvitationInput' })

export type RejectInvitationInput = Static<typeof RejectInvitationInputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      InputTagMapSchema,
      Type.Any({
        description:
          'The tags to assign to the specified resource. Tag values can be empty, for example, <code>"MyTagKey" : ""</code>. You can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateMemberInputSchema = Type.Object(
  {
    LogPublishingConfiguration: Type.Optional(
      Type.Intersect([
        MemberLogPublishingConfigurationSchema,
        Type.Any({
          description: 'Configuration properties for publishing to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMemberInput' },
)

export type UpdateMemberInput = Static<typeof UpdateMemberInputSchema>

export const UpdateNodeInputSchema = Type.Object(
  {
    MemberId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({
          description:
            '<p>The unique identifier of the member that owns the node.</p> <p>Applies only to Hyperledger Fabric.</p>',
        }),
      ]),
    ),
    LogPublishingConfiguration: Type.Optional(
      Type.Intersect([
        NodeLogPublishingConfigurationSchema,
        Type.Any({
          description: 'Configuration properties for publishing to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateNodeInput' },
)

export type UpdateNodeInput = Static<typeof UpdateNodeInputSchema>

export const VoteOnProposalInputSchema = Type.Object(
  {
    VoterMemberId: Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({ description: 'The unique identifier of the member casting the vote. ' }),
    ]),
    Vote: Type.Intersect([VoteValueSchema, Type.Any({ description: ' The value of the vote. ' })]),
  },
  { ref: 'VoteOnProposalInput' },
)

export type VoteOnProposalInput = Static<typeof VoteOnProposalInputSchema>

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
