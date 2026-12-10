import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const StringSchema = Schema.String.annotate({ identifier: 'string' })

export type String = Schema.Schema.Type<typeof StringSchema>

export const StringArraySchema = Schema.Array(StringSchema).annotate({ identifier: 'string_array' })

export type StringArray = Schema.Schema.Type<typeof StringArraySchema>

export const BasicJoinPolicySchema = Schema.Struct({ measurements: StringArraySchema }).annotate({
  identifier: 'BasicJoinPolicy',
})

export type BasicJoinPolicy = Schema.Schema.Type<typeof BasicJoinPolicySchema>

export const CCFErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ description: 'Response error message' }),
      ),
    }),
  ),
}).annotate({ identifier: 'CCFError' })

export type CCFError = Schema.Schema.Type<typeof CCFErrorSchema>

export const CoseSchema = Schema.instanceOf(File).annotate({ identifier: 'Cose' })

export type Cose = Schema.Schema.Type<typeof CoseSchema>

export const MemberIdSchema = Schema.String.check(
  Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  Schema.makeFilter((input) => [...input].length <= 3552, {
    expected: 'a string of at most 3552 characters',
  }),
).annotate({ identifier: 'MemberId' })

export type MemberId = Schema.Schema.Type<typeof MemberIdSchema>

export const EncryptedRecoveryShareSchema = Schema.Struct({
  encryptedShare: StringSchema,
  memberId: MemberIdSchema,
}).annotate({ identifier: 'EncryptedRecoveryShare' })

export type EncryptedRecoveryShare = Schema.Schema.Type<typeof EncryptedRecoveryShareSchema>

export const FailureSchema = Schema.Struct({
  reason: StringSchema,
  trace: Schema.optionalKey(StringSchema),
}).annotate({ identifier: 'Failure' })

export type Failure = Schema.Schema.Type<typeof FailureSchema>

export const TransactionIdSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]+\.[0-9]+$/),
).annotate({ identifier: 'TransactionId' })

export type TransactionId = Schema.Schema.Type<typeof TransactionIdSchema>

export const TransactionIdArraySchema = Schema.Array(TransactionIdSchema).annotate({
  identifier: 'TransactionId_array',
})

export type TransactionIdArray = Schema.Schema.Type<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = Schema.Struct({
  transaction_id: TransactionIdSchema,
  view_history: Schema.optionalKey(TransactionIdArraySchema),
}).annotate({ identifier: 'GetCommit__Out' })

export type GetCommitOut = Schema.Schema.Type<typeof GetCommitOutSchema>

export const TxStatusSchema = Schema.Literals([
  'Unknown',
  'Pending',
  'Committed',
  'Invalid',
]).annotate({ identifier: 'TxStatus' })

export type TxStatus = Schema.Schema.Type<typeof TxStatusSchema>

export const GetTxStatusOutSchema = Schema.Struct({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
}).annotate({ identifier: 'GetTxStatus__Out' })

export type GetTxStatusOut = Schema.Schema.Type<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = Schema.Literals(['CLASSICAL', 'PQ']).annotate({
  identifier: 'IdentityType',
})

export type IdentityType = Schema.Schema.Type<typeof IdentityTypeSchema>

export const JavascriptSchema = Schema.String.annotate({ identifier: 'Javascript' })

export type Javascript = Schema.Schema.Type<typeof JavascriptSchema>

export const JsonSchema = Schema.Unknown.annotate({ identifier: 'json' })

export type Json = Schema.Schema.Type<typeof JsonSchema>

export const JavascriptAppSchema = Schema.Struct({ endpoints: JsonSchema }).annotate({
  identifier: 'JavascriptApp',
})

export type JavascriptApp = Schema.Schema.Type<typeof JavascriptAppSchema>

export const JavascriptAppCaseSchema = Schema.Literal('original').annotate({
  identifier: 'JavascriptAppCase',
})

export type JavascriptAppCase = Schema.Schema.Type<typeof JavascriptAppCaseSchema>

export const JavascriptModuleSchema = Schema.Struct({ moduleName: StringSchema }).annotate({
  identifier: 'JavascriptModule',
})

export type JavascriptModule = Schema.Schema.Type<typeof JavascriptModuleSchema>

export const JavascriptModuleArraySchema = Schema.Array(JavascriptModuleSchema).annotate({
  identifier: 'JavascriptModule_array',
})

export type JavascriptModuleArray = Schema.Schema.Type<typeof JavascriptModuleArraySchema>

export const JavascriptModulesSchema = Schema.Struct({
  value: JavascriptModuleArraySchema,
}).annotate({ identifier: 'JavascriptModules' })

