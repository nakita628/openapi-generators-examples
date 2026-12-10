import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const Base64stringSchema = v.pipe(
  v.pipe(v.string(), v.base64()),
  v.metadata({ ref: 'base64string' }),
)

export type Base64string = v.InferOutput<typeof Base64stringSchema>

export const QuoteFormatSchema = v.pipe(
  v.picklist(['OE_SGX_v1', 'Insecure_Virtual', 'AMD_SEV_SNP_v1']),
  v.metadata({ ref: 'QuoteFormat' }),
)

export type QuoteFormat = v.InferOutput<typeof QuoteFormatSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'string' }))

export type String = v.InferOutput<typeof StringSchema>

export const NodeIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
    v.maxCodePoints(3552),
  ),
  v.metadata({ ref: 'NodeId' }),
)

export type NodeId = v.InferOutput<typeof NodeIdSchema>

export const AttestationSchema = v.pipe(
  v.object({
    endorsements: Base64stringSchema,
    format: QuoteFormatSchema,
    measurement: v.optional(StringSchema),
    node_id: NodeIdSchema,
    raw: Base64stringSchema,
    uvm_endorsements: v.optional(Base64stringSchema),
  }),
  v.metadata({ ref: 'Attestation' }),
)

export type Attestation = v.InferOutput<typeof AttestationSchema>

export const AttestationArraySchema = v.pipe(
  v.array(AttestationSchema),
  v.metadata({ ref: 'Attestation_array' }),
)

export type AttestationArray = v.InferOutput<typeof AttestationArraySchema>

export const AuthoritySchema = v.pipe(
  v.picklist(['Node', 'Service', 'ACME', 'Unsecured']),
  v.metadata({ ref: 'Authority' }),
)

export type Authority = v.InferOutput<typeof AuthoritySchema>

export const BinarySchema = v.pipe(v.file(), v.metadata({ ref: 'Binary' }))

export type Binary = v.InferOutput<typeof BinarySchema>

