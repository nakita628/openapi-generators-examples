import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const StringSchema = Schema.String

export type String = Schema.Schema.Type<typeof StringSchema>

export const StringArraySchema = Schema.Array(StringSchema)

export type StringArray = Schema.Schema.Type<typeof StringArraySchema>

export const BasicJoinPolicySchema = Schema.Struct({ measurements: StringArraySchema })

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
})

export type CCFError = Schema.Schema.Type<typeof CCFErrorSchema>

export const CoseSchema = Schema.instanceOf(File)

export type Cose = Schema.Schema.Type<typeof CoseSchema>

export const MemberIdSchema = Schema.String.check(
  Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  Schema.makeFilter((input) => [...input].length <= 3552, {
    expected: 'a string of at most 3552 characters',
  }),
)

export type MemberId = Schema.Schema.Type<typeof MemberIdSchema>

export const EncryptedRecoveryShareSchema = Schema.Struct({
  encryptedShare: StringSchema,
  memberId: MemberIdSchema,
})

export type EncryptedRecoveryShare = Schema.Schema.Type<typeof EncryptedRecoveryShareSchema>

export const FailureSchema = Schema.Struct({
  reason: StringSchema,
  trace: Schema.optionalKey(StringSchema),
})

export type Failure = Schema.Schema.Type<typeof FailureSchema>

export const TransactionIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]+\.[0-9]+$/))

export type TransactionId = Schema.Schema.Type<typeof TransactionIdSchema>

export const TransactionIdArraySchema = Schema.Array(TransactionIdSchema)

export type TransactionIdArray = Schema.Schema.Type<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = Schema.Struct({
  transaction_id: TransactionIdSchema,
  view_history: Schema.optionalKey(TransactionIdArraySchema),
})

export type GetCommitOut = Schema.Schema.Type<typeof GetCommitOutSchema>

