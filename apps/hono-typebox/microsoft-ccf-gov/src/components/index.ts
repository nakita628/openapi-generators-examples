import { Type, type Static } from 'typebox'

export const StringSchema = Type.String()

export type String = Static<typeof StringSchema>

export const StringArraySchema = Type.Array(StringSchema)

export type StringArray = Static<typeof StringArraySchema>

export const BasicJoinPolicySchema = Type.Object({ measurements: StringArraySchema })

export type BasicJoinPolicy = Static<typeof BasicJoinPolicySchema>

export const CCFErrorSchema = Type.Object({
  error: Type.Optional(
    Type.Object({
      code: Type.Optional(
        Type.String({
          description:
            'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
        }),
      ),
      message: Type.Optional(Type.String({ description: 'Response error message' })),
    }),
  ),
})

export type CCFError = Static<typeof CCFErrorSchema>

export const CoseSchema = Type.String()

export type Cose = Static<typeof CoseSchema>

export const MemberIdSchema = Type.String({
  pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
  maxLength: 3552,
})

export type MemberId = Static<typeof MemberIdSchema>

export const EncryptedRecoveryShareSchema = Type.Object({
  encryptedShare: StringSchema,
  memberId: MemberIdSchema,
})

export type EncryptedRecoveryShare = Static<typeof EncryptedRecoveryShareSchema>

export const FailureSchema = Type.Object({
  reason: StringSchema,
  trace: Type.Optional(StringSchema),
})

export type Failure = Static<typeof FailureSchema>

export const TransactionIdSchema = Type.String({ pattern: '^[0-9]+\\.[0-9]+$' })

export type TransactionId = Static<typeof TransactionIdSchema>

export const TransactionIdArraySchema = Type.Array(TransactionIdSchema)

export type TransactionIdArray = Static<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = Type.Object({
  transaction_id: TransactionIdSchema,
  view_history: Type.Optional(TransactionIdArraySchema),
})

export type GetCommitOut = Static<typeof GetCommitOutSchema>

export const TxStatusSchema = Type.Union([
  Type.Literal('Unknown'),
  Type.Literal('Pending'),
  Type.Literal('Committed'),
  Type.Literal('Invalid'),
])

export type TxStatus = Static<typeof TxStatusSchema>

