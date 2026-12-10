import { type } from 'arktype'

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const StringArraySchema = type(StringSchema).array()

export type StringArraySchema = typeof StringArraySchema.infer

export const BasicJoinPolicySchema = type({ measurements: StringArraySchema })

export type BasicJoinPolicySchema = typeof BasicJoinPolicySchema.infer

export const CCFErrorSchema = type({
  'error?': type({
    'code?': type('string').describe(
      'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
    ),
    'message?': type('string').describe('Response error message'),
  }),
})

export type CCFErrorSchema = typeof CCFErrorSchema.infer

export const CoseSchema = type('File')

export type CoseSchema = typeof CoseSchema.infer

export const MemberIdSchema = type('string')
  .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters'))

export type MemberIdSchema = typeof MemberIdSchema.infer

export const EncryptedRecoveryShareSchema = type({
  encryptedShare: StringSchema,
  memberId: MemberIdSchema,
})

export type EncryptedRecoveryShareSchema = typeof EncryptedRecoveryShareSchema.infer

export const FailureSchema = type({ reason: StringSchema, 'trace?': StringSchema })

export type FailureSchema = typeof FailureSchema.infer

export const TransactionIdSchema = type('string').and(/^[0-9]+\.[0-9]+$/)

export type TransactionIdSchema = typeof TransactionIdSchema.infer

export const TransactionIdArraySchema = type(TransactionIdSchema).array()

export type TransactionIdArraySchema = typeof TransactionIdArraySchema.infer

export const GetCommitOutSchema = type({
  transaction_id: TransactionIdSchema,
  'view_history?': TransactionIdArraySchema,
})

export type GetCommitOutSchema = typeof GetCommitOutSchema.infer

export const TxStatusSchema = type("'Unknown' | 'Pending' | 'Committed' | 'Invalid'")

export type TxStatusSchema = typeof TxStatusSchema.infer