export type JavascriptModules = Schema.Schema.Type<typeof JavascriptModulesSchema>

export const StringToStringSchema = Schema.Record(Schema.String, StringSchema).annotate({
  identifier: 'string_to_string',
})

export type StringToString = Schema.Schema.Type<typeof StringToStringSchema>

export const Uint32Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(4294967295),
).annotate({ identifier: 'uint32' })

export type Uint32 = Schema.Schema.Type<typeof Uint32Schema>

export const TcbVersionPolicySchema = Schema.Struct({
  boot_loader: Schema.optionalKey(Uint32Schema),
  fmc: Schema.optionalKey(Uint32Schema),
  hexstring: Schema.optionalKey(StringSchema),
  microcode: Schema.optionalKey(Uint32Schema),
  snp: Schema.optionalKey(Uint32Schema),
  tee: Schema.optionalKey(Uint32Schema),
}).annotate({ identifier: 'TcbVersionPolicy' })

export type TcbVersionPolicy = Schema.Schema.Type<typeof TcbVersionPolicySchema>

export const StringToTcbVersionPolicySchema = Schema.Record(
  Schema.String,
  TcbVersionPolicySchema,
).annotate({ identifier: 'string_to_TcbVersionPolicy' })

export type StringToTcbVersionPolicy = Schema.Schema.Type<typeof StringToTcbVersionPolicySchema>

export const UVMEndorsementsDataSchema = Schema.Struct({ svn: StringSchema }).annotate({
  identifier: 'UVMEndorsementsData',
})

export type UVMEndorsementsData = Schema.Schema.Type<typeof UVMEndorsementsDataSchema>

export const StringToUVMEndorsementsDataSchema = Schema.Record(
  Schema.String,
  UVMEndorsementsDataSchema,
).annotate({ identifier: 'string_to_UVMEndorsementsData' })

export type StringToUVMEndorsementsData = Schema.Schema.Type<
  typeof StringToUVMEndorsementsDataSchema
>

export const StringToStringToUVMEndorsementsDataSchema = Schema.Record(
  Schema.String,
  StringToUVMEndorsementsDataSchema,
).annotate({ identifier: 'string_to_string_to_UVMEndorsementsData' })

export type StringToStringToUVMEndorsementsData = Schema.Schema.Type<
  typeof StringToStringToUVMEndorsementsDataSchema
>

export const SnpJoinPolicySchema = Schema.Struct({
  hostData: StringToStringSchema,
  measurements: StringArraySchema,
  tcbVersions: StringToTcbVersionPolicySchema,
  uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
}).annotate({ identifier: 'SnpJoinPolicy' })

export type SnpJoinPolicy = Schema.Schema.Type<typeof SnpJoinPolicySchema>

export const VirtualJoinPolicySchema = Schema.Struct({
  hostData: StringArraySchema,
  measurements: StringArraySchema,
}).annotate({ identifier: 'VirtualJoinPolicy' })

export type VirtualJoinPolicy = Schema.Schema.Type<typeof VirtualJoinPolicySchema>

export const JoinPolicySchema = Schema.Struct({
  sgx: BasicJoinPolicySchema,
  snp: SnpJoinPolicySchema,
  virtual: VirtualJoinPolicySchema,
}).annotate({ identifier: 'JoinPolicy' })

export type JoinPolicy = Schema.Schema.Type<typeof JoinPolicySchema>

export const JwkSchema = Schema.Struct({
  constraint: JsonSchema,
  issuer: StringSchema,
  publicKey: StringSchema,
}).annotate({ identifier: 'Jwk' })

export type Jwk = Schema.Schema.Type<typeof JwkSchema>

export const BooleanSchema = Schema.Boolean.annotate({ identifier: 'boolean' })

export type Boolean = Schema.Schema.Type<typeof BooleanSchema>

export const JwtIssuerSchema = Schema.Struct({
  autoRefresh: BooleanSchema,
  caCertBundleName: Schema.optionalKey(StringSchema),
}).annotate({ identifier: 'JwtIssuer' })

export type JwtIssuer = Schema.Schema.Type<typeof JwtIssuerSchema>

export const StringToJwtIssuerSchema = Schema.Record(Schema.String, JwtIssuerSchema).annotate({
  identifier: 'string_to_JwtIssuer',
})

export type StringToJwtIssuer = Schema.Schema.Type<typeof StringToJwtIssuerSchema>

export const JwkArraySchema = Schema.Array(JwkSchema).annotate({ identifier: 'Jwk_array' })

