import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'string' }))

export type String = v.InferOutput<typeof StringSchema>

export const StringArraySchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'string_array' }))

export type StringArray = v.InferOutput<typeof StringArraySchema>

export const BasicJoinPolicySchema = v.pipe(
  v.object({ measurements: StringArraySchema }),
  v.metadata({ ref: 'BasicJoinPolicy' }),
)

export type BasicJoinPolicy = v.InferOutput<typeof BasicJoinPolicySchema>

export const CCFErrorSchema = v.pipe(
  v.partial(
    v.object({
      error: v.partial(
        v.object({
          code: v.pipe(
            v.string(),
            v.description(
              'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
            ),
          ),
          message: v.pipe(v.string(), v.description('Response error message')),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'CCFError' }),
)

export type CCFError = v.InferOutput<typeof CCFErrorSchema>

export const CoseSchema = v.pipe(v.file(), v.metadata({ ref: 'Cose' }))

export type Cose = v.InferOutput<typeof CoseSchema>

export const MemberIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
    v.maxCodePoints(3552),
  ),
  v.metadata({ ref: 'MemberId' }),
)

export type MemberId = v.InferOutput<typeof MemberIdSchema>

export const EncryptedRecoveryShareSchema = v.pipe(
  v.object({ encryptedShare: StringSchema, memberId: MemberIdSchema }),
  v.metadata({ ref: 'EncryptedRecoveryShare' }),
)

export type EncryptedRecoveryShare = v.InferOutput<typeof EncryptedRecoveryShareSchema>

export const FailureSchema = v.pipe(
  v.object({ reason: StringSchema, trace: v.optional(StringSchema) }),
  v.metadata({ ref: 'Failure' }),
)

export type Failure = v.InferOutput<typeof FailureSchema>

export const TransactionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+$/)),
  v.metadata({ ref: 'TransactionId' }),
)

export type TransactionId = v.InferOutput<typeof TransactionIdSchema>

export const TransactionIdArraySchema = v.pipe(
  v.array(TransactionIdSchema),
  v.metadata({ ref: 'TransactionId_array' }),
)

export type TransactionIdArray = v.InferOutput<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = v.pipe(
  v.object({
    transaction_id: TransactionIdSchema,
    view_history: v.optional(TransactionIdArraySchema),
  }),
  v.metadata({ ref: 'GetCommit__Out' }),
)

export type GetCommitOut = v.InferOutput<typeof GetCommitOutSchema>

export const TxStatusSchema = v.pipe(
  v.picklist(['Unknown', 'Pending', 'Committed', 'Invalid']),
  v.metadata({ ref: 'TxStatus' }),
)

export type TxStatus = v.InferOutput<typeof TxStatusSchema>

export const GetTxStatusOutSchema = v.pipe(
  v.object({ status: TxStatusSchema, transaction_id: TransactionIdSchema }),
  v.metadata({ ref: 'GetTxStatus__Out' }),
)

export type GetTxStatusOut = v.InferOutput<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = v.pipe(
  v.picklist(['CLASSICAL', 'PQ']),
  v.metadata({ ref: 'IdentityType' }),
)

export type IdentityType = v.InferOutput<typeof IdentityTypeSchema>

export const JavascriptSchema = v.pipe(v.string(), v.metadata({ ref: 'Javascript' }))

export type Javascript = v.InferOutput<typeof JavascriptSchema>

export const JsonSchema = v.pipe(v.any(), v.metadata({ ref: 'json' }))

export type Json = v.InferOutput<typeof JsonSchema>

export const JavascriptAppSchema = v.pipe(
  v.object({ endpoints: JsonSchema }),
  v.metadata({ ref: 'JavascriptApp' }),
)

export type JavascriptApp = v.InferOutput<typeof JavascriptAppSchema>

export const JavascriptAppCaseSchema = v.pipe(
  v.literal('original'),
  v.metadata({ ref: 'JavascriptAppCase' }),
)

export type JavascriptAppCase = v.InferOutput<typeof JavascriptAppCaseSchema>

export const JavascriptModuleSchema = v.pipe(
  v.object({ moduleName: StringSchema }),
  v.metadata({ ref: 'JavascriptModule' }),
)

export type JavascriptModule = v.InferOutput<typeof JavascriptModuleSchema>

export const JavascriptModuleArraySchema = v.pipe(
  v.array(JavascriptModuleSchema),
  v.metadata({ ref: 'JavascriptModule_array' }),
)

export type JavascriptModuleArray = v.InferOutput<typeof JavascriptModuleArraySchema>

