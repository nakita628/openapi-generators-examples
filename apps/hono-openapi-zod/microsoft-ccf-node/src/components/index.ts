import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const Base64stringSchema = z.base64().meta({ ref: 'base64string' })

export type Base64string = z.infer<typeof Base64stringSchema>

export const QuoteFormatSchema = z
  .enum(['OE_SGX_v1', 'Insecure_Virtual', 'AMD_SEV_SNP_v1'])
  .meta({ ref: 'QuoteFormat' })

export type QuoteFormat = z.infer<typeof QuoteFormatSchema>

export const StringSchema = z.string().meta({ ref: 'string' })

export type String = z.infer<typeof StringSchema>

export const NodeIdSchema = z
  .string()
  .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .max(3552)
  .meta({ ref: 'NodeId' })

export type NodeId = z.infer<typeof NodeIdSchema>

export const AttestationSchema = z
  .object({
    endorsements: Base64stringSchema,
    format: QuoteFormatSchema,
    measurement: StringSchema.exactOptional(),
    node_id: NodeIdSchema,
    raw: Base64stringSchema,
    uvm_endorsements: Base64stringSchema.exactOptional(),
  })
  .meta({ ref: 'Attestation' })

export type Attestation = z.infer<typeof AttestationSchema>

export const AttestationArraySchema = z.array(AttestationSchema).meta({ ref: 'Attestation_array' })

export type AttestationArray = z.infer<typeof AttestationArraySchema>

export const AuthoritySchema = z
  .enum(['Node', 'Service', 'ACME', 'Unsecured'])
  .meta({ ref: 'Authority' })

export type Authority = z.infer<typeof AuthoritySchema>

export const BinarySchema = z.file().meta({ ref: 'Binary' })

export type Binary = z.infer<typeof BinarySchema>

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

export const Uint64Schema = z.int().min(0).max(18446744073709552000).meta({ ref: 'uint64' })

export type Uint64 = z.infer<typeof Uint64Schema>

export const ConfigurationNodeInfoSchema = z
  .object({ address: StringSchema, tls_address: StringSchema.exactOptional() })
  .meta({ ref: 'Configuration__NodeInfo' })

export type ConfigurationNodeInfo = z.infer<typeof ConfigurationNodeInfoSchema>

export const NodeIdToConfigurationNodeInfoSchema = z
  .record(z.string(), ConfigurationNodeInfoSchema)
  .meta({ ref: 'NodeId_to_Configuration__NodeInfo' })

export type NodeIdToConfigurationNodeInfo = z.infer<typeof NodeIdToConfigurationNodeInfoSchema>

export const ConfigurationSchema = z
  .object({ idx: Uint64Schema, nodes: NodeIdToConfigurationNodeInfoSchema, rid: Uint64Schema })
  .meta({ ref: 'Configuration' })

export type Configuration = z.infer<typeof ConfigurationSchema>

export const ConfigurationArraySchema = z
  .array(ConfigurationSchema)
  .meta({ ref: 'Configuration_array' })

export type ConfigurationArray = z.infer<typeof ConfigurationArraySchema>

export const ConsensusDetailsAckSchema = z
  .object({ last_received_ms: Uint64Schema, seqno: Uint64Schema })
  .meta({ ref: 'ConsensusDetails__Ack' })

export type ConsensusDetailsAck = z.infer<typeof ConsensusDetailsAckSchema>

export const NodeIdToConsensusDetailsAckSchema = z
  .record(z.string(), ConsensusDetailsAckSchema)
  .meta({ ref: 'NodeId_to_ConsensusDetails__Ack' })

export type NodeIdToConsensusDetailsAck = z.infer<typeof NodeIdToConsensusDetailsAckSchema>

export const LeadershipStateSchema = z
  .enum(['None', 'Leader', 'Follower', 'PreVoteCandidate', 'Candidate'])
  .meta({ ref: 'LeadershipState' })

export type LeadershipState = z.infer<typeof LeadershipStateSchema>

export const NodeIdToUint64Schema = z
  .record(z.string(), Uint64Schema)
  .meta({ ref: 'NodeId_to_uint64' })

export type NodeIdToUint64 = z.infer<typeof NodeIdToUint64Schema>

