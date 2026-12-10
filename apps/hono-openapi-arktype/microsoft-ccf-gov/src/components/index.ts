import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const StringSchema = type('string').configure({ ref: 'string' })

export type String = typeof StringSchema.infer

export const StringArraySchema = type(StringSchema).array().configure({ ref: 'string_array' })

export type StringArray = typeof StringArraySchema.infer

export const BasicJoinPolicySchema = type({ measurements: StringArraySchema }).configure({
  ref: 'BasicJoinPolicy',
})

export type BasicJoinPolicy = typeof BasicJoinPolicySchema.infer

export const CCFErrorSchema = type({
  'error?': type({
    'code?': type('string').describe(
      'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
    ),
    'message?': type('string').describe('Response error message'),
  }),
}).configure({ ref: 'CCFError' })

export type CCFError = typeof CCFErrorSchema.infer

export const CoseSchema = type('File').configure({ ref: 'Cose' })

export type Cose = typeof CoseSchema.infer

export const MemberIdSchema = type('string')
  .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters'))
  .configure({ ref: 'MemberId' })

export type MemberId = typeof MemberIdSchema.infer

export const EncryptedRecoveryShareSchema = type({
  encryptedShare: StringSchema,
  memberId: MemberIdSchema,
}).configure({ ref: 'EncryptedRecoveryShare' })

export type EncryptedRecoveryShare = typeof EncryptedRecoveryShareSchema.infer

export const FailureSchema = type({ reason: StringSchema, 'trace?': StringSchema }).configure({
  ref: 'Failure',
})

export type Failure = typeof FailureSchema.infer

export const TransactionIdSchema = type('string')
  .and(/^[0-9]+\.[0-9]+$/)
  .configure({ ref: 'TransactionId' })

export type TransactionId = typeof TransactionIdSchema.infer

export const TransactionIdArraySchema = type(TransactionIdSchema)
  .array()
  .configure({ ref: 'TransactionId_array' })

export type TransactionIdArray = typeof TransactionIdArraySchema.infer

export const GetCommitOutSchema = type({
  transaction_id: TransactionIdSchema,
  'view_history?': TransactionIdArraySchema,
}).configure({ ref: 'GetCommit__Out' })

export type GetCommitOut = typeof GetCommitOutSchema.infer

export const TxStatusSchema = type("'Unknown' | 'Pending' | 'Committed' | 'Invalid'").configure({
  ref: 'TxStatus',
})

export type TxStatus = typeof TxStatusSchema.infer

export const GetTxStatusOutSchema = type({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
}).configure({ ref: 'GetTxStatus__Out' })

export type GetTxStatusOut = typeof GetTxStatusOutSchema.infer

export const IdentityTypeSchema = type("'CLASSICAL' | 'PQ'").configure({ ref: 'IdentityType' })

export type IdentityType = typeof IdentityTypeSchema.infer

export const JavascriptSchema = type('string').configure({ ref: 'Javascript' })

export type Javascript = typeof JavascriptSchema.infer

export const JsonSchema = type('unknown').configure({ ref: 'json' })

export type Json = typeof JsonSchema.infer

export const JavascriptAppSchema = type({ endpoints: JsonSchema }).configure({
  ref: 'JavascriptApp',
})

export type JavascriptApp = typeof JavascriptAppSchema.infer

export const JavascriptAppCaseSchema = type("'original'").configure({ ref: 'JavascriptAppCase' })

export type JavascriptAppCase = typeof JavascriptAppCaseSchema.infer

export const JavascriptModuleSchema = type({ moduleName: StringSchema }).configure({
  ref: 'JavascriptModule',
})

export type JavascriptModule = typeof JavascriptModuleSchema.infer

export const JavascriptModuleArraySchema = type(JavascriptModuleSchema)
  .array()
  .configure({ ref: 'JavascriptModule_array' })

export type JavascriptModuleArray = typeof JavascriptModuleArraySchema.infer

export const JavascriptModulesSchema = type({ value: JavascriptModuleArraySchema }).configure({
  ref: 'JavascriptModules',
})

export type JavascriptModules = typeof JavascriptModulesSchema.infer

export const StringToStringSchema = type({ '[string]': StringSchema }).configure({
  ref: 'string_to_string',
})

export type StringToString = typeof StringToStringSchema.infer

export const Uint32Schema = type('number.integer >= 0 & number.integer <= 4294967295').configure({
  ref: 'uint32',
})

export type Uint32 = typeof Uint32Schema.infer

export const TcbVersionPolicySchema = type({
  'boot_loader?': Uint32Schema,
  'fmc?': Uint32Schema,
  'hexstring?': StringSchema,
  'microcode?': Uint32Schema,
  'snp?': Uint32Schema,
  'tee?': Uint32Schema,
}).configure({ ref: 'TcbVersionPolicy' })

export type TcbVersionPolicy = typeof TcbVersionPolicySchema.infer

