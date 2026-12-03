import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ResourceIdStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'ResourceIdString' }),
)

export type ResourceIdString = v.InferOutput<typeof ResourceIdStringSchema>

export const AccessorBillingTokenStringSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(42)),
  v.metadata({ ref: 'AccessorBillingTokenString' }),
)

export type AccessorBillingTokenString = v.InferOutput<typeof AccessorBillingTokenStringSchema>

export const CreateAccessorOutputSchema = v.pipe(
  v.partial(
    v.object({
      AccessorId: v.intersect([
        ResourceIdStringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the accessor.')),
      ]),
      BillingToken: v.intersect([
        AccessorBillingTokenStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The billing token is a property of the Accessor. Use this token to make Ethereum API calls to your Ethereum node. The billing token is used to track your accessor object for billing Ethereum API requests made to your Ethereum nodes.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAccessorOutput' }),
)

export type CreateAccessorOutput = v.InferOutput<typeof CreateAccessorOutputSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistsException' }),
)

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ResourceLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceLimitExceededException' }),
)

export type ResourceLimitExceededException = v.InferOutput<
  typeof ResourceLimitExceededExceptionSchema
>

export const InternalServiceErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServiceErrorException' }),
)

export type InternalServiceErrorException = v.InferOutput<
  typeof InternalServiceErrorExceptionSchema
>

export const TooManyTagsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyTagsException' }),
)

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const CreateMemberOutputSchema = v.pipe(
  v.partial(
    v.object({
      MemberId: v.intersect([
        ResourceIdStringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the member.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateMemberOutput' }),
)

export type CreateMemberOutput = v.InferOutput<typeof CreateMemberOutputSchema>

export const NetworkMemberNameStringSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!-|[0-9])(?!.*-$)(?!.*?--)[a-zA-Z0-9-]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(64),
  ),
  v.metadata({ ref: 'NetworkMemberNameString' }),
)

export type NetworkMemberNameString = v.InferOutput<typeof NetworkMemberNameStringSchema>

export const DescriptionStringSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(128)),
  v.metadata({ ref: 'DescriptionString' }),
)

export type DescriptionString = v.InferOutput<typeof DescriptionStringSchema>

export const UsernameStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(16)),
  v.metadata({ ref: 'UsernameString' }),
)

export type UsernameString = v.InferOutput<typeof UsernameStringSchema>

export const PasswordStringSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?!.*[@'\\"\/])[a-zA-Z0-9\S]*$/),
    v.minCodePoints(8),
    v.maxCodePoints(32),
  ),
  v.metadata({ ref: 'PasswordString' }),
)

export type PasswordString = v.InferOutput<typeof PasswordStringSchema>

export const MemberFabricConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      AdminUsername: v.intersect([
        UsernameStringSchema,
        v.pipe(
          v.any(),
          v.description("The user name for the member's initial administrative user."),
        ),
      ]),
      AdminPassword: v.intersect([
        PasswordStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The password for the member's initial administrative user. The <code>AdminPassword</code> must be at least 8 characters long and no more than 32 characters. It must contain at least one uppercase letter, one lowercase letter, and one digit. It cannot have a single quotation mark (‘), a double quotation marks (“), a forward slash(/), a backward slash(\\), @, or a space.",
          ),
        ),
      ]),
    }),
    v.description(
      'Configuration properties for Hyperledger Fabric for a member in a Managed Blockchain network that is using the Hyperledger Fabric framework.',
    ),
  ),
  v.metadata({ ref: 'MemberFabricConfiguration' }),
)

export type MemberFabricConfiguration = v.InferOutput<typeof MemberFabricConfigurationSchema>

export const MemberFrameworkConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Fabric: v.intersect([
          MemberFabricConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Attributes of Hyperledger Fabric for a member on a Managed Blockchain network that uses Hyperledger Fabric.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Configuration properties relevant to a member for the blockchain framework that the Managed Blockchain network uses.',
    ),
  ),
  v.metadata({ ref: 'MemberFrameworkConfiguration' }),
)

export type MemberFrameworkConfiguration = v.InferOutput<typeof MemberFrameworkConfigurationSchema>

export const EnabledSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Enabled' }))

export type Enabled = v.InferOutput<typeof EnabledSchema>

export const LogConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Enabled: v.intersect([
          EnabledSchema,
          v.pipe(v.any(), v.description('Indicates whether logging is enabled.')),
        ]),
      }),
    ),
    v.description('A configuration for logging events.'),
  ),
  v.metadata({ ref: 'LogConfiguration' }),
)

export type LogConfiguration = v.InferOutput<typeof LogConfigurationSchema>

export const LogConfigurationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Cloudwatch: v.intersect([
          LogConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Parameters for publishing logs to Amazon CloudWatch Logs.'),
          ),
        ]),
      }),
    ),
    v.description('A collection of log configurations.'),
  ),
  v.metadata({ ref: 'LogConfigurations' }),
)

export type LogConfigurations = v.InferOutput<typeof LogConfigurationsSchema>

export const MemberFabricLogPublishingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CaLogs: v.intersect([
          LogConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description(
              "Configuration properties for logging events associated with a member's Certificate Authority (CA). CA logs help you determine when a member in your account joins the network, or when new peers register with a member CA.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
    ),
  ),
  v.metadata({ ref: 'MemberFabricLogPublishingConfiguration' }),
)

export type MemberFabricLogPublishingConfiguration = v.InferOutput<
  typeof MemberFabricLogPublishingConfigurationSchema
>

export const MemberLogPublishingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Fabric: v.intersect([
          MemberFabricLogPublishingConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
    ),
  ),
  v.metadata({ ref: 'MemberLogPublishingConfiguration' }),
)

export type MemberLogPublishingConfiguration = v.InferOutput<
  typeof MemberLogPublishingConfigurationSchema
>

export const InputTagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'InputTagMap' }),
)

export type InputTagMap = v.InferOutput<typeof InputTagMapSchema>

export const ArnStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:.+:.+:.+:.+:.+/), v.minCodePoints(1), v.maxCodePoints(1011)),
  v.metadata({ ref: 'ArnString' }),
)

export type ArnString = v.InferOutput<typeof ArnStringSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceNotReadyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotReadyException' }),
)

export type ResourceNotReadyException = v.InferOutput<typeof ResourceNotReadyExceptionSchema>

export const CreateNetworkOutputSchema = v.pipe(
  v.partial(
    v.object({
      NetworkId: v.intersect([
        ResourceIdStringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the network.')),
      ]),
      MemberId: v.intersect([
        ResourceIdStringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the first member within the network.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateNetworkOutput' }),
)

export type CreateNetworkOutput = v.InferOutput<typeof CreateNetworkOutputSchema>

export const EditionSchema = v.pipe(
  v.picklist(['STARTER', 'STANDARD']),
  v.metadata({ ref: 'Edition' }),
)

export type Edition = v.InferOutput<typeof EditionSchema>

export const NetworkFabricConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Edition: v.intersect([
        EditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The edition of Amazon Managed Blockchain that the network uses. For more information, see <a href="http://aws.amazon.com/managed-blockchain/pricing/">Amazon Managed Blockchain Pricing</a>.',
          ),
        ),
      ]),
    }),
    v.description('Hyperledger Fabric configuration properties for the network.'),
  ),
  v.metadata({ ref: 'NetworkFabricConfiguration' }),
)

export type NetworkFabricConfiguration = v.InferOutput<typeof NetworkFabricConfigurationSchema>

export const ThresholdPercentageIntSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'ThresholdPercentageInt' }),
)

export type ThresholdPercentageInt = v.InferOutput<typeof ThresholdPercentageIntSchema>

export const ProposalDurationIntSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(168)),
  v.metadata({ ref: 'ProposalDurationInt' }),
)

