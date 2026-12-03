import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ResourceIdStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'ResourceIdString' })

export type ResourceIdString = typeof ResourceIdStringSchema.infer

export const AccessorBillingTokenStringSchema = type('string')
  .narrow((data, ctx) => [...data].length === 42 || ctx.mustBe('exactly 42 characters'))
  .configure({ ref: 'AccessorBillingTokenString' })

export type AccessorBillingTokenString = typeof AccessorBillingTokenStringSchema.infer

export const CreateAccessorOutputSchema = type({
  'AccessorId?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the accessor.'),
  ),
  'BillingToken?': type(AccessorBillingTokenStringSchema).and(
    type('unknown').describe(
      'The billing token is a property of the Accessor. Use this token to make Ethereum API calls to your Ethereum node. The billing token is used to track your accessor object for billing Ethereum API requests made to your Ethereum nodes.',
    ),
  ),
}).configure({ ref: 'CreateAccessorOutput' })

export type CreateAccessorOutput = typeof CreateAccessorOutputSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ResourceLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'ResourceLimitExceededException',
})

export type ResourceLimitExceededException = typeof ResourceLimitExceededExceptionSchema.infer

export const InternalServiceErrorExceptionSchema = type('unknown').configure({
  ref: 'InternalServiceErrorException',
})

export type InternalServiceErrorException = typeof InternalServiceErrorExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown').configure({ ref: 'TooManyTagsException' })

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const CreateMemberOutputSchema = type({
  'MemberId?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the member.'),
  ),
}).configure({ ref: 'CreateMemberOutput' })

export type CreateMemberOutput = typeof CreateMemberOutputSchema.infer

export const NetworkMemberNameStringSchema = type('string')
  .and(/^(?!-|[0-9])(?!.*-$)(?!.*?--)[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'NetworkMemberNameString' })

export type NetworkMemberNameString = typeof NetworkMemberNameStringSchema.infer

export const DescriptionStringSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DescriptionString' })

export type DescriptionString = typeof DescriptionStringSchema.infer

export const UsernameStringSchema = type('string')
  .and(/^[a-zA-Z][a-zA-Z0-9]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .configure({ ref: 'UsernameString' })

export type UsernameString = typeof UsernameStringSchema.infer

export const PasswordStringSchema = type('string')
  .and(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?!.*[@'\\"\/])[a-zA-Z0-9\S]*$/)
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'PasswordString' })

export type PasswordString = typeof PasswordStringSchema.infer

export const MemberFabricConfigurationSchema = type({
  AdminUsername: type(UsernameStringSchema).and(
    type('unknown').describe("The user name for the member's initial administrative user."),
  ),
  AdminPassword: type(PasswordStringSchema).and(
    type('unknown').describe(
      "The password for the member's initial administrative user. The <code>AdminPassword</code> must be at least 8 characters long and no more than 32 characters. It must contain at least one uppercase letter, one lowercase letter, and one digit. It cannot have a single quotation mark (‘), a double quotation marks (“), a forward slash(/), a backward slash(\\), @, or a space.",
    ),
  ),
})
  .describe(
    'Configuration properties for Hyperledger Fabric for a member in a Managed Blockchain network that is using the Hyperledger Fabric framework.',
  )
  .configure({ ref: 'MemberFabricConfiguration' })

export type MemberFabricConfiguration = typeof MemberFabricConfigurationSchema.infer

export const MemberFrameworkConfigurationSchema = type({
  'Fabric?': type(MemberFabricConfigurationSchema).and(
    type('unknown').describe(
      'Attributes of Hyperledger Fabric for a member on a Managed Blockchain network that uses Hyperledger Fabric.',
    ),
  ),
})
  .describe(
    'Configuration properties relevant to a member for the blockchain framework that the Managed Blockchain network uses.',
  )
  .configure({ ref: 'MemberFrameworkConfiguration' })

export type MemberFrameworkConfiguration = typeof MemberFrameworkConfigurationSchema.infer

export const EnabledSchema = type('boolean').configure({ ref: 'Enabled' })

export type Enabled = typeof EnabledSchema.infer

export const LogConfigurationSchema = type({
  'Enabled?': type(EnabledSchema).and(
    type('unknown').describe('Indicates whether logging is enabled.'),
  ),
})
  .describe('A configuration for logging events.')
  .configure({ ref: 'LogConfiguration' })

export type LogConfiguration = typeof LogConfigurationSchema.infer

export const LogConfigurationsSchema = type({
  'Cloudwatch?': type(LogConfigurationSchema).and(
    type('unknown').describe('Parameters for publishing logs to Amazon CloudWatch Logs.'),
  ),
})
  .describe('A collection of log configurations.')
  .configure({ ref: 'LogConfigurations' })

export type LogConfigurations = typeof LogConfigurationsSchema.infer

export const MemberFabricLogPublishingConfigurationSchema = type({
  'CaLogs?': type(LogConfigurationsSchema).and(
    type('unknown').describe(
      "Configuration properties for logging events associated with a member's Certificate Authority (CA). CA logs help you determine when a member in your account joins the network, or when new peers register with a member CA.",
    ),
  ),
})
  .describe(
    'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
  )
  .configure({ ref: 'MemberFabricLogPublishingConfiguration' })

export type MemberFabricLogPublishingConfiguration =
  typeof MemberFabricLogPublishingConfigurationSchema.infer

export const MemberLogPublishingConfigurationSchema = type({
  'Fabric?': type(MemberFabricLogPublishingConfigurationSchema).and(
    type('unknown').describe(
      'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
    ),
  ),
})
  .describe(
    'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
  )
  .configure({ ref: 'MemberLogPublishingConfiguration' })

export type MemberLogPublishingConfiguration = typeof MemberLogPublishingConfigurationSchema.infer

export const InputTagMapSchema = type({ '[string]': TagValueSchema }).configure({
  ref: 'InputTagMap',
})

export type InputTagMap = typeof InputTagMapSchema.infer

export const ArnStringSchema = type('string')
  .and(/^arn:.+:.+:.+:.+:.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))
  .configure({ ref: 'ArnString' })

export type ArnString = typeof ArnStringSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceNotReadyExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotReadyException',
})

export type ResourceNotReadyException = typeof ResourceNotReadyExceptionSchema.infer

export const CreateNetworkOutputSchema = type({
  'NetworkId?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier for the network.'),
  ),
  'MemberId?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier for the first member within the network.'),
  ),
}).configure({ ref: 'CreateNetworkOutput' })

export type CreateNetworkOutput = typeof CreateNetworkOutputSchema.infer

export const EditionSchema = type("'STARTER' | 'STANDARD'").configure({ ref: 'Edition' })

export type Edition = typeof EditionSchema.infer

export const NetworkFabricConfigurationSchema = type({
  Edition: type(EditionSchema).and(
    type('unknown').describe(
      'The edition of Amazon Managed Blockchain that the network uses. For more information, see <a href="http://aws.amazon.com/managed-blockchain/pricing/">Amazon Managed Blockchain Pricing</a>.',
    ),
  ),
})
  .describe('Hyperledger Fabric configuration properties for the network.')
  .configure({ ref: 'NetworkFabricConfiguration' })

export type NetworkFabricConfiguration = typeof NetworkFabricConfigurationSchema.infer

export const ThresholdPercentageIntSchema = type(
  'number.integer >= 0 & number.integer <= 100',
).configure({ ref: 'ThresholdPercentageInt' })

export type ThresholdPercentageInt = typeof ThresholdPercentageIntSchema.infer

export const ProposalDurationIntSchema = type(
  'number.integer >= 1 & number.integer <= 168',
).configure({ ref: 'ProposalDurationInt' })