export const CCFErrorSchema = v.pipe(
  v.partial(
    v.object({
      error: v.partial(
        v.object({
          code: v.pipe(
            v.string(),
            v.description(
              'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
            ),
          ),
          message: v.pipe(v.string(), v.description('Response error message')),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'CCFError' }),
)

export type CCFError = v.InferOutput<typeof CCFErrorSchema>

export const Uint64Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  v.metadata({ ref: 'uint64' }),
)

export type Uint64 = v.InferOutput<typeof Uint64Schema>

export const ConfigurationNodeInfoSchema = v.pipe(
  v.object({ address: StringSchema, tls_address: v.optional(StringSchema) }),
  v.metadata({ ref: 'Configuration__NodeInfo' }),
)

export type ConfigurationNodeInfo = v.InferOutput<typeof ConfigurationNodeInfoSchema>

export const NodeIdToConfigurationNodeInfoSchema = v.pipe(
  v.record(v.string(), ConfigurationNodeInfoSchema),
  v.metadata({ ref: 'NodeId_to_Configuration__NodeInfo' }),
)

export type NodeIdToConfigurationNodeInfo = v.InferOutput<
  typeof NodeIdToConfigurationNodeInfoSchema
>

export const ConfigurationSchema = v.pipe(
  v.object({ idx: Uint64Schema, nodes: NodeIdToConfigurationNodeInfoSchema, rid: Uint64Schema }),
  v.metadata({ ref: 'Configuration' }),
)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const ConfigurationArraySchema = v.pipe(
  v.array(ConfigurationSchema),
  v.metadata({ ref: 'Configuration_array' }),
)

export type ConfigurationArray = v.InferOutput<typeof ConfigurationArraySchema>

export const ConsensusDetailsAckSchema = v.pipe(
  v.object({ last_received_ms: Uint64Schema, seqno: Uint64Schema }),
  v.metadata({ ref: 'ConsensusDetails__Ack' }),
)

export type ConsensusDetailsAck = v.InferOutput<typeof ConsensusDetailsAckSchema>

export const NodeIdToConsensusDetailsAckSchema = v.pipe(
  v.record(v.string(), ConsensusDetailsAckSchema),
  v.metadata({ ref: 'NodeId_to_ConsensusDetails__Ack' }),
)

export type NodeIdToConsensusDetailsAck = v.InferOutput<typeof NodeIdToConsensusDetailsAckSchema>

export const LeadershipStateSchema = v.pipe(
  v.picklist(['None', 'Leader', 'Follower', 'PreVoteCandidate', 'Candidate']),
  v.metadata({ ref: 'LeadershipState' }),
)

export type LeadershipState = v.InferOutput<typeof LeadershipStateSchema>

export const NodeIdToUint64Schema = v.pipe(
  v.record(v.string(), Uint64Schema),
  v.metadata({ ref: 'NodeId_to_uint64' }),
)

export type NodeIdToUint64 = v.InferOutput<typeof NodeIdToUint64Schema>

export const MembershipStateSchema = v.pipe(
  v.picklist(['Active', 'Retired']),
  v.metadata({ ref: 'MembershipState' }),
)

export type MembershipState = v.InferOutput<typeof MembershipStateSchema>

export const ReconfigurationTypeSchema = v.pipe(
  v.picklist(['OneTransaction', 'TwoTransaction']),
  v.metadata({ ref: 'ReconfigurationType' }),
)

export type ReconfigurationType = v.InferOutput<typeof ReconfigurationTypeSchema>

export const RetirementPhaseSchema = v.pipe(
  v.picklist(['Ordered', 'Signed', 'Completed', 'RetiredCommitted']),
  v.metadata({ ref: 'RetirementPhase' }),
)

export type RetirementPhase = v.InferOutput<typeof RetirementPhaseSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ConsensusDetailsSchema = v.pipe(
  v.object({
    acks: NodeIdToConsensusDetailsAckSchema,
    configs: ConfigurationArraySchema,
    current_view: Uint64Schema,
    leadership_state: v.optional(LeadershipStateSchema),
    learners: v.optional(NodeIdToUint64Schema),
    membership_state: MembershipStateSchema,
    primary_id: v.union([NodeIdSchema, v.nullable(v.null())]),
    reconfiguration_type: v.optional(ReconfigurationTypeSchema),
    retirement_phase: v.optional(RetirementPhaseSchema),
    ticking: BooleanSchema,
  }),
  v.metadata({ ref: 'ConsensusDetails' }),
)

export type ConsensusDetails = v.InferOutput<typeof ConsensusDetailsSchema>

export const ConsensusConfigDetailsSchema = v.pipe(
  v.object({ details: ConsensusDetailsSchema }),
  v.metadata({ ref: 'ConsensusConfigDetails' }),
)

export type ConsensusConfigDetails = v.InferOutput<typeof ConsensusConfigDetailsSchema>

export const ConsensusNodeConfigSchema = v.pipe(
  v.object({ address: StringSchema }),
  v.metadata({ ref: 'ConsensusNodeConfig' }),
)

export type ConsensusNodeConfig = v.InferOutput<typeof ConsensusNodeConfigSchema>

export const ConsensusTypeSchema = v.pipe(
  v.picklist(['CFT', 'BFT']),
  v.metadata({ ref: 'ConsensusType' }),
)

export type ConsensusType = v.InferOutput<typeof ConsensusTypeSchema>

export const CoseSchema = v.pipe(v.file(), v.metadata({ ref: 'Cose' }))

export type Cose = v.InferOutput<typeof CoseSchema>

export const EndorsementSchema = v.pipe(
  v.object({ authority: AuthoritySchema }),
  v.metadata({ ref: 'Endorsement' }),
)

export type Endorsement = v.InferOutput<typeof EndorsementSchema>

export const GetAttestationsOutSchema = v.pipe(
  v.object({ attestations: AttestationArraySchema }),
  v.metadata({ ref: 'GetAttestations__Out' }),
)

export type GetAttestationsOut = v.InferOutput<typeof GetAttestationsOutSchema>

export const TransactionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+$/)),
  v.metadata({ ref: 'TransactionId' }),
)