export type ProposalDurationInt = v.InferOutput<typeof ProposalDurationIntSchema>

export const ThresholdComparatorSchema = v.pipe(
  v.picklist(['GREATER_THAN', 'GREATER_THAN_OR_EQUAL_TO']),
  v.metadata({ ref: 'ThresholdComparator' }),
)

export type ThresholdComparator = v.InferOutput<typeof ThresholdComparatorSchema>

export const ApprovalThresholdPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ThresholdPercentage: v.intersect([
          ThresholdPercentageIntSchema,
          v.pipe(
            v.any(),
            v.description(
              'The percentage of votes among all members that must be <code>YES</code> for a proposal to be approved. For example, a <code>ThresholdPercentage</code> value of <code>50</code> indicates 50%. The <code>ThresholdComparator</code> determines the precise comparison. If a <code>ThresholdPercentage</code> value of <code>50</code> is specified on a network with 10 members, along with a <code>ThresholdComparator</code> value of <code>GREATER_THAN</code>, this indicates that 6 <code>YES</code> votes are required for the proposal to be approved.',
            ),
          ),
        ]),
        ProposalDurationInHours: v.intersect([
          ProposalDurationIntSchema,
          v.pipe(
            v.any(),
            v.description(
              "The duration from the time that a proposal is created until it expires. If members cast neither the required number of <code>YES</code> votes to approve the proposal nor the number of <code>NO</code> votes required to reject it before the duration expires, the proposal is <code>EXPIRED</code> and <code>ProposalActions</code> aren't carried out.",
            ),
          ),
        ]),
        ThresholdComparator: v.intersect([
          ThresholdComparatorSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the vote percentage must be greater than the <code>ThresholdPercentage</code> or must be greater than or equal to the <code>ThreholdPercentage</code> to be approved.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A policy type that defines the voting rules for the network. The rules decide if a proposal is approved. Approval may be based on criteria such as the percentage of <code>YES</code> votes and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.</p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  v.metadata({ ref: 'ApprovalThresholdPolicy' }),
)

export type ApprovalThresholdPolicy = v.InferOutput<typeof ApprovalThresholdPolicySchema>

export const CreateNodeOutputSchema = v.pipe(
  v.partial(
    v.object({
      NodeId: v.intersect([
        ResourceIdStringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the node.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateNodeOutput' }),
)

export type CreateNodeOutput = v.InferOutput<typeof CreateNodeOutputSchema>

export const InstanceTypeStringSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'InstanceTypeString' }),
)

export type InstanceTypeString = v.InferOutput<typeof InstanceTypeStringSchema>

export const AvailabilityZoneStringSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AvailabilityZoneString' }),
)

export type AvailabilityZoneString = v.InferOutput<typeof AvailabilityZoneStringSchema>

export const NodeFabricLogPublishingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChaincodeLogs: v.intersect([
          LogConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration properties for logging events associated with chaincode execution on a peer node. Chaincode logs contain the results of instantiating, invoking, and querying the chaincode. A peer can run multiple instances of chaincode. When enabled, a log stream is created for all chaincodes, with an individual log stream for each chaincode.',
            ),
          ),
        ]),
        PeerLogs: v.intersect([
          LogConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration properties for a peer node log. Peer node logs contain messages generated when your client submits transaction proposals to peer nodes, requests to join channels, enrolls an admin peer, and lists the chaincode instances on a peer node. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Configuration properties for logging events associated with a peer node owned by a member in a Managed Blockchain network.',
    ),
  ),
  v.metadata({ ref: 'NodeFabricLogPublishingConfiguration' }),
)

export type NodeFabricLogPublishingConfiguration = v.InferOutput<
  typeof NodeFabricLogPublishingConfigurationSchema
>

export const NodeLogPublishingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Fabric: v.intersect([
          NodeFabricLogPublishingConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration properties for logging events associated with a node that is owned by a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
    ),
  ),
  v.metadata({ ref: 'NodeLogPublishingConfiguration' }),
)

export type NodeLogPublishingConfiguration = v.InferOutput<
  typeof NodeLogPublishingConfigurationSchema
>

export const StateDBTypeSchema = v.pipe(
  v.picklist(['LevelDB', 'CouchDB']),
  v.metadata({ ref: 'StateDBType' }),
)

export type StateDBType = v.InferOutput<typeof StateDBTypeSchema>

export const CreateProposalOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProposalId: v.intersect([
        ResourceIdStringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the proposal.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateProposalOutput' }),
)

export type CreateProposalOutput = v.InferOutput<typeof CreateProposalOutputSchema>

export const PrincipalStringSchema = v.pipe(v.string(), v.metadata({ ref: 'PrincipalString' }))

export type PrincipalString = v.InferOutput<typeof PrincipalStringSchema>

export const InviteActionSchema = v.pipe(
  v.pipe(
    v.object({
      Principal: v.intersect([
        PrincipalStringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services account ID to invite.')),
      ]),
    }),
    v.description(
      '<p>An action to invite a specific Amazon Web Services account to create a member and join the network. The <code>InviteAction</code> is carried out when a <code>Proposal</code> is <code>APPROVED</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  v.metadata({ ref: 'InviteAction' }),
)

export type InviteAction = v.InferOutput<typeof InviteActionSchema>

export const InviteActionListSchema = v.pipe(
  v.array(InviteActionSchema),
  v.metadata({ ref: 'InviteActionList' }),
)

export type InviteActionList = v.InferOutput<typeof InviteActionListSchema>

export const RemoveActionSchema = v.pipe(
  v.pipe(
    v.object({
      MemberId: v.intersect([
        ResourceIdStringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the member to remove.')),
      ]),
    }),
    v.description(
      '<p>An action to remove a member from a Managed Blockchain network as the result of a removal proposal that is <code>APPROVED</code>. The member and all associated resources are deleted from the network.</p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  v.metadata({ ref: 'RemoveAction' }),
)

export type RemoveAction = v.InferOutput<typeof RemoveActionSchema>

export const RemoveActionListSchema = v.pipe(
  v.array(RemoveActionSchema),
  v.metadata({ ref: 'RemoveActionList' }),
)

export type RemoveActionList = v.InferOutput<typeof RemoveActionListSchema>

export const DeleteAccessorOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAccessorOutput' }),
)

export type DeleteAccessorOutput = v.InferOutput<typeof DeleteAccessorOutputSchema>

export const DeleteMemberOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteMemberOutput' }),
)

export type DeleteMemberOutput = v.InferOutput<typeof DeleteMemberOutputSchema>

export const DeleteNodeOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteNodeOutput' }),
)

export type DeleteNodeOutput = v.InferOutput<typeof DeleteNodeOutputSchema>

export const AccessorTypeSchema = v.pipe(
  v.literal('BILLING_TOKEN'),
  v.metadata({ ref: 'AccessorType' }),
)

export type AccessorType = v.InferOutput<typeof AccessorTypeSchema>

export const AccessorStatusSchema = v.pipe(
  v.picklist(['AVAILABLE', 'PENDING_DELETION', 'DELETED']),
  v.metadata({ ref: 'AccessorStatus' }),
)

export type AccessorStatus = v.InferOutput<typeof AccessorStatusSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const OutputTagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'OutputTagMap' }),
)

export type OutputTagMap = v.InferOutput<typeof OutputTagMapSchema>

export const AccessorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourceIdStringSchema,
          v.pipe(v.any(), v.description('The unique identifier of the accessor.')),
        ]),
        Type: v.intersect([
          AccessorTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of the accessor.</p> <note> <p>Currently, accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
            ),
          ),
        ]),
        BillingToken: v.intersect([
          AccessorBillingTokenStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The billing token is a property of the accessor. Use this token to make Ethereum API calls to your Ethereum node. The billing token is used to track your accessor object for billing Ethereum API requests made to your Ethereum nodes.',
            ),
          ),
        ]),
        Status: v.intersect([
          AccessorStatusSchema,
          v.pipe(v.any(), v.description('The current status of the accessor.')),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The creation date and time of the accessor.')),
        ]),
        Arn: v.intersect([
          ArnStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the accessor. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
            ),
          ),
        ]),
        Tags: v.intersect([
          OutputTagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The tags assigned to the Accessor.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('The properties of the Accessor.'),
  ),
  v.metadata({ ref: 'Accessor' }),
)