export type ProposalDurationInt = typeof ProposalDurationIntSchema.infer

export const ThresholdComparatorSchema = type(
  "'GREATER_THAN' | 'GREATER_THAN_OR_EQUAL_TO'",
).configure({ ref: 'ThresholdComparator' })

export type ThresholdComparator = typeof ThresholdComparatorSchema.infer

export const ApprovalThresholdPolicySchema = type({
  'ThresholdPercentage?': type(ThresholdPercentageIntSchema).and(
    type('unknown').describe(
      'The percentage of votes among all members that must be <code>YES</code> for a proposal to be approved. For example, a <code>ThresholdPercentage</code> value of <code>50</code> indicates 50%. The <code>ThresholdComparator</code> determines the precise comparison. If a <code>ThresholdPercentage</code> value of <code>50</code> is specified on a network with 10 members, along with a <code>ThresholdComparator</code> value of <code>GREATER_THAN</code>, this indicates that 6 <code>YES</code> votes are required for the proposal to be approved.',
    ),
  ),
  'ProposalDurationInHours?': type(ProposalDurationIntSchema).and(
    type('unknown').describe(
      "The duration from the time that a proposal is created until it expires. If members cast neither the required number of <code>YES</code> votes to approve the proposal nor the number of <code>NO</code> votes required to reject it before the duration expires, the proposal is <code>EXPIRED</code> and <code>ProposalActions</code> aren't carried out.",
    ),
  ),
  'ThresholdComparator?': type(ThresholdComparatorSchema).and(
    type('unknown').describe(
      'Determines whether the vote percentage must be greater than the <code>ThresholdPercentage</code> or must be greater than or equal to the <code>ThreholdPercentage</code> to be approved.',
    ),
  ),
})
  .describe(
    '<p>A policy type that defines the voting rules for the network. The rules decide if a proposal is approved. Approval may be based on criteria such as the percentage of <code>YES</code> votes and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.</p> <p>Applies only to Hyperledger Fabric.</p>',
  )
  .configure({ ref: 'ApprovalThresholdPolicy' })

export type ApprovalThresholdPolicy = typeof ApprovalThresholdPolicySchema.infer

export const CreateNodeOutputSchema = type({
  'NodeId?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the node.'),
  ),
}).configure({ ref: 'CreateNodeOutput' })

export type CreateNodeOutput = typeof CreateNodeOutputSchema.infer

export const InstanceTypeStringSchema = type('string').configure({ ref: 'InstanceTypeString' })

export type InstanceTypeString = typeof InstanceTypeStringSchema.infer

export const AvailabilityZoneStringSchema = type('string').configure({
  ref: 'AvailabilityZoneString',
})

export type AvailabilityZoneString = typeof AvailabilityZoneStringSchema.infer

export const NodeFabricLogPublishingConfigurationSchema = type({
  'ChaincodeLogs?': type(LogConfigurationsSchema).and(
    type('unknown').describe(
      'Configuration properties for logging events associated with chaincode execution on a peer node. Chaincode logs contain the results of instantiating, invoking, and querying the chaincode. A peer can run multiple instances of chaincode. When enabled, a log stream is created for all chaincodes, with an individual log stream for each chaincode.',
    ),
  ),
  'PeerLogs?': type(LogConfigurationsSchema).and(
    type('unknown').describe(
      'Configuration properties for a peer node log. Peer node logs contain messages generated when your client submits transaction proposals to peer nodes, requests to join channels, enrolls an admin peer, and lists the chaincode instances on a peer node. ',
    ),
  ),
})
  .describe(
    'Configuration properties for logging events associated with a peer node owned by a member in a Managed Blockchain network.',
  )
  .configure({ ref: 'NodeFabricLogPublishingConfiguration' })

export type NodeFabricLogPublishingConfiguration =
  typeof NodeFabricLogPublishingConfigurationSchema.infer

export const NodeLogPublishingConfigurationSchema = type({
  'Fabric?': type(NodeFabricLogPublishingConfigurationSchema).and(
    type('unknown').describe(
      'Configuration properties for logging events associated with a node that is owned by a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
    ),
  ),
})
  .describe(
    'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
  )
  .configure({ ref: 'NodeLogPublishingConfiguration' })

export type NodeLogPublishingConfiguration = typeof NodeLogPublishingConfigurationSchema.infer

export const StateDBTypeSchema = type("'LevelDB' | 'CouchDB'").configure({ ref: 'StateDBType' })

export type StateDBType = typeof StateDBTypeSchema.infer

export const CreateProposalOutputSchema = type({
  'ProposalId?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the proposal.'),
  ),
}).configure({ ref: 'CreateProposalOutput' })

export type CreateProposalOutput = typeof CreateProposalOutputSchema.infer

export const PrincipalStringSchema = type('string').configure({ ref: 'PrincipalString' })

export type PrincipalString = typeof PrincipalStringSchema.infer

export const InviteActionSchema = type({
  Principal: type(PrincipalStringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID to invite.'),
  ),
})
  .describe(
    '<p>An action to invite a specific Amazon Web Services account to create a member and join the network. The <code>InviteAction</code> is carried out when a <code>Proposal</code> is <code>APPROVED</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
  )
  .configure({ ref: 'InviteAction' })

export type InviteAction = typeof InviteActionSchema.infer

export const InviteActionListSchema = type(InviteActionSchema)
  .array()
  .configure({ ref: 'InviteActionList' })

export type InviteActionList = typeof InviteActionListSchema.infer

export const RemoveActionSchema = type({
  MemberId: type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the member to remove.'),
  ),
})
  .describe(
    '<p>An action to remove a member from a Managed Blockchain network as the result of a removal proposal that is <code>APPROVED</code>. The member and all associated resources are deleted from the network.</p> <p>Applies only to Hyperledger Fabric.</p>',
  )
  .configure({ ref: 'RemoveAction' })

export type RemoveAction = typeof RemoveActionSchema.infer

export const RemoveActionListSchema = type(RemoveActionSchema)
  .array()
  .configure({ ref: 'RemoveActionList' })

export type RemoveActionList = typeof RemoveActionListSchema.infer

export const DeleteAccessorOutputSchema = type({}).configure({ ref: 'DeleteAccessorOutput' })

export type DeleteAccessorOutput = typeof DeleteAccessorOutputSchema.infer

export const DeleteMemberOutputSchema = type({}).configure({ ref: 'DeleteMemberOutput' })

export type DeleteMemberOutput = typeof DeleteMemberOutputSchema.infer

export const DeleteNodeOutputSchema = type({}).configure({ ref: 'DeleteNodeOutput' })

export type DeleteNodeOutput = typeof DeleteNodeOutputSchema.infer

export const AccessorTypeSchema = type("'BILLING_TOKEN'").configure({ ref: 'AccessorType' })

export type AccessorType = typeof AccessorTypeSchema.infer

export const AccessorStatusSchema = type("'AVAILABLE' | 'PENDING_DELETION' | 'DELETED'").configure({
  ref: 'AccessorStatus',
})

export type AccessorStatus = typeof AccessorStatusSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const OutputTagMapSchema = type({ '[string]': TagValueSchema }).configure({
  ref: 'OutputTagMap',
})

export type OutputTagMap = typeof OutputTagMapSchema.infer

export const AccessorSchema = type({
  'Id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the accessor.'),
  ),
  'Type?': type(AccessorTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the accessor.</p> <note> <p>Currently, accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
    ),
  ),
  'BillingToken?': type(AccessorBillingTokenStringSchema).and(
    type('unknown').describe(
      'The billing token is a property of the accessor. Use this token to make Ethereum API calls to your Ethereum node. The billing token is used to track your accessor object for billing Ethereum API requests made to your Ethereum nodes.',
    ),
  ),
  'Status?': type(AccessorStatusSchema).and(
    type('unknown').describe('The current status of the accessor.'),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('The creation date and time of the accessor.'),
  ),
  'Arn?': type(ArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the accessor. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
  'Tags?': type(OutputTagMapSchema).and(
    type('unknown').describe(
      '<p>The tags assigned to the Accessor.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
    ),
  ),
})
  .describe('The properties of the Accessor.')
  .configure({ ref: 'Accessor' })

