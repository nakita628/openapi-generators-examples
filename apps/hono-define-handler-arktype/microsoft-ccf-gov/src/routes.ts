import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const StringArraySchema = type(StringSchema).array()

export type StringArray = typeof StringArraySchema.infer

export const BasicJoinPolicySchema = type({ measurements: StringArraySchema })

export type BasicJoinPolicy = typeof BasicJoinPolicySchema.infer

export const CCFErrorSchema = type({
  'error?': type({
    'code?': type('string').describe(
      'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
    ),
    'message?': type('string').describe('Response error message'),
  }),
})

export type CCFError = typeof CCFErrorSchema.infer

export const CoseSchema = type('File')

export type Cose = typeof CoseSchema.infer

export const MemberIdSchema = type('string')
  .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters'))

export type MemberId = typeof MemberIdSchema.infer

export const EncryptedRecoveryShareSchema = type({
  encryptedShare: StringSchema,
  memberId: MemberIdSchema,
})

export type EncryptedRecoveryShare = typeof EncryptedRecoveryShareSchema.infer

export const FailureSchema = type({ reason: StringSchema, 'trace?': StringSchema })

export type Failure = typeof FailureSchema.infer

export const TransactionIdSchema = type('string').and(/^[0-9]+\.[0-9]+$/)

export type TransactionId = typeof TransactionIdSchema.infer

export const TransactionIdArraySchema = type(TransactionIdSchema).array()

export type TransactionIdArray = typeof TransactionIdArraySchema.infer

export const GetCommitOutSchema = type({
  transaction_id: TransactionIdSchema,
  'view_history?': TransactionIdArraySchema,
})

export type GetCommitOut = typeof GetCommitOutSchema.infer

export const TxStatusSchema = type("'Unknown' | 'Pending' | 'Committed' | 'Invalid'")

export type TxStatus = typeof TxStatusSchema.infer