export type JwkArray = Schema.Schema.Type<typeof JwkArraySchema>

export const StringToJwkArraySchema = Schema.Record(Schema.String, JwkArraySchema).annotate({
  identifier: 'string_to_Jwk_array',
})

export type StringToJwkArray = Schema.Schema.Type<typeof StringToJwkArraySchema>

export const JwkInfoSchema = Schema.Struct({
  caCertBundles: StringToStringSchema,
  issuers: StringToJwtIssuerSchema,
  keys: StringToJwkArraySchema,
}).annotate({ identifier: 'JwkInfo' })

export type JwkInfo = Schema.Schema.Type<typeof JwkInfoSchema>

export const MemberRecoveryRoleSchema = Schema.Literals([
  'NonParticipant',
  'Participant',
  'Owner',
]).annotate({ identifier: 'MemberRecoveryRole' })

export type MemberRecoveryRole = Schema.Schema.Type<typeof MemberRecoveryRoleSchema>

export const MemberStatusSchema = Schema.Literals(['Accepted', 'Active']).annotate({
  identifier: 'MemberStatus',
})

export type MemberStatus = Schema.Schema.Type<typeof MemberStatusSchema>

export const MemberSchema = Schema.Struct({
  certificate: Schema.optionalKey(StringSchema),
  memberData: JsonSchema,
  memberId: MemberIdSchema,
  publicEncryptionKey: Schema.optionalKey(StringSchema),
  recoveryRole: MemberRecoveryRoleSchema,
  status: MemberStatusSchema,
}).annotate({ identifier: 'Member' })

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const MemberIdArraySchema = Schema.Array(MemberIdSchema).annotate({
  identifier: 'MemberId_array',
})

export type MemberIdArray = Schema.Schema.Type<typeof MemberIdArraySchema>

export const MemberIdToFailureSchema = Schema.Record(Schema.String, FailureSchema).annotate({
  identifier: 'MemberId_to_Failure',
})

export type MemberIdToFailure = Schema.Schema.Type<typeof MemberIdToFailureSchema>

export const MemberIdToBooleanSchema = Schema.Record(Schema.String, BooleanSchema).annotate({
  identifier: 'MemberId_to_boolean',
})

export type MemberIdToBoolean = Schema.Schema.Type<typeof MemberIdToBooleanSchema>

export const MemberArraySchema = Schema.Array(MemberSchema).annotate({ identifier: 'Member_array' })

export type MemberArray = Schema.Schema.Type<typeof MemberArraySchema>

export const MembersSchema = Schema.Struct({ value: MemberArraySchema }).annotate({
  identifier: 'Members',
})

export type Members = Schema.Schema.Type<typeof MembersSchema>

export const NetworkInterfaceSchema = Schema.Struct({
  protocol: Schema.optionalKey(StringSchema),
  publishedAddress: StringSchema,
}).annotate({ identifier: 'NetworkInterface' })

export type NetworkInterface = Schema.Schema.Type<typeof NetworkInterfaceSchema>

export const NodeIdSchema = Schema.String.check(
  Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  Schema.makeFilter((input) => [...input].length <= 3552, {
    expected: 'a string of at most 3552 characters',
  }),
).annotate({ identifier: 'NodeId' })

export type NodeId = Schema.Schema.Type<typeof NodeIdSchema>

export const StringToNetworkInterfaceSchema = Schema.Record(
  Schema.String,
  NetworkInterfaceSchema,
).annotate({ identifier: 'string_to_NetworkInterface' })

export type StringToNetworkInterface = Schema.Schema.Type<typeof StringToNetworkInterfaceSchema>

export const NodeStatusSchema = Schema.Literals(['Pending', 'Trusted', 'Retired']).annotate({
  identifier: 'NodeStatus',
})

export type NodeStatus = Schema.Schema.Type<typeof NodeStatusSchema>

export const NodeSchema = Schema.Struct({
  certificate: Schema.optionalKey(StringSchema),
  nodeData: JsonSchema,
  nodeId: NodeIdSchema,
  quoteInfo: JsonSchema,
  retiredCommitted: BooleanSchema,
  rpcInterfaces: StringToNetworkInterfaceSchema,
  status: NodeStatusSchema,
}).annotate({ identifier: 'Node' })

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const NodeArraySchema = Schema.Array(NodeSchema).annotate({ identifier: 'Node_array' })

export type NodeArray = Schema.Schema.Type<typeof NodeArraySchema>

export const NodesSchema = Schema.Struct({ value: NodeArraySchema }).annotate({
  identifier: 'Nodes',
})

export type Nodes = Schema.Schema.Type<typeof NodesSchema>