export type Accessor = typeof AccessorSchema.infer

export const GetAccessorOutputSchema = type({
  'Accessor?': type(AccessorSchema).and(
    type('unknown').describe('The properties of the accessor.'),
  ),
}).configure({ ref: 'GetAccessorOutput' })

export type GetAccessorOutput = typeof GetAccessorOutputSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const MemberFabricAttributesSchema = type({
  'AdminUsername?': type(UsernameStringSchema).and(
    type('unknown').describe('The user name for the initial administrator user for the member.'),
  ),
  'CaEndpoint?': type(StringSchema).and(
    type('unknown').describe("The endpoint used to access the member's certificate authority."),
  ),
})
  .describe(
    'Attributes of Hyperledger Fabric for a member in a Managed Blockchain network using the Hyperledger Fabric framework.',
  )
  .configure({ ref: 'MemberFabricAttributes' })

export type MemberFabricAttributes = typeof MemberFabricAttributesSchema.infer

export const MemberFrameworkAttributesSchema = type({
  'Fabric?': type(MemberFabricAttributesSchema).and(
    type('unknown').describe(
      'Attributes of Hyperledger Fabric relevant to a member on a Managed Blockchain network that uses Hyperledger Fabric.',
    ),
  ),
})
  .describe(
    'Attributes relevant to a member for the blockchain framework that the Managed Blockchain network uses.',
  )
  .configure({ ref: 'MemberFrameworkAttributes' })

export type MemberFrameworkAttributes = typeof MemberFrameworkAttributesSchema.infer

export const MemberStatusSchema = type(
  "'CREATING' | 'AVAILABLE' | 'CREATE_FAILED' | 'UPDATING' | 'DELETING' | 'DELETED' | 'INACCESSIBLE_ENCRYPTION_KEY'",
).configure({ ref: 'MemberStatus' })

export type MemberStatus = typeof MemberStatusSchema.infer

export const MemberSchema = type({
  'NetworkId?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the network to which the member belongs.'),
  ),
  'Id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the member.'),
  ),
  'Name?': type(NetworkMemberNameStringSchema).and(
    type('unknown').describe('The name of the member.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('An optional description for the member.'),
  ),
  'FrameworkAttributes?': type(MemberFrameworkAttributesSchema).and(
    type('unknown').describe(
      'Attributes relevant to a member for the blockchain framework that the Managed Blockchain network uses.',
    ),
  ),
  'LogPublishingConfiguration?': type(MemberLogPublishingConfigurationSchema).and(
    type('unknown').describe(
      'Configuration properties for logging events associated with a member.',
    ),
  ),
  'Status?': type(MemberStatusSchema).and(
    type('unknown').describe(
      "<p>The status of a member.</p> <ul> <li> <p> <code>CREATING</code> - The Amazon Web Services account is in the process of creating a member.</p> </li> <li> <p> <code>AVAILABLE</code> - The member has been created and can participate in the network.</p> </li> <li> <p> <code>CREATE_FAILED</code> - The Amazon Web Services account attempted to create a member and creation failed.</p> </li> <li> <p> <code>UPDATING</code> - The member is in the process of being updated.</p> </li> <li> <p> <code>DELETING</code> - The member and all associated resources are in the process of being deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>DELETED</code> - The member can no longer participate on the network and all associated resources are deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_KEY</code> - The member is impaired and might not function as expected because it cannot access the specified customer managed key in KMS for encryption at rest. Either the KMS key was disabled or deleted, or the grants on the key were revoked.</p> <p>The effect of disabling or deleting a key or of revoking a grant isn't immediate. It might take some time for the member resource to discover that the key is inaccessible. When a resource is in this state, we recommend deleting and recreating the resource.</p> </li> </ul>",
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the member was created.'),
  ),
  'Tags?': type(OutputTagMapSchema).and(
    type('unknown').describe(
      '<p>Tags assigned to the member. Tags consist of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
    ),
  ),
  'Arn?': type(ArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the member. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
  'KmsKeyArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) that the member uses for encryption at rest. If the value of this parameter is <code>"AWS Owned KMS Key"</code>, the member uses an Amazon Web Services owned KMS key for encryption. This parameter is inherited by the nodes that this member owns.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
    ),
  ),
})
  .describe('<p>Member configuration properties.</p> <p>Applies only to Hyperledger Fabric.</p>')
  .configure({ ref: 'Member' })

export type Member = typeof MemberSchema.infer

export const GetMemberOutputSchema = type({
  'Member?': type(MemberSchema).and(type('unknown').describe('The properties of a member.')),
}).configure({ ref: 'GetMemberOutput' })

export type GetMemberOutput = typeof GetMemberOutputSchema.infer

export const NameStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'NameString' })

export type NameString = typeof NameStringSchema.infer

export const FrameworkSchema = type("'HYPERLEDGER_FABRIC' | 'ETHEREUM'").configure({
  ref: 'Framework',
})

export type Framework = typeof FrameworkSchema.infer

export const FrameworkVersionStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
  .configure({ ref: 'FrameworkVersionString' })

export type FrameworkVersionString = typeof FrameworkVersionStringSchema.infer

export const NetworkFabricAttributesSchema = type({
  'OrderingServiceEndpoint?': type(StringSchema).and(
    type('unknown').describe('The endpoint of the ordering service for the network.'),
  ),
  'Edition?': type(EditionSchema).and(
    type('unknown').describe(
      'The edition of Amazon Managed Blockchain that Hyperledger Fabric uses. For more information, see <a href="http://aws.amazon.com/managed-blockchain/pricing/">Amazon Managed Blockchain Pricing</a>.',
    ),
  ),
})
  .describe('Attributes of Hyperledger Fabric for a network.')
  .configure({ ref: 'NetworkFabricAttributes' })

export type NetworkFabricAttributes = typeof NetworkFabricAttributesSchema.infer

export const NetworkEthereumAttributesSchema = type({
  'ChainId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Ethereum <code>CHAIN_ID</code> associated with the Ethereum network. Chain IDs are as follows:</p> <ul> <li> <p>mainnet = <code>1</code> </p> </li> <li> <p>goerli = <code>5</code> </p> </li> <li> <p>rinkeby = <code>4</code> </p> </li> </ul>',
    ),
  ),
})
  .describe('Attributes of Ethereum for a network. ')
  .configure({ ref: 'NetworkEthereumAttributes' })

export type NetworkEthereumAttributes = typeof NetworkEthereumAttributesSchema.infer

export const NetworkFrameworkAttributesSchema = type({
  'Fabric?': type(NetworkFabricAttributesSchema).and(
    type('unknown').describe(
      'Attributes of Hyperledger Fabric for a Managed Blockchain network that uses Hyperledger Fabric.',
    ),
  ),
  'Ethereum?': type(NetworkEthereumAttributesSchema).and(
    type('unknown').describe(
      'Attributes of an Ethereum network for Managed Blockchain resources participating in an Ethereum network. ',
    ),
  ),
})
  .describe(
    'Attributes relevant to the network for the blockchain framework that the network uses.',
  )
  .configure({ ref: 'NetworkFrameworkAttributes' })

export type NetworkFrameworkAttributes = typeof NetworkFrameworkAttributesSchema.infer