export const MembershipStateSchema = z.enum(['Active', 'Retired']).meta({ ref: 'MembershipState' })

export type MembershipState = z.infer<typeof MembershipStateSchema>

export const ReconfigurationTypeSchema = z
  .enum(['OneTransaction', 'TwoTransaction'])
  .meta({ ref: 'ReconfigurationType' })

export type ReconfigurationType = z.infer<typeof ReconfigurationTypeSchema>

export const RetirementPhaseSchema = z
  .enum(['Ordered', 'Signed', 'Completed', 'RetiredCommitted'])
  .meta({ ref: 'RetirementPhase' })

export type RetirementPhase = z.infer<typeof RetirementPhaseSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const ConsensusDetailsSchema = z
  .object({
    acks: NodeIdToConsensusDetailsAckSchema,
    configs: ConfigurationArraySchema,
    current_view: Uint64Schema,
    leadership_state: LeadershipStateSchema.exactOptional(),
    learners: NodeIdToUint64Schema.exactOptional(),
    membership_state: MembershipStateSchema,
    primary_id: z.union([NodeIdSchema, z.literal(null).nullable()]),
    reconfiguration_type: ReconfigurationTypeSchema.exactOptional(),
    retirement_phase: RetirementPhaseSchema.exactOptional(),
    ticking: BooleanSchema,
  })
  .meta({ ref: 'ConsensusDetails' })

export type ConsensusDetails = z.infer<typeof ConsensusDetailsSchema>

export const ConsensusConfigDetailsSchema = z
  .object({ details: ConsensusDetailsSchema })
  .meta({ ref: 'ConsensusConfigDetails' })

export type ConsensusConfigDetails = z.infer<typeof ConsensusConfigDetailsSchema>

export const ConsensusNodeConfigSchema = z
  .object({ address: StringSchema })
  .meta({ ref: 'ConsensusNodeConfig' })

export type ConsensusNodeConfig = z.infer<typeof ConsensusNodeConfigSchema>

export const ConsensusTypeSchema = z.enum(['CFT', 'BFT']).meta({ ref: 'ConsensusType' })

export type ConsensusType = z.infer<typeof ConsensusTypeSchema>

export const CoseSchema = z.file().meta({ ref: 'Cose' })

export type Cose = z.infer<typeof CoseSchema>

export const EndorsementSchema = z
  .object({ authority: AuthoritySchema })
  .meta({ ref: 'Endorsement' })

export type Endorsement = z.infer<typeof EndorsementSchema>

export const GetAttestationsOutSchema = z
  .object({ attestations: AttestationArraySchema })
  .meta({ ref: 'GetAttestations__Out' })

export type GetAttestationsOut = z.infer<typeof GetAttestationsOutSchema>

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

export const GetHistoricalCacheInfoOutSchema = z
  .object({ estimated_size: Uint64Schema })
  .meta({ ref: 'GetHistoricalCacheInfo__Out' })

export type GetHistoricalCacheInfoOut = z.infer<typeof GetHistoricalCacheInfoOutSchema>

export const PemSchema = z.string().meta({ ref: 'Pem' })

export type Pem = z.infer<typeof PemSchema>

export const JsonSchema = z.any().meta({ ref: 'json' })

export type Json = z.infer<typeof JsonSchema>

export const ServiceStatusSchema = z
  .enum(['Opening', 'Open', 'WaitingForRecoveryShares', 'Recovering'])
  .meta({ ref: 'ServiceStatus' })

export type ServiceStatus = z.infer<typeof ServiceStatusSchema>

export const GetNetworkInfoOutSchema = z
  .object({
    current_service_create_txid: z.union([TransactionIdSchema, z.literal(null).nullable()]),
    current_view: z.union([Uint64Schema, z.literal(null).nullable()]),
    pq_service_certificate: PemSchema.exactOptional(),
    primary_id: z.union([NodeIdSchema, z.literal(null).nullable()]),
    recovery_count: Uint64Schema,
    service_certificate: PemSchema,
    service_data: JsonSchema,
    service_status: ServiceStatusSchema,
  })
  .meta({ ref: 'GetNetworkInfo__Out' })

export type GetNetworkInfoOut = z.infer<typeof GetNetworkInfoOutSchema>