export const GetTxStatusOutSchema = type({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOut = typeof GetTxStatusOutSchema.infer

export const IdentityTypeSchema = type("'CLASSICAL' | 'PQ'")

export type IdentityType = typeof IdentityTypeSchema.infer

export const JavascriptSchema = type('string')

export type Javascript = typeof JavascriptSchema.infer

export const JsonSchema = type('unknown')

export type Json = typeof JsonSchema.infer

export const JavascriptAppSchema = type({ endpoints: JsonSchema })

export type JavascriptApp = typeof JavascriptAppSchema.infer

export const JavascriptAppCaseSchema = type("'original'")

export type JavascriptAppCase = typeof JavascriptAppCaseSchema.infer

export const JavascriptModuleSchema = type({ moduleName: StringSchema })

export type JavascriptModule = typeof JavascriptModuleSchema.infer

export const JavascriptModuleArraySchema = type(JavascriptModuleSchema).array()

export type JavascriptModuleArray = typeof JavascriptModuleArraySchema.infer

export const JavascriptModulesSchema = type({ value: JavascriptModuleArraySchema })

export type JavascriptModules = typeof JavascriptModulesSchema.infer

export const StringToStringSchema = type({ '[string]': StringSchema })

export type StringToString = typeof StringToStringSchema.infer

export const Uint32Schema = type('number.integer >= 0 & number.integer <= 4294967295')

export type Uint32 = typeof Uint32Schema.infer

export const TcbVersionPolicySchema = type({
  'boot_loader?': Uint32Schema,
  'fmc?': Uint32Schema,
  'hexstring?': StringSchema,
  'microcode?': Uint32Schema,
  'snp?': Uint32Schema,
  'tee?': Uint32Schema,
})

export type TcbVersionPolicy = typeof TcbVersionPolicySchema.infer

export const StringToTcbVersionPolicySchema = type({ '[string]': TcbVersionPolicySchema })

export type StringToTcbVersionPolicy = typeof StringToTcbVersionPolicySchema.infer

export const UVMEndorsementsDataSchema = type({ svn: StringSchema })

export type UVMEndorsementsData = typeof UVMEndorsementsDataSchema.infer

export const StringToUVMEndorsementsDataSchema = type({ '[string]': UVMEndorsementsDataSchema })

export type StringToUVMEndorsementsData = typeof StringToUVMEndorsementsDataSchema.infer

export const StringToStringToUVMEndorsementsDataSchema = type({
  '[string]': StringToUVMEndorsementsDataSchema,
})

export type StringToStringToUVMEndorsementsData =
  typeof StringToStringToUVMEndorsementsDataSchema.infer

export const SnpJoinPolicySchema = type({
  hostData: StringToStringSchema,
  measurements: StringArraySchema,
  tcbVersions: StringToTcbVersionPolicySchema,
  uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
})

export type SnpJoinPolicy = typeof SnpJoinPolicySchema.infer

export const VirtualJoinPolicySchema = type({
  hostData: StringArraySchema,
  measurements: StringArraySchema,
})

export type VirtualJoinPolicy = typeof VirtualJoinPolicySchema.infer

export const JoinPolicySchema = type({
  sgx: BasicJoinPolicySchema,
  snp: SnpJoinPolicySchema,
  virtual: VirtualJoinPolicySchema,
})

export type JoinPolicy = typeof JoinPolicySchema.infer

export const JwkSchema = type({
  constraint: JsonSchema,
  issuer: StringSchema,
  publicKey: StringSchema,
})

export type Jwk = typeof JwkSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const JwtIssuerSchema = type({
  autoRefresh: BooleanSchema,
  'caCertBundleName?': StringSchema,
})

export type JwtIssuer = typeof JwtIssuerSchema.infer

export const StringToJwtIssuerSchema = type({ '[string]': JwtIssuerSchema })

export type StringToJwtIssuer = typeof StringToJwtIssuerSchema.infer

export const JwkArraySchema = type(JwkSchema).array()

export type JwkArray = typeof JwkArraySchema.infer

export const StringToJwkArraySchema = type({ '[string]': JwkArraySchema })

export type StringToJwkArray = typeof StringToJwkArraySchema.infer

export const JwkInfoSchema = type({
  caCertBundles: StringToStringSchema,
  issuers: StringToJwtIssuerSchema,
  keys: StringToJwkArraySchema,
})

export type JwkInfo = typeof JwkInfoSchema.infer

export const MemberRecoveryRoleSchema = type("'NonParticipant' | 'Participant' | 'Owner'")

export type MemberRecoveryRole = typeof MemberRecoveryRoleSchema.infer

export const MemberStatusSchema = type("'Accepted' | 'Active'")

export type MemberStatus = typeof MemberStatusSchema.infer

export const MemberSchema = type({
  'certificate?': StringSchema,
  memberData: JsonSchema,
  memberId: MemberIdSchema,
  'publicEncryptionKey?': StringSchema,
  recoveryRole: MemberRecoveryRoleSchema,
  status: MemberStatusSchema,
})

export type Member = typeof MemberSchema.infer

export const MemberIdArraySchema = type(MemberIdSchema).array()

export type MemberIdArray = typeof MemberIdArraySchema.infer

export const MemberIdToFailureSchema = type({ '[string]': FailureSchema })

export type MemberIdToFailure = typeof MemberIdToFailureSchema.infer

export const MemberIdToBooleanSchema = type({ '[string]': BooleanSchema })

export type MemberIdToBoolean = typeof MemberIdToBooleanSchema.infer

export const MemberArraySchema = type(MemberSchema).array()

export type MemberArray = typeof MemberArraySchema.infer

export const MembersSchema = type({ value: MemberArraySchema })

export type Members = typeof MembersSchema.infer

export const NetworkInterfaceSchema = type({
  'protocol?': StringSchema,
  publishedAddress: StringSchema,
})

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const NodeIdSchema = type('string')
  .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters'))

export type NodeId = typeof NodeIdSchema.infer

export const StringToNetworkInterfaceSchema = type({ '[string]': NetworkInterfaceSchema })

export type StringToNetworkInterface = typeof StringToNetworkInterfaceSchema.infer

export const NodeStatusSchema = type("'Pending' | 'Trusted' | 'Retired'")

export type NodeStatus = typeof NodeStatusSchema.infer

export const NodeSchema = type({
  'certificate?': StringSchema,
  nodeData: JsonSchema,
  nodeId: NodeIdSchema,
  quoteInfo: JsonSchema,
  retiredCommitted: BooleanSchema,
  rpcInterfaces: StringToNetworkInterfaceSchema,
  status: NodeStatusSchema,
})

export type Node = typeof NodeSchema.infer

export const NodeArraySchema = type(NodeSchema).array()

export type NodeArray = typeof NodeArraySchema.infer

export const NodesSchema = type({ value: NodeArraySchema })

export type Nodes = typeof NodesSchema.infer

export const Uint64Schema = type('number.integer >= 0 & number.integer <= 18446744073709552000')

export type Uint64 = typeof Uint64Schema.infer

export const ProposalStateSchema = type(
  "'Open' | 'Accepted' | 'Withdrawn' | 'Rejected' | 'Failed' | 'Dropped'",
)

export type ProposalState = typeof ProposalStateSchema.infer

export const ProposalSchema = type({
  ballotCount: Uint64Schema,
  ballotSubmitters: MemberIdArraySchema,
  'failure?': FailureSchema,
  'finalVotes?': MemberIdToBooleanSchema,
  proposalId: StringSchema,
  proposalState: ProposalStateSchema,
  proposerId: MemberIdSchema,
  'voteFailures?': MemberIdToFailureSchema,
})

export type Proposal = typeof ProposalSchema.infer

export const ProposalArraySchema = type(ProposalSchema).array()

export type ProposalArray = typeof ProposalArraySchema.infer

export const ProposalListSchema = type({ value: ProposalArraySchema })

export type ProposalList = typeof ProposalListSchema.infer

export const RecoveryResponseSchema = type({
  fullKeySubmitted: BooleanSchema,
  message: StringSchema,
  recoveryThreshold: Uint64Schema,
  submittedCount: Uint64Schema,
})

export type RecoveryResponse = typeof RecoveryResponseSchema.infer

export const ServiceConfigurationSchema = type({
  maximumNodeCertificateValidityDays: Uint64Schema,
  maximumServiceCertificateValidityDays: Uint64Schema,
  recentCoseProposalsWindowSize: Uint64Schema,
  recoveryThreshold: Uint64Schema,
})

export type ServiceConfiguration = typeof ServiceConfigurationSchema.infer

export const ServiceStatusSchema = type(
  "'Opening' | 'Open' | 'WaitingForRecoveryShares' | 'Recovering'",
)

export type ServiceStatus = typeof ServiceStatusSchema.infer

export const ServiceInfoSchema = type({
  certificate: StringSchema,
  'configuration?': ServiceConfigurationSchema,
  'creationTransactionId?': TransactionIdSchema,
  'pqCertificate?': StringSchema,
  'previousServiceCreationTransactionId?': TransactionIdSchema,
  recoveryCount: Uint64Schema,
  serviceData: JsonSchema,
  status: ServiceStatusSchema,
})

export type ServiceInfo = typeof ServiceInfoSchema.infer

export const StateDigestSchema = type({ memberId: MemberIdSchema, stateDigest: StringSchema })

export type StateDigest = typeof StateDigestSchema.infer

export const TransactionSchema = type({
  status: TxStatusSchema,
  transactionId: TransactionIdSchema,
})

export type Transaction = typeof TransactionSchema.infer

export const UserIdSchema = type('string')
  .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters'))

export type UserId = typeof UserIdSchema.infer

export const UserSchema = type({
  'certificate?': StringSchema,
  userData: JsonSchema,
  userId: UserIdSchema,
})

export type User = typeof UserSchema.infer

export const UserArraySchema = type(UserSchema).array()

export type UserArray = typeof UserArraySchema.infer

export const UsersSchema = type({ value: UserArraySchema })

export type Users = typeof UsersSchema.infer

export const DefaultResponse = {
  content: { 'application/json': { schema: CCFErrorSchema } },
  description: 'An error occurred',
}

export const getGovApiHandler = defineHandler({
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': JsonSchema['~standard'] },
})

export const getGovCommitHandler = defineHandler({
  query: {
    '~standard': type({
      'api-version?': 'string',
      'view_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'view_history_since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': GetCommitOutSchema['~standard'] },
})

export const getGovMembersProposalsHandler = defineHandler({
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': ProposalListSchema['~standard'] },
})

export const getGovMembersProposalsProposalIdHandler = defineHandler({
  param: { '~standard': type({ proposalId: type('string').and(/^[a-f0-9]{64}$/) })['~standard'] },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const getGovMembersProposalsProposalIdActionsHandler = defineHandler({
  param: { '~standard': type({ proposalId: type('string').and(/^[a-f0-9]{64}$/) })['~standard'] },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': JsonSchema['~standard'] },
})

export const getGovMembersProposalsProposalIdBallotsMemberIdHandler = defineHandler({
  param: {
    '~standard': type({
      proposalId: type('string').and(/^[a-f0-9]{64}$/),
      memberId: type('string')
        .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
        .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
})

export const postGovMembersProposalsProposalIdBallotsMemberIdSubmitHandler = defineHandler({
  param: {
    '~standard': type({
      proposalId: type('string').and(/^[a-f0-9]{64}$/),
      memberId: type('string')
        .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
        .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const postGovMembersProposalsProposalIdWithdrawHandler = defineHandler({
  param: { '~standard': type({ proposalId: type('string').and(/^[a-f0-9]{64}$/) })['~standard'] },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const postGovMembersProposalsCreateHandler = defineHandler({
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const getGovMembersStateDigestsMemberIdHandler = defineHandler({
  param: {
    '~standard': type({
      memberId: type('string')
        .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
        .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': StateDigestSchema['~standard'] },
})

export const postGovMembersStateDigestsMemberIdAckHandler = defineHandler({
  param: {
    '~standard': type({
      memberId: type('string')
        .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
        .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
})

export const postGovMembersStateDigestsMemberIdUpdateHandler = defineHandler({
  param: {
    '~standard': type({
      memberId: type('string')
        .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
        .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': StateDigestSchema['~standard'] },
})

export const getGovReceiptHandler = defineHandler({
  query: {
    '~standard': type({ 'api-version?': 'string', transaction_id: TransactionIdSchema })[
      '~standard'
    ],
  },
  response: { '~standard': JsonSchema['~standard'] },
})

export const getGovReceiptCoseHandler = defineHandler({
  query: {
    '~standard': type({
      'api-version?': 'string',
      transaction_id: TransactionIdSchema,
      'identity_type?': IdentityTypeSchema,
    })['~standard'],
  },
})

export const getGovRecoveryEncryptedSharesMemberIdHandler = defineHandler({
  param: {
    '~standard': type({
      memberId: type('string')
        .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
        .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': EncryptedRecoveryShareSchema['~standard'] },
})

export const postGovRecoveryMembersMemberIdRecoverHandler = defineHandler({
  param: {
    '~standard': type({
      memberId: type('string')
        .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
        .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': RecoveryResponseSchema['~standard'] },
})

export const getGovServiceConstitutionHandler = defineHandler({
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
})

export const getGovServiceInfoHandler = defineHandler({
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': ServiceInfoSchema['~standard'] },
})

export const getGovServiceJavascriptAppHandler = defineHandler({
  query: {
    '~standard': type({ 'api-version?': 'string', 'case?': JavascriptAppCaseSchema })['~standard'],
  },
  response: { '~standard': JavascriptAppSchema['~standard'] },
})

export const getGovServiceJavascriptModulesHandler = defineHandler({
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': JavascriptModulesSchema['~standard'] },
})

export const getGovServiceJavascriptModulesModuleNameHandler = defineHandler({
  param: { '~standard': type({ moduleName: 'string' })['~standard'] },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
})

export const getGovServiceJoinPolicyHandler = defineHandler({
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': JoinPolicySchema['~standard'] },
})

export const getGovServiceJwkHandler = defineHandler({
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': JwkInfoSchema['~standard'] },
})

export const getGovServiceMembersHandler = defineHandler({
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': MembersSchema['~standard'] },
})

export const getGovServiceMembersMemberIdHandler = defineHandler({
  param: {
    '~standard': type({
      memberId: type('string')
        .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
        .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const getGovServiceNodesHandler = defineHandler({
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': NodesSchema['~standard'] },
})

export const getGovServiceNodesNodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      nodeId: type('string')
        .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
        .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': NodeSchema['~standard'] },
})

export const getGovServiceTransactionsCommitHandler = defineHandler({
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const getGovServiceTransactionsTransactionIdHandler = defineHandler({
  param: {
    '~standard': type({ transactionId: type('string').and(/^[0-9]+\.[0-9]+$/) })['~standard'],
  },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const getGovServiceUsersHandler = defineHandler({
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': UsersSchema['~standard'] },
})

export const getGovServiceUsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
        .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'api-version?': 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getGovTxHandler = defineHandler({
  query: {
    '~standard': type({ 'api-version?': 'string', transaction_id: TransactionIdSchema })[
      '~standard'
    ],
  },
  response: { '~standard': GetTxStatusOutSchema['~standard'] },
})