export const VotingPolicySchema = type({
  'ApprovalThresholdPolicy?': type(ApprovalThresholdPolicySchema).and(
    type('unknown').describe(
      'Defines the rules for the network for voting on proposals, such as the percentage of <code>YES</code> votes required for the proposal to be approved and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.',
    ),
  ),
})
  .describe(
    '<p> The voting rules for the network to decide if a proposal is accepted </p> <p>Applies only to Hyperledger Fabric.</p>',
  )
  .configure({ ref: 'VotingPolicy' })

export type VotingPolicy = typeof VotingPolicySchema.infer

export const NetworkStatusSchema = type(
  "'CREATING' | 'AVAILABLE' | 'CREATE_FAILED' | 'DELETING' | 'DELETED'",
).configure({ ref: 'NetworkStatus' })

export type NetworkStatus = typeof NetworkStatusSchema.infer

export const NetworkSchema = type({
  'Id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the network.'),
  ),
  'Name?': type(NameStringSchema).and(type('unknown').describe('The name of the network.')),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('Attributes of the blockchain framework for the network.'),
  ),
  'Framework?': type(FrameworkSchema).and(
    type('unknown').describe('The blockchain framework that the network uses.'),
  ),
  'FrameworkVersion?': type(FrameworkVersionStringSchema).and(
    type('unknown').describe('The version of the blockchain framework that the network uses.'),
  ),
  'FrameworkAttributes?': type(NetworkFrameworkAttributesSchema).and(
    type('unknown').describe('Attributes of the blockchain framework that the network uses.'),
  ),
  'VpcEndpointServiceName?': type(StringSchema).and(
    type('unknown').describe(
      'The VPC endpoint service name of the VPC endpoint service of the network. Members use the VPC endpoint service name to create a VPC endpoint to access network resources.',
    ),
  ),
  'VotingPolicy?': type(VotingPolicySchema).and(
    type('unknown').describe(
      'The voting rules that the network uses to decide if a proposal is accepted.',
    ),
  ),
  'Status?': type(NetworkStatusSchema).and(
    type('unknown').describe('The current status of the network.'),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the network was created.'),
  ),
  'Tags?': type(OutputTagMapSchema).and(
    type('unknown').describe(
      '<p>Tags assigned to the network. Each tag consists of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
    ),
  ),
  'Arn?': type(ArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the network. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
})
  .describe('Network configuration properties.')
  .configure({ ref: 'Network' })

export type Network = typeof NetworkSchema.infer

export const GetNetworkOutputSchema = type({
  'Network?': type(NetworkSchema).and(
    type('unknown').describe('An object containing network configuration parameters.'),
  ),
}).configure({ ref: 'GetNetworkOutput' })

export type GetNetworkOutput = typeof GetNetworkOutputSchema.infer

export const NodeFabricAttributesSchema = type({
  'PeerEndpoint?': type(StringSchema).and(
    type('unknown').describe(
      'The endpoint that identifies the peer node for all services except peer channel-based event services.',
    ),
  ),
  'PeerEventEndpoint?': type(StringSchema).and(
    type('unknown').describe(
      'The endpoint that identifies the peer node for peer channel-based event services.',
    ),
  ),
})
  .describe(
    'Attributes of Hyperledger Fabric for a peer node on a Hyperledger Fabric network on Managed Blockchain.',
  )
  .configure({ ref: 'NodeFabricAttributes' })

export type NodeFabricAttributes = typeof NodeFabricAttributesSchema.infer

export const NodeEthereumAttributesSchema = type({
  'HttpEndpoint?': type(StringSchema).and(
    type('unknown').describe(
      'The endpoint on which the Ethereum node listens to run Ethereum API methods over HTTP connections from a client. Use this endpoint in client code for smart contracts when using an HTTP connection. Connections to this endpoint are authenticated using <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.',
    ),
  ),
  'WebSocketEndpoint?': type(StringSchema).and(
    type('unknown').describe(
      'The endpoint on which the Ethereum node listens to run Ethereum JSON-RPC methods over WebSocket connections from a client. Use this endpoint in client code for smart contracts when using a WebSocket connection. Connections to this endpoint are authenticated using <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.',
    ),
  ),
})
  .describe('Attributes of an Ethereum node.')
  .configure({ ref: 'NodeEthereumAttributes' })

export type NodeEthereumAttributes = typeof NodeEthereumAttributesSchema.infer

export const NodeFrameworkAttributesSchema = type({
  'Fabric?': type(NodeFabricAttributesSchema).and(
    type('unknown').describe(
      'Attributes of Hyperledger Fabric for a peer node on a Managed Blockchain network that uses Hyperledger Fabric.',
    ),
  ),
  'Ethereum?': type(NodeEthereumAttributesSchema).and(
    type('unknown').describe(
      'Attributes of Ethereum for a node on a Managed Blockchain network that uses Ethereum. ',
    ),
  ),
})
  .describe(
    'Attributes relevant to a node on a Managed Blockchain network for the blockchain framework that the network uses.',
  )
  .configure({ ref: 'NodeFrameworkAttributes' })

export type NodeFrameworkAttributes = typeof NodeFrameworkAttributesSchema.infer

export const NodeStatusSchema = type(
  "'CREATING' | 'AVAILABLE' | 'UNHEALTHY' | 'CREATE_FAILED' | 'UPDATING' | 'DELETING' | 'DELETED' | 'FAILED' | 'INACCESSIBLE_ENCRYPTION_KEY'",
).configure({ ref: 'NodeStatus' })

export type NodeStatus = typeof NodeStatusSchema.infer

export const NodeSchema = type({
  'NetworkId?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the network that the node is on.'),
  ),
  'MemberId?': type(ResourceIdStringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the member to which the node belongs.</p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  'Id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the node.'),
  ),
  'InstanceType?': type(InstanceTypeStringSchema).and(
    type('unknown').describe('The instance type of the node.'),
  ),
  'AvailabilityZone?': type(AvailabilityZoneStringSchema).and(
    type('unknown').describe(
      'The Availability Zone in which the node exists. Required for Ethereum nodes. ',
    ),
  ),
  'FrameworkAttributes?': type(NodeFrameworkAttributesSchema).and(
    type('unknown').describe('Attributes of the blockchain framework being used.'),
  ),
  'LogPublishingConfiguration?': type(NodeLogPublishingConfigurationSchema).and(
    type('unknown').describe(
      'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
    ),
  ),
  'StateDB?': type(StateDBTypeSchema).and(
    type('unknown').describe(
      '<p>The state database that the node uses. Values are <code>LevelDB</code> or <code>CouchDB</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  'Status?': type(NodeStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the node.</p> <ul> <li> <p> <code>CREATING</code> - The Amazon Web Services account is in the process of creating a node.</p> </li> <li> <p> <code>AVAILABLE</code> - The node has been created and can participate in the network.</p> </li> <li> <p> <code>UNHEALTHY</code> - The node is impaired and might not function as expected. Amazon Managed Blockchain automatically finds nodes in this state and tries to recover them. If a node is recoverable, it returns to <code>AVAILABLE</code>. Otherwise, it moves to <code>FAILED</code> status.</p> </li> <li> <p> <code>CREATE_FAILED</code> - The Amazon Web Services account attempted to create a node and creation failed.</p> </li> <li> <p> <code>UPDATING</code> - The node is in the process of being updated.</p> </li> <li> <p> <code>DELETING</code> - The node is in the process of being deleted.</p> </li> <li> <p> <code>DELETED</code> - The node can no longer participate on the network.</p> </li> <li> <p> <code>FAILED</code> - The node is no longer functional, cannot be recovered, and must be deleted.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_KEY</code> - The node is impaired and might not function as expected because it cannot access the specified customer managed key in KMS for encryption at rest. Either the KMS key was disabled or deleted, or the grants on the key were revoked.</p> <p>The effect of disabling or deleting a key or of revoking a grant isn't immediate. It might take some time for the node resource to discover that the key is inaccessible. When a resource is in this state, we recommend deleting and recreating the resource.</p> </li> </ul>",
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the node was created.'),
  ),
  'Tags?': type(OutputTagMapSchema).and(
    type('unknown').describe(
      '<p>Tags assigned to the node. Each tag consists of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
    ),
  ),
  'Arn?': type(ArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the node. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
  'KmsKeyArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) that the node uses for encryption at rest. If the value of this parameter is <code>"AWS Owned KMS Key"</code>, the node uses an Amazon Web Services owned KMS key for encryption. The node inherits this parameter from the member that it belongs to.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
})
  .describe('Configuration properties of a node.')
  .configure({ ref: 'Node' })

