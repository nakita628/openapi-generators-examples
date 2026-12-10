import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const StringArraySchema = v.array(StringSchema)

export type StringArray = v.InferOutput<typeof StringArraySchema>

export const BasicJoinPolicySchema = v.object({ measurements: StringArraySchema })

export type BasicJoinPolicy = v.InferOutput<typeof BasicJoinPolicySchema>

export const CCFErrorSchema = v.partial(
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
)

export type CCFError = v.InferOutput<typeof CCFErrorSchema>

export const CoseSchema = v.file()

export type Cose = v.InferOutput<typeof CoseSchema>

export const MemberIdSchema = v.pipe(
  v.string(),
  v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  v.maxCodePoints(3552),
)

export type MemberId = v.InferOutput<typeof MemberIdSchema>

export const EncryptedRecoveryShareSchema = v.object({
  encryptedShare: StringSchema,
  memberId: MemberIdSchema,
})

export type EncryptedRecoveryShare = v.InferOutput<typeof EncryptedRecoveryShareSchema>

export const FailureSchema = v.object({ reason: StringSchema, trace: v.optional(StringSchema) })

export type Failure = v.InferOutput<typeof FailureSchema>

export const TransactionIdSchema = v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+$/))

export type TransactionId = v.InferOutput<typeof TransactionIdSchema>

export const TransactionIdArraySchema = v.array(TransactionIdSchema)

export type TransactionIdArray = v.InferOutput<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = v.object({
  transaction_id: TransactionIdSchema,
  view_history: v.optional(TransactionIdArraySchema),
})

export type GetCommitOut = v.InferOutput<typeof GetCommitOutSchema>

