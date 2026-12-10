import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const StringSchema = Type.String({ ref: 'string' })

export type String = Static<typeof StringSchema>

export const StringArraySchema = Type.Array(StringSchema, { ref: 'string_array' })

export type StringArray = Static<typeof StringArraySchema>

export const BasicJoinPolicySchema = Type.Object(
  { measurements: StringArraySchema },
  { ref: 'BasicJoinPolicy' },
)

export type BasicJoinPolicy = Static<typeof BasicJoinPolicySchema>

export const CCFErrorSchema = Type.Object(
  {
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
  },
  { ref: 'CCFError' },
)

export type CCFError = Static<typeof CCFErrorSchema>

export const CoseSchema = Type.String({ ref: 'Cose' })

export type Cose = Static<typeof CoseSchema>

export const MemberIdSchema = Type.String({
  ref: 'MemberId',
  pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
  maxLength: 3552,
})

export type MemberId = Static<typeof MemberIdSchema>

export const EncryptedRecoveryShareSchema = Type.Object(
  { encryptedShare: StringSchema, memberId: MemberIdSchema },
  { ref: 'EncryptedRecoveryShare' },
)

export type EncryptedRecoveryShare = Static<typeof EncryptedRecoveryShareSchema>

export const FailureSchema = Type.Object(
  { reason: StringSchema, trace: Type.Optional(StringSchema) },
  { ref: 'Failure' },
)

export type Failure = Static<typeof FailureSchema>

export const TransactionIdSchema = Type.String({
  ref: 'TransactionId',
  pattern: '^[0-9]+\\.[0-9]+$',
})

export type TransactionId = Static<typeof TransactionIdSchema>

export const TransactionIdArraySchema = Type.Array(TransactionIdSchema, {
  ref: 'TransactionId_array',
})

export type TransactionIdArray = Static<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = Type.Object(
  { transaction_id: TransactionIdSchema, view_history: Type.Optional(TransactionIdArraySchema) },
  { ref: 'GetCommit__Out' },
)

export type GetCommitOut = Static<typeof GetCommitOutSchema>

export const TxStatusSchema = Type.Union(
  [
    Type.Literal('Unknown'),
    Type.Literal('Pending'),
    Type.Literal('Committed'),
    Type.Literal('Invalid'),
  ],
  { ref: 'TxStatus' },
)

export type TxStatus = Static<typeof TxStatusSchema>

export const GetTxStatusOutSchema = Type.Object(
  { status: TxStatusSchema, transaction_id: TransactionIdSchema },
  { ref: 'GetTxStatus__Out' },
)

export type GetTxStatusOut = Static<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = Type.Union([Type.Literal('CLASSICAL'), Type.Literal('PQ')], {
  ref: 'IdentityType',
})

export type IdentityType = Static<typeof IdentityTypeSchema>

export const JavascriptSchema = Type.String({ ref: 'Javascript' })

export type Javascript = Static<typeof JavascriptSchema>

export const JsonSchema = Type.Any({ ref: 'json' })

export type Json = Static<typeof JsonSchema>

export const JavascriptAppSchema = Type.Object({ endpoints: JsonSchema }, { ref: 'JavascriptApp' })

export type JavascriptApp = Static<typeof JavascriptAppSchema>

export const JavascriptAppCaseSchema = Type.Literal('original', { ref: 'JavascriptAppCase' })

export type JavascriptAppCase = Static<typeof JavascriptAppCaseSchema>

export const JavascriptModuleSchema = Type.Object(
  { moduleName: StringSchema },
  { ref: 'JavascriptModule' },
)

export type JavascriptModule = Static<typeof JavascriptModuleSchema>

export const JavascriptModuleArraySchema = Type.Array(JavascriptModuleSchema, {
  ref: 'JavascriptModule_array',
})

export type JavascriptModuleArray = Static<typeof JavascriptModuleArraySchema>

export const JavascriptModulesSchema = Type.Object(
  { value: JavascriptModuleArraySchema },
  { ref: 'JavascriptModules' },
)

export type JavascriptModules = Static<typeof JavascriptModulesSchema>