export type Node = typeof NodeSchema.infer

export const GetNodeOutputSchema = type({
  'Node?': type(NodeSchema).and(type('unknown').describe('Properties of the node configuration.')),
}).configure({ ref: 'GetNodeOutput' })

export type GetNodeOutput = typeof GetNodeOutputSchema.infer

export const ProposalActionsSchema = type({
  'Invitations?': type(InviteActionListSchema).and(
    type('unknown').describe(
      ' The actions to perform for an <code>APPROVED</code> proposal to invite an Amazon Web Services account to create a member and join the network. ',
    ),
  ),
  'Removals?': type(RemoveActionListSchema).and(
    type('unknown').describe(
      ' The actions to perform for an <code>APPROVED</code> proposal to remove a member from the network, which deletes the member and all associated member resources from the network. ',
    ),
  ),
})
  .describe(
    '<p> The actions to carry out if a proposal is <code>APPROVED</code>. </p> <p>Applies only to Hyperledger Fabric.</p>',
  )
  .configure({ ref: 'ProposalActions' })

export type ProposalActions = typeof ProposalActionsSchema.infer

export const ProposalStatusSchema = type(
  "'IN_PROGRESS' | 'APPROVED' | 'REJECTED' | 'EXPIRED' | 'ACTION_FAILED'",
).configure({ ref: 'ProposalStatus' })

export type ProposalStatus = typeof ProposalStatusSchema.infer

export const VoteCountSchema = type('number.integer').configure({ ref: 'VoteCount' })

export type VoteCount = typeof VoteCountSchema.infer

export const ProposalSchema = type({
  'ProposalId?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the proposal.'),
  ),
  'NetworkId?': type(ResourceIdStringSchema).and(
    type('unknown').describe(
      'The unique identifier of the network for which the proposal is made.',
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The description of the proposal.'),
  ),
  'Actions?': type(ProposalActionsSchema).and(
    type('unknown').describe(
      'The actions to perform on the network if the proposal is <code>APPROVED</code>.',
    ),
  ),
  'ProposedByMemberId?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the member that created the proposal.'),
  ),
  'ProposedByMemberName?': type(NetworkMemberNameStringSchema).and(
    type('unknown').describe('The name of the member that created the proposal.'),
  ),
  'Status?': type(ProposalStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the proposal. Values are as follows:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - The proposal is active and open for member voting.</p> </li> <li> <p> <code>APPROVED</code> - The proposal was approved with sufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified proposal actions are carried out.</p> </li> <li> <p> <code>REJECTED</code> - The proposal was rejected with insufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>EXPIRED</code> - Members didn't cast the number of votes required to determine the proposal outcome before the proposal expired. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>ACTION_FAILED</code> - One or more of the specified <code>ProposalActions</code> in a proposal that was approved couldn't be completed because of an error. The <code>ACTION_FAILED</code> status occurs even if only one ProposalAction fails and other actions are successful.</p> </li> </ul>",
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(' The date and time that the proposal was created. '),
  ),
  'ExpirationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      " The date and time that the proposal expires. This is the <code>CreationDate</code> plus the <code>ProposalDurationInHours</code> that is specified in the <code>ProposalThresholdPolicy</code>. After this date and time, if members haven't cast enough votes to determine the outcome according to the voting policy, the proposal is <code>EXPIRED</code> and <code>Actions</code> aren't carried out. ",
    ),
  ),
  'YesVoteCount?': type(VoteCountSchema).and(
    type('unknown').describe(
      ' The current total of <code>YES</code> votes cast on the proposal by members. ',
    ),
  ),
  'NoVoteCount?': type(VoteCountSchema).and(
    type('unknown').describe(
      ' The current total of <code>NO</code> votes cast on the proposal by members. ',
    ),
  ),
  'OutstandingVoteCount?': type(VoteCountSchema).and(
    type('unknown').describe(
      ' The number of votes remaining to be cast on the proposal by members. In other words, the number of members minus the sum of <code>YES</code> votes and <code>NO</code> votes. ',
    ),
  ),
  'Tags?': type(OutputTagMapSchema).and(
    type('unknown').describe(
      '<p>Tags assigned to the proposal. Each tag consists of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
    ),
  ),
  'Arn?': type(ArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the proposal. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
})
  .describe(
    '<p>Properties of a proposal on a Managed Blockchain network.</p> <p>Applies only to Hyperledger Fabric.</p>',
  )
  .configure({ ref: 'Proposal' })

export type Proposal = typeof ProposalSchema.infer

export const GetProposalOutputSchema = type({
  'Proposal?': type(ProposalSchema).and(type('unknown').describe('Information about a proposal.')),
}).configure({ ref: 'GetProposalOutput' })

export type GetProposalOutput = typeof GetProposalOutputSchema.infer

export const AccessorSummarySchema = type({
  'Id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the accessor.'),
  ),
  'Type?': type(AccessorTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the accessor.</p> <note> <p>Currently accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
    ),
  ),
  'Status?': type(AccessorStatusSchema).and(
    type('unknown').describe('The current status of the accessor.'),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('The creation date and time of the accessor.'),
  ),
  'Arn?': type(ArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the accessor. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
})
  .describe('A summary of accessor properties.')
  .configure({ ref: 'AccessorSummary' })

export type AccessorSummary = typeof AccessorSummarySchema.infer

export const AccessorSummaryListSchema = type(AccessorSummarySchema)
  .array()
  .configure({ ref: 'AccessorSummaryList' })

export type AccessorSummaryList = typeof AccessorSummaryListSchema.infer

export const PaginationTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'PaginationToken' })

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ListAccessorsOutputSchema = type({
  'Accessors?': type(AccessorSummaryListSchema).and(
    type('unknown').describe(
      'An array of AccessorSummary objects that contain configuration properties for each accessor.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' The pagination token that indicates the next set of results to retrieve. ',
    ),
  ),
}).configure({ ref: 'ListAccessorsOutput' })

export type ListAccessorsOutput = typeof ListAccessorsOutputSchema.infer

export const InvitationStatusSchema = type(
  "'PENDING' | 'ACCEPTED' | 'ACCEPTING' | 'REJECTED' | 'EXPIRED'",
).configure({ ref: 'InvitationStatus' })

export type InvitationStatus = typeof InvitationStatusSchema.infer

export const NetworkSummarySchema = type({
  'Id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the network.'),
  ),
  'Name?': type(NameStringSchema).and(type('unknown').describe('The name of the network.')),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('An optional description of the network.'),
  ),
  'Framework?': type(FrameworkSchema).and(
    type('unknown').describe('The blockchain framework that the network uses.'),
  ),
  'FrameworkVersion?': type(FrameworkVersionStringSchema).and(
    type('unknown').describe('The version of the blockchain framework that the network uses.'),
  ),
  'Status?': type(NetworkStatusSchema).and(
    type('unknown').describe('The current status of the network.'),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the network was created.'),
  ),
  'Arn?': type(ArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the network. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
})
  .describe('A summary of network configuration properties.')
  .configure({ ref: 'NetworkSummary' })

