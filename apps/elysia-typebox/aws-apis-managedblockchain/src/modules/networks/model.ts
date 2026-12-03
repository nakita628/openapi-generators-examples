import { t, type UnwrapSchema } from 'elysia'
import {
  ApprovalThresholdPolicySchema,
  ArnStringSchema,
  AvailabilityZoneStringSchema,
  DescriptionStringSchema,
  InputTagMapSchema,
  InstanceTypeStringSchema,
  InviteActionListSchema,
  MemberFabricLogPublishingConfigurationSchema,
  MemberFrameworkConfigurationSchema,
  MemberLogPublishingConfigurationSchema,
  NetworkFabricConfigurationSchema,
  NetworkMemberNameStringSchema,
  NodeFabricLogPublishingConfigurationSchema,
  NodeLogPublishingConfigurationSchema,
  RemoveActionListSchema,
  StateDBTypeSchema,
  TagValueSchema,
} from '../../components/schemas'

export const NetworksModel = {
  ListMembersParams: t.Object({ networkId: t.String({ minLength: 1, maxLength: 32 }) }),
  ListMembersQuery: t.Object({
    name: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    isOwned: t.Optional(t.Boolean()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 20 })),
    nextToken: t.Optional(t.String({ maxLength: 128 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMemberParams: t.Object({ networkId: t.String({ minLength: 1, maxLength: 32 }) }),
  CreateMemberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMemberBody: t.Object({
    ClientRequestToken: t.String({
      minLength: 1,
      maxLength: 64,
      description:
        'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
    }),
    InvitationId: t.String({
      minLength: 1,
      maxLength: 32,
      description:
        'The unique identifier of the invitation that is sent to the member to join the network.',
    }),
    MemberConfiguration: t.Object(
      {
        Name: t.Optional(t.Intersect([NetworkMemberNameStringSchema, t.Unknown()])),
        Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
        FrameworkConfiguration: t.Optional(
          t.Intersect([MemberFrameworkConfigurationSchema, t.Unknown()]),
        ),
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
    ),
  }),
  ListNetworksQuery: t.Object({
    name: t.Optional(t.String()),
    framework: t.Optional(t.UnionEnum(['HYPERLEDGER_FABRIC', 'ETHEREUM'], { default: undefined })),
    status: t.Optional(
      t.UnionEnum(['CREATING', 'AVAILABLE', 'CREATE_FAILED', 'DELETING', 'DELETED'], {
        default: undefined,
      }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 10 })),
    nextToken: t.Optional(t.String({ maxLength: 128 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListNetworksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateNetworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateNetworkBody: t.Object({
    ClientRequestToken: t.String({
      minLength: 1,
      maxLength: 64,
      description:
        'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI. ',
    }),
    Name: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 64,
      description: 'The name of the network.',
    }),
    Description: t.Optional(
      t.String({ maxLength: 128, description: 'An optional description for the network.' }),
    ),
    Framework: t.UnionEnum(['HYPERLEDGER_FABRIC', 'ETHEREUM'], {
      description: 'The blockchain framework that the network uses.',
      default: undefined,
    }),
    FrameworkVersion: t.String({
      minLength: 1,
      maxLength: 8,
      description: 'The version of the blockchain framework that the network uses.',
    }),
    FrameworkConfiguration: t.Optional(
      t.Object(
        { Fabric: t.Optional(t.Intersect([NetworkFabricConfigurationSchema, t.Unknown()])) },
        {
          description:
            ' Configuration properties relevant to the network for the blockchain framework that the network uses. ',
        },
      ),
    ),
    VotingPolicy: t.Object(
      {
        ApprovalThresholdPolicy: t.Optional(
          t.Intersect([ApprovalThresholdPolicySchema, t.Unknown()]),
        ),
      },
      {
        description:
          '<p> The voting rules for the network to decide if a proposal is accepted </p> <p>Applies only to Hyperledger Fabric.</p>',
      },
    ),
    MemberConfiguration: t.Object(
      {
        Name: t.Optional(t.Intersect([NetworkMemberNameStringSchema, t.Unknown()])),
        Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
        FrameworkConfiguration: t.Optional(
          t.Intersect([MemberFrameworkConfigurationSchema, t.Unknown()]),
        ),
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
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          '<p>Tags to assign to the network.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
      }),
    ),
  }),
  ListNodesParams: t.Object({ networkId: t.String({ minLength: 1, maxLength: 32 }) }),
  ListNodesQuery: t.Object({
    memberId: t.Optional(t.String({ minLength: 1, maxLength: 32 })),
    status: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 20 })),
    nextToken: t.Optional(t.String({ maxLength: 128 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListNodesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateNodeParams: t.Object({ networkId: t.String({ minLength: 1, maxLength: 32 }) }),
  CreateNodeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateNodeBody: t.Object({
    ClientRequestToken: t.String({
      minLength: 1,
      maxLength: 64,
      description:
        'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
    }),
    MemberId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 32,
        description:
          '<p>The unique identifier of the member that owns this node.</p> <p>Applies only to Hyperledger Fabric.</p>',
      }),
    ),
    NodeConfiguration: t.Object(
      {
        InstanceType: t.Optional(t.Intersect([InstanceTypeStringSchema, t.Unknown()])),
        AvailabilityZone: t.Optional(t.Intersect([AvailabilityZoneStringSchema, t.Unknown()])),
        LogPublishingConfiguration: t.Optional(
          t.Intersect([NodeLogPublishingConfigurationSchema, t.Unknown()]),
        ),
        StateDB: t.Optional(t.Intersect([StateDBTypeSchema, t.Unknown()])),
      },
      { description: 'Configuration properties of a node.' },
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          '<p>Tags to assign to the node.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
      }),
    ),
  }),
  ListProposalsParams: t.Object({ networkId: t.String({ minLength: 1, maxLength: 32 }) }),
  ListProposalsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String({ maxLength: 128 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListProposalsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProposalParams: t.Object({ networkId: t.String({ minLength: 1, maxLength: 32 }) }),
  CreateProposalHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProposalBody: t.Object({
    ClientRequestToken: t.String({
      minLength: 1,
      maxLength: 64,
      description:
        'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
    }),
    MemberId: t.String({
      minLength: 1,
      maxLength: 32,
      description:
        'The unique identifier of the member that is creating the proposal. This identifier is especially useful for identifying the member making the proposal when multiple members exist in a single Amazon Web Services account.',
    }),
    Actions: t.Object(
      {
        Invitations: t.Optional(t.Intersect([InviteActionListSchema, t.Unknown()])),
        Removals: t.Optional(t.Intersect([RemoveActionListSchema, t.Unknown()])),
      },
      {
        description:
          '<p> The actions to carry out if a proposal is <code>APPROVED</code>. </p> <p>Applies only to Hyperledger Fabric.</p>',
      },
    ),
    Description: t.Optional(
      t.String({
        maxLength: 128,
        description:
          'A description for the proposal that is visible to voting members, for example, "Proposal to add Example Corp. as member."',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          '<p>Tags to assign to the proposal.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
      }),
    ),
  }),
  GetMemberParams: t.Object({
    networkId: t.String({ minLength: 1, maxLength: 32 }),
    memberId: t.String({ minLength: 1, maxLength: 32 }),
  }),
  GetMemberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteMemberParams: t.Object({
    networkId: t.String({ minLength: 1, maxLength: 32 }),
    memberId: t.String({ minLength: 1, maxLength: 32 }),
  }),
  DeleteMemberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMemberParams: t.Object({
    networkId: t.String({ minLength: 1, maxLength: 32 }),
    memberId: t.String({ minLength: 1, maxLength: 32 }),
  }),
  UpdateMemberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMemberBody: t.Object({
    LogPublishingConfiguration: t.Optional(
      t.Object(
        {
          Fabric: t.Optional(
            t.Intersect([MemberFabricLogPublishingConfigurationSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
        },
      ),
    ),
  }),
  GetNodeParams: t.Object({
    networkId: t.String({ minLength: 1, maxLength: 32 }),
    nodeId: t.String({ minLength: 1, maxLength: 32 }),
  }),
  GetNodeQuery: t.Object({ memberId: t.Optional(t.String({ minLength: 1, maxLength: 32 })) }),
  GetNodeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteNodeParams: t.Object({
    networkId: t.String({ minLength: 1, maxLength: 32 }),
    nodeId: t.String({ minLength: 1, maxLength: 32 }),
  }),
  DeleteNodeQuery: t.Object({ memberId: t.Optional(t.String({ minLength: 1, maxLength: 32 })) }),
  DeleteNodeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateNodeParams: t.Object({
    networkId: t.String({ minLength: 1, maxLength: 32 }),
    nodeId: t.String({ minLength: 1, maxLength: 32 }),
  }),
  UpdateNodeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateNodeBody: t.Object({
    MemberId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 32,
        description:
          '<p>The unique identifier of the member that owns the node.</p> <p>Applies only to Hyperledger Fabric.</p>',
      }),
    ),
    LogPublishingConfiguration: t.Optional(
      t.Object(
        {
          Fabric: t.Optional(
            t.Intersect([NodeFabricLogPublishingConfigurationSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
        },
      ),
    ),
  }),
  GetNetworkParams: t.Object({ networkId: t.String({ minLength: 1, maxLength: 32 }) }),
  GetNetworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetProposalParams: t.Object({
    networkId: t.String({ minLength: 1, maxLength: 32 }),
    proposalId: t.String({ minLength: 1, maxLength: 32 }),
  }),
  GetProposalHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListProposalVotesParams: t.Object({
    networkId: t.String({ minLength: 1, maxLength: 32 }),
    proposalId: t.String({ minLength: 1, maxLength: 32 }),
  }),
  ListProposalVotesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String({ maxLength: 128 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListProposalVotesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  VoteOnProposalParams: t.Object({
    networkId: t.String({ minLength: 1, maxLength: 32 }),
    proposalId: t.String({ minLength: 1, maxLength: 32 }),
  }),
  VoteOnProposalHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  VoteOnProposalBody: t.Object({
    VoterMemberId: t.String({
      minLength: 1,
      maxLength: 32,
      description: 'The unique identifier of the member casting the vote. ',
    }),
    Vote: t.UnionEnum(['YES', 'NO'], {
      description: ' The value of the vote. ',
      default: undefined,
    }),
  }),
} as const

export type NetworksModel = {
  [k in keyof typeof NetworksModel]: UnwrapSchema<(typeof NetworksModel)[k]>
}