export const GetTxStatusOutSchema = Type.Object({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOut = Static<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = Type.Union([Type.Literal('CLASSICAL'), Type.Literal('PQ')])

export type IdentityType = Static<typeof IdentityTypeSchema>

export const JavascriptSchema = Type.String()

export type Javascript = Static<typeof JavascriptSchema>

export const JsonSchema = Type.Any()

export type Json = Static<typeof JsonSchema>

export const JavascriptAppSchema = Type.Object({ endpoints: JsonSchema })

export type JavascriptApp = Static<typeof JavascriptAppSchema>

export const JavascriptAppCaseSchema = Type.Literal('original')

export type JavascriptAppCase = Static<typeof JavascriptAppCaseSchema>

export const JavascriptModuleSchema = Type.Object({ moduleName: StringSchema })

export type JavascriptModule = Static<typeof JavascriptModuleSchema>

export const JavascriptModuleArraySchema = Type.Array(JavascriptModuleSchema)

export type JavascriptModuleArray = Static<typeof JavascriptModuleArraySchema>

export const JavascriptModulesSchema = Type.Object({ value: JavascriptModuleArraySchema })

export type JavascriptModules = Static<typeof JavascriptModulesSchema>

export const StringToStringSchema = Type.Record(Type.String(), StringSchema)

export type StringToString = Static<typeof StringToStringSchema>

export const Uint32Schema = Type.Integer({ minimum: 0, maximum: 4294967295 })

export type Uint32 = Static<typeof Uint32Schema>

export const TcbVersionPolicySchema = Type.Object({
  boot_loader: Type.Optional(Uint32Schema),
  fmc: Type.Optional(Uint32Schema),
  hexstring: Type.Optional(StringSchema),
  microcode: Type.Optional(Uint32Schema),
  snp: Type.Optional(Uint32Schema),
  tee: Type.Optional(Uint32Schema),
})

export type TcbVersionPolicy = Static<typeof TcbVersionPolicySchema>

export const StringToTcbVersionPolicySchema = Type.Record(Type.String(), TcbVersionPolicySchema)

export type StringToTcbVersionPolicy = Static<typeof StringToTcbVersionPolicySchema>

export const UVMEndorsementsDataSchema = Type.Object({ svn: StringSchema })

export type UVMEndorsementsData = Static<typeof UVMEndorsementsDataSchema>

export const StringToUVMEndorsementsDataSchema = Type.Record(
  Type.String(),
  UVMEndorsementsDataSchema,
)

export type StringToUVMEndorsementsData = Static<typeof StringToUVMEndorsementsDataSchema>

export const StringToStringToUVMEndorsementsDataSchema = Type.Record(
  Type.String(),
  StringToUVMEndorsementsDataSchema,
)

export type StringToStringToUVMEndorsementsData = Static<
  typeof StringToStringToUVMEndorsementsDataSchema
>

export const SnpJoinPolicySchema = Type.Object({
  hostData: StringToStringSchema,
  measurements: StringArraySchema,
  tcbVersions: StringToTcbVersionPolicySchema,
  uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
})

export type SnpJoinPolicy = Static<typeof SnpJoinPolicySchema>

export const VirtualJoinPolicySchema = Type.Object({
  hostData: StringArraySchema,
  measurements: StringArraySchema,
})

export type VirtualJoinPolicy = Static<typeof VirtualJoinPolicySchema>

export const JoinPolicySchema = Type.Object({
  sgx: BasicJoinPolicySchema,
  snp: SnpJoinPolicySchema,
  virtual: VirtualJoinPolicySchema,
})

export type JoinPolicy = Static<typeof JoinPolicySchema>

export const JwkSchema = Type.Object({
  constraint: JsonSchema,
  issuer: StringSchema,
  publicKey: StringSchema,
})

export type Jwk = Static<typeof JwkSchema>

export const BooleanSchema = Type.Boolean()

export type Boolean = Static<typeof BooleanSchema>

export const JwtIssuerSchema = Type.Object({
  autoRefresh: BooleanSchema,
  caCertBundleName: Type.Optional(StringSchema),
})

export type JwtIssuer = Static<typeof JwtIssuerSchema>

export const StringToJwtIssuerSchema = Type.Record(Type.String(), JwtIssuerSchema)

export type StringToJwtIssuer = Static<typeof StringToJwtIssuerSchema>

export const JwkArraySchema = Type.Array(JwkSchema)

export type JwkArray = Static<typeof JwkArraySchema>

export const StringToJwkArraySchema = Type.Record(Type.String(), JwkArraySchema)

export type StringToJwkArray = Static<typeof StringToJwkArraySchema>

export const JwkInfoSchema = Type.Object({
  caCertBundles: StringToStringSchema,
  issuers: StringToJwtIssuerSchema,
  keys: StringToJwkArraySchema,
})

export type JwkInfo = Static<typeof JwkInfoSchema>

export const MemberRecoveryRoleSchema = Type.Union([
  Type.Literal('NonParticipant'),
  Type.Literal('Participant'),
  Type.Literal('Owner'),
])

export type MemberRecoveryRole = Static<typeof MemberRecoveryRoleSchema>

export const MemberStatusSchema = Type.Union([Type.Literal('Accepted'), Type.Literal('Active')])

export type MemberStatus = Static<typeof MemberStatusSchema>

export const MemberSchema = Type.Object({
  certificate: Type.Optional(StringSchema),
  memberData: JsonSchema,
  memberId: MemberIdSchema,
  publicEncryptionKey: Type.Optional(StringSchema),
  recoveryRole: MemberRecoveryRoleSchema,
  status: MemberStatusSchema,
})

export type Member = Static<typeof MemberSchema>

export const MemberIdArraySchema = Type.Array(MemberIdSchema)

export type MemberIdArray = Static<typeof MemberIdArraySchema>

export const MemberIdToFailureSchema = Type.Record(Type.String(), FailureSchema)

export type MemberIdToFailure = Static<typeof MemberIdToFailureSchema>

export const MemberIdToBooleanSchema = Type.Record(Type.String(), BooleanSchema)

export type MemberIdToBoolean = Static<typeof MemberIdToBooleanSchema>

export const MemberArraySchema = Type.Array(MemberSchema)

export type MemberArray = Static<typeof MemberArraySchema>

export const MembersSchema = Type.Object({ value: MemberArraySchema })

export type Members = Static<typeof MembersSchema>

export const NetworkInterfaceSchema = Type.Object({
  protocol: Type.Optional(StringSchema),
  publishedAddress: StringSchema,
})

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const NodeIdSchema = Type.String({
  pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
  maxLength: 3552,
})

export type NodeId = Static<typeof NodeIdSchema>

export const StringToNetworkInterfaceSchema = Type.Record(Type.String(), NetworkInterfaceSchema)

export type StringToNetworkInterface = Static<typeof StringToNetworkInterfaceSchema>

export const NodeStatusSchema = Type.Union([
  Type.Literal('Pending'),
  Type.Literal('Trusted'),
  Type.Literal('Retired'),
])

export type NodeStatus = Static<typeof NodeStatusSchema>

export const NodeSchema = Type.Object({
  certificate: Type.Optional(StringSchema),
  nodeData: JsonSchema,
  nodeId: NodeIdSchema,
  quoteInfo: JsonSchema,
  retiredCommitted: BooleanSchema,
  rpcInterfaces: StringToNetworkInterfaceSchema,
  status: NodeStatusSchema,
})

export type Node = Static<typeof NodeSchema>

export const NodeArraySchema = Type.Array(NodeSchema)

export type NodeArray = Static<typeof NodeArraySchema>

export const NodesSchema = Type.Object({ value: NodeArraySchema })

export type Nodes = Static<typeof NodesSchema>

export const Uint64Schema = Type.Integer({ minimum: 0, maximum: 18446744073709552000 })

export type Uint64 = Static<typeof Uint64Schema>

export const ProposalStateSchema = Type.Union([
  Type.Literal('Open'),
  Type.Literal('Accepted'),
  Type.Literal('Withdrawn'),
  Type.Literal('Rejected'),
  Type.Literal('Failed'),
  Type.Literal('Dropped'),
])

export type ProposalState = Static<typeof ProposalStateSchema>

export const ProposalSchema = Type.Object({
  ballotCount: Uint64Schema,
  ballotSubmitters: MemberIdArraySchema,
  failure: Type.Optional(FailureSchema),
  finalVotes: Type.Optional(MemberIdToBooleanSchema),
  proposalId: StringSchema,
  proposalState: ProposalStateSchema,
  proposerId: MemberIdSchema,
  voteFailures: Type.Optional(MemberIdToFailureSchema),
})

export type Proposal = Static<typeof ProposalSchema>

export const ProposalArraySchema = Type.Array(ProposalSchema)

export type ProposalArray = Static<typeof ProposalArraySchema>

export const ProposalListSchema = Type.Object({ value: ProposalArraySchema })

export type ProposalList = Static<typeof ProposalListSchema>

export const RecoveryResponseSchema = Type.Object({
  fullKeySubmitted: BooleanSchema,
  message: StringSchema,
  recoveryThreshold: Uint64Schema,
  submittedCount: Uint64Schema,
})

export type RecoveryResponse = Static<typeof RecoveryResponseSchema>

export const ServiceConfigurationSchema = Type.Object({
  maximumNodeCertificateValidityDays: Uint64Schema,
  maximumServiceCertificateValidityDays: Uint64Schema,
  recentCoseProposalsWindowSize: Uint64Schema,
  recoveryThreshold: Uint64Schema,
})

export type ServiceConfiguration = Static<typeof ServiceConfigurationSchema>

export const ServiceStatusSchema = Type.Union([
  Type.Literal('Opening'),
  Type.Literal('Open'),
  Type.Literal('WaitingForRecoveryShares'),
  Type.Literal('Recovering'),
])

export type ServiceStatus = Static<typeof ServiceStatusSchema>

export const ServiceInfoSchema = Type.Object({
  certificate: StringSchema,
  configuration: Type.Optional(ServiceConfigurationSchema),
  creationTransactionId: Type.Optional(TransactionIdSchema),
  pqCertificate: Type.Optional(StringSchema),
  previousServiceCreationTransactionId: Type.Optional(TransactionIdSchema),
  recoveryCount: Uint64Schema,
  serviceData: JsonSchema,
  status: ServiceStatusSchema,
})

export type ServiceInfo = Static<typeof ServiceInfoSchema>

export const StateDigestSchema = Type.Object({
  memberId: MemberIdSchema,
  stateDigest: StringSchema,
})

export type StateDigest = Static<typeof StateDigestSchema>

export const TransactionSchema = Type.Object({
  status: TxStatusSchema,
  transactionId: TransactionIdSchema,
})

export type Transaction = Static<typeof TransactionSchema>

export const UserIdSchema = Type.String({
  pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
  maxLength: 3552,
})

export type UserId = Static<typeof UserIdSchema>

export const UserSchema = Type.Object({
  certificate: Type.Optional(StringSchema),
  userData: JsonSchema,
  userId: UserIdSchema,
})

export type User = Static<typeof UserSchema>

export const UserArraySchema = Type.Array(UserSchema)

export type UserArray = Static<typeof UserArraySchema>

export const UsersSchema = Type.Object({ value: UserArraySchema })

export type Users = Static<typeof UsersSchema>

export const DefaultResponse = {
  content: { 'application/json': { schema: CCFErrorSchema } },
  description: 'An error occurred',
}