export type NetworkSummary = typeof NetworkSummarySchema.infer

export const InvitationSchema = type({
  'InvitationId?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier for the invitation.'),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the invitation was created.'),
  ),
  'ExpirationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the invitation expires. This is the <code>CreationDate</code> plus the <code>ProposalDurationInHours</code> that is specified in the <code>ProposalThresholdPolicy</code>. After this date and time, the invitee can no longer create a member and join the network using this <code>InvitationId</code>.',
    ),
  ),
  'Status?': type(InvitationStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the invitation:</p> <ul> <li> <p> <code>PENDING</code> - The invitee hasn't created a member to join the network, and the invitation hasn't yet expired.</p> </li> <li> <p> <code>ACCEPTING</code> - The invitee has begun creating a member, and creation hasn't yet completed.</p> </li> <li> <p> <code>ACCEPTED</code> - The invitee created a member and joined the network using the <code>InvitationID</code>.</p> </li> <li> <p> <code>REJECTED</code> - The invitee rejected the invitation.</p> </li> <li> <p> <code>EXPIRED</code> - The invitee neither created a member nor rejected the invitation before the <code>ExpirationDate</code>.</p> </li> </ul>",
    ),
  ),
  'NetworkSummary?': NetworkSummarySchema,
  'Arn?': type(ArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the invitation. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
})
  .describe(
    '<p>An invitation to an Amazon Web Services account to create a member and join the network.</p> <p>Applies only to Hyperledger Fabric.</p>',
  )
  .configure({ ref: 'Invitation' })

export type Invitation = typeof InvitationSchema.infer

export const InvitationListSchema = type(InvitationSchema)
  .array()
  .configure({ ref: 'InvitationList' })

export type InvitationList = typeof InvitationListSchema.infer