export type Accessor = v.InferOutput<typeof AccessorSchema>

export const GetAccessorOutputSchema = v.pipe(
  v.partial(
    v.object({
      Accessor: v.intersect([
        AccessorSchema,
        v.pipe(v.any(), v.description('The properties of the accessor.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAccessorOutput' }),
)

export type GetAccessorOutput = v.InferOutput<typeof GetAccessorOutputSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const MemberFabricAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AdminUsername: v.intersect([
          UsernameStringSchema,
          v.pipe(
            v.any(),
            v.description('The user name for the initial administrator user for the member.'),
          ),
        ]),
        CaEndpoint: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description("The endpoint used to access the member's certificate authority."),
          ),
        ]),
      }),
    ),
    v.description(
      'Attributes of Hyperledger Fabric for a member in a Managed Blockchain network using the Hyperledger Fabric framework.',
    ),
  ),
  v.metadata({ ref: 'MemberFabricAttributes' }),
)

export type MemberFabricAttributes = v.InferOutput<typeof MemberFabricAttributesSchema>

export const MemberFrameworkAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Fabric: v.intersect([
          MemberFabricAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Attributes of Hyperledger Fabric relevant to a member on a Managed Blockchain network that uses Hyperledger Fabric.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Attributes relevant to a member for the blockchain framework that the Managed Blockchain network uses.',
    ),
  ),
  v.metadata({ ref: 'MemberFrameworkAttributes' }),
)

export type MemberFrameworkAttributes = v.InferOutput<typeof MemberFrameworkAttributesSchema>

export const MemberStatusSchema = v.pipe(
  v.picklist([
    'CREATING',
    'AVAILABLE',
    'CREATE_FAILED',
    'UPDATING',
    'DELETING',
    'DELETED',
    'INACCESSIBLE_ENCRYPTION_KEY',
  ]),
  v.metadata({ ref: 'MemberStatus' }),
)

export type MemberStatus = v.InferOutput<typeof MemberStatusSchema>

export const MemberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NetworkId: v.intersect([
          ResourceIdStringSchema,
          v.pipe(
            v.any(),
            v.description('The unique identifier of the network to which the member belongs.'),
          ),
        ]),
        Id: v.intersect([
          ResourceIdStringSchema,
          v.pipe(v.any(), v.description('The unique identifier of the member.')),
        ]),
        Name: v.intersect([
          NetworkMemberNameStringSchema,
          v.pipe(v.any(), v.description('The name of the member.')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('An optional description for the member.')),
        ]),
        FrameworkAttributes: v.intersect([
          MemberFrameworkAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Attributes relevant to a member for the blockchain framework that the Managed Blockchain network uses.',
            ),
          ),
        ]),
        LogPublishingConfiguration: v.intersect([
          MemberLogPublishingConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Configuration properties for logging events associated with a member.'),
          ),
        ]),
        Status: v.intersect([
          MemberStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The status of a member.</p> <ul> <li> <p> <code>CREATING</code> - The Amazon Web Services account is in the process of creating a member.</p> </li> <li> <p> <code>AVAILABLE</code> - The member has been created and can participate in the network.</p> </li> <li> <p> <code>CREATE_FAILED</code> - The Amazon Web Services account attempted to create a member and creation failed.</p> </li> <li> <p> <code>UPDATING</code> - The member is in the process of being updated.</p> </li> <li> <p> <code>DELETING</code> - The member and all associated resources are in the process of being deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>DELETED</code> - The member can no longer participate on the network and all associated resources are deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_KEY</code> - The member is impaired and might not function as expected because it cannot access the specified customer managed key in KMS for encryption at rest. Either the KMS key was disabled or deleted, or the grants on the key were revoked.</p> <p>The effect of disabling or deleting a key or of revoking a grant isn't immediate. It might take some time for the member resource to discover that the key is inaccessible. When a resource is in this state, we recommend deleting and recreating the resource.</p> </li> </ul>",
            ),
          ),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the member was created.')),
        ]),
        Tags: v.intersect([
          OutputTagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Tags assigned to the member. Tags consist of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
            ),
          ),
        ]),
        Arn: v.intersect([
          ArnStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the member. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
            ),
          ),
        ]),
        KmsKeyArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) that the member uses for encryption at rest. If the value of this parameter is <code>"AWS Owned KMS Key"</code>, the member uses an Amazon Web Services owned KMS key for encryption. This parameter is inherited by the nodes that this member owns.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Member configuration properties.</p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  v.metadata({ ref: 'Member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const GetMemberOutputSchema = v.pipe(
  v.partial(
    v.object({
      Member: v.intersect([
        MemberSchema,
        v.pipe(v.any(), v.description('The properties of a member.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMemberOutput' }),
)

export type GetMemberOutput = v.InferOutput<typeof GetMemberOutputSchema>

export const NameStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'NameString' }),
)

export type NameString = v.InferOutput<typeof NameStringSchema>

export const FrameworkSchema = v.pipe(
  v.picklist(['HYPERLEDGER_FABRIC', 'ETHEREUM']),
  v.metadata({ ref: 'Framework' }),
)

export type Framework = v.InferOutput<typeof FrameworkSchema>

export const FrameworkVersionStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8)),
  v.metadata({ ref: 'FrameworkVersionString' }),
)

export type FrameworkVersionString = v.InferOutput<typeof FrameworkVersionStringSchema>

export const NetworkFabricAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OrderingServiceEndpoint: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The endpoint of the ordering service for the network.')),
        ]),
        Edition: v.intersect([
          EditionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The edition of Amazon Managed Blockchain that Hyperledger Fabric uses. For more information, see <a href="http://aws.amazon.com/managed-blockchain/pricing/">Amazon Managed Blockchain Pricing</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Attributes of Hyperledger Fabric for a network.'),
  ),
  v.metadata({ ref: 'NetworkFabricAttributes' }),
)

export type NetworkFabricAttributes = v.InferOutput<typeof NetworkFabricAttributesSchema>

export const NetworkEthereumAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChainId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Ethereum <code>CHAIN_ID</code> associated with the Ethereum network. Chain IDs are as follows:</p> <ul> <li> <p>mainnet = <code>1</code> </p> </li> <li> <p>goerli = <code>5</code> </p> </li> <li> <p>rinkeby = <code>4</code> </p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Attributes of Ethereum for a network. '),
  ),
  v.metadata({ ref: 'NetworkEthereumAttributes' }),
)

export type NetworkEthereumAttributes = v.InferOutput<typeof NetworkEthereumAttributesSchema>

export const NetworkFrameworkAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Fabric: v.intersect([
          NetworkFabricAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Attributes of Hyperledger Fabric for a Managed Blockchain network that uses Hyperledger Fabric.',
            ),
          ),
        ]),
        Ethereum: v.intersect([
          NetworkEthereumAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Attributes of an Ethereum network for Managed Blockchain resources participating in an Ethereum network. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Attributes relevant to the network for the blockchain framework that the network uses.',
    ),
  ),
  v.metadata({ ref: 'NetworkFrameworkAttributes' }),
)

export type NetworkFrameworkAttributes = v.InferOutput<typeof NetworkFrameworkAttributesSchema>