export const GetTxStatusOutSchema = type({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOutSchema = typeof GetTxStatusOutSchema.infer

export const IdentityTypeSchema = type("'CLASSICAL' | 'PQ'")

export type IdentityTypeSchema = typeof IdentityTypeSchema.infer

export const JavascriptSchema = type('string')

export type JavascriptSchema = typeof JavascriptSchema.infer

export const JsonSchema = type('unknown')

export type JsonSchema = typeof JsonSchema.infer

export const JavascriptAppSchema = type({ endpoints: JsonSchema })

export type JavascriptAppSchema = typeof JavascriptAppSchema.infer

export const JavascriptAppCaseSchema = type("'original'")

export type JavascriptAppCaseSchema = typeof JavascriptAppCaseSchema.infer

export const JavascriptModuleSchema = type({ moduleName: StringSchema })

export type JavascriptModuleSchema = typeof JavascriptModuleSchema.infer

export const JavascriptModuleArraySchema = type(JavascriptModuleSchema).array()

export type JavascriptModuleArraySchema = typeof JavascriptModuleArraySchema.infer

export const JavascriptModulesSchema = type({ value: JavascriptModuleArraySchema })

export type JavascriptModulesSchema = typeof JavascriptModulesSchema.infer

export const StringToStringSchema = type({ '[string]': StringSchema })

export type StringToStringSchema = typeof StringToStringSchema.infer

export const Uint32Schema = type('number.integer >= 0 & number.integer <= 4294967295')

export type Uint32Schema = typeof Uint32Schema.infer

export const TcbVersionPolicySchema = type({
  'boot_loader?': Uint32Schema,
  'fmc?': Uint32Schema,
  'hexstring?': StringSchema,
  'microcode?': Uint32Schema,
  'snp?': Uint32Schema,
  'tee?': Uint32Schema,
})

export type TcbVersionPolicySchema = typeof TcbVersionPolicySchema.infer

export const StringToTcbVersionPolicySchema = type({ '[string]': TcbVersionPolicySchema })

export type StringToTcbVersionPolicySchema = typeof StringToTcbVersionPolicySchema.infer

export const UVMEndorsementsDataSchema = type({ svn: StringSchema })

export type UVMEndorsementsDataSchema = typeof UVMEndorsementsDataSchema.infer

export const StringToUVMEndorsementsDataSchema = type({ '[string]': UVMEndorsementsDataSchema })

export type StringToUVMEndorsementsDataSchema = typeof StringToUVMEndorsementsDataSchema.infer

export const StringToStringToUVMEndorsementsDataSchema = type({
  '[string]': StringToUVMEndorsementsDataSchema,
})

export type StringToStringToUVMEndorsementsDataSchema =
  typeof StringToStringToUVMEndorsementsDataSchema.infer

export const SnpJoinPolicySchema = type({
  hostData: StringToStringSchema,
  measurements: StringArraySchema,
  tcbVersions: StringToTcbVersionPolicySchema,
  uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
})

export type SnpJoinPolicySchema = typeof SnpJoinPolicySchema.infer

export const VirtualJoinPolicySchema = type({
  hostData: StringArraySchema,
  measurements: StringArraySchema,
})

export type VirtualJoinPolicySchema = typeof VirtualJoinPolicySchema.infer

export const JoinPolicySchema = type({
  sgx: BasicJoinPolicySchema,
  snp: SnpJoinPolicySchema,
  virtual: VirtualJoinPolicySchema,
})

export type JoinPolicySchema = typeof JoinPolicySchema.infer

export const JwkSchema = type({
  constraint: JsonSchema,
  issuer: StringSchema,
  publicKey: StringSchema,
})

export type JwkSchema = typeof JwkSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const JwtIssuerSchema = type({
  autoRefresh: BooleanSchema,
  'caCertBundleName?': StringSchema,
})

export type JwtIssuerSchema = typeof JwtIssuerSchema.infer

export const StringToJwtIssuerSchema = type({ '[string]': JwtIssuerSchema })

export type StringToJwtIssuerSchema = typeof StringToJwtIssuerSchema.infer

export const JwkArraySchema = type(JwkSchema).array()

export type JwkArraySchema = typeof JwkArraySchema.infer

export const StringToJwkArraySchema = type({ '[string]': JwkArraySchema })

export type StringToJwkArraySchema = typeof StringToJwkArraySchema.infer

export const JwkInfoSchema = type({
  caCertBundles: StringToStringSchema,
  issuers: StringToJwtIssuerSchema,
  keys: StringToJwkArraySchema,
})

export type JwkInfoSchema = typeof JwkInfoSchema.infer

export const MemberRecoveryRoleSchema = type("'NonParticipant' | 'Participant' | 'Owner'")

export type MemberRecoveryRoleSchema = typeof MemberRecoveryRoleSchema.infer

export const MemberStatusSchema = type("'Accepted' | 'Active'")

export type MemberStatusSchema = typeof MemberStatusSchema.infer

export const MemberSchema = type({
  'certificate?': StringSchema,
  memberData: JsonSchema,
  memberId: MemberIdSchema,
  'publicEncryptionKey?': StringSchema,
  recoveryRole: MemberRecoveryRoleSchema,
  status: MemberStatusSchema,
})

export type MemberSchema = typeof MemberSchema.infer

export const MemberIdArraySchema = type(MemberIdSchema).array()

export type MemberIdArraySchema = typeof MemberIdArraySchema.infer

export const MemberIdToFailureSchema = type({ '[string]': FailureSchema })

export type MemberIdToFailureSchema = typeof MemberIdToFailureSchema.infer

export const MemberIdToBooleanSchema = type({ '[string]': BooleanSchema })

export type MemberIdToBooleanSchema = typeof MemberIdToBooleanSchema.infer

export const MemberArraySchema = type(MemberSchema).array()

export type MemberArraySchema = typeof MemberArraySchema.infer

export const MembersSchema = type({ value: MemberArraySchema })

export type MembersSchema = typeof MembersSchema.infer

export const NetworkInterfaceSchema = type({
  'protocol?': StringSchema,
  publishedAddress: StringSchema,
})

export type NetworkInterfaceSchema = typeof NetworkInterfaceSchema.infer

export const NodeIdSchema = type('string')
  .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters'))

export type NodeIdSchema = typeof NodeIdSchema.infer

export const StringToNetworkInterfaceSchema = type({ '[string]': NetworkInterfaceSchema })

export type StringToNetworkInterfaceSchema = typeof StringToNetworkInterfaceSchema.infer

export const NodeStatusSchema = type("'Pending' | 'Trusted' | 'Retired'")

export type NodeStatusSchema = typeof NodeStatusSchema.infer

export const NodeSchema = type({
  'certificate?': StringSchema,
  nodeData: JsonSchema,
  nodeId: NodeIdSchema,
  quoteInfo: JsonSchema,
  retiredCommitted: BooleanSchema,
  rpcInterfaces: StringToNetworkInterfaceSchema,
  status: NodeStatusSchema,
})

export type NodeSchema = typeof NodeSchema.infer

export const NodeArraySchema = type(NodeSchema).array()

export type NodeArraySchema = typeof NodeArraySchema.infer

export const NodesSchema = type({ value: NodeArraySchema })

export type NodesSchema = typeof NodesSchema.infer

export const Uint64Schema = type('number.integer >= 0 & number.integer <= 18446744073709552000')

export type Uint64Schema = typeof Uint64Schema.infer

export const ProposalStateSchema = type(
  "'Open' | 'Accepted' | 'Withdrawn' | 'Rejected' | 'Failed' | 'Dropped'",
)

export type ProposalStateSchema = typeof ProposalStateSchema.infer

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

export type ProposalSchema = typeof ProposalSchema.infer

export const ProposalArraySchema = type(ProposalSchema).array()

export type ProposalArraySchema = typeof ProposalArraySchema.infer

export const ProposalListSchema = type({ value: ProposalArraySchema })

export type ProposalListSchema = typeof ProposalListSchema.infer

export const RecoveryResponseSchema = type({
  fullKeySubmitted: BooleanSchema,
  message: StringSchema,
  recoveryThreshold: Uint64Schema,
  submittedCount: Uint64Schema,
})

export type RecoveryResponseSchema = typeof RecoveryResponseSchema.infer

export const ServiceConfigurationSchema = type({
  maximumNodeCertificateValidityDays: Uint64Schema,
  maximumServiceCertificateValidityDays: Uint64Schema,
  recentCoseProposalsWindowSize: Uint64Schema,
  recoveryThreshold: Uint64Schema,
})

export type ServiceConfigurationSchema = typeof ServiceConfigurationSchema.infer

export const ServiceStatusSchema = type(
  "'Opening' | 'Open' | 'WaitingForRecoveryShares' | 'Recovering'",
)

export type ServiceStatusSchema = typeof ServiceStatusSchema.infer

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

export type ServiceInfoSchema = typeof ServiceInfoSchema.infer

export const StateDigestSchema = type({ memberId: MemberIdSchema, stateDigest: StringSchema })

export type StateDigestSchema = typeof StateDigestSchema.infer

export const TransactionSchema = type({
  status: TxStatusSchema,
  transactionId: TransactionIdSchema,
})

export type TransactionSchema = typeof TransactionSchema.infer

export const UserIdSchema = type('string')
  .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters'))

export type UserIdSchema = typeof UserIdSchema.infer

export const UserSchema = type({
  'certificate?': StringSchema,
  userData: JsonSchema,
  userId: UserIdSchema,
})

export type UserSchema = typeof UserSchema.infer

export const UserArraySchema = type(UserSchema).array()

export type UserArraySchema = typeof UserArraySchema.infer

export const UsersSchema = type({ value: UserArraySchema })

export type UsersSchema = typeof UsersSchema.infer
