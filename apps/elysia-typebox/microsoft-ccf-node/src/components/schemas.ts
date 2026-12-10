import { t } from 'elysia'

export const Base64stringSchema = t.String({
  pattern: '^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$',
})

export const QuoteFormatSchema = t.UnionEnum(['OE_SGX_v1', 'Insecure_Virtual', 'AMD_SEV_SNP_v1'], {
  default: undefined,
})

export const StringSchema = t.String()

export const NodeIdSchema = t.String({
  pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
  maxLength: 3552,
})

export const AttestationSchema = t.Object({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  measurement: t.Optional(StringSchema),
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  uvm_endorsements: t.Optional(Base64stringSchema),
})

export const AttestationArraySchema = t.Array(AttestationSchema)

export const AuthoritySchema = t.UnionEnum(['Node', 'Service', 'ACME', 'Unsecured'], {
  default: undefined,
})

export const BinarySchema = t.File()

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

export const Uint64Schema = t.Integer({ minimum: 0, maximum: 18446744073709552000 })

export const ConfigurationNodeInfoSchema = t.Object({
  address: StringSchema,
  tls_address: t.Optional(StringSchema),
})

export const NodeIdToConfigurationNodeInfoSchema = t.Record(t.String(), ConfigurationNodeInfoSchema)

export const ConfigurationSchema = t.Object({
  idx: Uint64Schema,
  nodes: NodeIdToConfigurationNodeInfoSchema,
  rid: Uint64Schema,
})

export const ConfigurationArraySchema = t.Array(ConfigurationSchema)

export const ConsensusDetailsAckSchema = t.Object({
  last_received_ms: Uint64Schema,
  seqno: Uint64Schema,
})

export const NodeIdToConsensusDetailsAckSchema = t.Record(t.String(), ConsensusDetailsAckSchema)

export const LeadershipStateSchema = t.UnionEnum(
  ['None', 'Leader', 'Follower', 'PreVoteCandidate', 'Candidate'],
  { default: undefined },
)

export const NodeIdToUint64Schema = t.Record(t.String(), Uint64Schema)

export const MembershipStateSchema = t.UnionEnum(['Active', 'Retired'], { default: undefined })

export const ReconfigurationTypeSchema = t.UnionEnum(['OneTransaction', 'TwoTransaction'], {
  default: undefined,
})

export const RetirementPhaseSchema = t.UnionEnum(
  ['Ordered', 'Signed', 'Completed', 'RetiredCommitted'],
  { default: undefined },
)

export const BooleanSchema = t.Boolean()

export const ConsensusDetailsSchema = t.Object({
  acks: NodeIdToConsensusDetailsAckSchema,
  configs: ConfigurationArraySchema,
  current_view: Uint64Schema,
  leadership_state: t.Optional(LeadershipStateSchema),
  learners: t.Optional(NodeIdToUint64Schema),
  membership_state: MembershipStateSchema,
  primary_id: t.Union([NodeIdSchema, t.Union([t.Null(), t.Null()])]),
  reconfiguration_type: t.Optional(ReconfigurationTypeSchema),
  retirement_phase: t.Optional(RetirementPhaseSchema),
  ticking: BooleanSchema,
})

export const ConsensusConfigDetailsSchema = t.Object({ details: ConsensusDetailsSchema })

export const ConsensusNodeConfigSchema = t.Object({ address: StringSchema })

export const ConsensusTypeSchema = t.UnionEnum(['CFT', 'BFT'], { default: undefined })

export const CoseSchema = t.File()

export const EndorsementSchema = t.Object({ authority: AuthoritySchema })

export const GetAttestationsOutSchema = t.Object({ attestations: AttestationArraySchema })

export const TransactionIdSchema = t.String({ pattern: '^[0-9]+\\.[0-9]+$' })

export const TransactionIdArraySchema = t.Array(TransactionIdSchema)

export const GetCommitOutSchema = t.Object({
  transaction_id: TransactionIdSchema,
  view_history: t.Optional(TransactionIdArraySchema),
})

