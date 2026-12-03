import { t } from 'elysia'

export const ResourceIdStringSchema = t.String({ minLength: 1, maxLength: 32 })

export const AccessorBillingTokenStringSchema = t.String({ minLength: 42, maxLength: 42 })

export const CreateAccessorOutputSchema = t.Object({
  AccessorId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
  BillingToken: t.Optional(t.Intersect([AccessorBillingTokenStringSchema, t.Unknown()])),
})

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const InvalidRequestExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ResourceLimitExceededExceptionSchema = t.Unknown()

export const InternalServiceErrorExceptionSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const CreateMemberOutputSchema = t.Object({
  MemberId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
})

export const NetworkMemberNameStringSchema = t.String({
  pattern: '^(?!-|[0-9])(?!.*-$)(?!.*?--)[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 64,
})

export const DescriptionStringSchema = t.String({ maxLength: 128 })

export const UsernameStringSchema = t.String({
  pattern: '^[a-zA-Z][a-zA-Z0-9]*$',
  minLength: 1,
  maxLength: 16,
})

export const PasswordStringSchema = t.String({
  pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?!.*[@\'\\\\"/])[a-zA-Z0-9\\S]*$',
  minLength: 8,
  maxLength: 32,
})

export const MemberFabricConfigurationSchema = t.Object(
  {
    AdminUsername: t.Intersect([UsernameStringSchema, t.Unknown()]),
    AdminPassword: t.Intersect([PasswordStringSchema, t.Unknown()]),
  },
  {
    description:
      'Configuration properties for Hyperledger Fabric for a member in a Managed Blockchain network that is using the Hyperledger Fabric framework.',
  },
)

export const MemberFrameworkConfigurationSchema = t.Object(
  { Fabric: t.Optional(t.Intersect([MemberFabricConfigurationSchema, t.Unknown()])) },
  {
    description:
      'Configuration properties relevant to a member for the blockchain framework that the Managed Blockchain network uses.',
  },
)

export const EnabledSchema = t.Boolean()

export const LogConfigurationSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  { description: 'A configuration for logging events.' },
)

export const LogConfigurationsSchema = t.Object(
  { Cloudwatch: t.Optional(t.Intersect([LogConfigurationSchema, t.Unknown()])) },
  { description: 'A collection of log configurations.' },
)

export const MemberFabricLogPublishingConfigurationSchema = t.Object(
  { CaLogs: t.Optional(t.Intersect([LogConfigurationsSchema, t.Unknown()])) },
  {
    description:
      'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
  },
)

export const MemberLogPublishingConfigurationSchema = t.Object(
  { Fabric: t.Optional(t.Intersect([MemberFabricLogPublishingConfigurationSchema, t.Unknown()])) },
  {
    description:
      'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
  },
)