export const VotingPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ApprovalThresholdPolicy: v.intersect([
          ApprovalThresholdPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              'Defines the rules for the network for voting on proposals, such as the percentage of <code>YES</code> votes required for the proposal to be approved and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> The voting rules for the network to decide if a proposal is accepted </p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  v.metadata({ ref: 'VotingPolicy' }),
)

export type VotingPolicy = v.InferOutput<typeof VotingPolicySchema>

export const NetworkStatusSchema = v.pipe(
  v.picklist(['CREATING', 'AVAILABLE', 'CREATE_FAILED', 'DELETING', 'DELETED']),
  v.metadata({ ref: 'NetworkStatus' }),
)

export type NetworkStatus = v.InferOutput<typeof NetworkStatusSchema>

export const NetworkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourceIdStringSchema,
          v.pipe(v.any(), v.description('The unique identifier of the network.')),
        ]),
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the network.')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('Attributes of the blockchain framework for the network.')),
        ]),
        Framework: v.intersect([
          FrameworkSchema,
          v.pipe(v.any(), v.description('The blockchain framework that the network uses.')),
        ]),
        FrameworkVersion: v.intersect([
          FrameworkVersionStringSchema,
          v.pipe(
            v.any(),
            v.description('The version of the blockchain framework that the network uses.'),
          ),
        ]),
        FrameworkAttributes: v.intersect([
          NetworkFrameworkAttributesSchema,
          v.pipe(
            v.any(),
            v.description('Attributes of the blockchain framework that the network uses.'),
          ),
        ]),
        VpcEndpointServiceName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The VPC endpoint service name of the VPC endpoint service of the network. Members use the VPC endpoint service name to create a VPC endpoint to access network resources.',
            ),
          ),
        ]),
        VotingPolicy: v.intersect([
          VotingPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              'The voting rules that the network uses to decide if a proposal is accepted.',
            ),
          ),
        ]),
        Status: v.intersect([
          NetworkStatusSchema,
          v.pipe(v.any(), v.description('The current status of the network.')),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the network was created.')),
        ]),
        Tags: v.intersect([
          OutputTagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Tags assigned to the network. Each tag consists of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
            ),
          ),
        ]),
        Arn: v.intersect([
          ArnStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the network. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Network configuration properties.'),
  ),
  v.metadata({ ref: 'Network' }),
)

export type Network = v.InferOutput<typeof NetworkSchema>

export const GetNetworkOutputSchema = v.pipe(
  v.partial(
    v.object({
      Network: v.intersect([
        NetworkSchema,
        v.pipe(v.any(), v.description('An object containing network configuration parameters.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetNetworkOutput' }),
)

export type GetNetworkOutput = v.InferOutput<typeof GetNetworkOutputSchema>

export const NodeFabricAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PeerEndpoint: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint that identifies the peer node for all services except peer channel-based event services.',
            ),
          ),
        ]),
        PeerEventEndpoint: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint that identifies the peer node for peer channel-based event services.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Attributes of Hyperledger Fabric for a peer node on a Hyperledger Fabric network on Managed Blockchain.',
    ),
  ),
  v.metadata({ ref: 'NodeFabricAttributes' }),
)

export type NodeFabricAttributes = v.InferOutput<typeof NodeFabricAttributesSchema>

export const NodeEthereumAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HttpEndpoint: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint on which the Ethereum node listens to run Ethereum API methods over HTTP connections from a client. Use this endpoint in client code for smart contracts when using an HTTP connection. Connections to this endpoint are authenticated using <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.',
            ),
          ),
        ]),
        WebSocketEndpoint: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint on which the Ethereum node listens to run Ethereum JSON-RPC methods over WebSocket connections from a client. Use this endpoint in client code for smart contracts when using a WebSocket connection. Connections to this endpoint are authenticated using <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Attributes of an Ethereum node.'),
  ),
  v.metadata({ ref: 'NodeEthereumAttributes' }),
)

export type NodeEthereumAttributes = v.InferOutput<typeof NodeEthereumAttributesSchema>

export const NodeFrameworkAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Fabric: v.intersect([
          NodeFabricAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Attributes of Hyperledger Fabric for a peer node on a Managed Blockchain network that uses Hyperledger Fabric.',
            ),
          ),
        ]),
        Ethereum: v.intersect([
          NodeEthereumAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Attributes of Ethereum for a node on a Managed Blockchain network that uses Ethereum. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Attributes relevant to a node on a Managed Blockchain network for the blockchain framework that the network uses.',
    ),
  ),
  v.metadata({ ref: 'NodeFrameworkAttributes' }),
)

export type NodeFrameworkAttributes = v.InferOutput<typeof NodeFrameworkAttributesSchema>

export const NodeStatusSchema = v.pipe(
  v.picklist([
    'CREATING',
    'AVAILABLE',
    'UNHEALTHY',
    'CREATE_FAILED',
    'UPDATING',
    'DELETING',
    'DELETED',
    'FAILED',
    'INACCESSIBLE_ENCRYPTION_KEY',
  ]),
  v.metadata({ ref: 'NodeStatus' }),
)

export type NodeStatus = v.InferOutput<typeof NodeStatusSchema>

export const NodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NetworkId: v.intersect([
          ResourceIdStringSchema,
          v.pipe(
            v.any(),
            v.description('The unique identifier of the network that the node is on.'),
          ),
        ]),
        MemberId: v.intersect([
          ResourceIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier of the member to which the node belongs.</p> <p>Applies only to Hyperledger Fabric.</p>',
            ),
          ),
        ]),
        Id: v.intersect([
          ResourceIdStringSchema,
          v.pipe(v.any(), v.description('The unique identifier of the node.')),
        ]),
        InstanceType: v.intersect([
          InstanceTypeStringSchema,
          v.pipe(v.any(), v.description('The instance type of the node.')),
        ]),
        AvailabilityZone: v.intersect([
          AvailabilityZoneStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Availability Zone in which the node exists. Required for Ethereum nodes. ',
            ),
          ),
        ]),
        FrameworkAttributes: v.intersect([
          NodeFrameworkAttributesSchema,
          v.pipe(v.any(), v.description('Attributes of the blockchain framework being used.')),
        ]),
        LogPublishingConfiguration: v.intersect([
          NodeLogPublishingConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
            ),
          ),
        ]),
        StateDB: v.intersect([
          StateDBTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The state database that the node uses. Values are <code>LevelDB</code> or <code>CouchDB</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
            ),
          ),
        ]),
        Status: v.intersect([
          NodeStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The status of the node.</p> <ul> <li> <p> <code>CREATING</code> - The Amazon Web Services account is in the process of creating a node.</p> </li> <li> <p> <code>AVAILABLE</code> - The node has been created and can participate in the network.</p> </li> <li> <p> <code>UNHEALTHY</code> - The node is impaired and might not function as expected. Amazon Managed Blockchain automatically finds nodes in this state and tries to recover them. If a node is recoverable, it returns to <code>AVAILABLE</code>. Otherwise, it moves to <code>FAILED</code> status.</p> </li> <li> <p> <code>CREATE_FAILED</code> - The Amazon Web Services account attempted to create a node and creation failed.</p> </li> <li> <p> <code>UPDATING</code> - The node is in the process of being updated.</p> </li> <li> <p> <code>DELETING</code> - The node is in the process of being deleted.</p> </li> <li> <p> <code>DELETED</code> - The node can no longer participate on the network.</p> </li> <li> <p> <code>FAILED</code> - The node is no longer functional, cannot be recovered, and must be deleted.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_KEY</code> - The node is impaired and might not function as expected because it cannot access the specified customer managed key in KMS for encryption at rest. Either the KMS key was disabled or deleted, or the grants on the key were revoked.</p> <p>The effect of disabling or deleting a key or of revoking a grant isn't immediate. It might take some time for the node resource to discover that the key is inaccessible. When a resource is in this state, we recommend deleting and recreating the resource.</p> </li> </ul>",
            ),
          ),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the node was created.')),
        ]),
        Tags: v.intersect([
          OutputTagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Tags assigned to the node. Each tag consists of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
            ),
          ),
        ]),
        Arn: v.intersect([
          ArnStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the node. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
            ),
          ),
        ]),
        KmsKeyArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) that the node uses for encryption at rest. If the value of this parameter is <code>"AWS Owned KMS Key"</code>, the node uses an Amazon Web Services owned KMS key for encryption. The node inherits this parameter from the member that it belongs to.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Applies only to Hyperledger Fabric.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Configuration properties of a node.'),
  ),
  v.metadata({ ref: 'Node' }),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const GetNodeOutputSchema = v.pipe(
  v.partial(
    v.object({
      Node: v.intersect([
        NodeSchema,
        v.pipe(v.any(), v.description('Properties of the node configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetNodeOutput' }),
)

export type GetNodeOutput = v.InferOutput<typeof GetNodeOutputSchema>

export const ProposalActionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Invitations: v.intersect([
          InviteActionListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The actions to perform for an <code>APPROVED</code> proposal to invite an Amazon Web Services account to create a member and join the network. ',
            ),
          ),
        ]),
        Removals: v.intersect([
          RemoveActionListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The actions to perform for an <code>APPROVED</code> proposal to remove a member from the network, which deletes the member and all associated member resources from the network. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> The actions to carry out if a proposal is <code>APPROVED</code>. </p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  v.metadata({ ref: 'ProposalActions' }),
)

export type ProposalActions = v.InferOutput<typeof ProposalActionsSchema>

export const ProposalStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'APPROVED', 'REJECTED', 'EXPIRED', 'ACTION_FAILED']),
  v.metadata({ ref: 'ProposalStatus' }),
)

export type ProposalStatus = v.InferOutput<typeof ProposalStatusSchema>

export const VoteCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'VoteCount' }),
)