export type TransactionId = v.InferOutput<typeof TransactionIdSchema>

export const TransactionIdArraySchema = v.pipe(
  v.array(TransactionIdSchema),
  v.metadata({ ref: 'TransactionId_array' }),
)

export type TransactionIdArray = v.InferOutput<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = v.pipe(
  v.object({
    transaction_id: TransactionIdSchema,
    view_history: v.optional(TransactionIdArraySchema),
  }),
  v.metadata({ ref: 'GetCommit__Out' }),
)

export type GetCommitOut = v.InferOutput<typeof GetCommitOutSchema>

export const GetHistoricalCacheInfoOutSchema = v.pipe(
  v.object({ estimated_size: Uint64Schema }),
  v.metadata({ ref: 'GetHistoricalCacheInfo__Out' }),
)

export type GetHistoricalCacheInfoOut = v.InferOutput<typeof GetHistoricalCacheInfoOutSchema>

export const PemSchema = v.pipe(v.string(), v.metadata({ ref: 'Pem' }))

export type Pem = v.InferOutput<typeof PemSchema>

export const JsonSchema = v.pipe(v.any(), v.metadata({ ref: 'json' }))

export type Json = v.InferOutput<typeof JsonSchema>

export const ServiceStatusSchema = v.pipe(
  v.picklist(['Opening', 'Open', 'WaitingForRecoveryShares', 'Recovering']),
  v.metadata({ ref: 'ServiceStatus' }),
)

export type ServiceStatus = v.InferOutput<typeof ServiceStatusSchema>

export const GetNetworkInfoOutSchema = v.pipe(
  v.object({
    current_service_create_txid: v.union([TransactionIdSchema, v.nullable(v.null())]),
    current_view: v.union([Uint64Schema, v.nullable(v.null())]),
    pq_service_certificate: v.optional(PemSchema),
    primary_id: v.union([NodeIdSchema, v.nullable(v.null())]),
    recovery_count: Uint64Schema,
    service_certificate: PemSchema,
    service_data: JsonSchema,
    service_status: ServiceStatusSchema,
  }),
  v.metadata({ ref: 'GetNetworkInfo__Out' }),
)

export type GetNetworkInfoOut = v.InferOutput<typeof GetNetworkInfoOutSchema>

export const NodeInfoNetworkV2NodeToNodeInterfaceSchema = v.pipe(
  v.object({ bind_address: StringSchema, published_address: v.optional(StringSchema) }),
  v.metadata({ ref: 'NodeInfoNetwork_v2__NodeToNodeInterface' }),
)

export type NodeInfoNetworkV2NodeToNodeInterface = v.InferOutput<
  typeof NodeInfoNetworkV2NodeToNodeInterfaceSchema
>

export const StringArraySchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'string_array' }))

export type StringArray = v.InferOutput<typeof StringArraySchema>

export const OperatorFeatureSchema = v.pipe(
  v.picklist(['SnapshotRead', 'LedgerChunkRead', 'SnapshotCreate']),
  v.metadata({ ref: 'OperatorFeature' }),
)

export type OperatorFeature = v.InferOutput<typeof OperatorFeatureSchema>

export const OperatorFeatureSetSchema = v.pipe(
  v.array(OperatorFeatureSchema),
  v.metadata({ ref: 'OperatorFeature_set' }),
)

export type OperatorFeatureSet = v.InferOutput<typeof OperatorFeatureSetSchema>

export const SizeStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+(B|KB|MB|GB|TB|PB)?$/)),
  v.metadata({ ref: 'SizeString' }),
)

export type SizeString = v.InferOutput<typeof SizeStringSchema>

export const Uint32Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
  v.metadata({ ref: 'uint32' }),
)

export type Uint32 = v.InferOutput<typeof Uint32Schema>

export const ParserConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      max_body_size: SizeStringSchema,
      max_header_size: SizeStringSchema,
      max_headers_count: Uint32Schema,
      max_request_target_size: SizeStringSchema,
    }),
  ),
  v.metadata({ ref: 'ParserConfiguration' }),
)

