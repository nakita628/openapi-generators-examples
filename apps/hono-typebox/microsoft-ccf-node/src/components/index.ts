import { Type, type Static } from 'typebox'

export const Base64stringSchema = Type.String()

export type Base64string = Static<typeof Base64stringSchema>

export const QuoteFormatSchema = Type.Union([
  Type.Literal('OE_SGX_v1'),
  Type.Literal('Insecure_Virtual'),
  Type.Literal('AMD_SEV_SNP_v1'),
])

export type QuoteFormat = Static<typeof QuoteFormatSchema>

export const StringSchema = Type.String()

export type String = Static<typeof StringSchema>

export const NodeIdSchema = Type.String({
  pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
  maxLength: 3552,
})

export type NodeId = Static<typeof NodeIdSchema>

export const AttestationSchema = Type.Object({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  measurement: Type.Optional(StringSchema),
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  uvm_endorsements: Type.Optional(Base64stringSchema),
})

export type Attestation = Static<typeof AttestationSchema>

export const AttestationArraySchema = Type.Array(AttestationSchema)

export type AttestationArray = Static<typeof AttestationArraySchema>

export const AuthoritySchema = Type.Union([
  Type.Literal('Node'),
  Type.Literal('Service'),
  Type.Literal('ACME'),
  Type.Literal('Unsecured'),
])

export type Authority = Static<typeof AuthoritySchema>

export const BinarySchema = Type.String()

export type Binary = Static<typeof BinarySchema>

export const CCFErrorSchema = Type.Object({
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
})

export type CCFError = Static<typeof CCFErrorSchema>

export const Uint64Schema = Type.Integer({ minimum: 0, maximum: 18446744073709552000 })

export type Uint64 = Static<typeof Uint64Schema>

export const ConfigurationNodeInfoSchema = Type.Object({
  address: StringSchema,
  tls_address: Type.Optional(StringSchema),
})

export type ConfigurationNodeInfo = Static<typeof ConfigurationNodeInfoSchema>

export const NodeIdToConfigurationNodeInfoSchema = Type.Record(
  Type.String(),
  ConfigurationNodeInfoSchema,
)

export type NodeIdToConfigurationNodeInfo = Static<typeof NodeIdToConfigurationNodeInfoSchema>

export const ConfigurationSchema = Type.Object({
  idx: Uint64Schema,
  nodes: NodeIdToConfigurationNodeInfoSchema,
  rid: Uint64Schema,
})

export type Configuration = Static<typeof ConfigurationSchema>

export const ConfigurationArraySchema = Type.Array(ConfigurationSchema)

export type ConfigurationArray = Static<typeof ConfigurationArraySchema>

export const ConsensusDetailsAckSchema = Type.Object({
  last_received_ms: Uint64Schema,
  seqno: Uint64Schema,
})

export type ConsensusDetailsAck = Static<typeof ConsensusDetailsAckSchema>

export const NodeIdToConsensusDetailsAckSchema = Type.Record(
  Type.String(),
  ConsensusDetailsAckSchema,
)

export type NodeIdToConsensusDetailsAck = Static<typeof NodeIdToConsensusDetailsAckSchema>

export const LeadershipStateSchema = Type.Union([
  Type.Literal('None'),
  Type.Literal('Leader'),
  Type.Literal('Follower'),
  Type.Literal('PreVoteCandidate'),
  Type.Literal('Candidate'),
])

export type LeadershipState = Static<typeof LeadershipStateSchema>

export const NodeIdToUint64Schema = Type.Record(Type.String(), Uint64Schema)

export type NodeIdToUint64 = Static<typeof NodeIdToUint64Schema>

export const MembershipStateSchema = Type.Union([Type.Literal('Active'), Type.Literal('Retired')])

export type MembershipState = Static<typeof MembershipStateSchema>

export const ReconfigurationTypeSchema = Type.Union([
  Type.Literal('OneTransaction'),
  Type.Literal('TwoTransaction'),
])

export type ReconfigurationType = Static<typeof ReconfigurationTypeSchema>

export const RetirementPhaseSchema = Type.Union([
  Type.Literal('Ordered'),
  Type.Literal('Signed'),
  Type.Literal('Completed'),
  Type.Literal('RetiredCommitted'),
])

export type RetirementPhase = Static<typeof RetirementPhaseSchema>

export const BooleanSchema = Type.Boolean()

export type Boolean = Static<typeof BooleanSchema>