export const Uint64Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(18446744073709552000),
).annotate({ identifier: 'uint64' })

export type Uint64 = Schema.Schema.Type<typeof Uint64Schema>

export const ProposalStateSchema = Schema.Literals([
  'Open',
  'Accepted',
  'Withdrawn',
  'Rejected',
  'Failed',
  'Dropped',
]).annotate({ identifier: 'ProposalState' })

export type ProposalState = Schema.Schema.Type<typeof ProposalStateSchema>

export const ProposalSchema = Schema.Struct({
  ballotCount: Uint64Schema,
  ballotSubmitters: MemberIdArraySchema,
  failure: Schema.optionalKey(FailureSchema),
  finalVotes: Schema.optionalKey(MemberIdToBooleanSchema),
  proposalId: StringSchema,
  proposalState: ProposalStateSchema,
  proposerId: MemberIdSchema,
  voteFailures: Schema.optionalKey(MemberIdToFailureSchema),
}).annotate({ identifier: 'Proposal' })

export type Proposal = Schema.Schema.Type<typeof ProposalSchema>

export const ProposalArraySchema = Schema.Array(ProposalSchema).annotate({
  identifier: 'Proposal_array',
})

export type ProposalArray = Schema.Schema.Type<typeof ProposalArraySchema>

export const ProposalListSchema = Schema.Struct({ value: ProposalArraySchema }).annotate({
  identifier: 'ProposalList',
})

export type ProposalList = Schema.Schema.Type<typeof ProposalListSchema>

export const RecoveryResponseSchema = Schema.Struct({
  fullKeySubmitted: BooleanSchema,
  message: StringSchema,
  recoveryThreshold: Uint64Schema,
  submittedCount: Uint64Schema,
}).annotate({ identifier: 'RecoveryResponse' })

export type RecoveryResponse = Schema.Schema.Type<typeof RecoveryResponseSchema>

export const ServiceConfigurationSchema = Schema.Struct({
  maximumNodeCertificateValidityDays: Uint64Schema,
  maximumServiceCertificateValidityDays: Uint64Schema,
  recentCoseProposalsWindowSize: Uint64Schema,
  recoveryThreshold: Uint64Schema,
}).annotate({ identifier: 'ServiceConfiguration' })

export type ServiceConfiguration = Schema.Schema.Type<typeof ServiceConfigurationSchema>

export const ServiceStatusSchema = Schema.Literals([
  'Opening',
  'Open',
  'WaitingForRecoveryShares',
  'Recovering',
]).annotate({ identifier: 'ServiceStatus' })

export type ServiceStatus = Schema.Schema.Type<typeof ServiceStatusSchema>

export const ServiceInfoSchema = Schema.Struct({
  certificate: StringSchema,
  configuration: Schema.optionalKey(ServiceConfigurationSchema),
  creationTransactionId: Schema.optionalKey(TransactionIdSchema),
  pqCertificate: Schema.optionalKey(StringSchema),
  previousServiceCreationTransactionId: Schema.optionalKey(TransactionIdSchema),
  recoveryCount: Uint64Schema,
  serviceData: JsonSchema,
  status: ServiceStatusSchema,
}).annotate({ identifier: 'ServiceInfo' })

export type ServiceInfo = Schema.Schema.Type<typeof ServiceInfoSchema>

export const StateDigestSchema = Schema.Struct({
  memberId: MemberIdSchema,
  stateDigest: StringSchema,
}).annotate({ identifier: 'StateDigest' })

export type StateDigest = Schema.Schema.Type<typeof StateDigestSchema>

export const TransactionSchema = Schema.Struct({
  status: TxStatusSchema,
  transactionId: TransactionIdSchema,
}).annotate({ identifier: 'Transaction' })

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const UserIdSchema = Schema.String.check(
  Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  Schema.makeFilter((input) => [...input].length <= 3552, {
    expected: 'a string of at most 3552 characters',
  }),
).annotate({ identifier: 'UserId' })

export type UserId = Schema.Schema.Type<typeof UserIdSchema>

export const UserSchema = Schema.Struct({
  certificate: Schema.optionalKey(StringSchema),
  userData: JsonSchema,
  userId: UserIdSchema,
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserArraySchema = Schema.Array(UserSchema).annotate({ identifier: 'User_array' })

export type UserArray = Schema.Schema.Type<typeof UserArraySchema>

export const UsersSchema = Schema.Struct({ value: UserArraySchema }).annotate({
  identifier: 'Users',
})

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const DefaultResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(CCFErrorSchema)) } },
  description: 'An error occurred',
}