export type VoteCount = v.InferOutput<typeof VoteCountSchema>

export const ProposalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProposalId: v.intersect([
          ResourceIdStringSchema,
          v.pipe(v.any(), v.description('The unique identifier of the proposal.')),
        ]),
        NetworkId: v.intersect([
          ResourceIdStringSchema,
          v.pipe(
            v.any(),
            v.description('The unique identifier of the network for which the proposal is made.'),
          ),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('The description of the proposal.')),
        ]),
        Actions: v.intersect([
          ProposalActionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The actions to perform on the network if the proposal is <code>APPROVED</code>.',
            ),
          ),
        ]),
        ProposedByMemberId: v.intersect([
          ResourceIdStringSchema,
          v.pipe(
            v.any(),
            v.description('The unique identifier of the member that created the proposal.'),
          ),
        ]),
        ProposedByMemberName: v.intersect([
          NetworkMemberNameStringSchema,
          v.pipe(v.any(), v.description('The name of the member that created the proposal.')),
        ]),
        Status: v.intersect([
          ProposalStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The status of the proposal. Values are as follows:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - The proposal is active and open for member voting.</p> </li> <li> <p> <code>APPROVED</code> - The proposal was approved with sufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified proposal actions are carried out.</p> </li> <li> <p> <code>REJECTED</code> - The proposal was rejected with insufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>EXPIRED</code> - Members didn't cast the number of votes required to determine the proposal outcome before the proposal expired. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>ACTION_FAILED</code> - One or more of the specified <code>ProposalActions</code> in a proposal that was approved couldn't be completed because of an error. The <code>ACTION_FAILED</code> status occurs even if only one ProposalAction fails and other actions are successful.</p> </li> </ul>",
            ),
          ),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The date and time that the proposal was created. ')),
        ]),
        ExpirationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              " The date and time that the proposal expires. This is the <code>CreationDate</code> plus the <code>ProposalDurationInHours</code> that is specified in the <code>ProposalThresholdPolicy</code>. After this date and time, if members haven't cast enough votes to determine the outcome according to the voting policy, the proposal is <code>EXPIRED</code> and <code>Actions</code> aren't carried out. ",
            ),
          ),
        ]),
        YesVoteCount: v.intersect([
          VoteCountSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The current total of <code>YES</code> votes cast on the proposal by members. ',
            ),
          ),
        ]),
        NoVoteCount: v.intersect([
          VoteCountSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The current total of <code>NO</code> votes cast on the proposal by members. ',
            ),
          ),
        ]),
        OutstandingVoteCount: v.intersect([
          VoteCountSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The number of votes remaining to be cast on the proposal by members. In other words, the number of members minus the sum of <code>YES</code> votes and <code>NO</code> votes. ',
            ),
          ),
        ]),
        Tags: v.intersect([
          OutputTagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Tags assigned to the proposal. Each tag consists of a key and optional value.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
            ),
          ),
        ]),
        Arn: v.intersect([
          ArnStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the proposal. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Properties of a proposal on a Managed Blockchain network.</p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  v.metadata({ ref: 'Proposal' }),
)

export type Proposal = v.InferOutput<typeof ProposalSchema>

export const GetProposalOutputSchema = v.pipe(
  v.partial(
    v.object({
      Proposal: v.intersect([
        ProposalSchema,
        v.pipe(v.any(), v.description('Information about a proposal.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetProposalOutput' }),
)

export type GetProposalOutput = v.InferOutput<typeof GetProposalOutputSchema>

export const AccessorSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourceIdStringSchema,
          v.pipe(v.any(), v.description('The unique identifier of the accessor.')),
        ]),
        Type: v.intersect([
          AccessorTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of the accessor.</p> <note> <p>Currently accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
            ),
          ),
        ]),
        Status: v.intersect([
          AccessorStatusSchema,
          v.pipe(v.any(), v.description('The current status of the accessor.')),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The creation date and time of the accessor.')),
        ]),
        Arn: v.intersect([
          ArnStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the accessor. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A summary of accessor properties.'),
  ),
  v.metadata({ ref: 'AccessorSummary' }),
)

export type AccessorSummary = v.InferOutput<typeof AccessorSummarySchema>

export const AccessorSummaryListSchema = v.pipe(
  v.array(AccessorSummarySchema),
  v.metadata({ ref: 'AccessorSummaryList' }),
)

export type AccessorSummaryList = v.InferOutput<typeof AccessorSummaryListSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(128)),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListAccessorsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Accessors: v.intersect([
        AccessorSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of AccessorSummary objects that contain configuration properties for each accessor.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The pagination token that indicates the next set of results to retrieve. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAccessorsOutput' }),
)

export type ListAccessorsOutput = v.InferOutput<typeof ListAccessorsOutputSchema>

export const InvitationStatusSchema = v.pipe(
  v.picklist(['PENDING', 'ACCEPTED', 'ACCEPTING', 'REJECTED', 'EXPIRED']),
  v.metadata({ ref: 'InvitationStatus' }),
)

export type InvitationStatus = v.InferOutput<typeof InvitationStatusSchema>

export const NetworkSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourceIdStringSchema,
          v.pipe(v.any(), v.description('The unique identifier of the network.')),
        ]),
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the network.')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('An optional description of the network.')),
        ]),
        Framework: v.intersect([
          FrameworkSchema,
          v.pipe(v.any(), v.description('The blockchain framework that the network uses.')),
        ]),
        FrameworkVersion: v.intersect([
          FrameworkVersionStringSchema,
          v.pipe(
            v.any(),
            v.description('The version of the blockchain framework that the network uses.'),
          ),
        ]),
        Status: v.intersect([
          NetworkStatusSchema,
          v.pipe(v.any(), v.description('The current status of the network.')),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the network was created.')),
        ]),
        Arn: v.intersect([
          ArnStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the network. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A summary of network configuration properties.'),
  ),
  v.metadata({ ref: 'NetworkSummary' }),
)

export type NetworkSummary = v.InferOutput<typeof NetworkSummarySchema>