export const JavascriptModulesSchema = v.pipe(
  v.object({ value: JavascriptModuleArraySchema }),
  v.metadata({ ref: 'JavascriptModules' }),
)

export type JavascriptModules = v.InferOutput<typeof JavascriptModulesSchema>

export const StringToStringSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'string_to_string' }),
)

export type StringToString = v.InferOutput<typeof StringToStringSchema>

export const Uint32Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
  v.metadata({ ref: 'uint32' }),
)

export type Uint32 = v.InferOutput<typeof Uint32Schema>

export const TcbVersionPolicySchema = v.pipe(
  v.partial(
    v.object({
      boot_loader: Uint32Schema,
      fmc: Uint32Schema,
      hexstring: StringSchema,
      microcode: Uint32Schema,
      snp: Uint32Schema,
      tee: Uint32Schema,
    }),
  ),
  v.metadata({ ref: 'TcbVersionPolicy' }),
)

export type TcbVersionPolicy = v.InferOutput<typeof TcbVersionPolicySchema>

export const StringToTcbVersionPolicySchema = v.pipe(
  v.record(v.string(), TcbVersionPolicySchema),
  v.metadata({ ref: 'string_to_TcbVersionPolicy' }),
)

export type StringToTcbVersionPolicy = v.InferOutput<typeof StringToTcbVersionPolicySchema>

export const UVMEndorsementsDataSchema = v.pipe(
  v.object({ svn: StringSchema }),
  v.metadata({ ref: 'UVMEndorsementsData' }),
)

export type UVMEndorsementsData = v.InferOutput<typeof UVMEndorsementsDataSchema>

export const StringToUVMEndorsementsDataSchema = v.pipe(
  v.record(v.string(), UVMEndorsementsDataSchema),
  v.metadata({ ref: 'string_to_UVMEndorsementsData' }),
)

export type StringToUVMEndorsementsData = v.InferOutput<typeof StringToUVMEndorsementsDataSchema>

export const StringToStringToUVMEndorsementsDataSchema = v.pipe(
  v.record(v.string(), StringToUVMEndorsementsDataSchema),
  v.metadata({ ref: 'string_to_string_to_UVMEndorsementsData' }),
)

export type StringToStringToUVMEndorsementsData = v.InferOutput<
  typeof StringToStringToUVMEndorsementsDataSchema
>

export const SnpJoinPolicySchema = v.pipe(
  v.object({
    hostData: StringToStringSchema,
    measurements: StringArraySchema,
    tcbVersions: StringToTcbVersionPolicySchema,
    uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
  }),
  v.metadata({ ref: 'SnpJoinPolicy' }),
)

export type SnpJoinPolicy = v.InferOutput<typeof SnpJoinPolicySchema>

export const VirtualJoinPolicySchema = v.pipe(
  v.object({ hostData: StringArraySchema, measurements: StringArraySchema }),
  v.metadata({ ref: 'VirtualJoinPolicy' }),
)

export type VirtualJoinPolicy = v.InferOutput<typeof VirtualJoinPolicySchema>

export const JoinPolicySchema = v.pipe(
  v.object({
    sgx: BasicJoinPolicySchema,
    snp: SnpJoinPolicySchema,
    virtual: VirtualJoinPolicySchema,
  }),
  v.metadata({ ref: 'JoinPolicy' }),
)

export type JoinPolicy = v.InferOutput<typeof JoinPolicySchema>

export const JwkSchema = v.pipe(
  v.object({ constraint: JsonSchema, issuer: StringSchema, publicKey: StringSchema }),
  v.metadata({ ref: 'Jwk' }),
)

export type Jwk = v.InferOutput<typeof JwkSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const JwtIssuerSchema = v.pipe(
  v.object({ autoRefresh: BooleanSchema, caCertBundleName: v.optional(StringSchema) }),
  v.metadata({ ref: 'JwtIssuer' }),
)

export type JwtIssuer = v.InferOutput<typeof JwtIssuerSchema>

export const StringToJwtIssuerSchema = v.pipe(
  v.record(v.string(), JwtIssuerSchema),
  v.metadata({ ref: 'string_to_JwtIssuer' }),
)

export type StringToJwtIssuer = v.InferOutput<typeof StringToJwtIssuerSchema>

export const JwkArraySchema = v.pipe(v.array(JwkSchema), v.metadata({ ref: 'Jwk_array' }))

export type JwkArray = v.InferOutput<typeof JwkArraySchema>