export const TxStatusSchema = v.picklist(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatus = v.InferOutput<typeof TxStatusSchema>

export const GetTxStatusOutSchema = v.object({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOut = v.InferOutput<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = v.picklist(['CLASSICAL', 'PQ'])

export type IdentityType = v.InferOutput<typeof IdentityTypeSchema>

export const JavascriptSchema = v.string()

export type Javascript = v.InferOutput<typeof JavascriptSchema>

export const JsonSchema = v.any()

export type Json = v.InferOutput<typeof JsonSchema>

export const JavascriptAppSchema = v.object({ endpoints: JsonSchema })

export type JavascriptApp = v.InferOutput<typeof JavascriptAppSchema>

export const JavascriptAppCaseSchema = v.literal('original')

export type JavascriptAppCase = v.InferOutput<typeof JavascriptAppCaseSchema>

export const JavascriptModuleSchema = v.object({ moduleName: StringSchema })

export type JavascriptModule = v.InferOutput<typeof JavascriptModuleSchema>

export const JavascriptModuleArraySchema = v.array(JavascriptModuleSchema)

export type JavascriptModuleArray = v.InferOutput<typeof JavascriptModuleArraySchema>

export const JavascriptModulesSchema = v.object({ value: JavascriptModuleArraySchema })

export type JavascriptModules = v.InferOutput<typeof JavascriptModulesSchema>

export const StringToStringSchema = v.record(v.string(), StringSchema)

export type StringToString = v.InferOutput<typeof StringToStringSchema>

export const Uint32Schema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))

export type Uint32 = v.InferOutput<typeof Uint32Schema>

export const TcbVersionPolicySchema = v.partial(
  v.object({
    boot_loader: Uint32Schema,
    fmc: Uint32Schema,
    hexstring: StringSchema,
    microcode: Uint32Schema,
    snp: Uint32Schema,
    tee: Uint32Schema,
  }),
)

export type TcbVersionPolicy = v.InferOutput<typeof TcbVersionPolicySchema>

export const StringToTcbVersionPolicySchema = v.record(v.string(), TcbVersionPolicySchema)

export type StringToTcbVersionPolicy = v.InferOutput<typeof StringToTcbVersionPolicySchema>

export const UVMEndorsementsDataSchema = v.object({ svn: StringSchema })

export type UVMEndorsementsData = v.InferOutput<typeof UVMEndorsementsDataSchema>

export const StringToUVMEndorsementsDataSchema = v.record(v.string(), UVMEndorsementsDataSchema)

export type StringToUVMEndorsementsData = v.InferOutput<typeof StringToUVMEndorsementsDataSchema>

export const StringToStringToUVMEndorsementsDataSchema = v.record(
  v.string(),
  StringToUVMEndorsementsDataSchema,
)

export type StringToStringToUVMEndorsementsData = v.InferOutput<
  typeof StringToStringToUVMEndorsementsDataSchema
>

export const SnpJoinPolicySchema = v.object({
  hostData: StringToStringSchema,
  measurements: StringArraySchema,
  tcbVersions: StringToTcbVersionPolicySchema,
  uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
})

export type SnpJoinPolicy = v.InferOutput<typeof SnpJoinPolicySchema>

export const VirtualJoinPolicySchema = v.object({
  hostData: StringArraySchema,
  measurements: StringArraySchema,
})

export type VirtualJoinPolicy = v.InferOutput<typeof VirtualJoinPolicySchema>

export const JoinPolicySchema = v.object({
  sgx: BasicJoinPolicySchema,
  snp: SnpJoinPolicySchema,
  virtual: VirtualJoinPolicySchema,
})

export type JoinPolicy = v.InferOutput<typeof JoinPolicySchema>

export const JwkSchema = v.object({
  constraint: JsonSchema,
  issuer: StringSchema,
  publicKey: StringSchema,
})

export type Jwk = v.InferOutput<typeof JwkSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const JwtIssuerSchema = v.object({
  autoRefresh: BooleanSchema,
  caCertBundleName: v.optional(StringSchema),
})

export type JwtIssuer = v.InferOutput<typeof JwtIssuerSchema>

export const StringToJwtIssuerSchema = v.record(v.string(), JwtIssuerSchema)

export type StringToJwtIssuer = v.InferOutput<typeof StringToJwtIssuerSchema>

export const JwkArraySchema = v.array(JwkSchema)

export type JwkArray = v.InferOutput<typeof JwkArraySchema>

export const StringToJwkArraySchema = v.record(v.string(), JwkArraySchema)

export type StringToJwkArray = v.InferOutput<typeof StringToJwkArraySchema>

export const JwkInfoSchema = v.object({
  caCertBundles: StringToStringSchema,
  issuers: StringToJwtIssuerSchema,
  keys: StringToJwkArraySchema,
})

export type JwkInfo = v.InferOutput<typeof JwkInfoSchema>

export const MemberRecoveryRoleSchema = v.picklist(['NonParticipant', 'Participant', 'Owner'])

export type MemberRecoveryRole = v.InferOutput<typeof MemberRecoveryRoleSchema>

export const MemberStatusSchema = v.picklist(['Accepted', 'Active'])

export type MemberStatus = v.InferOutput<typeof MemberStatusSchema>

export const MemberSchema = v.object({
  certificate: v.optional(StringSchema),
  memberData: JsonSchema,
  memberId: MemberIdSchema,
  publicEncryptionKey: v.optional(StringSchema),
  recoveryRole: MemberRecoveryRoleSchema,
  status: MemberStatusSchema,
})

export type Member = v.InferOutput<typeof MemberSchema>

export const MemberIdArraySchema = v.array(MemberIdSchema)

export type MemberIdArray = v.InferOutput<typeof MemberIdArraySchema>

export const MemberIdToFailureSchema = v.record(v.string(), FailureSchema)

export type MemberIdToFailure = v.InferOutput<typeof MemberIdToFailureSchema>

export const MemberIdToBooleanSchema = v.record(v.string(), BooleanSchema)

export type MemberIdToBoolean = v.InferOutput<typeof MemberIdToBooleanSchema>

export const MemberArraySchema = v.array(MemberSchema)

export type MemberArray = v.InferOutput<typeof MemberArraySchema>

export const MembersSchema = v.object({ value: MemberArraySchema })

export type Members = v.InferOutput<typeof MembersSchema>

export const NetworkInterfaceSchema = v.object({
  protocol: v.optional(StringSchema),
  publishedAddress: StringSchema,
})

export type NetworkInterface = v.InferOutput<typeof NetworkInterfaceSchema>

export const NodeIdSchema = v.pipe(
  v.string(),
  v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  v.maxCodePoints(3552),
)

export type NodeId = v.InferOutput<typeof NodeIdSchema>

export const StringToNetworkInterfaceSchema = v.record(v.string(), NetworkInterfaceSchema)

export type StringToNetworkInterface = v.InferOutput<typeof StringToNetworkInterfaceSchema>

export const NodeStatusSchema = v.picklist(['Pending', 'Trusted', 'Retired'])

export type NodeStatus = v.InferOutput<typeof NodeStatusSchema>

export const NodeSchema = v.object({
  certificate: v.optional(StringSchema),
  nodeData: JsonSchema,
  nodeId: NodeIdSchema,
  quoteInfo: JsonSchema,
  retiredCommitted: BooleanSchema,
  rpcInterfaces: StringToNetworkInterfaceSchema,
  status: NodeStatusSchema,
})

export type Node = v.InferOutput<typeof NodeSchema>

export const NodeArraySchema = v.array(NodeSchema)

export type NodeArray = v.InferOutput<typeof NodeArraySchema>

export const NodesSchema = v.object({ value: NodeArraySchema })

export type Nodes = v.InferOutput<typeof NodesSchema>

export const Uint64Schema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(18446744073709552000),
)

