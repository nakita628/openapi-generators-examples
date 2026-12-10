import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const StringArraySchema = z.array(StringSchema)

export type StringArray = z.infer<typeof StringArraySchema>

export const BasicJoinPolicySchema = z.object({ measurements: StringArraySchema })

export type BasicJoinPolicy = z.infer<typeof BasicJoinPolicySchema>

export const CCFErrorSchema = z.object({
  error: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
        })
        .exactOptional(),
      message: z.string().meta({ description: 'Response error message' }).exactOptional(),
    })
    .exactOptional(),
})

export type CCFError = z.infer<typeof CCFErrorSchema>

export const CoseSchema = z.file()

export type Cose = z.infer<typeof CoseSchema>

export const MemberIdSchema = z
  .string()
  .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .max(3552)

export type MemberId = z.infer<typeof MemberIdSchema>

export const EncryptedRecoveryShareSchema = z.object({
  encryptedShare: StringSchema,
  memberId: MemberIdSchema,
})

export type EncryptedRecoveryShare = z.infer<typeof EncryptedRecoveryShareSchema>

export const FailureSchema = z.object({ reason: StringSchema, trace: StringSchema.exactOptional() })

export type Failure = z.infer<typeof FailureSchema>

export const TransactionIdSchema = z.string().regex(/^[0-9]+\.[0-9]+$/)

export type TransactionId = z.infer<typeof TransactionIdSchema>

export const TransactionIdArraySchema = z.array(TransactionIdSchema)

export type TransactionIdArray = z.infer<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = z.object({
  transaction_id: TransactionIdSchema,
  view_history: TransactionIdArraySchema.exactOptional(),
})

export type GetCommitOut = z.infer<typeof GetCommitOutSchema>