export const InputTagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const ArnStringSchema = t.String({
  pattern: '^arn:.+:.+:.+:.+:.+',
  minLength: 1,
  maxLength: 1011,
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceNotReadyExceptionSchema = t.Unknown()

export const CreateNetworkOutputSchema = t.Object({
  NetworkId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
  MemberId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
})

export const EditionSchema = t.UnionEnum(['STARTER', 'STANDARD'], { default: undefined })

export const NetworkFabricConfigurationSchema = t.Object(
  { Edition: t.Intersect([EditionSchema, t.Unknown()]) },
  { description: 'Hyperledger Fabric configuration properties for the network.' },
)

export const ThresholdPercentageIntSchema = t.Integer({ minimum: 0, maximum: 100 })

export const ProposalDurationIntSchema = t.Integer({ minimum: 1, maximum: 168 })

export const ThresholdComparatorSchema = t.UnionEnum(['GREATER_THAN', 'GREATER_THAN_OR_EQUAL_TO'], {
  default: undefined,
})

export const ApprovalThresholdPolicySchema = t.Object(
  {
    ThresholdPercentage: t.Optional(t.Intersect([ThresholdPercentageIntSchema, t.Unknown()])),
    ProposalDurationInHours: t.Optional(t.Intersect([ProposalDurationIntSchema, t.Unknown()])),
    ThresholdComparator: t.Optional(t.Intersect([ThresholdComparatorSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A policy type that defines the voting rules for the network. The rules decide if a proposal is approved. Approval may be based on criteria such as the percentage of <code>YES</code> votes and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export const CreateNodeOutputSchema = t.Object({
  NodeId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
})

export const InstanceTypeStringSchema = t.String()

export const AvailabilityZoneStringSchema = t.String()

export const NodeFabricLogPublishingConfigurationSchema = t.Object(
  {
    ChaincodeLogs: t.Optional(t.Intersect([LogConfigurationsSchema, t.Unknown()])),
    PeerLogs: t.Optional(t.Intersect([LogConfigurationsSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration properties for logging events associated with a peer node owned by a member in a Managed Blockchain network.',
  },
)

export const NodeLogPublishingConfigurationSchema = t.Object(
  { Fabric: t.Optional(t.Intersect([NodeFabricLogPublishingConfigurationSchema, t.Unknown()])) },
  {
    description:
      'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
  },
)

export const StateDBTypeSchema = t.UnionEnum(['LevelDB', 'CouchDB'], { default: undefined })

export const CreateProposalOutputSchema = t.Object({
  ProposalId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
})

export const PrincipalStringSchema = t.String()

export const InviteActionSchema = t.Object(
  { Principal: t.Intersect([PrincipalStringSchema, t.Unknown()]) },
  {
    description:
      '<p>An action to invite a specific Amazon Web Services account to create a member and join the network. The <code>InviteAction</code> is carried out when a <code>Proposal</code> is <code>APPROVED</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export const InviteActionListSchema = t.Array(InviteActionSchema)

export const RemoveActionSchema = t.Object(
  { MemberId: t.Intersect([ResourceIdStringSchema, t.Unknown()]) },
  {
    description:
      '<p>An action to remove a member from a Managed Blockchain network as the result of a removal proposal that is <code>APPROVED</code>. The member and all associated resources are deleted from the network.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export const RemoveActionListSchema = t.Array(RemoveActionSchema)

export const DeleteAccessorOutputSchema = t.Object({})

export const DeleteMemberOutputSchema = t.Object({})

export const DeleteNodeOutputSchema = t.Object({})

export const AccessorTypeSchema = t.Literal('BILLING_TOKEN')

export const AccessorStatusSchema = t.UnionEnum(['AVAILABLE', 'PENDING_DELETION', 'DELETED'], {
  default: undefined,
})

export const TimestampSchema = t.Date()

export const OutputTagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 200,
})

export const AccessorSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([AccessorTypeSchema, t.Unknown()])),
    BillingToken: t.Optional(t.Intersect([AccessorBillingTokenStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AccessorStatusSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([OutputTagMapSchema, t.Unknown()])),
  },
  { description: 'The properties of the Accessor.' },
)

export const GetAccessorOutputSchema = t.Object({
  Accessor: t.Optional(t.Intersect([AccessorSchema, t.Unknown()])),
})

export const StringSchema = t.String()

export const MemberFabricAttributesSchema = t.Object(
  {
    AdminUsername: t.Optional(t.Intersect([UsernameStringSchema, t.Unknown()])),
    CaEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Attributes of Hyperledger Fabric for a member in a Managed Blockchain network using the Hyperledger Fabric framework.',
  },
)

export const MemberFrameworkAttributesSchema = t.Object(
  { Fabric: t.Optional(t.Intersect([MemberFabricAttributesSchema, t.Unknown()])) },
  {
    description:
      'Attributes relevant to a member for the blockchain framework that the Managed Blockchain network uses.',
  },
)

export const MemberStatusSchema = t.UnionEnum(
  [
    'CREATING',
    'AVAILABLE',
    'CREATE_FAILED',
    'UPDATING',
    'DELETING',
    'DELETED',
    'INACCESSIBLE_ENCRYPTION_KEY',
  ],
  { default: undefined },
)

export const MemberSchema = t.Object(
  {
    NetworkId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NetworkMemberNameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    FrameworkAttributes: t.Optional(t.Intersect([MemberFrameworkAttributesSchema, t.Unknown()])),
    LogPublishingConfiguration: t.Optional(
      t.Intersect([MemberLogPublishingConfigurationSchema, t.Unknown()]),
    ),
    Status: t.Optional(t.Intersect([MemberStatusSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([OutputTagMapSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnStringSchema, t.Unknown()])),
    KmsKeyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Member configuration properties.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export const GetMemberOutputSchema = t.Object({
  Member: t.Optional(t.Intersect([MemberSchema, t.Unknown()])),
})

export const NameStringSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 64 })

export const FrameworkSchema = t.UnionEnum(['HYPERLEDGER_FABRIC', 'ETHEREUM'], {
  default: undefined,
})

export const FrameworkVersionStringSchema = t.String({ minLength: 1, maxLength: 8 })

export const NetworkFabricAttributesSchema = t.Object(
  {
    OrderingServiceEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Edition: t.Optional(t.Intersect([EditionSchema, t.Unknown()])),
  },
  { description: 'Attributes of Hyperledger Fabric for a network.' },
)

export const NetworkEthereumAttributesSchema = t.Object(
  { ChainId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Attributes of Ethereum for a network. ' },
)

export const NetworkFrameworkAttributesSchema = t.Object(
  {
    Fabric: t.Optional(t.Intersect([NetworkFabricAttributesSchema, t.Unknown()])),
    Ethereum: t.Optional(t.Intersect([NetworkEthereumAttributesSchema, t.Unknown()])),
  },
  {
    description:
      'Attributes relevant to the network for the blockchain framework that the network uses.',
  },
)

export const VotingPolicySchema = t.Object(
  {
    ApprovalThresholdPolicy: t.Optional(t.Intersect([ApprovalThresholdPolicySchema, t.Unknown()])),
  },
  {
    description:
      '<p> The voting rules for the network to decide if a proposal is accepted </p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export const NetworkStatusSchema = t.UnionEnum(
  ['CREATING', 'AVAILABLE', 'CREATE_FAILED', 'DELETING', 'DELETED'],
  { default: undefined },
)

export const NetworkSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Framework: t.Optional(t.Intersect([FrameworkSchema, t.Unknown()])),
    FrameworkVersion: t.Optional(t.Intersect([FrameworkVersionStringSchema, t.Unknown()])),
    FrameworkAttributes: t.Optional(t.Intersect([NetworkFrameworkAttributesSchema, t.Unknown()])),
    VpcEndpointServiceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VotingPolicy: t.Optional(t.Intersect([VotingPolicySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NetworkStatusSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([OutputTagMapSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnStringSchema, t.Unknown()])),
  },
  { description: 'Network configuration properties.' },
)

export const GetNetworkOutputSchema = t.Object({
  Network: t.Optional(t.Intersect([NetworkSchema, t.Unknown()])),
})

export const NodeFabricAttributesSchema = t.Object(
  {
    PeerEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PeerEventEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Attributes of Hyperledger Fabric for a peer node on a Hyperledger Fabric network on Managed Blockchain.',
  },
)

export const NodeEthereumAttributesSchema = t.Object(
  {
    HttpEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WebSocketEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Attributes of an Ethereum node.' },
)

export const NodeFrameworkAttributesSchema = t.Object(
  {
    Fabric: t.Optional(t.Intersect([NodeFabricAttributesSchema, t.Unknown()])),
    Ethereum: t.Optional(t.Intersect([NodeEthereumAttributesSchema, t.Unknown()])),
  },
  {
    description:
      'Attributes relevant to a node on a Managed Blockchain network for the blockchain framework that the network uses.',
  },
)

export const NodeStatusSchema = t.UnionEnum(
  [
    'CREATING',
    'AVAILABLE',
    'UNHEALTHY',
    'CREATE_FAILED',
    'UPDATING',
    'DELETING',
    'DELETED',
    'FAILED',
    'INACCESSIBLE_ENCRYPTION_KEY',
  ],
  { default: undefined },
)

export const NodeSchema = t.Object(
  {
    NetworkId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    MemberId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeStringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([AvailabilityZoneStringSchema, t.Unknown()])),
    FrameworkAttributes: t.Optional(t.Intersect([NodeFrameworkAttributesSchema, t.Unknown()])),
    LogPublishingConfiguration: t.Optional(
      t.Intersect([NodeLogPublishingConfigurationSchema, t.Unknown()]),
    ),
    StateDB: t.Optional(t.Intersect([StateDBTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NodeStatusSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([OutputTagMapSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnStringSchema, t.Unknown()])),
    KmsKeyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Configuration properties of a node.' },
)

export const GetNodeOutputSchema = t.Object({
  Node: t.Optional(t.Intersect([NodeSchema, t.Unknown()])),
})

export const ProposalActionsSchema = t.Object(
  {
    Invitations: t.Optional(t.Intersect([InviteActionListSchema, t.Unknown()])),
    Removals: t.Optional(t.Intersect([RemoveActionListSchema, t.Unknown()])),
  },
  {
    description:
      '<p> The actions to carry out if a proposal is <code>APPROVED</code>. </p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export const ProposalStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'APPROVED', 'REJECTED', 'EXPIRED', 'ACTION_FAILED'],
  { default: undefined },
)

export const VoteCountSchema = t.Integer({ maximum: 9007199254740991 })

export const ProposalSchema = t.Object(
  {
    ProposalId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    NetworkId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([ProposalActionsSchema, t.Unknown()])),
    ProposedByMemberId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    ProposedByMemberName: t.Optional(t.Intersect([NetworkMemberNameStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ProposalStatusSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ExpirationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    YesVoteCount: t.Optional(t.Intersect([VoteCountSchema, t.Unknown()])),
    NoVoteCount: t.Optional(t.Intersect([VoteCountSchema, t.Unknown()])),
    OutstandingVoteCount: t.Optional(t.Intersect([VoteCountSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([OutputTagMapSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Properties of a proposal on a Managed Blockchain network.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export const GetProposalOutputSchema = t.Object({
  Proposal: t.Optional(t.Intersect([ProposalSchema, t.Unknown()])),
})

export const AccessorSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([AccessorTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AccessorStatusSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnStringSchema, t.Unknown()])),
  },
  { description: 'A summary of accessor properties.' },
)

export const AccessorSummaryListSchema = t.Array(AccessorSummarySchema)

export const PaginationTokenSchema = t.String({ maxLength: 128 })

export const ListAccessorsOutputSchema = t.Object({
  Accessors: t.Optional(t.Intersect([AccessorSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const InvitationStatusSchema = t.UnionEnum(
  ['PENDING', 'ACCEPTED', 'ACCEPTING', 'REJECTED', 'EXPIRED'],
  { default: undefined },
)

export const NetworkSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Framework: t.Optional(t.Intersect([FrameworkSchema, t.Unknown()])),
    FrameworkVersion: t.Optional(t.Intersect([FrameworkVersionStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NetworkStatusSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnStringSchema, t.Unknown()])),
  },
  { description: 'A summary of network configuration properties.' },
)

export const InvitationSchema = t.Object(
  {
    InvitationId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ExpirationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InvitationStatusSchema, t.Unknown()])),
    NetworkSummary: t.Optional(NetworkSummarySchema),
    Arn: t.Optional(t.Intersect([ArnStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An invitation to an Amazon Web Services account to create a member and join the network.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export const InvitationListSchema = t.Array(InvitationSchema)

export const ListInvitationsOutputSchema = t.Object({
  Invitations: t.Optional(t.Intersect([InvitationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const IsOwnedSchema = t.Boolean()

export const MemberSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NetworkMemberNameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([MemberStatusSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    IsOwned: t.Optional(t.Intersect([IsOwnedSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A summary of configuration properties for a member.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export const MemberSummaryListSchema = t.Array(MemberSummarySchema)

export const ListMembersOutputSchema = t.Object({
  Members: t.Optional(t.Intersect([MemberSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const NetworkSummaryListSchema = t.Array(NetworkSummarySchema)

export const ListNetworksOutputSchema = t.Object({
  Networks: t.Optional(t.Intersect([NetworkSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const NodeSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NodeStatusSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([AvailabilityZoneStringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeStringSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnStringSchema, t.Unknown()])),
  },
  { description: 'A summary of configuration properties for a node.' },
)

export const NodeSummaryListSchema = t.Array(NodeSummarySchema)

export const ListNodesOutputSchema = t.Object({
  Nodes: t.Optional(t.Intersect([NodeSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const VoteValueSchema = t.UnionEnum(['YES', 'NO'], { default: undefined })

export const VoteSummarySchema = t.Object(
  {
    Vote: t.Optional(t.Intersect([VoteValueSchema, t.Unknown()])),
    MemberName: t.Optional(t.Intersect([NetworkMemberNameStringSchema, t.Unknown()])),
    MemberId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p> Properties of an individual vote that a member cast for a proposal. </p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export const ProposalVoteListSchema = t.Array(VoteSummarySchema)

export const ListProposalVotesOutputSchema = t.Object({
  ProposalVotes: t.Optional(t.Intersect([ProposalVoteListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ProposalSummarySchema = t.Object(
  {
    ProposalId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    ProposedByMemberId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    ProposedByMemberName: t.Optional(t.Intersect([NetworkMemberNameStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ProposalStatusSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ExpirationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnStringSchema, t.Unknown()])),
  },
  { description: '<p>Properties of a proposal.</p> <p>Applies only to Hyperledger Fabric.</p>' },
)

export const ProposalSummaryListSchema = t.Array(ProposalSummarySchema)

export const ListProposalsOutputSchema = t.Object({
  Proposals: t.Optional(t.Intersect([ProposalSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([OutputTagMapSchema, t.Unknown()])),
})

export const RejectInvitationOutputSchema = t.Object({})

export const IllegalActionExceptionSchema = t.Unknown()

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const UpdateMemberOutputSchema = t.Object({})

export const UpdateNodeOutputSchema = t.Object({})

export const VoteOnProposalOutputSchema = t.Object({})

export const AccessorListMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ClientRequestTokenStringSchema = t.String({ minLength: 1, maxLength: 64 })

export const CreateAccessorInputSchema = t.Object(
  {
    ClientRequestToken: t.Intersect([ClientRequestTokenStringSchema, t.Unknown()]),
    AccessorType: t.Intersect([AccessorTypeSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([InputTagMapSchema, t.Unknown()])),
  },
  { title: 'CreateAccessorInput' },
)

export const MemberConfigurationSchema = t.Object(
  {
    Name: t.Intersect([NetworkMemberNameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    FrameworkConfiguration: t.Intersect([MemberFrameworkConfigurationSchema, t.Unknown()]),
    LogPublishingConfiguration: t.Optional(
      t.Intersect([MemberLogPublishingConfigurationSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([InputTagMapSchema, t.Unknown()])),
    KmsKeyArn: t.Optional(t.Intersect([ArnStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
  },
)

export const CreateMemberInputSchema = t.Object(
  {
    ClientRequestToken: t.Intersect([ClientRequestTokenStringSchema, t.Unknown()]),
    InvitationId: t.Intersect([ResourceIdStringSchema, t.Unknown()]),
    MemberConfiguration: t.Intersect([MemberConfigurationSchema, t.Unknown()]),
  },
  { title: 'CreateMemberInput' },
)

export const NetworkFrameworkConfigurationSchema = t.Object(
  { Fabric: t.Optional(t.Intersect([NetworkFabricConfigurationSchema, t.Unknown()])) },
  {
    description:
      ' Configuration properties relevant to the network for the blockchain framework that the network uses. ',
  },
)

export const CreateNetworkInputSchema = t.Object(
  {
    ClientRequestToken: t.Intersect([ClientRequestTokenStringSchema, t.Unknown()]),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Framework: t.Intersect([FrameworkSchema, t.Unknown()]),
    FrameworkVersion: t.Intersect([FrameworkVersionStringSchema, t.Unknown()]),
    FrameworkConfiguration: t.Optional(
      t.Intersect([NetworkFrameworkConfigurationSchema, t.Unknown()]),
    ),
    VotingPolicy: t.Intersect([VotingPolicySchema, t.Unknown()]),
    MemberConfiguration: t.Intersect([MemberConfigurationSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([InputTagMapSchema, t.Unknown()])),
  },
  { title: 'CreateNetworkInput' },
)

export const NodeConfigurationSchema = t.Object(
  {
    InstanceType: t.Intersect([InstanceTypeStringSchema, t.Unknown()]),
    AvailabilityZone: t.Optional(t.Intersect([AvailabilityZoneStringSchema, t.Unknown()])),
    LogPublishingConfiguration: t.Optional(
      t.Intersect([NodeLogPublishingConfigurationSchema, t.Unknown()]),
    ),
    StateDB: t.Optional(t.Intersect([StateDBTypeSchema, t.Unknown()])),
  },
  { description: 'Configuration properties of a node.' },
)

export const CreateNodeInputSchema = t.Object(
  {
    ClientRequestToken: t.Intersect([ClientRequestTokenStringSchema, t.Unknown()]),
    MemberId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    NodeConfiguration: t.Intersect([NodeConfigurationSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([InputTagMapSchema, t.Unknown()])),
  },
  { title: 'CreateNodeInput' },
)

export const CreateProposalInputSchema = t.Object(
  {
    ClientRequestToken: t.Intersect([ClientRequestTokenStringSchema, t.Unknown()]),
    MemberId: t.Intersect([ResourceIdStringSchema, t.Unknown()]),
    Actions: t.Intersect([ProposalActionsSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([InputTagMapSchema, t.Unknown()])),
  },
  { title: 'CreateProposalInput' },
)

export const DeleteAccessorInputSchema = t.Object({}, { title: 'DeleteAccessorInput' })

export const DeleteMemberInputSchema = t.Object({}, { title: 'DeleteMemberInput' })

export const DeleteNodeInputSchema = t.Object({}, { title: 'DeleteNodeInput' })

export const GetAccessorInputSchema = t.Object({}, { title: 'GetAccessorInput' })

export const GetMemberInputSchema = t.Object({}, { title: 'GetMemberInput' })

export const GetNetworkInputSchema = t.Object({}, { title: 'GetNetworkInput' })

export const GetNodeInputSchema = t.Object({}, { title: 'GetNodeInput' })

export const GetProposalInputSchema = t.Object({}, { title: 'GetProposalInput' })

export const ListAccessorsInputSchema = t.Object({}, { title: 'ListAccessorsInput' })

export const ProposalListMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListInvitationsInputSchema = t.Object({}, { title: 'ListInvitationsInput' })

export const MemberListMaxResultsSchema = t.Integer({ minimum: 1, maximum: 20 })

export const ListMembersInputSchema = t.Object({}, { title: 'ListMembersInput' })

export const NetworkListMaxResultsSchema = t.Integer({ minimum: 1, maximum: 10 })

export const ListNetworksInputSchema = t.Object({}, { title: 'ListNetworksInput' })

export const NodeListMaxResultsSchema = t.Integer({ minimum: 1, maximum: 20 })

export const ListNodesInputSchema = t.Object({}, { title: 'ListNodesInput' })

export const ListProposalVotesInputSchema = t.Object({}, { title: 'ListProposalVotesInput' })

export const ListProposalsInputSchema = t.Object({}, { title: 'ListProposalsInput' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const RejectInvitationInputSchema = t.Object({}, { title: 'RejectInvitationInput' })

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([InputTagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateMemberInputSchema = t.Object(
  {
    LogPublishingConfiguration: t.Optional(
      t.Intersect([MemberLogPublishingConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateMemberInput' },
)

export const UpdateNodeInputSchema = t.Object(
  {
    MemberId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    LogPublishingConfiguration: t.Optional(
      t.Intersect([NodeLogPublishingConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateNodeInput' },
)

export const VoteOnProposalInputSchema = t.Object(
  {
    VoterMemberId: t.Intersect([ResourceIdStringSchema, t.Unknown()]),
    Vote: t.Intersect([VoteValueSchema, t.Unknown()]),
  },
  { title: 'VoteOnProposalInput' },
)