export const StringToTcbVersionPolicySchema = type({
  '[string]': TcbVersionPolicySchema,
}).configure({ ref: 'string_to_TcbVersionPolicy' })

export type StringToTcbVersionPolicy = typeof StringToTcbVersionPolicySchema.infer

export const UVMEndorsementsDataSchema = type({ svn: StringSchema }).configure({
  ref: 'UVMEndorsementsData',
})

export type UVMEndorsementsData = typeof UVMEndorsementsDataSchema.infer

export const StringToUVMEndorsementsDataSchema = type({
  '[string]': UVMEndorsementsDataSchema,
}).configure({ ref: 'string_to_UVMEndorsementsData' })

export type StringToUVMEndorsementsData = typeof StringToUVMEndorsementsDataSchema.infer

export const StringToStringToUVMEndorsementsDataSchema = type({
  '[string]': StringToUVMEndorsementsDataSchema,
}).configure({ ref: 'string_to_string_to_UVMEndorsementsData' })

export type StringToStringToUVMEndorsementsData =
  typeof StringToStringToUVMEndorsementsDataSchema.infer

export const SnpJoinPolicySchema = type({
  hostData: StringToStringSchema,
  measurements: StringArraySchema,
  tcbVersions: StringToTcbVersionPolicySchema,
  uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
}).configure({ ref: 'SnpJoinPolicy' })

export type SnpJoinPolicy = typeof SnpJoinPolicySchema.infer

export const VirtualJoinPolicySchema = type({
  hostData: StringArraySchema,
  measurements: StringArraySchema,
}).configure({ ref: 'VirtualJoinPolicy' })

export type VirtualJoinPolicy = typeof VirtualJoinPolicySchema.infer

export const JoinPolicySchema = type({
  sgx: BasicJoinPolicySchema,
  snp: SnpJoinPolicySchema,
  virtual: VirtualJoinPolicySchema,
}).configure({ ref: 'JoinPolicy' })

export type JoinPolicy = typeof JoinPolicySchema.infer

export const JwkSchema = type({
  constraint: JsonSchema,
  issuer: StringSchema,
  publicKey: StringSchema,
}).configure({ ref: 'Jwk' })

export type Jwk = typeof JwkSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'boolean' })

export type Boolean = typeof BooleanSchema.infer

export const JwtIssuerSchema = type({
  autoRefresh: BooleanSchema,
  'caCertBundleName?': StringSchema,
}).configure({ ref: 'JwtIssuer' })

export type JwtIssuer = typeof JwtIssuerSchema.infer

export const StringToJwtIssuerSchema = type({ '[string]': JwtIssuerSchema }).configure({
  ref: 'string_to_JwtIssuer',
})

export type StringToJwtIssuer = typeof StringToJwtIssuerSchema.infer

export const JwkArraySchema = type(JwkSchema).array().configure({ ref: 'Jwk_array' })

export type JwkArray = typeof JwkArraySchema.infer

export const StringToJwkArraySchema = type({ '[string]': JwkArraySchema }).configure({
  ref: 'string_to_Jwk_array',
})

export type StringToJwkArray = typeof StringToJwkArraySchema.infer

export const JwkInfoSchema = type({
  caCertBundles: StringToStringSchema,
  issuers: StringToJwtIssuerSchema,
  keys: StringToJwkArraySchema,
}).configure({ ref: 'JwkInfo' })

export type JwkInfo = typeof JwkInfoSchema.infer

export const MemberRecoveryRoleSchema = type(
  "'NonParticipant' | 'Participant' | 'Owner'",
).configure({ ref: 'MemberRecoveryRole' })

export type MemberRecoveryRole = typeof MemberRecoveryRoleSchema.infer

export const MemberStatusSchema = type("'Accepted' | 'Active'").configure({ ref: 'MemberStatus' })

export type MemberStatus = typeof MemberStatusSchema.infer

export const MemberSchema = type({
  'certificate?': StringSchema,
  memberData: JsonSchema,
  memberId: MemberIdSchema,
  'publicEncryptionKey?': StringSchema,
  recoveryRole: MemberRecoveryRoleSchema,
  status: MemberStatusSchema,
}).configure({ ref: 'Member' })

export type Member = typeof MemberSchema.infer

export const MemberIdArraySchema = type(MemberIdSchema).array().configure({ ref: 'MemberId_array' })

export type MemberIdArray = typeof MemberIdArraySchema.infer

export const MemberIdToFailureSchema = type({ '[string]': FailureSchema }).configure({
  ref: 'MemberId_to_Failure',
})

export type MemberIdToFailure = typeof MemberIdToFailureSchema.infer

export const MemberIdToBooleanSchema = type({ '[string]': BooleanSchema }).configure({
  ref: 'MemberId_to_boolean',
})

export type MemberIdToBoolean = typeof MemberIdToBooleanSchema.infer