export const NodeInfoNetworkV2NodeToNodeInterfaceSchema = z
  .object({ bind_address: StringSchema, published_address: StringSchema.exactOptional() })
  .meta({ ref: 'NodeInfoNetwork_v2__NodeToNodeInterface' })

export type NodeInfoNetworkV2NodeToNodeInterface = z.infer<
  typeof NodeInfoNetworkV2NodeToNodeInterfaceSchema
>

export const StringArraySchema = z.array(StringSchema).meta({ ref: 'string_array' })

export type StringArray = z.infer<typeof StringArraySchema>

export const OperatorFeatureSchema = z
  .enum(['SnapshotRead', 'LedgerChunkRead', 'SnapshotCreate'])
  .meta({ ref: 'OperatorFeature' })

export type OperatorFeature = z.infer<typeof OperatorFeatureSchema>

export const OperatorFeatureSetSchema = z
  .array(OperatorFeatureSchema)
  .meta({ ref: 'OperatorFeature_set' })

export type OperatorFeatureSet = z.infer<typeof OperatorFeatureSetSchema>

export const SizeStringSchema = z
  .string()
  .regex(/^[0-9]+(B|KB|MB|GB|TB|PB)?$/)
  .meta({ ref: 'SizeString' })

export type SizeString = z.infer<typeof SizeStringSchema>

export const Uint32Schema = z.int().min(0).max(4294967295).meta({ ref: 'uint32' })

export type Uint32 = z.infer<typeof Uint32Schema>

export const ParserConfigurationSchema = z
  .object({
    max_body_size: SizeStringSchema.exactOptional(),
    max_header_size: SizeStringSchema.exactOptional(),
    max_headers_count: Uint32Schema.exactOptional(),
    max_request_target_size: SizeStringSchema.exactOptional(),
  })
  .meta({ ref: 'ParserConfiguration' })

export type ParserConfiguration = z.infer<typeof ParserConfigurationSchema>

export const RedirectionResolutionKindSchema = z
  .enum(['NodeByRole', 'StaticAddress'])
  .meta({ ref: 'RedirectionResolutionKind' })

export type RedirectionResolutionKind = z.infer<typeof RedirectionResolutionKindSchema>

export const RedirectionResolverConfigSchema = z
  .object({ kind: RedirectionResolutionKindSchema, target: JsonSchema.exactOptional() })
  .meta({ ref: 'RedirectionResolverConfig' })

export type RedirectionResolverConfig = z.infer<typeof RedirectionResolverConfigSchema>

export const NodeInfoNetworkV2NetInterfaceRedirectionsSchema = z
  .object({
    to_backup: RedirectionResolverConfigSchema.exactOptional(),
    to_primary: RedirectionResolverConfigSchema.exactOptional(),
  })
  .meta({ ref: 'NodeInfoNetwork_v2__NetInterface__Redirections' })

export type NodeInfoNetworkV2NetInterfaceRedirections = z.infer<
  typeof NodeInfoNetworkV2NetInterfaceRedirectionsSchema
>

export const NodeInfoNetworkV2NetInterfaceSchema = z
  .object({
    accepted_endpoints: StringArraySchema.exactOptional(),
    app_protocol: StringSchema.exactOptional(),
    bind_address: StringSchema,
    enabled_operator_features: OperatorFeatureSetSchema.exactOptional(),
    endorsement: EndorsementSchema.exactOptional(),
    forwarding_timeout_ms: Uint64Schema.exactOptional(),
    http_configuration: ParserConfigurationSchema.exactOptional(),
    max_open_sessions_hard: Uint64Schema.exactOptional(),
    max_open_sessions_soft: Uint64Schema.exactOptional(),
    protocol: StringSchema.exactOptional(),
    published_address: StringSchema.exactOptional(),
    redirections: NodeInfoNetworkV2NetInterfaceRedirectionsSchema.exactOptional(),
  })
  .meta({ ref: 'NodeInfoNetwork_v2__NetInterface' })

export type NodeInfoNetworkV2NetInterface = z.infer<typeof NodeInfoNetworkV2NetInterfaceSchema>

export const StringToNodeInfoNetworkV2NetInterfaceSchema = z
  .record(z.string(), NodeInfoNetworkV2NetInterfaceSchema)
  .meta({ ref: 'string_to_NodeInfoNetwork_v2__NetInterface' })