export type ParserConfiguration = v.InferOutput<typeof ParserConfigurationSchema>

export const RedirectionResolutionKindSchema = v.pipe(
  v.picklist(['NodeByRole', 'StaticAddress']),
  v.metadata({ ref: 'RedirectionResolutionKind' }),
)

export type RedirectionResolutionKind = v.InferOutput<typeof RedirectionResolutionKindSchema>

export const RedirectionResolverConfigSchema = v.pipe(
  v.object({ kind: RedirectionResolutionKindSchema, target: v.optional(JsonSchema) }),
  v.metadata({ ref: 'RedirectionResolverConfig' }),
)

export type RedirectionResolverConfig = v.InferOutput<typeof RedirectionResolverConfigSchema>

export const NodeInfoNetworkV2NetInterfaceRedirectionsSchema = v.pipe(
  v.partial(
    v.object({
      to_backup: RedirectionResolverConfigSchema,
      to_primary: RedirectionResolverConfigSchema,
    }),
  ),
  v.metadata({ ref: 'NodeInfoNetwork_v2__NetInterface__Redirections' }),
)

export type NodeInfoNetworkV2NetInterfaceRedirections = v.InferOutput<
  typeof NodeInfoNetworkV2NetInterfaceRedirectionsSchema
>

export const NodeInfoNetworkV2NetInterfaceSchema = v.pipe(
  v.object({
    accepted_endpoints: v.optional(StringArraySchema),
    app_protocol: v.optional(StringSchema),
    bind_address: StringSchema,
    enabled_operator_features: v.optional(OperatorFeatureSetSchema),
    endorsement: v.optional(EndorsementSchema),
    forwarding_timeout_ms: v.optional(Uint64Schema),
    http_configuration: v.optional(ParserConfigurationSchema),
    max_open_sessions_hard: v.optional(Uint64Schema),
    max_open_sessions_soft: v.optional(Uint64Schema),
    protocol: v.optional(StringSchema),
    published_address: v.optional(StringSchema),
    redirections: v.optional(NodeInfoNetworkV2NetInterfaceRedirectionsSchema),
  }),
  v.metadata({ ref: 'NodeInfoNetwork_v2__NetInterface' }),
)

export type NodeInfoNetworkV2NetInterface = v.InferOutput<
  typeof NodeInfoNetworkV2NetInterfaceSchema
>

export const StringToNodeInfoNetworkV2NetInterfaceSchema = v.pipe(
  v.record(v.string(), NodeInfoNetworkV2NetInterfaceSchema),
  v.metadata({ ref: 'string_to_NodeInfoNetwork_v2__NetInterface' }),
)

export type StringToNodeInfoNetworkV2NetInterface = v.InferOutput<
  typeof StringToNodeInfoNetworkV2NetInterfaceSchema
>

export const NodeStatusSchema = v.pipe(
  v.picklist(['Pending', 'Trusted', 'Retired']),
  v.metadata({ ref: 'NodeStatus' }),
)

export type NodeStatus = v.InferOutput<typeof NodeStatusSchema>

export const GetNodeNodeInfoSchema = v.pipe(
  v.object({
    last_written: Uint64Schema,
    node_data: JsonSchema,
    node_id: NodeIdSchema,
    node_to_node_tls_interface: v.optional(NodeInfoNetworkV2NodeToNodeInterfaceSchema),
    primary: BooleanSchema,
    rpc_interfaces: StringToNodeInfoNetworkV2NetInterfaceSchema,
    status: NodeStatusSchema,
  }),
  v.metadata({ ref: 'GetNode__NodeInfo' }),
)

export type GetNodeNodeInfo = v.InferOutput<typeof GetNodeNodeInfoSchema>

export const GetNodeNodeInfoArraySchema = v.pipe(
  v.array(GetNodeNodeInfoSchema),
  v.metadata({ ref: 'GetNode__NodeInfo_array' }),
)