export const TxStatusSchema = Schema.Literals(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatus = Schema.Schema.Type<typeof TxStatusSchema>

export const GetTxStatusOutSchema = Schema.Struct({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOut = Schema.Schema.Type<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = Schema.Literals(['CLASSICAL', 'PQ'])

export type IdentityType = Schema.Schema.Type<typeof IdentityTypeSchema>

export const JavascriptSchema = Schema.String

export type Javascript = Schema.Schema.Type<typeof JavascriptSchema>

export const JsonSchema = Schema.Unknown

export type Json = Schema.Schema.Type<typeof JsonSchema>

export const JavascriptAppSchema = Schema.Struct({ endpoints: JsonSchema })

export type JavascriptApp = Schema.Schema.Type<typeof JavascriptAppSchema>

export const JavascriptAppCaseSchema = Schema.Literal('original')

export type JavascriptAppCase = Schema.Schema.Type<typeof JavascriptAppCaseSchema>

export const JavascriptModuleSchema = Schema.Struct({ moduleName: StringSchema })

export type JavascriptModule = Schema.Schema.Type<typeof JavascriptModuleSchema>

export const JavascriptModuleArraySchema = Schema.Array(JavascriptModuleSchema)

export type JavascriptModuleArray = Schema.Schema.Type<typeof JavascriptModuleArraySchema>

export const JavascriptModulesSchema = Schema.Struct({ value: JavascriptModuleArraySchema })

export type JavascriptModules = Schema.Schema.Type<typeof JavascriptModulesSchema>

export const StringToStringSchema = Schema.Record(Schema.String, StringSchema)

export type StringToString = Schema.Schema.Type<typeof StringToStringSchema>

export const Uint32Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(4294967295),
)

export type Uint32 = Schema.Schema.Type<typeof Uint32Schema>

export const TcbVersionPolicySchema = Schema.Struct({
  boot_loader: Schema.optionalKey(Uint32Schema),
  fmc: Schema.optionalKey(Uint32Schema),
  hexstring: Schema.optionalKey(StringSchema),
  microcode: Schema.optionalKey(Uint32Schema),
  snp: Schema.optionalKey(Uint32Schema),
  tee: Schema.optionalKey(Uint32Schema),
})

export type TcbVersionPolicy = Schema.Schema.Type<typeof TcbVersionPolicySchema>

export const StringToTcbVersionPolicySchema = Schema.Record(Schema.String, TcbVersionPolicySchema)

export type StringToTcbVersionPolicy = Schema.Schema.Type<typeof StringToTcbVersionPolicySchema>

export const UVMEndorsementsDataSchema = Schema.Struct({ svn: StringSchema })

export type UVMEndorsementsData = Schema.Schema.Type<typeof UVMEndorsementsDataSchema>

export const StringToUVMEndorsementsDataSchema = Schema.Record(
  Schema.String,
  UVMEndorsementsDataSchema,
)

export type StringToUVMEndorsementsData = Schema.Schema.Type<
  typeof StringToUVMEndorsementsDataSchema
>

export const StringToStringToUVMEndorsementsDataSchema = Schema.Record(
  Schema.String,
  StringToUVMEndorsementsDataSchema,
)

export type StringToStringToUVMEndorsementsData = Schema.Schema.Type<
  typeof StringToStringToUVMEndorsementsDataSchema
>

export const SnpJoinPolicySchema = Schema.Struct({
  hostData: StringToStringSchema,
  measurements: StringArraySchema,
  tcbVersions: StringToTcbVersionPolicySchema,
  uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
})

export type SnpJoinPolicy = Schema.Schema.Type<typeof SnpJoinPolicySchema>

export const VirtualJoinPolicySchema = Schema.Struct({
  hostData: StringArraySchema,
  measurements: StringArraySchema,
})

export type VirtualJoinPolicy = Schema.Schema.Type<typeof VirtualJoinPolicySchema>

export const JoinPolicySchema = Schema.Struct({
  sgx: BasicJoinPolicySchema,
  snp: SnpJoinPolicySchema,
  virtual: VirtualJoinPolicySchema,
})

export type JoinPolicy = Schema.Schema.Type<typeof JoinPolicySchema>

export const JwkSchema = Schema.Struct({
  constraint: JsonSchema,
  issuer: StringSchema,
  publicKey: StringSchema,
})

export type Jwk = Schema.Schema.Type<typeof JwkSchema>

export const BooleanSchema = Schema.Boolean

export type Boolean = Schema.Schema.Type<typeof BooleanSchema>

export const JwtIssuerSchema = Schema.Struct({
  autoRefresh: BooleanSchema,
  caCertBundleName: Schema.optionalKey(StringSchema),
})

export type JwtIssuer = Schema.Schema.Type<typeof JwtIssuerSchema>

export const StringToJwtIssuerSchema = Schema.Record(Schema.String, JwtIssuerSchema)

export type StringToJwtIssuer = Schema.Schema.Type<typeof StringToJwtIssuerSchema>

export const JwkArraySchema = Schema.Array(JwkSchema)

export type JwkArray = Schema.Schema.Type<typeof JwkArraySchema>

export const StringToJwkArraySchema = Schema.Record(Schema.String, JwkArraySchema)

export type StringToJwkArray = Schema.Schema.Type<typeof StringToJwkArraySchema>

export const JwkInfoSchema = Schema.Struct({
  caCertBundles: StringToStringSchema,
  issuers: StringToJwtIssuerSchema,
  keys: StringToJwkArraySchema,
})

export type JwkInfo = Schema.Schema.Type<typeof JwkInfoSchema>

export const MemberRecoveryRoleSchema = Schema.Literals(['NonParticipant', 'Participant', 'Owner'])

export type MemberRecoveryRole = Schema.Schema.Type<typeof MemberRecoveryRoleSchema>

export const MemberStatusSchema = Schema.Literals(['Accepted', 'Active'])

export type MemberStatus = Schema.Schema.Type<typeof MemberStatusSchema>

export const MemberSchema = Schema.Struct({
  certificate: Schema.optionalKey(StringSchema),
  memberData: JsonSchema,
  memberId: MemberIdSchema,
  publicEncryptionKey: Schema.optionalKey(StringSchema),
  recoveryRole: MemberRecoveryRoleSchema,
  status: MemberStatusSchema,
})

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const MemberIdArraySchema = Schema.Array(MemberIdSchema)

export type MemberIdArray = Schema.Schema.Type<typeof MemberIdArraySchema>

export const MemberIdToFailureSchema = Schema.Record(Schema.String, FailureSchema)

export type MemberIdToFailure = Schema.Schema.Type<typeof MemberIdToFailureSchema>

export const MemberIdToBooleanSchema = Schema.Record(Schema.String, BooleanSchema)

export type MemberIdToBoolean = Schema.Schema.Type<typeof MemberIdToBooleanSchema>

export const MemberArraySchema = Schema.Array(MemberSchema)

export type MemberArray = Schema.Schema.Type<typeof MemberArraySchema>

export const MembersSchema = Schema.Struct({ value: MemberArraySchema })

export type Members = Schema.Schema.Type<typeof MembersSchema>

export const NetworkInterfaceSchema = Schema.Struct({
  protocol: Schema.optionalKey(StringSchema),
  publishedAddress: StringSchema,
})

export type NetworkInterface = Schema.Schema.Type<typeof NetworkInterfaceSchema>

export const NodeIdSchema = Schema.String.check(
  Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  Schema.makeFilter((input) => [...input].length <= 3552, {
    expected: 'a string of at most 3552 characters',
  }),
)

export type NodeId = Schema.Schema.Type<typeof NodeIdSchema>

export const StringToNetworkInterfaceSchema = Schema.Record(Schema.String, NetworkInterfaceSchema)

export type StringToNetworkInterface = Schema.Schema.Type<typeof StringToNetworkInterfaceSchema>

export const NodeStatusSchema = Schema.Literals(['Pending', 'Trusted', 'Retired'])

export type NodeStatus = Schema.Schema.Type<typeof NodeStatusSchema>

export const NodeSchema = Schema.Struct({
  certificate: Schema.optionalKey(StringSchema),
  nodeData: JsonSchema,
  nodeId: NodeIdSchema,
  quoteInfo: JsonSchema,
  retiredCommitted: BooleanSchema,
  rpcInterfaces: StringToNetworkInterfaceSchema,
  status: NodeStatusSchema,
})

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const NodeArraySchema = Schema.Array(NodeSchema)

export type NodeArray = Schema.Schema.Type<typeof NodeArraySchema>

export const NodesSchema = Schema.Struct({ value: NodeArraySchema })

export type Nodes = Schema.Schema.Type<typeof NodesSchema>

export const Uint64Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(18446744073709552000),
)

export type Uint64 = Schema.Schema.Type<typeof Uint64Schema>

export const ProposalStateSchema = Schema.Literals([
  'Open',
  'Accepted',
  'Withdrawn',
  'Rejected',
  'Failed',
  'Dropped',
])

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
})