export const GetHistoricalCacheInfoOutSchema = t.Object({ estimated_size: Uint64Schema })

export const PemSchema = t.String()

export const JsonSchema = t.Unknown()

export const ServiceStatusSchema = t.UnionEnum(
  ['Opening', 'Open', 'WaitingForRecoveryShares', 'Recovering'],
  { default: undefined },
)

export const GetNetworkInfoOutSchema = t.Object({
  current_service_create_txid: t.Union([TransactionIdSchema, t.Union([t.Null(), t.Null()])]),
  current_view: t.Union([Uint64Schema, t.Union([t.Null(), t.Null()])]),
  pq_service_certificate: t.Optional(PemSchema),
  primary_id: t.Union([NodeIdSchema, t.Union([t.Null(), t.Null()])]),
  recovery_count: Uint64Schema,
  service_certificate: PemSchema,
  service_data: JsonSchema,
  service_status: ServiceStatusSchema,
})

export const NodeInfoNetworkV2NodeToNodeInterfaceSchema = t.Object({
  bind_address: StringSchema,
  published_address: t.Optional(StringSchema),
})

export const StringArraySchema = t.Array(StringSchema)

export const OperatorFeatureSchema = t.UnionEnum(
  ['SnapshotRead', 'LedgerChunkRead', 'SnapshotCreate'],
  { default: undefined },
)

export const OperatorFeatureSetSchema = t.Array(OperatorFeatureSchema)

export const SizeStringSchema = t.String({ pattern: '^[0-9]+(B|KB|MB|GB|TB|PB)?$' })

export const Uint32Schema = t.Integer({ minimum: 0, maximum: 4294967295 })

export const ParserConfigurationSchema = t.Object({
  max_body_size: t.Optional(SizeStringSchema),
  max_header_size: t.Optional(SizeStringSchema),
  max_headers_count: t.Optional(Uint32Schema),
  max_request_target_size: t.Optional(SizeStringSchema),
})

export const RedirectionResolutionKindSchema = t.UnionEnum(['NodeByRole', 'StaticAddress'], {
  default: undefined,
})

export const RedirectionResolverConfigSchema = t.Object({
  kind: RedirectionResolutionKindSchema,
  target: t.Optional(JsonSchema),
})

export const NodeInfoNetworkV2NetInterfaceRedirectionsSchema = t.Object({
  to_backup: t.Optional(RedirectionResolverConfigSchema),
  to_primary: t.Optional(RedirectionResolverConfigSchema),
})

export const NodeInfoNetworkV2NetInterfaceSchema = t.Object({
  accepted_endpoints: t.Optional(StringArraySchema),
  app_protocol: t.Optional(StringSchema),
  bind_address: StringSchema,
  enabled_operator_features: t.Optional(OperatorFeatureSetSchema),
  endorsement: t.Optional(EndorsementSchema),
  forwarding_timeout_ms: t.Optional(Uint64Schema),
  http_configuration: t.Optional(ParserConfigurationSchema),
  max_open_sessions_hard: t.Optional(Uint64Schema),
  max_open_sessions_soft: t.Optional(Uint64Schema),
  protocol: t.Optional(StringSchema),
  published_address: t.Optional(StringSchema),
  redirections: t.Optional(NodeInfoNetworkV2NetInterfaceRedirectionsSchema),
})

export const StringToNodeInfoNetworkV2NetInterfaceSchema = t.Record(
  t.String(),
  NodeInfoNetworkV2NetInterfaceSchema,
)

export const NodeStatusSchema = t.UnionEnum(['Pending', 'Trusted', 'Retired'], {
  default: undefined,
})

export const GetNodeNodeInfoSchema = t.Object({
  last_written: Uint64Schema,
  node_data: JsonSchema,
  node_id: NodeIdSchema,
  node_to_node_tls_interface: t.Optional(NodeInfoNetworkV2NodeToNodeInterfaceSchema),
  primary: BooleanSchema,
  rpc_interfaces: StringToNodeInfoNetworkV2NetInterfaceSchema,
  status: NodeStatusSchema,
})