export const InvitationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InvitationId: v.intersect([
          ResourceIdStringSchema,
          v.pipe(v.any(), v.description('The unique identifier for the invitation.')),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the invitation was created.')),
        ]),
        ExpirationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that the invitation expires. This is the <code>CreationDate</code> plus the <code>ProposalDurationInHours</code> that is specified in the <code>ProposalThresholdPolicy</code>. After this date and time, the invitee can no longer create a member and join the network using this <code>InvitationId</code>.',
            ),
          ),
        ]),
        Status: v.intersect([
          InvitationStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The status of the invitation:</p> <ul> <li> <p> <code>PENDING</code> - The invitee hasn't created a member to join the network, and the invitation hasn't yet expired.</p> </li> <li> <p> <code>ACCEPTING</code> - The invitee has begun creating a member, and creation hasn't yet completed.</p> </li> <li> <p> <code>ACCEPTED</code> - The invitee created a member and joined the network using the <code>InvitationID</code>.</p> </li> <li> <p> <code>REJECTED</code> - The invitee rejected the invitation.</p> </li> <li> <p> <code>EXPIRED</code> - The invitee neither created a member nor rejected the invitation before the <code>ExpirationDate</code>.</p> </li> </ul>",
            ),
          ),
        ]),
        NetworkSummary: NetworkSummarySchema,
        Arn: v.intersect([
          ArnStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the invitation. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>An invitation to an Amazon Web Services account to create a member and join the network.</p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  v.metadata({ ref: 'Invitation' }),
)

export type Invitation = v.InferOutput<typeof InvitationSchema>

export const InvitationListSchema = v.pipe(
  v.array(InvitationSchema),
  v.metadata({ ref: 'InvitationList' }),
)

export type InvitationList = v.InferOutput<typeof InvitationListSchema>

export const ListInvitationsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Invitations: v.intersect([
        InvitationListSchema,
        v.pipe(v.any(), v.description('The invitations for the network.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token that indicates the next set of results to retrieve.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListInvitationsOutput' }),
)

export type ListInvitationsOutput = v.InferOutput<typeof ListInvitationsOutputSchema>

export const IsOwnedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsOwned' }))

export type IsOwned = v.InferOutput<typeof IsOwnedSchema>

export const MemberSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourceIdStringSchema,
          v.pipe(v.any(), v.description('The unique identifier of the member.')),
        ]),
        Name: v.intersect([
          NetworkMemberNameStringSchema,
          v.pipe(v.any(), v.description('The name of the member.')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('An optional description of the member.')),
        ]),
        Status: v.intersect([
          MemberStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The status of the member.</p> <ul> <li> <p> <code>CREATING</code> - The Amazon Web Services account is in the process of creating a member.</p> </li> <li> <p> <code>AVAILABLE</code> - The member has been created and can participate in the network.</p> </li> <li> <p> <code>CREATE_FAILED</code> - The Amazon Web Services account attempted to create a member and creation failed.</p> </li> <li> <p> <code>UPDATING</code> - The member is in the process of being updated.</p> </li> <li> <p> <code>DELETING</code> - The member and all associated resources are in the process of being deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>DELETED</code> - The member can no longer participate on the network and all associated resources are deleted. Either the Amazon Web Services account that owns the member deleted it, or the member is being deleted as the result of an <code>APPROVED</code> <code>PROPOSAL</code> to remove the member.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_KEY</code> - The member is impaired and might not function as expected because it cannot access the specified customer managed key in Key Management Service (KMS) for encryption at rest. Either the KMS key was disabled or deleted, or the grants on the key were revoked.</p> <p>The effect of disabling or deleting a key or of revoking a grant isn't immediate. It might take some time for the member resource to discover that the key is inaccessible. When a resource is in this state, we recommend deleting and recreating the resource.</p> </li> </ul>",
            ),
          ),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the member was created.')),
        ]),
        IsOwned: v.intersect([
          IsOwnedSchema,
          v.pipe(
            v.any(),
            v.description(
              'An indicator of whether the member is owned by your Amazon Web Services account or a different Amazon Web Services account.',
            ),
          ),
        ]),
        Arn: v.intersect([
          ArnStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the member. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A summary of configuration properties for a member.</p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  v.metadata({ ref: 'MemberSummary' }),
)

export type MemberSummary = v.InferOutput<typeof MemberSummarySchema>

export const MemberSummaryListSchema = v.pipe(
  v.array(MemberSummarySchema),
  v.metadata({ ref: 'MemberSummaryList' }),
)

export type MemberSummaryList = v.InferOutput<typeof MemberSummaryListSchema>

export const ListMembersOutputSchema = v.pipe(
  v.partial(
    v.object({
      Members: v.intersect([
        MemberSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>MemberSummary</code> objects. Each object contains details about a network member.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token that indicates the next set of results to retrieve.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMembersOutput' }),
)

export type ListMembersOutput = v.InferOutput<typeof ListMembersOutputSchema>

export const NetworkSummaryListSchema = v.pipe(
  v.array(NetworkSummarySchema),
  v.metadata({ ref: 'NetworkSummaryList' }),
)

export type NetworkSummaryList = v.InferOutput<typeof NetworkSummaryListSchema>

export const ListNetworksOutputSchema = v.pipe(
  v.partial(
    v.object({
      Networks: v.intersect([
        NetworkSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>NetworkSummary</code> objects that contain configuration properties for each network.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token that indicates the next set of results to retrieve.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListNetworksOutput' }),
)

export type ListNetworksOutput = v.InferOutput<typeof ListNetworksOutputSchema>

export const NodeSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourceIdStringSchema,
          v.pipe(v.any(), v.description('The unique identifier of the node.')),
        ]),
        Status: v.intersect([
          NodeStatusSchema,
          v.pipe(v.any(), v.description('The status of the node.')),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the node was created.')),
        ]),
        AvailabilityZone: v.intersect([
          AvailabilityZoneStringSchema,
          v.pipe(v.any(), v.description('The Availability Zone in which the node exists.')),
        ]),
        InstanceType: v.intersect([
          InstanceTypeStringSchema,
          v.pipe(v.any(), v.description('The EC2 instance type for the node.')),
        ]),
        Arn: v.intersect([
          ArnStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the node. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A summary of configuration properties for a node.'),
  ),
  v.metadata({ ref: 'NodeSummary' }),
)

export type NodeSummary = v.InferOutput<typeof NodeSummarySchema>

export const NodeSummaryListSchema = v.pipe(
  v.array(NodeSummarySchema),
  v.metadata({ ref: 'NodeSummaryList' }),
)

export type NodeSummaryList = v.InferOutput<typeof NodeSummaryListSchema>

export const ListNodesOutputSchema = v.pipe(
  v.partial(
    v.object({
      Nodes: v.intersect([
        NodeSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>NodeSummary</code> objects that contain configuration properties for each node.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token that indicates the next set of results to retrieve.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListNodesOutput' }),
)

export type ListNodesOutput = v.InferOutput<typeof ListNodesOutputSchema>

export const VoteValueSchema = v.pipe(v.picklist(['YES', 'NO']), v.metadata({ ref: 'VoteValue' }))

export type VoteValue = v.InferOutput<typeof VoteValueSchema>

export const VoteSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Vote: v.intersect([
          VoteValueSchema,
          v.pipe(
            v.any(),
            v.description(' The vote value, either <code>YES</code> or <code>NO</code>. '),
          ),
        ]),
        MemberName: v.intersect([
          NetworkMemberNameStringSchema,
          v.pipe(v.any(), v.description(' The name of the member that cast the vote. ')),
        ]),
        MemberId: v.intersect([
          ResourceIdStringSchema,
          v.pipe(
            v.any(),
            v.description(' The unique identifier of the member that cast the vote. '),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> Properties of an individual vote that a member cast for a proposal. </p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  v.metadata({ ref: 'VoteSummary' }),
)

export type VoteSummary = v.InferOutput<typeof VoteSummarySchema>

export const ProposalVoteListSchema = v.pipe(
  v.array(VoteSummarySchema),
  v.metadata({ ref: 'ProposalVoteList' }),
)

export type ProposalVoteList = v.InferOutput<typeof ProposalVoteListSchema>

export const ListProposalVotesOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProposalVotes: v.intersect([
        ProposalVoteListSchema,
        v.pipe(v.any(), v.description(' The list of votes. ')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The pagination token that indicates the next set of results to retrieve. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListProposalVotesOutput' }),
)

export type ListProposalVotesOutput = v.InferOutput<typeof ListProposalVotesOutputSchema>

export const ProposalSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProposalId: v.intersect([
          ResourceIdStringSchema,
          v.pipe(v.any(), v.description(' The unique identifier of the proposal. ')),
        ]),
        Description: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description(' The description of the proposal. ')),
        ]),
        ProposedByMemberId: v.intersect([
          ResourceIdStringSchema,
          v.pipe(
            v.any(),
            v.description(' The unique identifier of the member that created the proposal. '),
          ),
        ]),
        ProposedByMemberName: v.intersect([
          NetworkMemberNameStringSchema,
          v.pipe(v.any(), v.description(' The name of the member that created the proposal. ')),
        ]),
        Status: v.intersect([
          ProposalStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The status of the proposal. Values are as follows:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - The proposal is active and open for member voting.</p> </li> <li> <p> <code>APPROVED</code> - The proposal was approved with sufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified proposal actions are carried out.</p> </li> <li> <p> <code>REJECTED</code> - The proposal was rejected with insufficient <code>YES</code> votes among members according to the <code>VotingPolicy</code> specified for the <code>Network</code>. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>EXPIRED</code> - Members didn't cast the number of votes required to determine the proposal outcome before the proposal expired. The specified <code>ProposalActions</code> aren't carried out.</p> </li> <li> <p> <code>ACTION_FAILED</code> - One or more of the specified <code>ProposalActions</code> in a proposal that was approved couldn't be completed because of an error.</p> </li> </ul>",
            ),
          ),
        ]),
        CreationDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The date and time that the proposal was created. ')),
        ]),
        ExpirationDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              " The date and time that the proposal expires. This is the <code>CreationDate</code> plus the <code>ProposalDurationInHours</code> that is specified in the <code>ProposalThresholdPolicy</code>. After this date and time, if members haven't cast enough votes to determine the outcome according to the voting policy, the proposal is <code>EXPIRED</code> and <code>Actions</code> aren't carried out. ",
            ),
          ),
        ]),
        Arn: v.intersect([
          ArnStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the proposal. For more information about ARNs and their format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('<p>Properties of a proposal.</p> <p>Applies only to Hyperledger Fabric.</p>'),
  ),
  v.metadata({ ref: 'ProposalSummary' }),
)

export type ProposalSummary = v.InferOutput<typeof ProposalSummarySchema>

export const ProposalSummaryListSchema = v.pipe(
  v.array(ProposalSummarySchema),
  v.metadata({ ref: 'ProposalSummaryList' }),
)

export type ProposalSummaryList = v.InferOutput<typeof ProposalSummaryListSchema>

export const ListProposalsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Proposals: v.intersect([
        ProposalSummaryListSchema,
        v.pipe(v.any(), v.description('The summary of each proposal made on the network.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token that indicates the next set of results to retrieve.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListProposalsOutput' }),
)

export type ListProposalsOutput = v.InferOutput<typeof ListProposalsOutputSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        OutputTagMapSchema,
        v.pipe(v.any(), v.description('The tags assigned to the resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const RejectInvitationOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RejectInvitationOutput' }),
)

export type RejectInvitationOutput = v.InferOutput<typeof RejectInvitationOutputSchema>

export const IllegalActionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IllegalActionException' }),
)

export type IllegalActionException = v.InferOutput<typeof IllegalActionExceptionSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateMemberOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateMemberOutput' }),
)

export type UpdateMemberOutput = v.InferOutput<typeof UpdateMemberOutputSchema>

export const UpdateNodeOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateNodeOutput' }),
)

export type UpdateNodeOutput = v.InferOutput<typeof UpdateNodeOutputSchema>

export const VoteOnProposalOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'VoteOnProposalOutput' }),
)

export type VoteOnProposalOutput = v.InferOutput<typeof VoteOnProposalOutputSchema>

export const AccessorListMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'AccessorListMaxResults' }),
)