export type Proposal = Schema.Schema.Type<typeof ProposalSchema>

export const ProposalArraySchema = Schema.Array(ProposalSchema)

export type ProposalArray = Schema.Schema.Type<typeof ProposalArraySchema>

export const ProposalListSchema = Schema.Struct({ value: ProposalArraySchema })

export type ProposalList = Schema.Schema.Type<typeof ProposalListSchema>

export const RecoveryResponseSchema = Schema.Struct({
  fullKeySubmitted: BooleanSchema,
  message: StringSchema,
  recoveryThreshold: Uint64Schema,
  submittedCount: Uint64Schema,
})

export type RecoveryResponse = Schema.Schema.Type<typeof RecoveryResponseSchema>

export const ServiceConfigurationSchema = Schema.Struct({
  maximumNodeCertificateValidityDays: Uint64Schema,
  maximumServiceCertificateValidityDays: Uint64Schema,
  recentCoseProposalsWindowSize: Uint64Schema,
  recoveryThreshold: Uint64Schema,
})

export type ServiceConfiguration = Schema.Schema.Type<typeof ServiceConfigurationSchema>

export const ServiceStatusSchema = Schema.Literals([
  'Opening',
  'Open',
  'WaitingForRecoveryShares',
  'Recovering',
])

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
})

export type ServiceInfo = Schema.Schema.Type<typeof ServiceInfoSchema>

export const StateDigestSchema = Schema.Struct({
  memberId: MemberIdSchema,
  stateDigest: StringSchema,
})

export type StateDigest = Schema.Schema.Type<typeof StateDigestSchema>

export const TransactionSchema = Schema.Struct({
  status: TxStatusSchema,
  transactionId: TransactionIdSchema,
})

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const UserIdSchema = Schema.String.check(
  Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  Schema.makeFilter((input) => [...input].length <= 3552, {
    expected: 'a string of at most 3552 characters',
  }),
)

export type UserId = Schema.Schema.Type<typeof UserIdSchema>