export const ListInvitationsOutputSchema = type({
  'Invitations?': type(InvitationListSchema).and(
    type('unknown').describe('The invitations for the network.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).configure({ ref: 'ListInvitationsOutput' })

export type ListInvitationsOutput = typeof ListInvitationsOutputSchema.infer

export const IsOwnedSchema = type('boolean').configure({ ref: 'IsOwned' })

export type IsOwned = typeof IsOwnedSchema.infer

export const MemberSummarySchema = type({
  'Id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the member.'),
  ),
  'Name?': type(NetworkMemberNameStringSchema).and(
    type('unknown').describe('The name of the member.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('An optional description of the member.'),
  ),
  'Status?': type(MemberStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the member.</p> <ul> <li> <p> <code>CREATING</code> - The Amazon Web Services account is in the process of creating a member.</p> </li> <li> <p> <code>AVAILABLE</code> - The member has been created and can participate in the network.</p> </li> <li> <p> <code>CREATE_FAILED</code> - The Amazon Web Services account attempted to create a member and creation failed.</p> </li> <li> <p> <code>UPDATING</code> - The member is in the process of being updated.</p> </li> <li> <p> <code>DELETING</code> - The member and all associated resources are in the process of being deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>DELETED</code> - The member can no longer participate on the network and all associated resources are deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_KEY</code> - The member is impaired and might not function as expected because it cannot access the specified customer managed key in Key Management Service (KMS) for encryption at rest. Either the KMS key was disabled or deleted, or the grants on the key were revoked.</p> <p>The effect of disabling or deleting a key or of revoking a grant isn't immediate. It might take some time for the member resource to discover that the key is inaccessible. When a resource is in this state, we recommend deleting and recreating the resource.</p> </li> </ul>",
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the member was created.'),
  ),
  'IsOwned?': type(IsOwnedSchema).and(
    type('unknown').describe(
      'An indicator of whether the member is owned by your Amazon Web Services account or a different Amazon Web Services account.',
    ),
  ),
  'Arn?': type(ArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the member. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
})
  .describe(
    '<p>A summary of configuration properties for a member.</p> <p>Applies only to Hyperledger Fabric.</p>',
  )
  .configure({ ref: 'MemberSummary' })

export type MemberSummary = typeof MemberSummarySchema.infer

export const MemberSummaryListSchema = type(MemberSummarySchema)
  .array()
  .configure({ ref: 'MemberSummaryList' })

export type MemberSummaryList = typeof MemberSummaryListSchema.infer

export const ListMembersOutputSchema = type({
  'Members?': type(MemberSummaryListSchema).and(
    type('unknown').describe(
      'An array of <code>MemberSummary</code> objects. Each object contains details about a network member.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).configure({ ref: 'ListMembersOutput' })

export type ListMembersOutput = typeof ListMembersOutputSchema.infer

export const NetworkSummaryListSchema = type(NetworkSummarySchema)
  .array()
  .configure({ ref: 'NetworkSummaryList' })

export type NetworkSummaryList = typeof NetworkSummaryListSchema.infer

export const ListNetworksOutputSchema = type({
  'Networks?': type(NetworkSummaryListSchema).and(
    type('unknown').describe(
      'An array of <code>NetworkSummary</code> objects that contain configuration properties for each network.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).configure({ ref: 'ListNetworksOutput' })

export type ListNetworksOutput = typeof ListNetworksOutputSchema.infer

export const NodeSummarySchema = type({
  'Id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the node.'),
  ),
  'Status?': type(NodeStatusSchema).and(type('unknown').describe('The status of the node.')),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the node was created.'),
  ),
  'AvailabilityZone?': type(AvailabilityZoneStringSchema).and(
    type('unknown').describe('The Availability Zone in which the node exists.'),
  ),
  'InstanceType?': type(InstanceTypeStringSchema).and(
    type('unknown').describe('The EC2 instance type for the node.'),
  ),
  'Arn?': type(ArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the node. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
})
  .describe('A summary of configuration properties for a node.')
  .configure({ ref: 'NodeSummary' })

export type NodeSummary = typeof NodeSummarySchema.infer

export const NodeSummaryListSchema = type(NodeSummarySchema)
  .array()
  .configure({ ref: 'NodeSummaryList' })

export type NodeSummaryList = typeof NodeSummaryListSchema.infer

export const ListNodesOutputSchema = type({
  'Nodes?': type(NodeSummaryListSchema).and(
    type('unknown').describe(
      'An array of <code>NodeSummary</code> objects that contain configuration properties for each node.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).configure({ ref: 'ListNodesOutput' })

export type ListNodesOutput = typeof ListNodesOutputSchema.infer

export const VoteValueSchema = type("'YES' | 'NO'").configure({ ref: 'VoteValue' })

export type VoteValue = typeof VoteValueSchema.infer

export const VoteSummarySchema = type({
  'Vote?': type(VoteValueSchema).and(
    type('unknown').describe(' The vote value, either <code>YES</code> or <code>NO</code>. '),
  ),
  'MemberName?': type(NetworkMemberNameStringSchema).and(
    type('unknown').describe(' The name of the member that cast the vote. '),
  ),
  'MemberId?': type(ResourceIdStringSchema).and(
    type('unknown').describe(' The unique identifier of the member that cast the vote. '),
  ),
})
  .describe(
    '<p> Properties of an individual vote that a member cast for a proposal. </p> <p>Applies only to Hyperledger Fabric.</p>',
  )
  .configure({ ref: 'VoteSummary' })

export type VoteSummary = typeof VoteSummarySchema.infer

export const ProposalVoteListSchema = type(VoteSummarySchema)
  .array()
  .configure({ ref: 'ProposalVoteList' })

export type ProposalVoteList = typeof ProposalVoteListSchema.infer

export const ListProposalVotesOutputSchema = type({
  'ProposalVotes?': type(ProposalVoteListSchema).and(
    type('unknown').describe(' The list of votes. '),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' The pagination token that indicates the next set of results to retrieve. ',
    ),
  ),
}).configure({ ref: 'ListProposalVotesOutput' })

export type ListProposalVotesOutput = typeof ListProposalVotesOutputSchema.infer

export const ProposalSummarySchema = type({
  'ProposalId?': type(ResourceIdStringSchema).and(
    type('unknown').describe(' The unique identifier of the proposal. '),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe(' The description of the proposal. '),
  ),
  'ProposedByMemberId?': type(ResourceIdStringSchema).and(
    type('unknown').describe(' The unique identifier of the member that created the proposal. '),
  ),
  'ProposedByMemberName?': type(NetworkMemberNameStringSchema).and(
    type('unknown').describe(' The name of the member that created the proposal. '),
  ),
  'Status?': type(ProposalStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the proposal. Values are as follows:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - The proposal is active and open for member voting.</p> </li> <li> <p> <code>APPROVED</code> - The proposal was approved with sufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified proposal actions are carried out.</p> </li> <li> <p> <code>REJECTED</code> - The proposal was rejected with insufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>EXPIRED</code> - Members didn't cast the number of votes required to determine the proposal outcome before the proposal expired. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>ACTION_FAILED</code> - One or more of the specified <code>ProposalActions</code> in a proposal that was approved couldn't be completed because of an error.</p> </li> </ul>",
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(' The date and time that the proposal was created. '),
  ),
  'ExpirationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      " The date and time that the proposal expires. This is the <code>CreationDate</code> plus the <code>ProposalDurationInHours</code> that is specified in the <code>ProposalThresholdPolicy</code>. After this date and time, if members haven't cast enough votes to determine the outcome according to the voting policy, the proposal is <code>EXPIRED</code> and <code>Actions</code> aren't carried out. ",
    ),
  ),
  'Arn?': type(ArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the proposal. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
})
  .describe('<p>Properties of a proposal.</p> <p>Applies only to Hyperledger Fabric.</p>')
  .configure({ ref: 'ProposalSummary' })

export type ProposalSummary = typeof ProposalSummarySchema.infer

export const ProposalSummaryListSchema = type(ProposalSummarySchema)
  .array()
  .configure({ ref: 'ProposalSummaryList' })

export type ProposalSummaryList = typeof ProposalSummaryListSchema.infer

export const ListProposalsOutputSchema = type({
  'Proposals?': type(ProposalSummaryListSchema).and(
    type('unknown').describe('The summary of each proposal made on the network.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results to retrieve.',
    ),
  ),
}).configure({ ref: 'ListProposalsOutput' })

export type ListProposalsOutput = typeof ListProposalsOutputSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(OutputTagMapSchema).and(
    type('unknown').describe('The tags assigned to the resource.'),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const RejectInvitationOutputSchema = type({}).configure({ ref: 'RejectInvitationOutput' })

export type RejectInvitationOutput = typeof RejectInvitationOutputSchema.infer

export const IllegalActionExceptionSchema = type('unknown').configure({
  ref: 'IllegalActionException',
})

export type IllegalActionException = typeof IllegalActionExceptionSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const UpdateMemberOutputSchema = type({}).configure({ ref: 'UpdateMemberOutput' })

export type UpdateMemberOutput = typeof UpdateMemberOutputSchema.infer

export const UpdateNodeOutputSchema = type({}).configure({ ref: 'UpdateNodeOutput' })

export type UpdateNodeOutput = typeof UpdateNodeOutputSchema.infer

export const VoteOnProposalOutputSchema = type({}).configure({ ref: 'VoteOnProposalOutput' })

export type VoteOnProposalOutput = typeof VoteOnProposalOutputSchema.infer

export const AccessorListMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 50',
).configure({ ref: 'AccessorListMaxResults' })

export type AccessorListMaxResults = typeof AccessorListMaxResultsSchema.infer

export const ClientRequestTokenStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ClientRequestTokenString' })

export type ClientRequestTokenString = typeof ClientRequestTokenStringSchema.infer

export const CreateAccessorInputSchema = type({
  ClientRequestToken: type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI.',
    ),
  ),
  AccessorType: type(AccessorTypeSchema).and(
    type('unknown').describe(
      '<p>The type of accessor.</p> <note> <p>Currently, accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
    ),
  ),
  'Tags?': type(InputTagMapSchema).and(
    type('unknown').describe(
      '<p>Tags to assign to the Accessor.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
    ),
  ),
}).configure({ ref: 'CreateAccessorInput' })

export type CreateAccessorInput = typeof CreateAccessorInputSchema.infer

export const MemberConfigurationSchema = type({
  Name: type(NetworkMemberNameStringSchema).and(
    type('unknown').describe('The name of the member.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('An optional description of the member.'),
  ),
  FrameworkConfiguration: type(MemberFrameworkConfigurationSchema).and(
    type('unknown').describe(
      'Configuration properties of the blockchain framework relevant to the member.',
    ),
  ),
  'LogPublishingConfiguration?': type(MemberLogPublishingConfigurationSchema).and(
    type('unknown').describe(
      'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
    ),
  ),
  'Tags?': type(InputTagMapSchema).and(
    type('unknown').describe(
      '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
    ),
  ),
  'KmsKeyArn?': type(ArnStringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
    ),
  ),
})
  .describe(
    '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
  )
  .configure({ ref: 'MemberConfiguration' })

export type MemberConfiguration = typeof MemberConfigurationSchema.infer

export const CreateMemberInputSchema = type({
  ClientRequestToken: type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
    ),
  ),
  InvitationId: type(ResourceIdStringSchema).and(
    type('unknown').describe(
      'The unique identifier of the invitation that is sent to the member to join the network.',
    ),
  ),
  MemberConfiguration: type(MemberConfigurationSchema).and(
    type('unknown').describe('Member configuration parameters.'),
  ),
}).configure({ ref: 'CreateMemberInput' })

export type CreateMemberInput = typeof CreateMemberInputSchema.infer

export const NetworkFrameworkConfigurationSchema = type({
  'Fabric?': type(NetworkFabricConfigurationSchema).and(
    type('unknown').describe(
      ' Hyperledger Fabric configuration properties for a Managed Blockchain network that uses Hyperledger Fabric. ',
    ),
  ),
})
  .describe(
    ' Configuration properties relevant to the network for the blockchain framework that the network uses. ',
  )
  .configure({ ref: 'NetworkFrameworkConfiguration' })

export type NetworkFrameworkConfiguration = typeof NetworkFrameworkConfigurationSchema.infer

export const CreateNetworkInputSchema = type({
  ClientRequestToken: type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI. ',
    ),
  ),
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the network.')),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('An optional description for the network.'),
  ),
  Framework: type(FrameworkSchema).and(
    type('unknown').describe('The blockchain framework that the network uses.'),
  ),
  FrameworkVersion: type(FrameworkVersionStringSchema).and(
    type('unknown').describe('The version of the blockchain framework that the network uses.'),
  ),
  'FrameworkConfiguration?': type(NetworkFrameworkConfigurationSchema).and(
    type('unknown').describe(
      ' Configuration properties of the blockchain framework relevant to the network configuration. ',
    ),
  ),
  VotingPolicy: type(VotingPolicySchema).and(
    type('unknown').describe(
      ' The voting rules used by the network to determine if a proposal is approved. ',
    ),
  ),
  MemberConfiguration: type(MemberConfigurationSchema).and(
    type('unknown').describe('Configuration properties for the first member within the network.'),
  ),
  'Tags?': type(InputTagMapSchema).and(
    type('unknown').describe(
      '<p>Tags to assign to the network.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
    ),
  ),
}).configure({ ref: 'CreateNetworkInput' })

export type CreateNetworkInput = typeof CreateNetworkInputSchema.infer

export const NodeConfigurationSchema = type({
  InstanceType: type(InstanceTypeStringSchema).and(
    type('unknown').describe('The Amazon Managed Blockchain instance type for the node.'),
  ),
  'AvailabilityZone?': type(AvailabilityZoneStringSchema).and(
    type('unknown').describe(
      'The Availability Zone in which the node exists. Required for Ethereum nodes. ',
    ),
  ),
  'LogPublishingConfiguration?': type(NodeLogPublishingConfigurationSchema).and(
    type('unknown').describe(
      'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain. ',
    ),
  ),
  'StateDB?': type(StateDBTypeSchema).and(
    type('unknown').describe(
      '<p>The state database that the node uses. Values are <code>LevelDB</code> or <code>CouchDB</code>. When using an Amazon Managed Blockchain network with Hyperledger Fabric version 1.4 or later, the default is <code>CouchDB</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
})
  .describe('Configuration properties of a node.')
  .configure({ ref: 'NodeConfiguration' })

export type NodeConfiguration = typeof NodeConfigurationSchema.infer

export const CreateNodeInputSchema = type({
  ClientRequestToken: type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
    ),
  ),
  'MemberId?': type(ResourceIdStringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the member that owns this node.</p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  NodeConfiguration: type(NodeConfigurationSchema).and(
    type('unknown').describe('The properties of a node configuration.'),
  ),
  'Tags?': type(InputTagMapSchema).and(
    type('unknown').describe(
      '<p>Tags to assign to the node.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
    ),
  ),
}).configure({ ref: 'CreateNodeInput' })

export type CreateNodeInput = typeof CreateNodeInputSchema.infer

export const CreateProposalInputSchema = type({
  ClientRequestToken: type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
    ),
  ),
  MemberId: type(ResourceIdStringSchema).and(
    type('unknown').describe(
      'The unique identifier of the member that is creating the proposal. This identifier is especially useful for identifying the member making the proposal when multiple members exist in a single Amazon Web Services account.',
    ),
  ),
  Actions: type(ProposalActionsSchema).and(
    type('unknown').describe(
      'The type of actions proposed, such as inviting a member or removing a member. The types of <code>Actions</code> in a proposal are mutually exclusive. For example, a proposal with <code>Invitations</code> actions cannot also contain <code>Removals</code> actions.',
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe(
      'A description for the proposal that is visible to voting members, for example, "Proposal to add Example Corp. as member."',
    ),
  ),
  'Tags?': type(InputTagMapSchema).and(
    type('unknown').describe(
      '<p>Tags to assign to the proposal.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
    ),
  ),
}).configure({ ref: 'CreateProposalInput' })

export type CreateProposalInput = typeof CreateProposalInputSchema.infer

export const DeleteAccessorInputSchema = type({}).configure({ ref: 'DeleteAccessorInput' })

export type DeleteAccessorInput = typeof DeleteAccessorInputSchema.infer

export const DeleteMemberInputSchema = type({}).configure({ ref: 'DeleteMemberInput' })

export type DeleteMemberInput = typeof DeleteMemberInputSchema.infer

export const DeleteNodeInputSchema = type({}).configure({ ref: 'DeleteNodeInput' })

export type DeleteNodeInput = typeof DeleteNodeInputSchema.infer

export const GetAccessorInputSchema = type({}).configure({ ref: 'GetAccessorInput' })

export type GetAccessorInput = typeof GetAccessorInputSchema.infer

export const GetMemberInputSchema = type({}).configure({ ref: 'GetMemberInput' })

export type GetMemberInput = typeof GetMemberInputSchema.infer

export const GetNetworkInputSchema = type({}).configure({ ref: 'GetNetworkInput' })

export type GetNetworkInput = typeof GetNetworkInputSchema.infer

export const GetNodeInputSchema = type({}).configure({ ref: 'GetNodeInput' })

export type GetNodeInput = typeof GetNodeInputSchema.infer

export const GetProposalInputSchema = type({}).configure({ ref: 'GetProposalInput' })

export type GetProposalInput = typeof GetProposalInputSchema.infer

export const ListAccessorsInputSchema = type({}).configure({ ref: 'ListAccessorsInput' })

export type ListAccessorsInput = typeof ListAccessorsInputSchema.infer

export const ProposalListMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'ProposalListMaxResults' })

export type ProposalListMaxResults = typeof ProposalListMaxResultsSchema.infer

export const ListInvitationsInputSchema = type({}).configure({ ref: 'ListInvitationsInput' })

export type ListInvitationsInput = typeof ListInvitationsInputSchema.infer

export const MemberListMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 20',
).configure({ ref: 'MemberListMaxResults' })

export type MemberListMaxResults = typeof MemberListMaxResultsSchema.infer

export const ListMembersInputSchema = type({}).configure({ ref: 'ListMembersInput' })

export type ListMembersInput = typeof ListMembersInputSchema.infer

export const NetworkListMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 10',
).configure({ ref: 'NetworkListMaxResults' })

export type NetworkListMaxResults = typeof NetworkListMaxResultsSchema.infer

export const ListNetworksInputSchema = type({}).configure({ ref: 'ListNetworksInput' })

export type ListNetworksInput = typeof ListNetworksInputSchema.infer

export const NodeListMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 20',
).configure({ ref: 'NodeListMaxResults' })