export const TxStatusSchema = z.enum(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatus = z.infer<typeof TxStatusSchema>

export const GetTxStatusOutSchema = z.object({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOut = z.infer<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = z.enum(['CLASSICAL', 'PQ'])

export type IdentityType = z.infer<typeof IdentityTypeSchema>

export const JavascriptSchema = z.string()

export type Javascript = z.infer<typeof JavascriptSchema>

export const JsonSchema = z.any()

export type Json = z.infer<typeof JsonSchema>

export const JavascriptAppSchema = z.object({ endpoints: JsonSchema })

export type JavascriptApp = z.infer<typeof JavascriptAppSchema>

export const JavascriptAppCaseSchema = z.literal('original')

export type JavascriptAppCase = z.infer<typeof JavascriptAppCaseSchema>

export const JavascriptModuleSchema = z.object({ moduleName: StringSchema })

export type JavascriptModule = z.infer<typeof JavascriptModuleSchema>

export const JavascriptModuleArraySchema = z.array(JavascriptModuleSchema)

export type JavascriptModuleArray = z.infer<typeof JavascriptModuleArraySchema>

export const JavascriptModulesSchema = z.object({ value: JavascriptModuleArraySchema })

export type JavascriptModules = z.infer<typeof JavascriptModulesSchema>

export const StringToStringSchema = z.record(z.string(), StringSchema)

export type StringToString = z.infer<typeof StringToStringSchema>

export const Uint32Schema = z.int().min(0).max(4294967295)

export type Uint32 = z.infer<typeof Uint32Schema>

export const TcbVersionPolicySchema = z.object({
  boot_loader: Uint32Schema.exactOptional(),
  fmc: Uint32Schema.exactOptional(),
  hexstring: StringSchema.exactOptional(),
  microcode: Uint32Schema.exactOptional(),
  snp: Uint32Schema.exactOptional(),
  tee: Uint32Schema.exactOptional(),
})

export type TcbVersionPolicy = z.infer<typeof TcbVersionPolicySchema>

export const StringToTcbVersionPolicySchema = z.record(z.string(), TcbVersionPolicySchema)

export type StringToTcbVersionPolicy = z.infer<typeof StringToTcbVersionPolicySchema>

export const UVMEndorsementsDataSchema = z.object({ svn: StringSchema })

export type UVMEndorsementsData = z.infer<typeof UVMEndorsementsDataSchema>

export const StringToUVMEndorsementsDataSchema = z.record(z.string(), UVMEndorsementsDataSchema)

export type StringToUVMEndorsementsData = z.infer<typeof StringToUVMEndorsementsDataSchema>

export const StringToStringToUVMEndorsementsDataSchema = z.record(
  z.string(),
  StringToUVMEndorsementsDataSchema,
)

export type StringToStringToUVMEndorsementsData = z.infer<
  typeof StringToStringToUVMEndorsementsDataSchema
>

export const SnpJoinPolicySchema = z.object({
  hostData: StringToStringSchema,
  measurements: StringArraySchema,
  tcbVersions: StringToTcbVersionPolicySchema,
  uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
})

export type SnpJoinPolicy = z.infer<typeof SnpJoinPolicySchema>

export const VirtualJoinPolicySchema = z.object({
  hostData: StringArraySchema,
  measurements: StringArraySchema,
})

export type VirtualJoinPolicy = z.infer<typeof VirtualJoinPolicySchema>

export const JoinPolicySchema = z.object({
  sgx: BasicJoinPolicySchema,
  snp: SnpJoinPolicySchema,
  virtual: VirtualJoinPolicySchema,
})

export type JoinPolicy = z.infer<typeof JoinPolicySchema>

export const JwkSchema = z.object({
  constraint: JsonSchema,
  issuer: StringSchema,
  publicKey: StringSchema,
})

export type Jwk = z.infer<typeof JwkSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const JwtIssuerSchema = z.object({
  autoRefresh: BooleanSchema,
  caCertBundleName: StringSchema.exactOptional(),
})

export type JwtIssuer = z.infer<typeof JwtIssuerSchema>

export const StringToJwtIssuerSchema = z.record(z.string(), JwtIssuerSchema)

export type StringToJwtIssuer = z.infer<typeof StringToJwtIssuerSchema>

export const JwkArraySchema = z.array(JwkSchema)

export type JwkArray = z.infer<typeof JwkArraySchema>

export const StringToJwkArraySchema = z.record(z.string(), JwkArraySchema)

export type StringToJwkArray = z.infer<typeof StringToJwkArraySchema>

export const JwkInfoSchema = z.object({
  caCertBundles: StringToStringSchema,
  issuers: StringToJwtIssuerSchema,
  keys: StringToJwkArraySchema,
})

export type JwkInfo = z.infer<typeof JwkInfoSchema>

export const MemberRecoveryRoleSchema = z.enum(['NonParticipant', 'Participant', 'Owner'])

export type MemberRecoveryRole = z.infer<typeof MemberRecoveryRoleSchema>

export const MemberStatusSchema = z.enum(['Accepted', 'Active'])

export type MemberStatus = z.infer<typeof MemberStatusSchema>

export const MemberSchema = z.object({
  certificate: StringSchema.exactOptional(),
  memberData: JsonSchema,
  memberId: MemberIdSchema,
  publicEncryptionKey: StringSchema.exactOptional(),
  recoveryRole: MemberRecoveryRoleSchema,
  status: MemberStatusSchema,
})

export type Member = z.infer<typeof MemberSchema>

export const MemberIdArraySchema = z.array(MemberIdSchema)

export type MemberIdArray = z.infer<typeof MemberIdArraySchema>

export const MemberIdToFailureSchema = z.record(z.string(), FailureSchema)

export type MemberIdToFailure = z.infer<typeof MemberIdToFailureSchema>

export const MemberIdToBooleanSchema = z.record(z.string(), BooleanSchema)

export type MemberIdToBoolean = z.infer<typeof MemberIdToBooleanSchema>

export const MemberArraySchema = z.array(MemberSchema)

export type MemberArray = z.infer<typeof MemberArraySchema>

export const MembersSchema = z.object({ value: MemberArraySchema })

export type Members = z.infer<typeof MembersSchema>

export const NetworkInterfaceSchema = z.object({
  protocol: StringSchema.exactOptional(),
  publishedAddress: StringSchema,
})

export type NetworkInterface = z.infer<typeof NetworkInterfaceSchema>

export const NodeIdSchema = z
  .string()
  .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .max(3552)

export type NodeId = z.infer<typeof NodeIdSchema>

export const StringToNetworkInterfaceSchema = z.record(z.string(), NetworkInterfaceSchema)

export type StringToNetworkInterface = z.infer<typeof StringToNetworkInterfaceSchema>

export const NodeStatusSchema = z.enum(['Pending', 'Trusted', 'Retired'])

export type NodeStatus = z.infer<typeof NodeStatusSchema>

export const NodeSchema = z.object({
  certificate: StringSchema.exactOptional(),
  nodeData: JsonSchema,
  nodeId: NodeIdSchema,
  quoteInfo: JsonSchema,
  retiredCommitted: BooleanSchema,
  rpcInterfaces: StringToNetworkInterfaceSchema,
  status: NodeStatusSchema,
})

export type Node = z.infer<typeof NodeSchema>

export const NodeArraySchema = z.array(NodeSchema)

export type NodeArray = z.infer<typeof NodeArraySchema>

export const NodesSchema = z.object({ value: NodeArraySchema })

export type Nodes = z.infer<typeof NodesSchema>

export const Uint64Schema = z.int().min(0).max(18446744073709552000)

export type Uint64 = z.infer<typeof Uint64Schema>

export const ProposalStateSchema = z.enum([
  'Open',
  'Accepted',
  'Withdrawn',
  'Rejected',
  'Failed',
  'Dropped',
])

export type ProposalState = z.infer<typeof ProposalStateSchema>

export const ProposalSchema = z.object({
  ballotCount: Uint64Schema,
  ballotSubmitters: MemberIdArraySchema,
  failure: FailureSchema.exactOptional(),
  finalVotes: MemberIdToBooleanSchema.exactOptional(),
  proposalId: StringSchema,
  proposalState: ProposalStateSchema,
  proposerId: MemberIdSchema,
  voteFailures: MemberIdToFailureSchema.exactOptional(),
})

export type Proposal = z.infer<typeof ProposalSchema>

export const ProposalArraySchema = z.array(ProposalSchema)

export type ProposalArray = z.infer<typeof ProposalArraySchema>

export const ProposalListSchema = z.object({ value: ProposalArraySchema })

export type ProposalList = z.infer<typeof ProposalListSchema>

export const RecoveryResponseSchema = z.object({
  fullKeySubmitted: BooleanSchema,
  message: StringSchema,
  recoveryThreshold: Uint64Schema,
  submittedCount: Uint64Schema,
})

export type RecoveryResponse = z.infer<typeof RecoveryResponseSchema>

export const ServiceConfigurationSchema = z.object({
  maximumNodeCertificateValidityDays: Uint64Schema,
  maximumServiceCertificateValidityDays: Uint64Schema,
  recentCoseProposalsWindowSize: Uint64Schema,
  recoveryThreshold: Uint64Schema,
})

export type ServiceConfiguration = z.infer<typeof ServiceConfigurationSchema>

export const ServiceStatusSchema = z.enum([
  'Opening',
  'Open',
  'WaitingForRecoveryShares',
  'Recovering',
])

export type ServiceStatus = z.infer<typeof ServiceStatusSchema>

export const ServiceInfoSchema = z.object({
  certificate: StringSchema,
  configuration: ServiceConfigurationSchema.exactOptional(),
  creationTransactionId: TransactionIdSchema.exactOptional(),
  pqCertificate: StringSchema.exactOptional(),
  previousServiceCreationTransactionId: TransactionIdSchema.exactOptional(),
  recoveryCount: Uint64Schema,
  serviceData: JsonSchema,
  status: ServiceStatusSchema,
})

export type ServiceInfo = z.infer<typeof ServiceInfoSchema>

export const StateDigestSchema = z.object({ memberId: MemberIdSchema, stateDigest: StringSchema })

export type StateDigest = z.infer<typeof StateDigestSchema>

export const TransactionSchema = z.object({
  status: TxStatusSchema,
  transactionId: TransactionIdSchema,
})

export type Transaction = z.infer<typeof TransactionSchema>

export const UserIdSchema = z
  .string()
  .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .max(3552)

export type UserId = z.infer<typeof UserIdSchema>

export const UserSchema = z.object({
  certificate: StringSchema.exactOptional(),
  userData: JsonSchema,
  userId: UserIdSchema,
})

export type User = z.infer<typeof UserSchema>

export const UserArraySchema = z.array(UserSchema)

export type UserArray = z.infer<typeof UserArraySchema>

export const UsersSchema = z.object({ value: UserArraySchema })

export type Users = z.infer<typeof UsersSchema>

export const DefaultResponse = {
  content: { 'application/json': { schema: CCFErrorSchema } },
  description: 'An error occurred',
}

export const getGovApiHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: JsonSchema,
})

export const getGovCommitHandler = defineHandler({
  query: z.object({
    'api-version': z.string().default('latest').exactOptional(),
    view_history: z.stringbool().exactOptional(),
    view_history_since: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(18446744073709552000),
      )
      .exactOptional(),
  }),
  response: GetCommitOutSchema,
})