export const StringToStringSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'string_to_string',
})

export type StringToString = Static<typeof StringToStringSchema>

export const Uint32Schema = Type.Integer({ ref: 'uint32', minimum: 0, maximum: 4294967295 })

export type Uint32 = Static<typeof Uint32Schema>

export const TcbVersionPolicySchema = Type.Object(
  {
    boot_loader: Type.Optional(Uint32Schema),
    fmc: Type.Optional(Uint32Schema),
    hexstring: Type.Optional(StringSchema),
    microcode: Type.Optional(Uint32Schema),
    snp: Type.Optional(Uint32Schema),
    tee: Type.Optional(Uint32Schema),
  },
  { ref: 'TcbVersionPolicy' },
)

export type TcbVersionPolicy = Static<typeof TcbVersionPolicySchema>

export const StringToTcbVersionPolicySchema = Type.Record(Type.String(), TcbVersionPolicySchema, {
  ref: 'string_to_TcbVersionPolicy',
})

export type StringToTcbVersionPolicy = Static<typeof StringToTcbVersionPolicySchema>

export const UVMEndorsementsDataSchema = Type.Object(
  { svn: StringSchema },
  { ref: 'UVMEndorsementsData' },
)

export type UVMEndorsementsData = Static<typeof UVMEndorsementsDataSchema>

export const StringToUVMEndorsementsDataSchema = Type.Record(
  Type.String(),
  UVMEndorsementsDataSchema,
  { ref: 'string_to_UVMEndorsementsData' },
)

export type StringToUVMEndorsementsData = Static<typeof StringToUVMEndorsementsDataSchema>

export const StringToStringToUVMEndorsementsDataSchema = Type.Record(
  Type.String(),
  StringToUVMEndorsementsDataSchema,
  { ref: 'string_to_string_to_UVMEndorsementsData' },
)

export type StringToStringToUVMEndorsementsData = Static<
  typeof StringToStringToUVMEndorsementsDataSchema
>

export const SnpJoinPolicySchema = Type.Object(
  {
    hostData: StringToStringSchema,
    measurements: StringArraySchema,
    tcbVersions: StringToTcbVersionPolicySchema,
    uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
  },
  { ref: 'SnpJoinPolicy' },
)

export type SnpJoinPolicy = Static<typeof SnpJoinPolicySchema>

export const VirtualJoinPolicySchema = Type.Object(
  { hostData: StringArraySchema, measurements: StringArraySchema },
  { ref: 'VirtualJoinPolicy' },
)

export type VirtualJoinPolicy = Static<typeof VirtualJoinPolicySchema>

export const JoinPolicySchema = Type.Object(
  { sgx: BasicJoinPolicySchema, snp: SnpJoinPolicySchema, virtual: VirtualJoinPolicySchema },
  { ref: 'JoinPolicy' },
)

export type JoinPolicy = Static<typeof JoinPolicySchema>

export const JwkSchema = Type.Object(
  { constraint: JsonSchema, issuer: StringSchema, publicKey: StringSchema },
  { ref: 'Jwk' },
)

export type Jwk = Static<typeof JwkSchema>