export type AccessorListMaxResults = v.InferOutput<typeof AccessorListMaxResultsSchema>

export const ClientRequestTokenStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientRequestTokenString' }),
)

export type ClientRequestTokenString = v.InferOutput<typeof ClientRequestTokenStringSchema>

export const CreateAccessorInputSchema = v.pipe(
  v.object({
    ClientRequestToken: v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI.',
        ),
      ),
    ]),
    AccessorType: v.intersect([
      AccessorTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of accessor.</p> <note> <p>Currently, accessor type is restricted to <code>BILLING_TOKEN</code>.</p> </note>',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        InputTagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Tags to assign to the Accessor.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAccessorInput' }),
)

export type CreateAccessorInput = v.InferOutput<typeof CreateAccessorInputSchema>

export const MemberConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NetworkMemberNameStringSchema,
        v.pipe(v.any(), v.description('The name of the member.')),
      ]),
      Description: v.optional(
        v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('An optional description of the member.')),
        ]),
      ),
      FrameworkConfiguration: v.intersect([
        MemberFrameworkConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration properties of the blockchain framework relevant to the member.',
          ),
        ),
      ]),
      LogPublishingConfiguration: v.optional(
        v.intersect([
          MemberLogPublishingConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
            ),
          ),
        ]),
      ),
      Tags: v.optional(
        v.intersect([
          InputTagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      KmsKeyArn: v.optional(
        v.intersect([
          ArnStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
    ),
  ),
  v.metadata({ ref: 'MemberConfiguration' }),
)

export type MemberConfiguration = v.InferOutput<typeof MemberConfigurationSchema>

export const CreateMemberInputSchema = v.pipe(
  v.object({
    ClientRequestToken: v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
        ),
      ),
    ]),
    InvitationId: v.intersect([
      ResourceIdStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the invitation that is sent to the member to join the network.',
        ),
      ),
    ]),
    MemberConfiguration: v.intersect([
      MemberConfigurationSchema,
      v.pipe(v.any(), v.description('Member configuration parameters.')),
    ]),
  }),
  v.metadata({ ref: 'CreateMemberInput' }),
)

export type CreateMemberInput = v.InferOutput<typeof CreateMemberInputSchema>

export const NetworkFrameworkConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Fabric: v.intersect([
          NetworkFabricConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Hyperledger Fabric configuration properties for a Managed Blockchain network that uses Hyperledger Fabric. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Configuration properties relevant to the network for the blockchain framework that the network uses. ',
    ),
  ),
  v.metadata({ ref: 'NetworkFrameworkConfiguration' }),
)

export type NetworkFrameworkConfiguration = v.InferOutput<
  typeof NetworkFrameworkConfigurationSchema
>