export const getGovMembersProposalsHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: ProposalListSchema,
})

export const getGovMembersProposalsProposalIdHandler = defineHandler({
  param: z.object({ proposalId: z.string().regex(/^[a-f0-9]{64}$/) }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: ProposalSchema,
})

export const getGovMembersProposalsProposalIdActionsHandler = defineHandler({
  param: z.object({ proposalId: z.string().regex(/^[a-f0-9]{64}$/) }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: JsonSchema,
})

export const getGovMembersProposalsProposalIdBallotsMemberIdHandler = defineHandler({
  param: z.object({
    proposalId: z.string().regex(/^[a-f0-9]{64}$/),
    memberId: z
      .string()
      .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
      .max(3552),
  }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
})

export const postGovMembersProposalsProposalIdBallotsMemberIdSubmitHandler = defineHandler({
  param: z.object({
    proposalId: z.string().regex(/^[a-f0-9]{64}$/),
    memberId: z
      .string()
      .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
      .max(3552),
  }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: ProposalSchema,
})

export const postGovMembersProposalsProposalIdWithdrawHandler = defineHandler({
  param: z.object({ proposalId: z.string().regex(/^[a-f0-9]{64}$/) }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: ProposalSchema,
})

export const postGovMembersProposalsCreateHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: ProposalSchema,
})

export const getGovMembersStateDigestsMemberIdHandler = defineHandler({
  param: z.object({
    memberId: z
      .string()
      .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
      .max(3552),
  }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: StateDigestSchema,
})

export const postGovMembersStateDigestsMemberIdAckHandler = defineHandler({
  param: z.object({
    memberId: z
      .string()
      .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
      .max(3552),
  }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
})

export const postGovMembersStateDigestsMemberIdUpdateHandler = defineHandler({
  param: z.object({
    memberId: z
      .string()
      .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
      .max(3552),
  }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: StateDigestSchema,
})

export const getGovReceiptHandler = defineHandler({
  query: z.object({
    'api-version': z.string().default('latest').exactOptional(),
    transaction_id: TransactionIdSchema,
  }),
  response: JsonSchema,
})

export const getGovReceiptCoseHandler = defineHandler({
  query: z.object({
    'api-version': z.string().default('latest').exactOptional(),
    transaction_id: TransactionIdSchema,
    identity_type: IdentityTypeSchema.exactOptional(),
  }),
})

export const getGovRecoveryEncryptedSharesMemberIdHandler = defineHandler({
  param: z.object({
    memberId: z
      .string()
      .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
      .max(3552),
  }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: EncryptedRecoveryShareSchema,
})

export const postGovRecoveryMembersMemberIdRecoverHandler = defineHandler({
  param: z.object({
    memberId: z
      .string()
      .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
      .max(3552),
  }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: RecoveryResponseSchema,
})

export const getGovServiceConstitutionHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
})

export const getGovServiceInfoHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: ServiceInfoSchema,
})

export const getGovServiceJavascriptAppHandler = defineHandler({
  query: z.object({
    'api-version': z.string().default('latest').exactOptional(),
    case: JavascriptAppCaseSchema.exactOptional(),
  }),
  response: JavascriptAppSchema,
})

export const getGovServiceJavascriptModulesHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: JavascriptModulesSchema,
})

export const getGovServiceJavascriptModulesModuleNameHandler = defineHandler({
  param: z.object({ moduleName: z.string() }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
})

export const getGovServiceJoinPolicyHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: JoinPolicySchema,
})

export const getGovServiceJwkHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: JwkInfoSchema,
})