export const StringToJwkArraySchema = v.pipe(
  v.record(v.string(), JwkArraySchema),
  v.metadata({ ref: 'string_to_Jwk_array' }),
)

export type StringToJwkArray = v.InferOutput<typeof StringToJwkArraySchema>

export const JwkInfoSchema = v.pipe(
  v.object({
    caCertBundles: StringToStringSchema,
    issuers: StringToJwtIssuerSchema,
    keys: StringToJwkArraySchema,
  }),
  v.metadata({ ref: 'JwkInfo' }),
)

export type JwkInfo = v.InferOutput<typeof JwkInfoSchema>

export const MemberRecoveryRoleSchema = v.pipe(
  v.picklist(['NonParticipant', 'Participant', 'Owner']),
  v.metadata({ ref: 'MemberRecoveryRole' }),
)

export type MemberRecoveryRole = v.InferOutput<typeof MemberRecoveryRoleSchema>

export const MemberStatusSchema = v.pipe(
  v.picklist(['Accepted', 'Active']),
  v.metadata({ ref: 'MemberStatus' }),
)

export type MemberStatus = v.InferOutput<typeof MemberStatusSchema>

export const MemberSchema = v.pipe(
  v.object({
    certificate: v.optional(StringSchema),
    memberData: JsonSchema,
    memberId: MemberIdSchema,
    publicEncryptionKey: v.optional(StringSchema),
    recoveryRole: MemberRecoveryRoleSchema,
    status: MemberStatusSchema,
  }),
  v.metadata({ ref: 'Member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const MemberIdArraySchema = v.pipe(
  v.array(MemberIdSchema),
  v.metadata({ ref: 'MemberId_array' }),
)

export type MemberIdArray = v.InferOutput<typeof MemberIdArraySchema>

export const MemberIdToFailureSchema = v.pipe(
  v.record(v.string(), FailureSchema),
  v.metadata({ ref: 'MemberId_to_Failure' }),
)

export type MemberIdToFailure = v.InferOutput<typeof MemberIdToFailureSchema>

export const MemberIdToBooleanSchema = v.pipe(
  v.record(v.string(), BooleanSchema),
  v.metadata({ ref: 'MemberId_to_boolean' }),
)

export type MemberIdToBoolean = v.InferOutput<typeof MemberIdToBooleanSchema>

export const MemberArraySchema = v.pipe(v.array(MemberSchema), v.metadata({ ref: 'Member_array' }))

export type MemberArray = v.InferOutput<typeof MemberArraySchema>

export const MembersSchema = v.pipe(
  v.object({ value: MemberArraySchema }),
  v.metadata({ ref: 'Members' }),
)

export type Members = v.InferOutput<typeof MembersSchema>

export const NetworkInterfaceSchema = v.pipe(
  v.object({ protocol: v.optional(StringSchema), publishedAddress: StringSchema }),
  v.metadata({ ref: 'NetworkInterface' }),
)

export type NetworkInterface = v.InferOutput<typeof NetworkInterfaceSchema>

export const NodeIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
    v.maxCodePoints(3552),
  ),
  v.metadata({ ref: 'NodeId' }),
)

export type NodeId = v.InferOutput<typeof NodeIdSchema>

export const StringToNetworkInterfaceSchema = v.pipe(
  v.record(v.string(), NetworkInterfaceSchema),
  v.metadata({ ref: 'string_to_NetworkInterface' }),
)

export type StringToNetworkInterface = v.InferOutput<typeof StringToNetworkInterfaceSchema>

export const NodeStatusSchema = v.pipe(
  v.picklist(['Pending', 'Trusted', 'Retired']),
  v.metadata({ ref: 'NodeStatus' }),
)

export type NodeStatus = v.InferOutput<typeof NodeStatusSchema>

export const NodeSchema = v.pipe(
  v.object({
    certificate: v.optional(StringSchema),
    nodeData: JsonSchema,
    nodeId: NodeIdSchema,
    quoteInfo: JsonSchema,
    retiredCommitted: BooleanSchema,
    rpcInterfaces: StringToNetworkInterfaceSchema,
    status: NodeStatusSchema,
  }),
  v.metadata({ ref: 'Node' }),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const NodeArraySchema = v.pipe(v.array(NodeSchema), v.metadata({ ref: 'Node_array' }))

export type NodeArray = v.InferOutput<typeof NodeArraySchema>

export const NodesSchema = v.pipe(
  v.object({ value: NodeArraySchema }),
  v.metadata({ ref: 'Nodes' }),
)

export type Nodes = v.InferOutput<typeof NodesSchema>

export const Uint64Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  v.metadata({ ref: 'uint64' }),
)