export type Uint64 = v.InferOutput<typeof Uint64Schema>

export const ProposalStateSchema = v.picklist([
  'Open',
  'Accepted',
  'Withdrawn',
  'Rejected',
  'Failed',
  'Dropped',
])

export type ProposalState = v.InferOutput<typeof ProposalStateSchema>

export const ProposalSchema = v.object({
  ballotCount: Uint64Schema,
  ballotSubmitters: MemberIdArraySchema,
  failure: v.optional(FailureSchema),
  finalVotes: v.optional(MemberIdToBooleanSchema),
  proposalId: StringSchema,
  proposalState: ProposalStateSchema,
  proposerId: MemberIdSchema,
  voteFailures: v.optional(MemberIdToFailureSchema),
})

export type Proposal = v.InferOutput<typeof ProposalSchema>

export const ProposalArraySchema = v.array(ProposalSchema)

export type ProposalArray = v.InferOutput<typeof ProposalArraySchema>

export const ProposalListSchema = v.object({ value: ProposalArraySchema })

export type ProposalList = v.InferOutput<typeof ProposalListSchema>

export const RecoveryResponseSchema = v.object({
  fullKeySubmitted: BooleanSchema,
  message: StringSchema,
  recoveryThreshold: Uint64Schema,
  submittedCount: Uint64Schema,
})

export type RecoveryResponse = v.InferOutput<typeof RecoveryResponseSchema>

export const ServiceConfigurationSchema = v.object({
  maximumNodeCertificateValidityDays: Uint64Schema,
  maximumServiceCertificateValidityDays: Uint64Schema,
  recentCoseProposalsWindowSize: Uint64Schema,
  recoveryThreshold: Uint64Schema,
})

export type ServiceConfiguration = v.InferOutput<typeof ServiceConfigurationSchema>

export const ServiceStatusSchema = v.picklist([
  'Opening',
  'Open',
  'WaitingForRecoveryShares',
  'Recovering',
])

export type ServiceStatus = v.InferOutput<typeof ServiceStatusSchema>

export const ServiceInfoSchema = v.object({
  certificate: StringSchema,
  configuration: v.optional(ServiceConfigurationSchema),
  creationTransactionId: v.optional(TransactionIdSchema),
  pqCertificate: v.optional(StringSchema),
  previousServiceCreationTransactionId: v.optional(TransactionIdSchema),
  recoveryCount: Uint64Schema,
  serviceData: JsonSchema,
  status: ServiceStatusSchema,
})

export type ServiceInfo = v.InferOutput<typeof ServiceInfoSchema>

export const StateDigestSchema = v.object({ memberId: MemberIdSchema, stateDigest: StringSchema })

export type StateDigest = v.InferOutput<typeof StateDigestSchema>

export const TransactionSchema = v.object({
  status: TxStatusSchema,
  transactionId: TransactionIdSchema,
})

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const UserIdSchema = v.pipe(
  v.string(),
  v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  v.maxCodePoints(3552),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const UserSchema = v.object({
  certificate: v.optional(StringSchema),
  userData: JsonSchema,
  userId: UserIdSchema,
})

export type User = v.InferOutput<typeof UserSchema>

export const UserArraySchema = v.array(UserSchema)

export type UserArray = v.InferOutput<typeof UserArraySchema>

export const UsersSchema = v.object({ value: UserArraySchema })

export type Users = v.InferOutput<typeof UsersSchema>

export const DefaultResponse = {
  content: { 'application/json': { schema: CCFErrorSchema } },
  description: 'An error occurred',
}

export const getGovApiHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: JsonSchema,
})

export const getGovCommitHandler = defineHandler({
  query: v.object({
    'api-version': v.optional(v.string(), 'latest'),
    view_history: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    ),
    view_history_since: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
    ),
  }),
  response: GetCommitOutSchema,
})

export const getGovMembersProposalsHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: ProposalListSchema,
})