export type StringToNodeInfoNetworkV2NetInterface = z.infer<
  typeof StringToNodeInfoNetworkV2NetInterfaceSchema
>

export const NodeStatusSchema = z
  .enum(['Pending', 'Trusted', 'Retired'])
  .meta({ ref: 'NodeStatus' })

export type NodeStatus = z.infer<typeof NodeStatusSchema>

export const GetNodeNodeInfoSchema = z
  .object({
    last_written: Uint64Schema,
    node_data: JsonSchema,
    node_id: NodeIdSchema,
    node_to_node_tls_interface: NodeInfoNetworkV2NodeToNodeInterfaceSchema.exactOptional(),
    primary: BooleanSchema,
    rpc_interfaces: StringToNodeInfoNetworkV2NetInterfaceSchema,
    status: NodeStatusSchema,
  })
  .meta({ ref: 'GetNode__NodeInfo' })

export type GetNodeNodeInfo = z.infer<typeof GetNodeNodeInfoSchema>

export const GetNodeNodeInfoArraySchema = z
  .array(GetNodeNodeInfoSchema)
  .meta({ ref: 'GetNode__NodeInfo_array' })

export type GetNodeNodeInfoArray = z.infer<typeof GetNodeNodeInfoArraySchema>

export const GetNodesOutSchema = z
  .object({ nodes: GetNodeNodeInfoArraySchema })
  .meta({ ref: 'GetNodes__Out' })

export type GetNodesOut = z.infer<typeof GetNodesOutSchema>

export const QuoteSchema = z
  .object({
    endorsements: Base64stringSchema,
    format: QuoteFormatSchema,
    measurement: StringSchema.exactOptional(),
    node_id: NodeIdSchema,
    raw: Base64stringSchema,
    uvm_endorsements: Base64stringSchema.exactOptional(),
  })
  .meta({ ref: 'Quote' })

export type Quote = z.infer<typeof QuoteSchema>

export const QuoteArraySchema = z.array(QuoteSchema).meta({ ref: 'Quote_array' })

export type QuoteArray = z.infer<typeof QuoteArraySchema>

export const GetQuotesOutSchema = z
  .object({ quotes: QuoteArraySchema })
  .meta({ ref: 'GetQuotes__Out' })

export type GetQuotesOut = z.infer<typeof GetQuotesOutSchema>

export const GetServicePreviousIdentityOutSchema = z
  .object({ previous_service_identity: PemSchema })
  .meta({ ref: 'GetServicePreviousIdentity__Out' })

export type GetServicePreviousIdentityOut = z.infer<typeof GetServicePreviousIdentityOutSchema>

export const CcfNodeStartupStateSchema = z
  .enum([
    'Uninitialized',
    'Initialized',
    'Pending',
    'PartOfPublicNetwork',
    'PartOfNetwork',
    'ReadingPublicLedger',
    'ReadingPrivateLedger',
  ])
  .meta({ ref: 'ccf__NodeStartupState' })

export type CcfNodeStartupState = z.infer<typeof CcfNodeStartupStateSchema>

export const GetStateOutSchema = z
  .object({
    last_recovered_seqno: Uint64Schema.exactOptional(),
    last_signed_seqno: Uint64Schema,
    node_id: NodeIdSchema,
    recovery_target_seqno: Uint64Schema.exactOptional(),
    startup_seqno: Uint64Schema,
    state: CcfNodeStartupStateSchema,
    stop_notice: BooleanSchema,
  })
  .meta({ ref: 'GetState__Out' })

export type GetStateOut = z.infer<typeof GetStateOutSchema>

export const TxStatusSchema = z
  .enum(['Unknown', 'Pending', 'Committed', 'Invalid'])
  .meta({ ref: 'TxStatus' })

export type TxStatus = z.infer<typeof TxStatusSchema>

export const GetTxStatusOutSchema = z
  .object({ status: TxStatusSchema, transaction_id: TransactionIdSchema })
  .meta({ ref: 'GetTxStatus__Out' })

export type GetTxStatusOut = z.infer<typeof GetTxStatusOutSchema>

export const GetVersionOutSchema = z
  .object({ ccf_version: StringSchema, quickjs_version: StringSchema, unsafe: BooleanSchema })
  .meta({ ref: 'GetVersion__Out' })

