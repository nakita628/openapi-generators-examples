import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StringSchema = z.string().meta({ ref: 'string' })

export type String = z.infer<typeof StringSchema>

export const StringArraySchema = z.array(StringSchema).meta({ ref: 'string_array' })

export type StringArray = z.infer<typeof StringArraySchema>

export const BasicJoinPolicySchema = z
  .object({ measurements: StringArraySchema })
  .meta({ ref: 'BasicJoinPolicy' })

export type BasicJoinPolicy = z.infer<typeof BasicJoinPolicySchema>

export const CCFErrorSchema = z
  .object({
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
  .meta({ ref: 'CCFError' })

export type CCFError = z.infer<typeof CCFErrorSchema>

export const CoseSchema = z.file().meta({ ref: 'Cose' })

export type Cose = z.infer<typeof CoseSchema>

export const MemberIdSchema = z
  .string()
  .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .max(3552)
  .meta({ ref: 'MemberId' })

export type MemberId = z.infer<typeof MemberIdSchema>

export const EncryptedRecoveryShareSchema = z
  .object({ encryptedShare: StringSchema, memberId: MemberIdSchema })
  .meta({ ref: 'EncryptedRecoveryShare' })

export type EncryptedRecoveryShare = z.infer<typeof EncryptedRecoveryShareSchema>

export const FailureSchema = z
  .object({ reason: StringSchema, trace: StringSchema.exactOptional() })
  .meta({ ref: 'Failure' })

export type Failure = z.infer<typeof FailureSchema>

export const TransactionIdSchema = z
  .string()
  .regex(/^[0-9]+\.[0-9]+$/)
  .meta({ ref: 'TransactionId' })

export type TransactionId = z.infer<typeof TransactionIdSchema>

export const TransactionIdArraySchema = z
  .array(TransactionIdSchema)
  .meta({ ref: 'TransactionId_array' })

export type TransactionIdArray = z.infer<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = z
  .object({
    transaction_id: TransactionIdSchema,
    view_history: TransactionIdArraySchema.exactOptional(),
  })
  .meta({ ref: 'GetCommit__Out' })

export type GetCommitOut = z.infer<typeof GetCommitOutSchema>

export const TxStatusSchema = z
  .enum(['Unknown', 'Pending', 'Committed', 'Invalid'])
  .meta({ ref: 'TxStatus' })

export type TxStatus = z.infer<typeof TxStatusSchema>

export const GetTxStatusOutSchema = z
  .object({ status: TxStatusSchema, transaction_id: TransactionIdSchema })
  .meta({ ref: 'GetTxStatus__Out' })

export type GetTxStatusOut = z.infer<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = z.enum(['CLASSICAL', 'PQ']).meta({ ref: 'IdentityType' })

export type IdentityType = z.infer<typeof IdentityTypeSchema>

export const JavascriptSchema = z.string().meta({ ref: 'Javascript' })

export type Javascript = z.infer<typeof JavascriptSchema>

export const JsonSchema = z.any().meta({ ref: 'json' })

export type Json = z.infer<typeof JsonSchema>

export const JavascriptAppSchema = z
  .object({ endpoints: JsonSchema })
  .meta({ ref: 'JavascriptApp' })

export type JavascriptApp = z.infer<typeof JavascriptAppSchema>

export const JavascriptAppCaseSchema = z.literal('original').meta({ ref: 'JavascriptAppCase' })

export type JavascriptAppCase = z.infer<typeof JavascriptAppCaseSchema>

export const JavascriptModuleSchema = z
  .object({ moduleName: StringSchema })
  .meta({ ref: 'JavascriptModule' })

export type JavascriptModule = z.infer<typeof JavascriptModuleSchema>

export const JavascriptModuleArraySchema = z
  .array(JavascriptModuleSchema)
  .meta({ ref: 'JavascriptModule_array' })

export type JavascriptModuleArray = z.infer<typeof JavascriptModuleArraySchema>

export const JavascriptModulesSchema = z
  .object({ value: JavascriptModuleArraySchema })
  .meta({ ref: 'JavascriptModules' })

export type JavascriptModules = z.infer<typeof JavascriptModulesSchema>

export const StringToStringSchema = z
  .record(z.string(), StringSchema)
  .meta({ ref: 'string_to_string' })

export type StringToString = z.infer<typeof StringToStringSchema>

export const Uint32Schema = z.int().min(0).max(4294967295).meta({ ref: 'uint32' })

export type Uint32 = z.infer<typeof Uint32Schema>

export const TcbVersionPolicySchema = z
  .object({
    boot_loader: Uint32Schema.exactOptional(),
    fmc: Uint32Schema.exactOptional(),
    hexstring: StringSchema.exactOptional(),
    microcode: Uint32Schema.exactOptional(),
    snp: Uint32Schema.exactOptional(),
    tee: Uint32Schema.exactOptional(),
  })
  .meta({ ref: 'TcbVersionPolicy' })

export type TcbVersionPolicy = z.infer<typeof TcbVersionPolicySchema>

export const StringToTcbVersionPolicySchema = z
  .record(z.string(), TcbVersionPolicySchema)
  .meta({ ref: 'string_to_TcbVersionPolicy' })

export type StringToTcbVersionPolicy = z.infer<typeof StringToTcbVersionPolicySchema>

export const UVMEndorsementsDataSchema = z
  .object({ svn: StringSchema })
  .meta({ ref: 'UVMEndorsementsData' })

export type UVMEndorsementsData = z.infer<typeof UVMEndorsementsDataSchema>

export const StringToUVMEndorsementsDataSchema = z
  .record(z.string(), UVMEndorsementsDataSchema)
  .meta({ ref: 'string_to_UVMEndorsementsData' })

export type StringToUVMEndorsementsData = z.infer<typeof StringToUVMEndorsementsDataSchema>

export const StringToStringToUVMEndorsementsDataSchema = z
  .record(z.string(), StringToUVMEndorsementsDataSchema)
  .meta({ ref: 'string_to_string_to_UVMEndorsementsData' })

export type StringToStringToUVMEndorsementsData = z.infer<
  typeof StringToStringToUVMEndorsementsDataSchema
>

export const SnpJoinPolicySchema = z
  .object({
    hostData: StringToStringSchema,
    measurements: StringArraySchema,
    tcbVersions: StringToTcbVersionPolicySchema,
    uvmEndorsements: StringToStringToUVMEndorsementsDataSchema,
  })
  .meta({ ref: 'SnpJoinPolicy' })

export type SnpJoinPolicy = z.infer<typeof SnpJoinPolicySchema>

export const VirtualJoinPolicySchema = z
  .object({ hostData: StringArraySchema, measurements: StringArraySchema })
  .meta({ ref: 'VirtualJoinPolicy' })

export type VirtualJoinPolicy = z.infer<typeof VirtualJoinPolicySchema>

export const JoinPolicySchema = z
  .object({
    sgx: BasicJoinPolicySchema,
    snp: SnpJoinPolicySchema,
    virtual: VirtualJoinPolicySchema,
  })
  .meta({ ref: 'JoinPolicy' })

export type JoinPolicy = z.infer<typeof JoinPolicySchema>

export const JwkSchema = z
  .object({ constraint: JsonSchema, issuer: StringSchema, publicKey: StringSchema })
  .meta({ ref: 'Jwk' })

export type Jwk = z.infer<typeof JwkSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const JwtIssuerSchema = z
  .object({ autoRefresh: BooleanSchema, caCertBundleName: StringSchema.exactOptional() })
  .meta({ ref: 'JwtIssuer' })

export type JwtIssuer = z.infer<typeof JwtIssuerSchema>

export const StringToJwtIssuerSchema = z
  .record(z.string(), JwtIssuerSchema)
  .meta({ ref: 'string_to_JwtIssuer' })

export type StringToJwtIssuer = z.infer<typeof StringToJwtIssuerSchema>

export const JwkArraySchema = z.array(JwkSchema).meta({ ref: 'Jwk_array' })

export type JwkArray = z.infer<typeof JwkArraySchema>

export const StringToJwkArraySchema = z
  .record(z.string(), JwkArraySchema)
  .meta({ ref: 'string_to_Jwk_array' })

export type StringToJwkArray = z.infer<typeof StringToJwkArraySchema>

export const JwkInfoSchema = z
  .object({
    caCertBundles: StringToStringSchema,
    issuers: StringToJwtIssuerSchema,
    keys: StringToJwkArraySchema,
  })
  .meta({ ref: 'JwkInfo' })

export type JwkInfo = z.infer<typeof JwkInfoSchema>

export const MemberRecoveryRoleSchema = z
  .enum(['NonParticipant', 'Participant', 'Owner'])
  .meta({ ref: 'MemberRecoveryRole' })

export type MemberRecoveryRole = z.infer<typeof MemberRecoveryRoleSchema>

export const MemberStatusSchema = z.enum(['Accepted', 'Active']).meta({ ref: 'MemberStatus' })

export type MemberStatus = z.infer<typeof MemberStatusSchema>

export const MemberSchema = z
  .object({
    certificate: StringSchema.exactOptional(),
    memberData: JsonSchema,
    memberId: MemberIdSchema,
    publicEncryptionKey: StringSchema.exactOptional(),
    recoveryRole: MemberRecoveryRoleSchema,
    status: MemberStatusSchema,
  })
  .meta({ ref: 'Member' })

export type Member = z.infer<typeof MemberSchema>

export const MemberIdArraySchema = z.array(MemberIdSchema).meta({ ref: 'MemberId_array' })

export type MemberIdArray = z.infer<typeof MemberIdArraySchema>

export const MemberIdToFailureSchema = z
  .record(z.string(), FailureSchema)
  .meta({ ref: 'MemberId_to_Failure' })

export type MemberIdToFailure = z.infer<typeof MemberIdToFailureSchema>

export const MemberIdToBooleanSchema = z
  .record(z.string(), BooleanSchema)
  .meta({ ref: 'MemberId_to_boolean' })

export type MemberIdToBoolean = z.infer<typeof MemberIdToBooleanSchema>

export const MemberArraySchema = z.array(MemberSchema).meta({ ref: 'Member_array' })

export type MemberArray = z.infer<typeof MemberArraySchema>

export const MembersSchema = z.object({ value: MemberArraySchema }).meta({ ref: 'Members' })

export type Members = z.infer<typeof MembersSchema>

export const NetworkInterfaceSchema = z
  .object({ protocol: StringSchema.exactOptional(), publishedAddress: StringSchema })
  .meta({ ref: 'NetworkInterface' })

export type NetworkInterface = z.infer<typeof NetworkInterfaceSchema>

export const NodeIdSchema = z
  .string()
  .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .max(3552)
  .meta({ ref: 'NodeId' })

export type NodeId = z.infer<typeof NodeIdSchema>

export const StringToNetworkInterfaceSchema = z
  .record(z.string(), NetworkInterfaceSchema)
  .meta({ ref: 'string_to_NetworkInterface' })

export type StringToNetworkInterface = z.infer<typeof StringToNetworkInterfaceSchema>

export const NodeStatusSchema = z
  .enum(['Pending', 'Trusted', 'Retired'])
  .meta({ ref: 'NodeStatus' })

export type NodeStatus = z.infer<typeof NodeStatusSchema>

export const NodeSchema = z
  .object({
    certificate: StringSchema.exactOptional(),
    nodeData: JsonSchema,
    nodeId: NodeIdSchema,
    quoteInfo: JsonSchema,
    retiredCommitted: BooleanSchema,
    rpcInterfaces: StringToNetworkInterfaceSchema,
    status: NodeStatusSchema,
  })
  .meta({ ref: 'Node' })

export type Node = z.infer<typeof NodeSchema>

export const NodeArraySchema = z.array(NodeSchema).meta({ ref: 'Node_array' })

export type NodeArray = z.infer<typeof NodeArraySchema>

export const NodesSchema = z.object({ value: NodeArraySchema }).meta({ ref: 'Nodes' })

export type Nodes = z.infer<typeof NodesSchema>

export const Uint64Schema = z.int().min(0).max(18446744073709552000).meta({ ref: 'uint64' })

export type Uint64 = z.infer<typeof Uint64Schema>

export const ProposalStateSchema = z
  .enum(['Open', 'Accepted', 'Withdrawn', 'Rejected', 'Failed', 'Dropped'])
  .meta({ ref: 'ProposalState' })

export type ProposalState = z.infer<typeof ProposalStateSchema>

export const ProposalSchema = z
  .object({
    ballotCount: Uint64Schema,
    ballotSubmitters: MemberIdArraySchema,
    failure: FailureSchema.exactOptional(),
    finalVotes: MemberIdToBooleanSchema.exactOptional(),
    proposalId: StringSchema,
    proposalState: ProposalStateSchema,
    proposerId: MemberIdSchema,
    voteFailures: MemberIdToFailureSchema.exactOptional(),
  })
  .meta({ ref: 'Proposal' })

export type Proposal = z.infer<typeof ProposalSchema>

export const ProposalArraySchema = z.array(ProposalSchema).meta({ ref: 'Proposal_array' })

export type ProposalArray = z.infer<typeof ProposalArraySchema>

export const ProposalListSchema = z
  .object({ value: ProposalArraySchema })
  .meta({ ref: 'ProposalList' })

export type ProposalList = z.infer<typeof ProposalListSchema>

export const RecoveryResponseSchema = z
  .object({
    fullKeySubmitted: BooleanSchema,
    message: StringSchema,
    recoveryThreshold: Uint64Schema,
    submittedCount: Uint64Schema,
  })
  .meta({ ref: 'RecoveryResponse' })

export type RecoveryResponse = z.infer<typeof RecoveryResponseSchema>

export const ServiceConfigurationSchema = z
  .object({
    maximumNodeCertificateValidityDays: Uint64Schema,
    maximumServiceCertificateValidityDays: Uint64Schema,
    recentCoseProposalsWindowSize: Uint64Schema,
    recoveryThreshold: Uint64Schema,
  })
  .meta({ ref: 'ServiceConfiguration' })

export type ServiceConfiguration = z.infer<typeof ServiceConfigurationSchema>

export const ServiceStatusSchema = z
  .enum(['Opening', 'Open', 'WaitingForRecoveryShares', 'Recovering'])
  .meta({ ref: 'ServiceStatus' })

export type ServiceStatus = z.infer<typeof ServiceStatusSchema>

export const ServiceInfoSchema = z
  .object({
    certificate: StringSchema,
    configuration: ServiceConfigurationSchema.exactOptional(),
    creationTransactionId: TransactionIdSchema.exactOptional(),
    pqCertificate: StringSchema.exactOptional(),
    previousServiceCreationTransactionId: TransactionIdSchema.exactOptional(),
    recoveryCount: Uint64Schema,
    serviceData: JsonSchema,
    status: ServiceStatusSchema,
  })
  .meta({ ref: 'ServiceInfo' })

export type ServiceInfo = z.infer<typeof ServiceInfoSchema>

export const StateDigestSchema = z
  .object({ memberId: MemberIdSchema, stateDigest: StringSchema })
  .meta({ ref: 'StateDigest' })

export type StateDigest = z.infer<typeof StateDigestSchema>

export const TransactionSchema = z
  .object({ status: TxStatusSchema, transactionId: TransactionIdSchema })
  .meta({ ref: 'Transaction' })

export type Transaction = z.infer<typeof TransactionSchema>

export const UserIdSchema = z
  .string()
  .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .max(3552)
  .meta({ ref: 'UserId' })

export type UserId = z.infer<typeof UserIdSchema>

export const UserSchema = z
  .object({ certificate: StringSchema.exactOptional(), userData: JsonSchema, userId: UserIdSchema })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const UserArraySchema = z.array(UserSchema).meta({ ref: 'User_array' })

export type UserArray = z.infer<typeof UserArraySchema>

export const UsersSchema = z.object({ value: UserArraySchema }).meta({ ref: 'Users' })

export type Users = z.infer<typeof UsersSchema>

export const DefaultResponse = {
  content: { 'application/json': { schema: resolver(CCFErrorSchema) } },
  description: 'An error occurred',
}