export const BooleanSchema = Type.Boolean({ ref: 'boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const JwtIssuerSchema = Type.Object(
  { autoRefresh: BooleanSchema, caCertBundleName: Type.Optional(StringSchema) },
  { ref: 'JwtIssuer' },
)

export type JwtIssuer = Static<typeof JwtIssuerSchema>

export const StringToJwtIssuerSchema = Type.Record(Type.String(), JwtIssuerSchema, {
  ref: 'string_to_JwtIssuer',
})

export type StringToJwtIssuer = Static<typeof StringToJwtIssuerSchema>

export const JwkArraySchema = Type.Array(JwkSchema, { ref: 'Jwk_array' })

export type JwkArray = Static<typeof JwkArraySchema>

export const StringToJwkArraySchema = Type.Record(Type.String(), JwkArraySchema, {
  ref: 'string_to_Jwk_array',
})

export type StringToJwkArray = Static<typeof StringToJwkArraySchema>

export const JwkInfoSchema = Type.Object(
  {
    caCertBundles: StringToStringSchema,
    issuers: StringToJwtIssuerSchema,
    keys: StringToJwkArraySchema,
  },
  { ref: 'JwkInfo' },
)

export type JwkInfo = Static<typeof JwkInfoSchema>

export const MemberRecoveryRoleSchema = Type.Union(
  [Type.Literal('NonParticipant'), Type.Literal('Participant'), Type.Literal('Owner')],
  { ref: 'MemberRecoveryRole' },
)

export type MemberRecoveryRole = Static<typeof MemberRecoveryRoleSchema>

export const MemberStatusSchema = Type.Union([Type.Literal('Accepted'), Type.Literal('Active')], {
  ref: 'MemberStatus',
})

export type MemberStatus = Static<typeof MemberStatusSchema>

export const MemberSchema = Type.Object(
  {
    certificate: Type.Optional(StringSchema),
    memberData: JsonSchema,
    memberId: MemberIdSchema,
    publicEncryptionKey: Type.Optional(StringSchema),
    recoveryRole: MemberRecoveryRoleSchema,
    status: MemberStatusSchema,
  },
  { ref: 'Member' },
)

export type Member = Static<typeof MemberSchema>

export const MemberIdArraySchema = Type.Array(MemberIdSchema, { ref: 'MemberId_array' })

export type MemberIdArray = Static<typeof MemberIdArraySchema>

export const MemberIdToFailureSchema = Type.Record(Type.String(), FailureSchema, {
  ref: 'MemberId_to_Failure',
})

export type MemberIdToFailure = Static<typeof MemberIdToFailureSchema>

export const MemberIdToBooleanSchema = Type.Record(Type.String(), BooleanSchema, {
  ref: 'MemberId_to_boolean',
})

export type MemberIdToBoolean = Static<typeof MemberIdToBooleanSchema>

export const MemberArraySchema = Type.Array(MemberSchema, { ref: 'Member_array' })

export type MemberArray = Static<typeof MemberArraySchema>

export const MembersSchema = Type.Object({ value: MemberArraySchema }, { ref: 'Members' })

export type Members = Static<typeof MembersSchema>

export const NetworkInterfaceSchema = Type.Object(
  { protocol: Type.Optional(StringSchema), publishedAddress: StringSchema },
  { ref: 'NetworkInterface' },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const NodeIdSchema = Type.String({
  ref: 'NodeId',
  pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
  maxLength: 3552,
})

export type NodeId = Static<typeof NodeIdSchema>

export const StringToNetworkInterfaceSchema = Type.Record(Type.String(), NetworkInterfaceSchema, {
  ref: 'string_to_NetworkInterface',
})

export type StringToNetworkInterface = Static<typeof StringToNetworkInterfaceSchema>

export const NodeStatusSchema = Type.Union(
  [Type.Literal('Pending'), Type.Literal('Trusted'), Type.Literal('Retired')],
  { ref: 'NodeStatus' },
)

export type NodeStatus = Static<typeof NodeStatusSchema>

export const NodeSchema = Type.Object(
  {
    certificate: Type.Optional(StringSchema),
    nodeData: JsonSchema,
    nodeId: NodeIdSchema,
    quoteInfo: JsonSchema,
    retiredCommitted: BooleanSchema,
    rpcInterfaces: StringToNetworkInterfaceSchema,
    status: NodeStatusSchema,
  },
  { ref: 'Node' },
)

export type Node = Static<typeof NodeSchema>

export const NodeArraySchema = Type.Array(NodeSchema, { ref: 'Node_array' })

export type NodeArray = Static<typeof NodeArraySchema>

export const NodesSchema = Type.Object({ value: NodeArraySchema }, { ref: 'Nodes' })

export type Nodes = Static<typeof NodesSchema>

export const Uint64Schema = Type.Integer({
  ref: 'uint64',
  minimum: 0,
  maximum: 18446744073709552000,
})

export type Uint64 = Static<typeof Uint64Schema>

export const ProposalStateSchema = Type.Union(
  [
    Type.Literal('Open'),
    Type.Literal('Accepted'),
    Type.Literal('Withdrawn'),
    Type.Literal('Rejected'),
    Type.Literal('Failed'),
    Type.Literal('Dropped'),
  ],
  { ref: 'ProposalState' },
)

export type ProposalState = Static<typeof ProposalStateSchema>

export const ProposalSchema = Type.Object(
  {
    ballotCount: Uint64Schema,
    ballotSubmitters: MemberIdArraySchema,
    failure: Type.Optional(FailureSchema),
    finalVotes: Type.Optional(MemberIdToBooleanSchema),
    proposalId: StringSchema,
    proposalState: ProposalStateSchema,
    proposerId: MemberIdSchema,
    voteFailures: Type.Optional(MemberIdToFailureSchema),
  },
  { ref: 'Proposal' },
)

export type Proposal = Static<typeof ProposalSchema>

export const ProposalArraySchema = Type.Array(ProposalSchema, { ref: 'Proposal_array' })

export type ProposalArray = Static<typeof ProposalArraySchema>

export const ProposalListSchema = Type.Object(
  { value: ProposalArraySchema },
  { ref: 'ProposalList' },
)

export type ProposalList = Static<typeof ProposalListSchema>

export const RecoveryResponseSchema = Type.Object(
  {
    fullKeySubmitted: BooleanSchema,
    message: StringSchema,
    recoveryThreshold: Uint64Schema,
    submittedCount: Uint64Schema,
  },
  { ref: 'RecoveryResponse' },
)

export type RecoveryResponse = Static<typeof RecoveryResponseSchema>

export const ServiceConfigurationSchema = Type.Object(
  {
    maximumNodeCertificateValidityDays: Uint64Schema,
    maximumServiceCertificateValidityDays: Uint64Schema,
    recentCoseProposalsWindowSize: Uint64Schema,
    recoveryThreshold: Uint64Schema,
  },
  { ref: 'ServiceConfiguration' },
)

export type ServiceConfiguration = Static<typeof ServiceConfigurationSchema>

export const ServiceStatusSchema = Type.Union(
  [
    Type.Literal('Opening'),
    Type.Literal('Open'),
    Type.Literal('WaitingForRecoveryShares'),
    Type.Literal('Recovering'),
  ],
  { ref: 'ServiceStatus' },
)

export type ServiceStatus = Static<typeof ServiceStatusSchema>

export const ServiceInfoSchema = Type.Object(
  {
    certificate: StringSchema,
    configuration: Type.Optional(ServiceConfigurationSchema),
    creationTransactionId: Type.Optional(TransactionIdSchema),
    pqCertificate: Type.Optional(StringSchema),
    previousServiceCreationTransactionId: Type.Optional(TransactionIdSchema),
    recoveryCount: Uint64Schema,
    serviceData: JsonSchema,
    status: ServiceStatusSchema,
  },
  { ref: 'ServiceInfo' },
)

export type ServiceInfo = Static<typeof ServiceInfoSchema>

export const StateDigestSchema = Type.Object(
  { memberId: MemberIdSchema, stateDigest: StringSchema },
  { ref: 'StateDigest' },
)

export type StateDigest = Static<typeof StateDigestSchema>

export const TransactionSchema = Type.Object(
  { status: TxStatusSchema, transactionId: TransactionIdSchema },
  { ref: 'Transaction' },
)

export type Transaction = Static<typeof TransactionSchema>

export const UserIdSchema = Type.String({
  ref: 'UserId',
  pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
  maxLength: 3552,
})

export type UserId = Static<typeof UserIdSchema>

export const UserSchema = Type.Object(
  { certificate: Type.Optional(StringSchema), userData: JsonSchema, userId: UserIdSchema },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const UserArraySchema = Type.Array(UserSchema, { ref: 'User_array' })

export type UserArray = Static<typeof UserArraySchema>

export const UsersSchema = Type.Object({ value: UserArraySchema }, { ref: 'Users' })

export type Users = Static<typeof UsersSchema>

export const DefaultResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CCFErrorSchema)) } },
  description: 'An error occurred',
}
