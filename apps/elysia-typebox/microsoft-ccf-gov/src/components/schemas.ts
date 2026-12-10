import { t } from 'elysia'

export const StringSchema = t.String()

export const StringArraySchema = t.Array(StringSchema)

export const BasicJoinPolicySchema = t.Object({ measurements: StringArraySchema })

export const CCFErrorSchema = t.Object({
  error: t.Optional(
    t.Object({
      code: t.Optional(
        t.String({
          description:
            'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
        }),
      ),
      message: t.Optional(t.String({ description: 'Response error message' })),
    }),
  ),
})

export const CoseSchema = t.File()

export const MemberIdSchema = t.String({
  pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
  maxLength: 3552,
})

export const EncryptedRecoveryShareSchema = t.Object({
  encryptedShare: StringSchema,
  memberId: MemberIdSchema,
})

export const FailureSchema = t.Object({ reason: StringSchema, trace: t.Optional(StringSchema) })

export const TransactionIdSchema = t.String({ pattern: '^[0-9]+\\.[0-9]+$' })

export const TransactionIdArraySchema = t.Array(TransactionIdSchema)

export const GetCommitOutSchema = t.Object({
  transaction_id: TransactionIdSchema,
  view_history: t.Optional(TransactionIdArraySchema),
})

export const TxStatusSchema = t.UnionEnum(['Unknown', 'Pending', 'Committed', 'Invalid'], {
  default: undefined,
})