export const ConsensusDetailsSchema = Type.Object({
  acks: NodeIdToConsensusDetailsAckSchema,
  configs: ConfigurationArraySchema,
  current_view: Uint64Schema,
  leadership_state: Type.Optional(LeadershipStateSchema),
  learners: Type.Optional(NodeIdToUint64Schema),
  membership_state: MembershipStateSchema,
  primary_id: Type.Union([NodeIdSchema, Type.Union([Type.Null(), Type.Null()])]),
  reconfiguration_type: Type.Optional(ReconfigurationTypeSchema),
  retirement_phase: Type.Optional(RetirementPhaseSchema),
  ticking: BooleanSchema,
})

export type ConsensusDetails = Static<typeof ConsensusDetailsSchema>

export const ConsensusConfigDetailsSchema = Type.Object({ details: ConsensusDetailsSchema })

export type ConsensusConfigDetails = Static<typeof ConsensusConfigDetailsSchema>

export const ConsensusNodeConfigSchema = Type.Object({ address: StringSchema })

export type ConsensusNodeConfig = Static<typeof ConsensusNodeConfigSchema>

export const ConsensusTypeSchema = Type.Union([Type.Literal('CFT'), Type.Literal('BFT')])

export type ConsensusType = Static<typeof ConsensusTypeSchema>

export const CoseSchema = Type.String()

export type Cose = Static<typeof CoseSchema>

export const EndorsementSchema = Type.Object({ authority: AuthoritySchema })

export type Endorsement = Static<typeof EndorsementSchema>

export const GetAttestationsOutSchema = Type.Object({ attestations: AttestationArraySchema })

export type GetAttestationsOut = Static<typeof GetAttestationsOutSchema>

export const TransactionIdSchema = Type.String({ pattern: '^[0-9]+\\.[0-9]+$' })

export type TransactionId = Static<typeof TransactionIdSchema>

export const TransactionIdArraySchema = Type.Array(TransactionIdSchema)

export type TransactionIdArray = Static<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = Type.Object({
  transaction_id: TransactionIdSchema,
  view_history: Type.Optional(TransactionIdArraySchema),
})

export type GetCommitOut = Static<typeof GetCommitOutSchema>

export const GetHistoricalCacheInfoOutSchema = Type.Object({ estimated_size: Uint64Schema })

export type GetHistoricalCacheInfoOut = Static<typeof GetHistoricalCacheInfoOutSchema>

export const PemSchema = Type.String()

export type Pem = Static<typeof PemSchema>

export const JsonSchema = Type.Any()

export type Json = Static<typeof JsonSchema>

export const ServiceStatusSchema = Type.Union([
  Type.Literal('Opening'),
  Type.Literal('Open'),
  Type.Literal('WaitingForRecoveryShares'),
  Type.Literal('Recovering'),
])

export type ServiceStatus = Static<typeof ServiceStatusSchema>

export const GetNetworkInfoOutSchema = Type.Object({
  current_service_create_txid: Type.Union([
    TransactionIdSchema,
    Type.Union([Type.Null(), Type.Null()]),
  ]),
  current_view: Type.Union([Uint64Schema, Type.Union([Type.Null(), Type.Null()])]),
  pq_service_certificate: Type.Optional(PemSchema),
  primary_id: Type.Union([NodeIdSchema, Type.Union([Type.Null(), Type.Null()])]),
  recovery_count: Uint64Schema,
  service_certificate: PemSchema,
  service_data: JsonSchema,
  service_status: ServiceStatusSchema,
})

export type GetNetworkInfoOut = Static<typeof GetNetworkInfoOutSchema>

export const NodeInfoNetworkV2NodeToNodeInterfaceSchema = Type.Object({
  bind_address: StringSchema,
  published_address: Type.Optional(StringSchema),
})

export type NodeInfoNetworkV2NodeToNodeInterface = Static<
  typeof NodeInfoNetworkV2NodeToNodeInterfaceSchema
>

export const StringArraySchema = Type.Array(StringSchema)

export type StringArray = Static<typeof StringArraySchema>

export const OperatorFeatureSchema = Type.Union([
  Type.Literal('SnapshotRead'),
  Type.Literal('LedgerChunkRead'),
  Type.Literal('SnapshotCreate'),
])

export type OperatorFeature = Static<typeof OperatorFeatureSchema>

export const OperatorFeatureSetSchema = Type.Array(OperatorFeatureSchema)

export type OperatorFeatureSet = Static<typeof OperatorFeatureSetSchema>

export const SizeStringSchema = Type.String({ pattern: '^[0-9]+(B|KB|MB|GB|TB|PB)?$' })

export type SizeString = Static<typeof SizeStringSchema>

export const Uint32Schema = Type.Integer({ minimum: 0, maximum: 4294967295 })

export type Uint32 = Static<typeof Uint32Schema>