export const MemberArraySchema = type(MemberSchema).array().configure({ ref: 'Member_array' })

export type MemberArray = typeof MemberArraySchema.infer

export const MembersSchema = type({ value: MemberArraySchema }).configure({ ref: 'Members' })

export type Members = typeof MembersSchema.infer

export const NetworkInterfaceSchema = type({
  'protocol?': StringSchema,
  publishedAddress: StringSchema,
}).configure({ ref: 'NetworkInterface' })

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const NodeIdSchema = type('string')
  .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters'))
  .configure({ ref: 'NodeId' })

export type NodeId = typeof NodeIdSchema.infer

export const StringToNetworkInterfaceSchema = type({
  '[string]': NetworkInterfaceSchema,
}).configure({ ref: 'string_to_NetworkInterface' })

export type StringToNetworkInterface = typeof StringToNetworkInterfaceSchema.infer

export const NodeStatusSchema = type("'Pending' | 'Trusted' | 'Retired'").configure({
  ref: 'NodeStatus',
})

export type NodeStatus = typeof NodeStatusSchema.infer

export const NodeSchema = type({
  'certificate?': StringSchema,
  nodeData: JsonSchema,
  nodeId: NodeIdSchema,
  quoteInfo: JsonSchema,
  retiredCommitted: BooleanSchema,
  rpcInterfaces: StringToNetworkInterfaceSchema,
  status: NodeStatusSchema,
}).configure({ ref: 'Node' })

export type Node = typeof NodeSchema.infer

export const NodeArraySchema = type(NodeSchema).array().configure({ ref: 'Node_array' })

export type NodeArray = typeof NodeArraySchema.infer

export const NodesSchema = type({ value: NodeArraySchema }).configure({ ref: 'Nodes' })

export type Nodes = typeof NodesSchema.infer

export const Uint64Schema = type(
  'number.integer >= 0 & number.integer <= 18446744073709552000',
).configure({ ref: 'uint64' })

export type Uint64 = typeof Uint64Schema.infer

export const ProposalStateSchema = type(
  "'Open' | 'Accepted' | 'Withdrawn' | 'Rejected' | 'Failed' | 'Dropped'",
).configure({ ref: 'ProposalState' })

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
}).configure({ ref: 'Proposal' })

export type Proposal = typeof ProposalSchema.infer

export const ProposalArraySchema = type(ProposalSchema).array().configure({ ref: 'Proposal_array' })

export type ProposalArray = typeof ProposalArraySchema.infer

export const ProposalListSchema = type({ value: ProposalArraySchema }).configure({
  ref: 'ProposalList',
})

export type ProposalList = typeof ProposalListSchema.infer

export const RecoveryResponseSchema = type({
  fullKeySubmitted: BooleanSchema,
  message: StringSchema,
  recoveryThreshold: Uint64Schema,
  submittedCount: Uint64Schema,
}).configure({ ref: 'RecoveryResponse' })

export type RecoveryResponse = typeof RecoveryResponseSchema.infer

export const ServiceConfigurationSchema = type({
  maximumNodeCertificateValidityDays: Uint64Schema,
  maximumServiceCertificateValidityDays: Uint64Schema,
  recentCoseProposalsWindowSize: Uint64Schema,
  recoveryThreshold: Uint64Schema,
}).configure({ ref: 'ServiceConfiguration' })

export type ServiceConfiguration = typeof ServiceConfigurationSchema.infer

export const ServiceStatusSchema = type(
  "'Opening' | 'Open' | 'WaitingForRecoveryShares' | 'Recovering'",
).configure({ ref: 'ServiceStatus' })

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
}).configure({ ref: 'ServiceInfo' })

export type ServiceInfo = typeof ServiceInfoSchema.infer

export const StateDigestSchema = type({
  memberId: MemberIdSchema,
  stateDigest: StringSchema,
}).configure({ ref: 'StateDigest' })

export type StateDigest = typeof StateDigestSchema.infer

export const TransactionSchema = type({
  status: TxStatusSchema,
  transactionId: TransactionIdSchema,
}).configure({ ref: 'Transaction' })

export type Transaction = typeof TransactionSchema.infer

export const UserIdSchema = type('string')
  .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters'))
  .configure({ ref: 'UserId' })

export type UserId = typeof UserIdSchema.infer

export const UserSchema = type({
  'certificate?': StringSchema,
  userData: JsonSchema,
  userId: UserIdSchema,
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const UserArraySchema = type(UserSchema).array().configure({ ref: 'User_array' })

export type UserArray = typeof UserArraySchema.infer

export const UsersSchema = type({ value: UserArraySchema }).configure({ ref: 'Users' })

export type Users = typeof UsersSchema.infer

export const DefaultResponse = {
  content: { 'application/json': { schema: resolver(CCFErrorSchema) } },
  description: 'An error occurred',
}