export type NodeListMaxResults = typeof NodeListMaxResultsSchema.infer

export const ListNodesInputSchema = type({}).configure({ ref: 'ListNodesInput' })

export type ListNodesInput = typeof ListNodesInputSchema.infer

export const ListProposalVotesInputSchema = type({}).configure({ ref: 'ListProposalVotesInput' })

export type ListProposalVotesInput = typeof ListProposalVotesInputSchema.infer

export const ListProposalsInputSchema = type({}).configure({ ref: 'ListProposalsInput' })

export type ListProposalsInput = typeof ListProposalsInputSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const RejectInvitationInputSchema = type({}).configure({ ref: 'RejectInvitationInput' })

export type RejectInvitationInput = typeof RejectInvitationInputSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('0 <= unknown[] <= 200'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(InputTagMapSchema).and(
    type('unknown').describe(
      'The tags to assign to the specified resource. Tag values can be empty, for example, <code>"MyTagKey" : ""</code>. You can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.',
    ),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateMemberInputSchema = type({
  'LogPublishingConfiguration?': type(MemberLogPublishingConfigurationSchema).and(
    type('unknown').describe('Configuration properties for publishing to Amazon CloudWatch Logs.'),
  ),
}).configure({ ref: 'UpdateMemberInput' })

export type UpdateMemberInput = typeof UpdateMemberInputSchema.infer

export const UpdateNodeInputSchema = type({
  'MemberId?': type(ResourceIdStringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the member that owns the node.</p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  'LogPublishingConfiguration?': type(NodeLogPublishingConfigurationSchema).and(
    type('unknown').describe('Configuration properties for publishing to Amazon CloudWatch Logs.'),
  ),
}).configure({ ref: 'UpdateNodeInput' })

export type UpdateNodeInput = typeof UpdateNodeInputSchema.infer

export const VoteOnProposalInputSchema = type({
  VoterMemberId: type(ResourceIdStringSchema).and(
    type('unknown').describe('The unique identifier of the member casting the vote. '),
  ),
  Vote: type(VoteValueSchema).and(type('unknown').describe(' The value of the vote. ')),
}).configure({ ref: 'VoteOnProposalInput' })

export type VoteOnProposalInput = typeof VoteOnProposalInputSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