export const ParserConfigurationSchema = Type.Object({
  max_body_size: Type.Optional(SizeStringSchema),
  max_header_size: Type.Optional(SizeStringSchema),
  max_headers_count: Type.Optional(Uint32Schema),
  max_request_target_size: Type.Optional(SizeStringSchema),
})

export type ParserConfiguration = Static<typeof ParserConfigurationSchema>

export const RedirectionResolutionKindSchema = Type.Union([
  Type.Literal('NodeByRole'),
  Type.Literal('StaticAddress'),
])

export type RedirectionResolutionKind = Static<typeof RedirectionResolutionKindSchema>

export const RedirectionResolverConfigSchema = Type.Object({
  kind: RedirectionResolutionKindSchema,
  target: Type.Optional(JsonSchema),
})

export type RedirectionResolverConfig = Static<typeof RedirectionResolverConfigSchema>

export const NodeInfoNetworkV2NetInterfaceRedirectionsSchema = Type.Object({
  to_backup: Type.Optional(RedirectionResolverConfigSchema),
  to_primary: Type.Optional(RedirectionResolverConfigSchema),
})

export type NodeInfoNetworkV2NetInterfaceRedirections = Static<
  typeof NodeInfoNetworkV2NetInterfaceRedirectionsSchema
>

export const NodeInfoNetworkV2NetInterfaceSchema = Type.Object({
  accepted_endpoints: Type.Optional(StringArraySchema),
  app_protocol: Type.Optional(StringSchema),
  bind_address: StringSchema,
  enabled_operator_features: Type.Optional(OperatorFeatureSetSchema),
  endorsement: Type.Optional(EndorsementSchema),
  forwarding_timeout_ms: Type.Optional(Uint64Schema),
  http_configuration: Type.Optional(ParserConfigurationSchema),
  max_open_sessions_hard: Type.Optional(Uint64Schema),
  max_open_sessions_soft: Type.Optional(Uint64Schema),
  protocol: Type.Optional(StringSchema),
  published_address: Type.Optional(StringSchema),
  redirections: Type.Optional(NodeInfoNetworkV2NetInterfaceRedirectionsSchema),
})

export type NodeInfoNetworkV2NetInterface = Static<typeof NodeInfoNetworkV2NetInterfaceSchema>

export const StringToNodeInfoNetworkV2NetInterfaceSchema = Type.Record(
  Type.String(),
  NodeInfoNetworkV2NetInterfaceSchema,
)

export type StringToNodeInfoNetworkV2NetInterface = Static<
  typeof StringToNodeInfoNetworkV2NetInterfaceSchema
>

export const NodeStatusSchema = Type.Union([
  Type.Literal('Pending'),
  Type.Literal('Trusted'),
  Type.Literal('Retired'),
])

export type NodeStatus = Static<typeof NodeStatusSchema>

export const GetNodeNodeInfoSchema = Type.Object({
  last_written: Uint64Schema,
  node_data: JsonSchema,
  node_id: NodeIdSchema,
  node_to_node_tls_interface: Type.Optional(NodeInfoNetworkV2NodeToNodeInterfaceSchema),
  primary: BooleanSchema,
  rpc_interfaces: StringToNodeInfoNetworkV2NetInterfaceSchema,
  status: NodeStatusSchema,
})

export type GetNodeNodeInfo = Static<typeof GetNodeNodeInfoSchema>

export const GetNodeNodeInfoArraySchema = Type.Array(GetNodeNodeInfoSchema)

export type GetNodeNodeInfoArray = Static<typeof GetNodeNodeInfoArraySchema>

export const GetNodesOutSchema = Type.Object({ nodes: GetNodeNodeInfoArraySchema })

export type GetNodesOut = Static<typeof GetNodesOutSchema>

export const QuoteSchema = Type.Object({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  measurement: Type.Optional(StringSchema),
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  uvm_endorsements: Type.Optional(Base64stringSchema),
})

export type Quote = Static<typeof QuoteSchema>

export const QuoteArraySchema = Type.Array(QuoteSchema)

export type QuoteArray = Static<typeof QuoteArraySchema>

export const GetQuotesOutSchema = Type.Object({ quotes: QuoteArraySchema })

export type GetQuotesOut = Static<typeof GetQuotesOutSchema>

export const GetServicePreviousIdentityOutSchema = Type.Object({
  previous_service_identity: PemSchema,
})

export type GetServicePreviousIdentityOut = Static<typeof GetServicePreviousIdentityOutSchema>

export const CcfNodeStartupStateSchema = Type.Union([
  Type.Literal('Uninitialized'),
  Type.Literal('Initialized'),
  Type.Literal('Pending'),
  Type.Literal('PartOfPublicNetwork'),
  Type.Literal('PartOfNetwork'),
  Type.Literal('ReadingPublicLedger'),
  Type.Literal('ReadingPrivateLedger'),
])