export const GetNodeNodeInfoArraySchema = t.Array(GetNodeNodeInfoSchema)

export const GetNodesOutSchema = t.Object({ nodes: GetNodeNodeInfoArraySchema })

export const QuoteSchema = t.Object({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  measurement: t.Optional(StringSchema),
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  uvm_endorsements: t.Optional(Base64stringSchema),
})

export const QuoteArraySchema = t.Array(QuoteSchema)

export const GetQuotesOutSchema = t.Object({ quotes: QuoteArraySchema })

export const GetServicePreviousIdentityOutSchema = t.Object({
  previous_service_identity: PemSchema,
})

export const CcfNodeStartupStateSchema = t.UnionEnum(
  [
    'Uninitialized',
    'Initialized',
    'Pending',
    'PartOfPublicNetwork',
    'PartOfNetwork',
    'ReadingPublicLedger',
    'ReadingPrivateLedger',
  ],
  { default: undefined },
)

export const GetStateOutSchema = t.Object({
  last_recovered_seqno: t.Optional(Uint64Schema),
  last_signed_seqno: Uint64Schema,
  node_id: NodeIdSchema,
  recovery_target_seqno: t.Optional(Uint64Schema),
  startup_seqno: Uint64Schema,
  state: CcfNodeStartupStateSchema,
  stop_notice: BooleanSchema,
})

export const TxStatusSchema = t.UnionEnum(['Unknown', 'Pending', 'Committed', 'Invalid'], {
  default: undefined,
})

export const GetTxStatusOutSchema = t.Object({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export const GetVersionOutSchema = t.Object({
  ccf_version: StringSchema,
  quickjs_version: StringSchema,
  unsafe: BooleanSchema,
})

export const IdentityTypeSchema = t.UnionEnum(['CLASSICAL', 'PQ'], { default: undefined })

export const JWTRefreshMetricsSchema = t.Object({
  attempts: Uint64Schema,
  failures: Uint64Schema,
  successes: Uint64Schema,
})

export const JavaScriptMetricsSchema = t.Object({
  bytecode_size: Uint64Schema,
  bytecode_used: BooleanSchema,
  max_cached_interpreters: Uint64Schema,
  max_execution_time: Uint64Schema,
  max_heap_size: Uint64Schema,
  max_stack_size: Uint64Schema,
})

export const SessionMetricsErrorsSchema = t.Object({
  parsing: Uint64Schema,
  request_header_too_large: Uint64Schema,
  request_payload_too_large: Uint64Schema,
  request_target_too_long: Uint64Schema,
})

export const SessionMetricsPerInterfaceSchema = t.Object({
  active: Uint64Schema,
  errors: SessionMetricsErrorsSchema,
  hard_cap: Uint64Schema,
  peak: Uint64Schema,
  soft_cap: Uint64Schema,
})

export const StringToSessionMetricsPerInterfaceSchema = t.Record(
  t.String(),
  SessionMetricsPerInterfaceSchema,
)

export const SessionMetricsSchema = t.Object({
  active: Uint64Schema,
  interfaces: StringToSessionMetricsPerInterfaceSchema,
  peak: Uint64Schema,
})

export const NodeMetricsSchema = t.Object({ sessions: SessionMetricsSchema })

export const SelfSignedNodeCertificateInfoSchema = t.Object({ self_signed_certificate: PemSchema })

export const ServiceConfigurationSchema = t.Object({
  consensus: t.Optional(ConsensusTypeSchema),
  maximum_node_certificate_validity_days: t.Optional(Uint64Schema),
  maximum_service_certificate_validity_days: t.Optional(Uint64Schema),
  recent_cose_proposals_window_size: t.Optional(Uint64Schema),
  reconfiguration_type: t.Optional(ReconfigurationTypeSchema),
  recovery_threshold: Uint64Schema,
})

export const StringToConsensusNodeConfigSchema = t.Record(t.String(), ConsensusNodeConfigSchema)