export const GetTxStatusOutSchema = t.Object({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export const IdentityTypeSchema = t.UnionEnum(['CLASSICAL', 'PQ'], { default: undefined })

export const JavascriptSchema = t.String()

export const JsonSchema = t.Unknown()

export const JavascriptAppSchema = t.Object({ endpoints: JsonSchema })

export const JavascriptAppCaseSchema = t.Literal('original')

export const JavascriptModuleSchema = t.Object({ moduleName: StringSchema })

export const JavascriptModuleArraySchema = t.Array(JavascriptModuleSchema)

export const JavascriptModulesSchema = t.Object({ value: JavascriptModuleArraySchema })

export const StringToStringSchema = t.Record(t.String(), StringSchema)

export const Uint32Schema = t.Integer({ minimum: 0, maximum: 4294967295 })

export const TcbVersionPolicySchema = t.Object({
  boot_loader: t.Optional(Uint32Schema),
  fmc: t.Optional(Uint32Schema),
  hexstring: t.Optional(StringSchema),
  microcode: t.Optional(Uint32Schema),
  snp: t.Optional(Uint32Schema),
  tee: t.Optional(Uint32Schema),
})

export const StringToTcbVersionPolicySchema = t.Record(t.String(), TcbVersionPolicySchema)

export const UVMEndorsementsDataSchema = t.Object({ svn: StringSchema })

export const StringToUVMEndorsementsDataSchema = t.Record(t.String(), UVMEndorsementsDataSchema)

export const StringToStringToUVMEndorsementsDataSchema = t.Record(
  t.String(),
  StringToUVMEndorsementsDataSchema,
)

export const SnpJoinPolicySchema = t.Object({
  hostData: StringToStringSchema,
  measurements: StringArraySchema,
  tcbVersions: StringToTcbVersionPolicySchema,
  uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
})

export const VirtualJoinPolicySchema = t.Object({
  hostData: StringArraySchema,
  measurements: StringArraySchema,
})

export const JoinPolicySchema = t.Object({
  sgx: BasicJoinPolicySchema,
  snp: SnpJoinPolicySchema,
  virtual: VirtualJoinPolicySchema,
})

export const JwkSchema = t.Object({
  constraint: JsonSchema,
  issuer: StringSchema,
  publicKey: StringSchema,
})

export const BooleanSchema = t.Boolean()

export const JwtIssuerSchema = t.Object({
  autoRefresh: BooleanSchema,
  caCertBundleName: t.Optional(StringSchema),
})

export const StringToJwtIssuerSchema = t.Record(t.String(), JwtIssuerSchema)

export const JwkArraySchema = t.Array(JwkSchema)

export const StringToJwkArraySchema = t.Record(t.String(), JwkArraySchema)

export const JwkInfoSchema = t.Object({
  caCertBundles: StringToStringSchema,
  issuers: StringToJwtIssuerSchema,
  keys: StringToJwkArraySchema,
})

export const MemberRecoveryRoleSchema = t.UnionEnum(['NonParticipant', 'Participant', 'Owner'], {
  default: undefined,
})

export const MemberStatusSchema = t.UnionEnum(['Accepted', 'Active'], { default: undefined })

export const MemberSchema = t.Object({
  certificate: t.Optional(StringSchema),
  memberData: JsonSchema,
  memberId: MemberIdSchema,
  publicEncryptionKey: t.Optional(StringSchema),
  recoveryRole: MemberRecoveryRoleSchema,
  status: MemberStatusSchema,
})

export const MemberIdArraySchema = t.Array(MemberIdSchema)

export const MemberIdToFailureSchema = t.Record(t.String(), FailureSchema)

export const MemberIdToBooleanSchema = t.Record(t.String(), BooleanSchema)

export const MemberArraySchema = t.Array(MemberSchema)

export const MembersSchema = t.Object({ value: MemberArraySchema })

export const NetworkInterfaceSchema = t.Object({
  protocol: t.Optional(StringSchema),
  publishedAddress: StringSchema,
})

export const NodeIdSchema = t.String({
  pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
  maxLength: 3552,
})

export const StringToNetworkInterfaceSchema = t.Record(t.String(), NetworkInterfaceSchema)

export const NodeStatusSchema = t.UnionEnum(['Pending', 'Trusted', 'Retired'], {
  default: undefined,
})

export const NodeSchema = t.Object({
  certificate: t.Optional(StringSchema),
  nodeData: JsonSchema,
  nodeId: NodeIdSchema,
  quoteInfo: JsonSchema,
  retiredCommitted: BooleanSchema,
  rpcInterfaces: StringToNetworkInterfaceSchema,
  status: NodeStatusSchema,
})

export const NodeArraySchema = t.Array(NodeSchema)

export const NodesSchema = t.Object({ value: NodeArraySchema })

export const Uint64Schema = t.Integer({ minimum: 0, maximum: 18446744073709552000 })

export const ProposalStateSchema = t.UnionEnum(
  ['Open', 'Accepted', 'Withdrawn', 'Rejected', 'Failed', 'Dropped'],
  { default: undefined },
)

export const ProposalSchema = t.Object({
  ballotCount: Uint64Schema,
  ballotSubmitters: MemberIdArraySchema,
  failure: t.Optional(FailureSchema),
  finalVotes: t.Optional(MemberIdToBooleanSchema),
  proposalId: StringSchema,
  proposalState: ProposalStateSchema,
  proposerId: MemberIdSchema,
  voteFailures: t.Optional(MemberIdToFailureSchema),
})

export const ProposalArraySchema = t.Array(ProposalSchema)

export const ProposalListSchema = t.Object({ value: ProposalArraySchema })

export const RecoveryResponseSchema = t.Object({
  fullKeySubmitted: BooleanSchema,
  message: StringSchema,
  recoveryThreshold: Uint64Schema,
  submittedCount: Uint64Schema,
})

export const ServiceConfigurationSchema = t.Object({
  maximumNodeCertificateValidityDays: Uint64Schema,
  maximumServiceCertificateValidityDays: Uint64Schema,
  recentCoseProposalsWindowSize: Uint64Schema,
  recoveryThreshold: Uint64Schema,
})

export const ServiceStatusSchema = t.UnionEnum(
  ['Opening', 'Open', 'WaitingForRecoveryShares', 'Recovering'],
  { default: undefined },
)

export const ServiceInfoSchema = t.Object({
  certificate: StringSchema,
  configuration: t.Optional(ServiceConfigurationSchema),
  creationTransactionId: t.Optional(TransactionIdSchema),
  pqCertificate: t.Optional(StringSchema),
  previousServiceCreationTransactionId: t.Optional(TransactionIdSchema),
  recoveryCount: Uint64Schema,
  serviceData: JsonSchema,
  status: ServiceStatusSchema,
})

export const StateDigestSchema = t.Object({ memberId: MemberIdSchema, stateDigest: StringSchema })

export const TransactionSchema = t.Object({
  status: TxStatusSchema,
  transactionId: TransactionIdSchema,
})

export const UserIdSchema = t.String({
  pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
  maxLength: 3552,
})

export const UserSchema = t.Object({
  certificate: t.Optional(StringSchema),
  userData: JsonSchema,
  userId: UserIdSchema,
})

export const UserArraySchema = t.Array(UserSchema)

export const UsersSchema = t.Object({ value: UserArraySchema })