export type CcfNodeStartupState = Static<typeof CcfNodeStartupStateSchema>

export const GetStateOutSchema = Type.Object({
  last_recovered_seqno: Type.Optional(Uint64Schema),
  last_signed_seqno: Uint64Schema,
  node_id: NodeIdSchema,
  recovery_target_seqno: Type.Optional(Uint64Schema),
  startup_seqno: Uint64Schema,
  state: CcfNodeStartupStateSchema,
  stop_notice: BooleanSchema,
})

export type GetStateOut = Static<typeof GetStateOutSchema>

export const TxStatusSchema = Type.Union([
  Type.Literal('Unknown'),
  Type.Literal('Pending'),
  Type.Literal('Committed'),
  Type.Literal('Invalid'),
])

export type TxStatus = Static<typeof TxStatusSchema>

export const GetTxStatusOutSchema = Type.Object({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOut = Static<typeof GetTxStatusOutSchema>

export const GetVersionOutSchema = Type.Object({
  ccf_version: StringSchema,
  quickjs_version: StringSchema,
  unsafe: BooleanSchema,
})

export type GetVersionOut = Static<typeof GetVersionOutSchema>

export const IdentityTypeSchema = Type.Union([Type.Literal('CLASSICAL'), Type.Literal('PQ')])

export type IdentityType = Static<typeof IdentityTypeSchema>

export const JWTRefreshMetricsSchema = Type.Object({
  attempts: Uint64Schema,
  failures: Uint64Schema,
  successes: Uint64Schema,
})

export type JWTRefreshMetrics = Static<typeof JWTRefreshMetricsSchema>

export const JavaScriptMetricsSchema = Type.Object({
  bytecode_size: Uint64Schema,
  bytecode_used: BooleanSchema,
  max_cached_interpreters: Uint64Schema,
  max_execution_time: Uint64Schema,
  max_heap_size: Uint64Schema,
  max_stack_size: Uint64Schema,
})

export type JavaScriptMetrics = Static<typeof JavaScriptMetricsSchema>

export const SessionMetricsErrorsSchema = Type.Object({
  parsing: Uint64Schema,
  request_header_too_large: Uint64Schema,
  request_payload_too_large: Uint64Schema,
  request_target_too_long: Uint64Schema,
})

export type SessionMetricsErrors = Static<typeof SessionMetricsErrorsSchema>

export const SessionMetricsPerInterfaceSchema = Type.Object({
  active: Uint64Schema,
  errors: SessionMetricsErrorsSchema,
  hard_cap: Uint64Schema,
  peak: Uint64Schema,
  soft_cap: Uint64Schema,
})

export type SessionMetricsPerInterface = Static<typeof SessionMetricsPerInterfaceSchema>

export const StringToSessionMetricsPerInterfaceSchema = Type.Record(
  Type.String(),
  SessionMetricsPerInterfaceSchema,
)

export type StringToSessionMetricsPerInterface = Static<
  typeof StringToSessionMetricsPerInterfaceSchema
>

export const SessionMetricsSchema = Type.Object({
  active: Uint64Schema,
  interfaces: StringToSessionMetricsPerInterfaceSchema,
  peak: Uint64Schema,
})

export type SessionMetrics = Static<typeof SessionMetricsSchema>

export const NodeMetricsSchema = Type.Object({ sessions: SessionMetricsSchema })

export type NodeMetrics = Static<typeof NodeMetricsSchema>

export const SelfSignedNodeCertificateInfoSchema = Type.Object({
  self_signed_certificate: PemSchema,
})

export type SelfSignedNodeCertificateInfo = Static<typeof SelfSignedNodeCertificateInfoSchema>

export const ServiceConfigurationSchema = Type.Object({
  consensus: Type.Optional(ConsensusTypeSchema),
  maximum_node_certificate_validity_days: Type.Optional(Uint64Schema),
  maximum_service_certificate_validity_days: Type.Optional(Uint64Schema),
  recent_cose_proposals_window_size: Type.Optional(Uint64Schema),
  reconfiguration_type: Type.Optional(ReconfigurationTypeSchema),
  recovery_threshold: Uint64Schema,
})

export type ServiceConfiguration = Static<typeof ServiceConfigurationSchema>

export const StringToConsensusNodeConfigSchema = Type.Record(
  Type.String(),
  ConsensusNodeConfigSchema,
)

export type StringToConsensusNodeConfig = Static<typeof StringToConsensusNodeConfigSchema>

export const DefaultResponse = {
  content: { 'application/json': { schema: CCFErrorSchema } },
  description: 'An error occurred',
}