export const CreateNetworkInputSchema = v.pipe(
  v.object({
    ClientRequestToken: v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI. ',
        ),
      ),
    ]),
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the network.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('An optional description for the network.')),
      ]),
    ),
    Framework: v.intersect([
      FrameworkSchema,
      v.pipe(v.any(), v.description('The blockchain framework that the network uses.')),
    ]),
    FrameworkVersion: v.intersect([
      FrameworkVersionStringSchema,
      v.pipe(
        v.any(),
        v.description('The version of the blockchain framework that the network uses.'),
      ),
    ]),
    FrameworkConfiguration: v.optional(
      v.intersect([
        NetworkFrameworkConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Configuration properties of the blockchain framework relevant to the network configuration. ',
          ),
        ),
      ]),
    ),
    VotingPolicy: v.intersect([
      VotingPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          ' The voting rules used by the network to determine if a proposal is approved. ',
        ),
      ),
    ]),
    MemberConfiguration: v.intersect([
      MemberConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('Configuration properties for the first member within the network.'),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        InputTagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Tags to assign to the network.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateNetworkInput' }),
)

export type CreateNetworkInput = v.InferOutput<typeof CreateNetworkInputSchema>

export const NodeConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      InstanceType: v.intersect([
        InstanceTypeStringSchema,
        v.pipe(v.any(), v.description('The Amazon Managed Blockchain instance type for the node.')),
      ]),
      AvailabilityZone: v.optional(
        v.intersect([
          AvailabilityZoneStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Availability Zone in which the node exists. Required for Ethereum nodes. ',
            ),
          ),
        ]),
      ),
      LogPublishingConfiguration: v.optional(
        v.intersect([
          NodeLogPublishingConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain. ',
            ),
          ),
        ]),
      ),
      StateDB: v.optional(
        v.intersect([
          StateDBTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The state database that the node uses. Values are <code>LevelDB</code> or <code>CouchDB</code>. When using an Amazon Managed Blockchain network with Hyperledger Fabric version 1.4 or later, the default is <code>CouchDB</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Configuration properties of a node.'),
  ),
  v.metadata({ ref: 'NodeConfiguration' }),
)

export type NodeConfiguration = v.InferOutput<typeof NodeConfigurationSchema>

export const CreateNodeInputSchema = v.pipe(
  v.object({
    ClientRequestToken: v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
        ),
      ),
    ]),
    MemberId: v.optional(
      v.intersect([
        ResourceIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier of the member that owns this node.</p> <p>Applies only to Hyperledger Fabric.</p>',
          ),
        ),
      ]),
    ),
    NodeConfiguration: v.intersect([
      NodeConfigurationSchema,
      v.pipe(v.any(), v.description('The properties of a node configuration.')),
    ]),
    Tags: v.optional(
      v.intersect([
        InputTagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Tags to assign to the node.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateNodeInput' }),
)

export type CreateNodeInput = v.InferOutput<typeof CreateNodeInputSchema>

export const CreateProposalInputSchema = v.pipe(
  v.object({
    ClientRequestToken: v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
        ),
      ),
    ]),
    MemberId: v.intersect([
      ResourceIdStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the member that is creating the proposal. This identifier is especially useful for identifying the member making the proposal when multiple members exist in a single Amazon Web Services account.',
        ),
      ),
    ]),
    Actions: v.intersect([
      ProposalActionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of actions proposed, such as inviting a member or removing a member. The types of <code>Actions</code> in a proposal are mutually exclusive. For example, a proposal with <code>Invitations</code> actions cannot also contain <code>Removals</code> actions.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description for the proposal that is visible to voting members, for example, "Proposal to add Example Corp. as member."',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        InputTagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Tags to assign to the proposal.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateProposalInput' }),
)

export type CreateProposalInput = v.InferOutput<typeof CreateProposalInputSchema>

export const DeleteAccessorInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAccessorInput' }),
)

export type DeleteAccessorInput = v.InferOutput<typeof DeleteAccessorInputSchema>

export const DeleteMemberInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteMemberInput' }),
)

export type DeleteMemberInput = v.InferOutput<typeof DeleteMemberInputSchema>

export const DeleteNodeInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteNodeInput' }),
)

export type DeleteNodeInput = v.InferOutput<typeof DeleteNodeInputSchema>

export const GetAccessorInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAccessorInput' }),
)

export type GetAccessorInput = v.InferOutput<typeof GetAccessorInputSchema>

export const GetMemberInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetMemberInput' }),
)

export type GetMemberInput = v.InferOutput<typeof GetMemberInputSchema>

export const GetNetworkInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetNetworkInput' }),
)

export type GetNetworkInput = v.InferOutput<typeof GetNetworkInputSchema>

export const GetNodeInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetNodeInput' }),
)

export type GetNodeInput = v.InferOutput<typeof GetNodeInputSchema>

export const GetProposalInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetProposalInput' }),
)

export type GetProposalInput = v.InferOutput<typeof GetProposalInputSchema>

export const ListAccessorsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAccessorsInput' }),
)

export type ListAccessorsInput = v.InferOutput<typeof ListAccessorsInputSchema>

export const ProposalListMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ProposalListMaxResults' }),
)

export type ProposalListMaxResults = v.InferOutput<typeof ProposalListMaxResultsSchema>

export const ListInvitationsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListInvitationsInput' }),
)

export type ListInvitationsInput = v.InferOutput<typeof ListInvitationsInputSchema>

export const MemberListMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
  v.metadata({ ref: 'MemberListMaxResults' }),
)

export type MemberListMaxResults = v.InferOutput<typeof MemberListMaxResultsSchema>

export const ListMembersInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListMembersInput' }),
)

export type ListMembersInput = v.InferOutput<typeof ListMembersInputSchema>

export const NetworkListMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.metadata({ ref: 'NetworkListMaxResults' }),
)

export type NetworkListMaxResults = v.InferOutput<typeof NetworkListMaxResultsSchema>

export const ListNetworksInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListNetworksInput' }),
)

export type ListNetworksInput = v.InferOutput<typeof ListNetworksInputSchema>

export const NodeListMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
  v.metadata({ ref: 'NodeListMaxResults' }),
)

export type NodeListMaxResults = v.InferOutput<typeof NodeListMaxResultsSchema>

export const ListNodesInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListNodesInput' }),
)

export type ListNodesInput = v.InferOutput<typeof ListNodesInputSchema>

export const ListProposalVotesInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListProposalVotesInput' }),
)

export type ListProposalVotesInput = v.InferOutput<typeof ListProposalVotesInputSchema>

export const ListProposalsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListProposalsInput' }),
)

export type ListProposalsInput = v.InferOutput<typeof ListProposalsInputSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const RejectInvitationInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RejectInvitationInput' }),
)

export type RejectInvitationInput = v.InferOutput<typeof RejectInvitationInputSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      InputTagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the specified resource. Tag values can be empty, for example, <code>"MyTagKey" : ""</code>. You can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateMemberInputSchema = v.pipe(
  v.partial(
    v.object({
      LogPublishingConfiguration: v.intersect([
        MemberLogPublishingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Configuration properties for publishing to Amazon CloudWatch Logs.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateMemberInput' }),
)

export type UpdateMemberInput = v.InferOutput<typeof UpdateMemberInputSchema>

export const UpdateNodeInputSchema = v.pipe(
  v.partial(
    v.object({
      MemberId: v.intersect([
        ResourceIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier of the member that owns the node.</p> <p>Applies only to Hyperledger Fabric.</p>',
          ),
        ),
      ]),
      LogPublishingConfiguration: v.intersect([
        NodeLogPublishingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Configuration properties for publishing to Amazon CloudWatch Logs.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateNodeInput' }),
)

export type UpdateNodeInput = v.InferOutput<typeof UpdateNodeInputSchema>

export const VoteOnProposalInputSchema = v.pipe(
  v.object({
    VoterMemberId: v.intersect([
      ResourceIdStringSchema,
      v.pipe(v.any(), v.description('The unique identifier of the member casting the vote. ')),
    ]),
    Vote: v.intersect([
      VoteValueSchema,
      v.pipe(v.any(), v.description(' The value of the vote. ')),
    ]),
  }),
  v.metadata({ ref: 'VoteOnProposalInput' }),
)

export type VoteOnProposalInput = v.InferOutput<typeof VoteOnProposalInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