export const getGovServiceMembersHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: MembersSchema,
})

export const getGovServiceMembersMemberIdHandler = defineHandler({
  param: z.object({
    memberId: z
      .string()
      .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
      .max(3552),
  }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: MemberSchema,
})

export const getGovServiceNodesHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: NodesSchema,
})

export const getGovServiceNodesNodeIdHandler = defineHandler({
  param: z.object({
    nodeId: z
      .string()
      .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
      .max(3552),
  }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: NodeSchema,
})

export const getGovServiceTransactionsCommitHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: TransactionSchema,
})

export const getGovServiceTransactionsTransactionIdHandler = defineHandler({
  param: z.object({ transactionId: z.string().regex(/^[0-9]+\.[0-9]+$/) }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: TransactionSchema,
})

export const getGovServiceUsersHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: UsersSchema,
})

export const getGovServiceUsersUserIdHandler = defineHandler({
  param: z.object({
    userId: z
      .string()
      .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
      .max(3552),
  }),
  query: z.object({ 'api-version': z.string().default('latest').exactOptional() }),
  response: UserSchema,
})

export const getGovTxHandler = defineHandler({
  query: z.object({
    'api-version': z.string().default('latest').exactOptional(),
    transaction_id: TransactionIdSchema,
  }),
  response: GetTxStatusOutSchema,
})