export type Uint64 = v.InferOutput<typeof Uint64Schema>

export const ProposalStateSchema = v.pipe(
  v.picklist(['Open', 'Accepted', 'Withdrawn', 'Rejected', 'Failed', 'Dropped']),
  v.metadata({ ref: 'ProposalState' }),
)

export type ProposalState = v.InferOutput<typeof ProposalStateSchema>

export const ProposalSchema = v.pipe(
  v.object({
    ballotCount: Uint64Schema,
    ballotSubmitters: MemberIdArraySchema,
    failure: v.optional(FailureSchema),
    finalVotes: v.optional(MemberIdToBooleanSchema),
    proposalId: StringSchema,
    proposalState: ProposalStateSchema,
    proposerId: MemberIdSchema,
    voteFailures: v.optional(MemberIdToFailureSchema),
  }),
  v.metadata({ ref: 'Proposal' }),
)

export type Proposal = v.InferOutput<typeof ProposalSchema>

export const ProposalArraySchema = v.pipe(
  v.array(ProposalSchema),
  v.metadata({ ref: 'Proposal_array' }),
)

export type ProposalArray = v.InferOutput<typeof ProposalArraySchema>

export const ProposalListSchema = v.pipe(
  v.object({ value: ProposalArraySchema }),
  v.metadata({ ref: 'ProposalList' }),
)

export type ProposalList = v.InferOutput<typeof ProposalListSchema>

export const RecoveryResponseSchema = v.pipe(
  v.object({
    fullKeySubmitted: BooleanSchema,
    message: StringSchema,
    recoveryThreshold: Uint64Schema,
    submittedCount: Uint64Schema,
  }),
  v.metadata({ ref: 'RecoveryResponse' }),
)

export type RecoveryResponse = v.InferOutput<typeof RecoveryResponseSchema>

export const ServiceConfigurationSchema = v.pipe(
  v.object({
    maximumNodeCertificateValidityDays: Uint64Schema,
    maximumServiceCertificateValidityDays: Uint64Schema,
    recentCoseProposalsWindowSize: Uint64Schema,
    recoveryThreshold: Uint64Schema,
  }),
  v.metadata({ ref: 'ServiceConfiguration' }),
)

export type ServiceConfiguration = v.InferOutput<typeof ServiceConfigurationSchema>

export const ServiceStatusSchema = v.pipe(
  v.picklist(['Opening', 'Open', 'WaitingForRecoveryShares', 'Recovering']),
  v.metadata({ ref: 'ServiceStatus' }),
)

export type ServiceStatus = v.InferOutput<typeof ServiceStatusSchema>

export const ServiceInfoSchema = v.pipe(
  v.object({
    certificate: StringSchema,
    configuration: v.optional(ServiceConfigurationSchema),
    creationTransactionId: v.optional(TransactionIdSchema),
    pqCertificate: v.optional(StringSchema),
    previousServiceCreationTransactionId: v.optional(TransactionIdSchema),
    recoveryCount: Uint64Schema,
    serviceData: JsonSchema,
    status: ServiceStatusSchema,
  }),
  v.metadata({ ref: 'ServiceInfo' }),
)

export type ServiceInfo = v.InferOutput<typeof ServiceInfoSchema>

export const StateDigestSchema = v.pipe(
  v.object({ memberId: MemberIdSchema, stateDigest: StringSchema }),
  v.metadata({ ref: 'StateDigest' }),
)

export type StateDigest = v.InferOutput<typeof StateDigestSchema>

export const TransactionSchema = v.pipe(
  v.object({ status: TxStatusSchema, transactionId: TransactionIdSchema }),
  v.metadata({ ref: 'Transaction' }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const UserIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
    v.maxCodePoints(3552),
  ),
  v.metadata({ ref: 'UserId' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const UserSchema = v.pipe(
  v.object({ certificate: v.optional(StringSchema), userData: JsonSchema, userId: UserIdSchema }),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserArraySchema = v.pipe(v.array(UserSchema), v.metadata({ ref: 'User_array' }))

export type UserArray = v.InferOutput<typeof UserArraySchema>

export const UsersSchema = v.pipe(
  v.object({ value: UserArraySchema }),
  v.metadata({ ref: 'Users' }),
)

export type Users = v.InferOutput<typeof UsersSchema>

export const DefaultResponse = {
  content: { 'application/json': { schema: resolver(CCFErrorSchema) } },
  description: 'An error occurred',
}