export const getGovMembersProposalsProposalIdHandler = defineHandler({
  param: v.object({ proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: ProposalSchema,
})

export const getGovMembersProposalsProposalIdActionsHandler = defineHandler({
  param: v.object({ proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: JsonSchema,
})

export const getGovMembersProposalsProposalIdBallotsMemberIdHandler = defineHandler({
  param: v.object({
    proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
    memberId: v.pipe(
      v.string(),
      v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
      v.maxCodePoints(3552),
    ),
  }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
})

export const postGovMembersProposalsProposalIdBallotsMemberIdSubmitHandler = defineHandler({
  param: v.object({
    proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
    memberId: v.pipe(
      v.string(),
      v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
      v.maxCodePoints(3552),
    ),
  }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: ProposalSchema,
})

export const postGovMembersProposalsProposalIdWithdrawHandler = defineHandler({
  param: v.object({ proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: ProposalSchema,
})

export const postGovMembersProposalsCreateHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: ProposalSchema,
})

export const getGovMembersStateDigestsMemberIdHandler = defineHandler({
  param: v.object({
    memberId: v.pipe(
      v.string(),
      v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
      v.maxCodePoints(3552),
    ),
  }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: StateDigestSchema,
})

export const postGovMembersStateDigestsMemberIdAckHandler = defineHandler({
  param: v.object({
    memberId: v.pipe(
      v.string(),
      v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
      v.maxCodePoints(3552),
    ),
  }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
})

export const postGovMembersStateDigestsMemberIdUpdateHandler = defineHandler({
  param: v.object({
    memberId: v.pipe(
      v.string(),
      v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
      v.maxCodePoints(3552),
    ),
  }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: StateDigestSchema,
})

export const getGovReceiptHandler = defineHandler({
  query: v.object({
    'api-version': v.optional(v.string(), 'latest'),
    transaction_id: TransactionIdSchema,
  }),
  response: JsonSchema,
})

export const getGovReceiptCoseHandler = defineHandler({
  query: v.object({
    'api-version': v.optional(v.string(), 'latest'),
    transaction_id: TransactionIdSchema,
    identity_type: v.optional(IdentityTypeSchema),
  }),
})

export const getGovRecoveryEncryptedSharesMemberIdHandler = defineHandler({
  param: v.object({
    memberId: v.pipe(
      v.string(),
      v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
      v.maxCodePoints(3552),
    ),
  }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: EncryptedRecoveryShareSchema,
})

export const postGovRecoveryMembersMemberIdRecoverHandler = defineHandler({
  param: v.object({
    memberId: v.pipe(
      v.string(),
      v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
      v.maxCodePoints(3552),
    ),
  }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: RecoveryResponseSchema,
})

export const getGovServiceConstitutionHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
})

export const getGovServiceInfoHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: ServiceInfoSchema,
})

export const getGovServiceJavascriptAppHandler = defineHandler({
  query: v.object({
    'api-version': v.optional(v.string(), 'latest'),
    case: v.optional(JavascriptAppCaseSchema),
  }),
  response: JavascriptAppSchema,
})

export const getGovServiceJavascriptModulesHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: JavascriptModulesSchema,
})

export const getGovServiceJavascriptModulesModuleNameHandler = defineHandler({
  param: v.object({ moduleName: v.string() }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
})

export const getGovServiceJoinPolicyHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: JoinPolicySchema,
})

export const getGovServiceJwkHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: JwkInfoSchema,
})

export const getGovServiceMembersHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: MembersSchema,
})

export const getGovServiceMembersMemberIdHandler = defineHandler({
  param: v.object({
    memberId: v.pipe(
      v.string(),
      v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
      v.maxCodePoints(3552),
    ),
  }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: MemberSchema,
})

export const getGovServiceNodesHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: NodesSchema,
})

export const getGovServiceNodesNodeIdHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(
      v.string(),
      v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
      v.maxCodePoints(3552),
    ),
  }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: NodeSchema,
})

export const getGovServiceTransactionsCommitHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: TransactionSchema,
})

export const getGovServiceTransactionsTransactionIdHandler = defineHandler({
  param: v.object({ transactionId: v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+$/)) }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: TransactionSchema,
})

export const getGovServiceUsersHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: UsersSchema,
})

export const getGovServiceUsersUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
      v.maxCodePoints(3552),
    ),
  }),
  query: v.object({ 'api-version': v.optional(v.string(), 'latest') }),
  response: UserSchema,
})

export const getGovTxHandler = defineHandler({
  query: v.object({
    'api-version': v.optional(v.string(), 'latest'),
    transaction_id: TransactionIdSchema,
  }),
  response: GetTxStatusOutSchema,
})