export const UserSchema = Schema.Struct({
  certificate: Schema.optionalKey(StringSchema),
  userData: JsonSchema,
  userId: UserIdSchema,
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserArraySchema = Schema.Array(UserSchema)

export type UserArray = Schema.Schema.Type<typeof UserArraySchema>

export const UsersSchema = Schema.Struct({ value: UserArraySchema })

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const DefaultResponse = {
  content: { 'application/json': { schema: CCFErrorSchema } },
  description: 'An error occurred',
}

export const getGovApiHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JsonSchema),
})

export const getGovCommitHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
      view_history: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      view_history_since: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(18446744073709552000),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCommitOutSchema),
})

export const getGovMembersProposalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProposalListSchema),
})

export const getGovMembersProposalsProposalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const getGovMembersProposalsProposalIdActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JsonSchema),
})

export const getGovMembersProposalsProposalIdBallotsMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)),
      memberId: Schema.String.check(
        Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        Schema.makeFilter((input) => [...input].length <= 3552, {
          expected: 'a string of at most 3552 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
})

export const postGovMembersProposalsProposalIdBallotsMemberIdSubmitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)),
      memberId: Schema.String.check(
        Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        Schema.makeFilter((input) => [...input].length <= 3552, {
          expected: 'a string of at most 3552 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const postGovMembersProposalsProposalIdWithdrawHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ proposalId: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const postGovMembersProposalsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const getGovMembersStateDigestsMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      memberId: Schema.String.check(
        Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        Schema.makeFilter((input) => [...input].length <= 3552, {
          expected: 'a string of at most 3552 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(StateDigestSchema),
})

export const postGovMembersStateDigestsMemberIdAckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      memberId: Schema.String.check(
        Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        Schema.makeFilter((input) => [...input].length <= 3552, {
          expected: 'a string of at most 3552 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
})

export const postGovMembersStateDigestsMemberIdUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      memberId: Schema.String.check(
        Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        Schema.makeFilter((input) => [...input].length <= 3552, {
          expected: 'a string of at most 3552 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(StateDigestSchema),
})

export const getGovReceiptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
      transaction_id: TransactionIdSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(JsonSchema),
})

export const getGovReceiptCoseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
      transaction_id: TransactionIdSchema,
      identity_type: Schema.optionalKey(IdentityTypeSchema),
    }),
  ),
})

export const getGovRecoveryEncryptedSharesMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      memberId: Schema.String.check(
        Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        Schema.makeFilter((input) => [...input].length <= 3552, {
          expected: 'a string of at most 3552 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EncryptedRecoveryShareSchema),
})

export const postGovRecoveryMembersMemberIdRecoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      memberId: Schema.String.check(
        Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        Schema.makeFilter((input) => [...input].length <= 3552, {
          expected: 'a string of at most 3552 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RecoveryResponseSchema),
})

export const getGovServiceConstitutionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
})

export const getGovServiceInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceInfoSchema),
})

export const getGovServiceJavascriptAppHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
      case: Schema.optionalKey(JavascriptAppCaseSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(JavascriptAppSchema),
})

export const getGovServiceJavascriptModulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JavascriptModulesSchema),
})

export const getGovServiceJavascriptModulesModuleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ moduleName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
})

export const getGovServiceJoinPolicyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JoinPolicySchema),
})

export const getGovServiceJwkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JwkInfoSchema),
})

export const getGovServiceMembersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembersSchema),
})

export const getGovServiceMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      memberId: Schema.String.check(
        Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        Schema.makeFilter((input) => [...input].length <= 3552, {
          expected: 'a string of at most 3552 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const getGovServiceNodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(NodesSchema),
})

export const getGovServiceNodesNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.check(
        Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        Schema.makeFilter((input) => [...input].length <= 3552, {
          expected: 'a string of at most 3552 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(NodeSchema),
})

export const getGovServiceTransactionsCommitHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

export const getGovServiceTransactionsTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ transactionId: Schema.String.check(Schema.isPattern(/^[0-9]+\.[0-9]+$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

export const getGovServiceUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(UsersSchema),
})

export const getGovServiceUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
        Schema.makeFilter((input) => [...input].length <= 3552, {
          expected: 'a string of at most 3552 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getGovTxHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
      transaction_id: TransactionIdSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTxStatusOutSchema),
})