export type GetNodeNodeInfoArray = v.InferOutput<typeof GetNodeNodeInfoArraySchema>

export const GetNodesOutSchema = v.pipe(
  v.object({ nodes: GetNodeNodeInfoArraySchema }),
  v.metadata({ ref: 'GetNodes__Out' }),
)

export type GetNodesOut = v.InferOutput<typeof GetNodesOutSchema>

export const QuoteSchema = v.pipe(
  v.object({
    endorsements: Base64stringSchema,
    format: QuoteFormatSchema,
    measurement: v.optional(StringSchema),
    node_id: NodeIdSchema,
    raw: Base64stringSchema,
    uvm_endorsements: v.optional(Base64stringSchema),
  }),
  v.metadata({ ref: 'Quote' }),
)

export type Quote = v.InferOutput<typeof QuoteSchema>

export const QuoteArraySchema = v.pipe(v.array(QuoteSchema), v.metadata({ ref: 'Quote_array' }))

export type QuoteArray = v.InferOutput<typeof QuoteArraySchema>

export const GetQuotesOutSchema = v.pipe(
  v.object({ quotes: QuoteArraySchema }),
  v.metadata({ ref: 'GetQuotes__Out' }),
)

export type GetQuotesOut = v.InferOutput<typeof GetQuotesOutSchema>

export const GetServicePreviousIdentityOutSchema = v.pipe(
  v.object({ previous_service_identity: PemSchema }),
  v.metadata({ ref: 'GetServicePreviousIdentity__Out' }),
)

export type GetServicePreviousIdentityOut = v.InferOutput<
  typeof GetServicePreviousIdentityOutSchema
>

export const CcfNodeStartupStateSchema = v.pipe(
  v.picklist([
    'Uninitialized',
    'Initialized',
    'Pending',
    'PartOfPublicNetwork',
    'PartOfNetwork',
    'ReadingPublicLedger',
    'ReadingPrivateLedger',
  ]),
  v.metadata({ ref: 'ccf__NodeStartupState' }),
)

export type CcfNodeStartupState = v.InferOutput<typeof CcfNodeStartupStateSchema>

export const GetStateOutSchema = v.pipe(
  v.object({
    last_recovered_seqno: v.optional(Uint64Schema),
    last_signed_seqno: Uint64Schema,
    node_id: NodeIdSchema,
    recovery_target_seqno: v.optional(Uint64Schema),
    startup_seqno: Uint64Schema,
    state: CcfNodeStartupStateSchema,
    stop_notice: BooleanSchema,
  }),
  v.metadata({ ref: 'GetState__Out' }),
)

export type GetStateOut = v.InferOutput<typeof GetStateOutSchema>

export const TxStatusSchema = v.pipe(
  v.picklist(['Unknown', 'Pending', 'Committed', 'Invalid']),
  v.metadata({ ref: 'TxStatus' }),
)

export type TxStatus = v.InferOutput<typeof TxStatusSchema>

export const GetTxStatusOutSchema = v.pipe(
  v.object({ status: TxStatusSchema, transaction_id: TransactionIdSchema }),
  v.metadata({ ref: 'GetTxStatus__Out' }),
)

export type GetTxStatusOut = v.InferOutput<typeof GetTxStatusOutSchema>

export const GetVersionOutSchema = v.pipe(
  v.object({ ccf_version: StringSchema, quickjs_version: StringSchema, unsafe: BooleanSchema }),
  v.metadata({ ref: 'GetVersion__Out' }),
)

export type GetVersionOut = v.InferOutput<typeof GetVersionOutSchema>

export const IdentityTypeSchema = v.pipe(
  v.picklist(['CLASSICAL', 'PQ']),
  v.metadata({ ref: 'IdentityType' }),
)

export type IdentityType = v.InferOutput<typeof IdentityTypeSchema>

export const JWTRefreshMetricsSchema = v.pipe(
  v.object({ attempts: Uint64Schema, failures: Uint64Schema, successes: Uint64Schema }),
  v.metadata({ ref: 'JWTRefreshMetrics' }),
)