export type GetVersionOut = z.infer<typeof GetVersionOutSchema>

export const IdentityTypeSchema = z.enum(['CLASSICAL', 'PQ']).meta({ ref: 'IdentityType' })

export type IdentityType = z.infer<typeof IdentityTypeSchema>

export const JWTRefreshMetricsSchema = z
  .object({ attempts: Uint64Schema, failures: Uint64Schema, successes: Uint64Schema })
  .meta({ ref: 'JWTRefreshMetrics' })

export type JWTRefreshMetrics = z.infer<typeof JWTRefreshMetricsSchema>

export const JavaScriptMetricsSchema = z
  .object({
    bytecode_size: Uint64Schema,
    bytecode_used: BooleanSchema,
    max_cached_interpreters: Uint64Schema,
    max_execution_time: Uint64Schema,
    max_heap_size: Uint64Schema,
    max_stack_size: Uint64Schema,
  })
  .meta({ ref: 'JavaScriptMetrics' })

export type JavaScriptMetrics = z.infer<typeof JavaScriptMetricsSchema>

export const SessionMetricsErrorsSchema = z
  .object({
    parsing: Uint64Schema,
    request_header_too_large: Uint64Schema,
    request_payload_too_large: Uint64Schema,
    request_target_too_long: Uint64Schema,
  })
  .meta({ ref: 'SessionMetrics__Errors' })

export type SessionMetricsErrors = z.infer<typeof SessionMetricsErrorsSchema>

export const SessionMetricsPerInterfaceSchema = z
  .object({
    active: Uint64Schema,
    errors: SessionMetricsErrorsSchema,
    hard_cap: Uint64Schema,
    peak: Uint64Schema,
    soft_cap: Uint64Schema,
  })
  .meta({ ref: 'SessionMetrics__PerInterface' })

export type SessionMetricsPerInterface = z.infer<typeof SessionMetricsPerInterfaceSchema>

export const StringToSessionMetricsPerInterfaceSchema = z
  .record(z.string(), SessionMetricsPerInterfaceSchema)
  .meta({ ref: 'string_to_SessionMetrics__PerInterface' })

export type StringToSessionMetricsPerInterface = z.infer<
  typeof StringToSessionMetricsPerInterfaceSchema
>

export const SessionMetricsSchema = z
  .object({
    active: Uint64Schema,
    interfaces: StringToSessionMetricsPerInterfaceSchema,
    peak: Uint64Schema,
  })
  .meta({ ref: 'SessionMetrics' })

export type SessionMetrics = z.infer<typeof SessionMetricsSchema>

export const NodeMetricsSchema = z
  .object({ sessions: SessionMetricsSchema })
  .meta({ ref: 'NodeMetrics' })

export type NodeMetrics = z.infer<typeof NodeMetricsSchema>

export const SelfSignedNodeCertificateInfoSchema = z
  .object({ self_signed_certificate: PemSchema })
  .meta({ ref: 'SelfSignedNodeCertificateInfo' })

export type SelfSignedNodeCertificateInfo = z.infer<typeof SelfSignedNodeCertificateInfoSchema>

export const ServiceConfigurationSchema = z
  .object({
    consensus: ConsensusTypeSchema.exactOptional(),
    maximum_node_certificate_validity_days: Uint64Schema.exactOptional(),
    maximum_service_certificate_validity_days: Uint64Schema.exactOptional(),
    recent_cose_proposals_window_size: Uint64Schema.exactOptional(),
    reconfiguration_type: ReconfigurationTypeSchema.exactOptional(),
    recovery_threshold: Uint64Schema,
  })
  .meta({ ref: 'ServiceConfiguration' })

export type ServiceConfiguration = z.infer<typeof ServiceConfigurationSchema>

export const StringToConsensusNodeConfigSchema = z
  .record(z.string(), ConsensusNodeConfigSchema)
  .meta({ ref: 'string_to_ConsensusNodeConfig' })

export type StringToConsensusNodeConfig = z.infer<typeof StringToConsensusNodeConfigSchema>

export const DefaultResponse = {
  content: { 'application/json': { schema: resolver(CCFErrorSchema) } },
  description: 'An error occurred',
}