export type JWTRefreshMetrics = v.InferOutput<typeof JWTRefreshMetricsSchema>

export const JavaScriptMetricsSchema = v.pipe(
  v.object({
    bytecode_size: Uint64Schema,
    bytecode_used: BooleanSchema,
    max_cached_interpreters: Uint64Schema,
    max_execution_time: Uint64Schema,
    max_heap_size: Uint64Schema,
    max_stack_size: Uint64Schema,
  }),
  v.metadata({ ref: 'JavaScriptMetrics' }),
)

export type JavaScriptMetrics = v.InferOutput<typeof JavaScriptMetricsSchema>

export const SessionMetricsErrorsSchema = v.pipe(
  v.object({
    parsing: Uint64Schema,
    request_header_too_large: Uint64Schema,
    request_payload_too_large: Uint64Schema,
    request_target_too_long: Uint64Schema,
  }),
  v.metadata({ ref: 'SessionMetrics__Errors' }),
)

export type SessionMetricsErrors = v.InferOutput<typeof SessionMetricsErrorsSchema>

export const SessionMetricsPerInterfaceSchema = v.pipe(
  v.object({
    active: Uint64Schema,
    errors: SessionMetricsErrorsSchema,
    hard_cap: Uint64Schema,
    peak: Uint64Schema,
    soft_cap: Uint64Schema,
  }),
  v.metadata({ ref: 'SessionMetrics__PerInterface' }),
)

export type SessionMetricsPerInterface = v.InferOutput<typeof SessionMetricsPerInterfaceSchema>

export const StringToSessionMetricsPerInterfaceSchema = v.pipe(
  v.record(v.string(), SessionMetricsPerInterfaceSchema),
  v.metadata({ ref: 'string_to_SessionMetrics__PerInterface' }),
)

export type StringToSessionMetricsPerInterface = v.InferOutput<
  typeof StringToSessionMetricsPerInterfaceSchema
>

export const SessionMetricsSchema = v.pipe(
  v.object({
    active: Uint64Schema,
    interfaces: StringToSessionMetricsPerInterfaceSchema,
    peak: Uint64Schema,
  }),
  v.metadata({ ref: 'SessionMetrics' }),
)

export type SessionMetrics = v.InferOutput<typeof SessionMetricsSchema>

export const NodeMetricsSchema = v.pipe(
  v.object({ sessions: SessionMetricsSchema }),
  v.metadata({ ref: 'NodeMetrics' }),
)

export type NodeMetrics = v.InferOutput<typeof NodeMetricsSchema>

export const SelfSignedNodeCertificateInfoSchema = v.pipe(
  v.object({ self_signed_certificate: PemSchema }),
  v.metadata({ ref: 'SelfSignedNodeCertificateInfo' }),
)

export type SelfSignedNodeCertificateInfo = v.InferOutput<
  typeof SelfSignedNodeCertificateInfoSchema
>

export const ServiceConfigurationSchema = v.pipe(
  v.object({
    consensus: v.optional(ConsensusTypeSchema),
    maximum_node_certificate_validity_days: v.optional(Uint64Schema),
    maximum_service_certificate_validity_days: v.optional(Uint64Schema),
    recent_cose_proposals_window_size: v.optional(Uint64Schema),
    reconfiguration_type: v.optional(ReconfigurationTypeSchema),
    recovery_threshold: Uint64Schema,
  }),
  v.metadata({ ref: 'ServiceConfiguration' }),
)

export type ServiceConfiguration = v.InferOutput<typeof ServiceConfigurationSchema>

export const StringToConsensusNodeConfigSchema = v.pipe(
  v.record(v.string(), ConsensusNodeConfigSchema),
  v.metadata({ ref: 'string_to_ConsensusNodeConfig' }),
)

export type StringToConsensusNodeConfig = v.InferOutput<typeof StringToConsensusNodeConfigSchema>

export const DefaultResponse = {
  content: { 'application/json': { schema: resolver(CCFErrorSchema) } },
  description: 'An error occurred',
}
