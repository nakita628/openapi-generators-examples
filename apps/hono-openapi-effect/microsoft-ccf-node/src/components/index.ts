import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const Base64stringSchema = Schema.String.check(Schema.isBase64()).annotate({
  identifier: 'base64string',
})

export type Base64string = Schema.Schema.Type<typeof Base64stringSchema>

export const QuoteFormatSchema = Schema.Literals([
  'OE_SGX_v1',
  'Insecure_Virtual',
  'AMD_SEV_SNP_v1',
]).annotate({ identifier: 'QuoteFormat' })

export type QuoteFormat = Schema.Schema.Type<typeof QuoteFormatSchema>

export const StringSchema = Schema.String.annotate({ identifier: 'string' })

export type String = Schema.Schema.Type<typeof StringSchema>

export const NodeIdSchema = Schema.String.check(
  Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  Schema.makeFilter((input) => [...input].length <= 3552, {
    expected: 'a string of at most 3552 characters',
  }),
).annotate({ identifier: 'NodeId' })

export type NodeId = Schema.Schema.Type<typeof NodeIdSchema>

export const AttestationSchema = Schema.Struct({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  measurement: Schema.optionalKey(StringSchema),
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  uvm_endorsements: Schema.optionalKey(Base64stringSchema),
}).annotate({ identifier: 'Attestation' })

export type Attestation = Schema.Schema.Type<typeof AttestationSchema>

export const AttestationArraySchema = Schema.Array(AttestationSchema).annotate({
  identifier: 'Attestation_array',
})

export type AttestationArray = Schema.Schema.Type<typeof AttestationArraySchema>

export const AuthoritySchema = Schema.Literals(['Node', 'Service', 'ACME', 'Unsecured']).annotate({
  identifier: 'Authority',
})

export type Authority = Schema.Schema.Type<typeof AuthoritySchema>

export const BinarySchema = Schema.instanceOf(File).annotate({ identifier: 'Binary' })

export type Binary = Schema.Schema.Type<typeof BinarySchema>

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

export const Uint64Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(18446744073709552000),
).annotate({ identifier: 'uint64' })

export type Uint64 = Schema.Schema.Type<typeof Uint64Schema>

export const ConfigurationNodeInfoSchema = Schema.Struct({
  address: StringSchema,
  tls_address: Schema.optionalKey(StringSchema),
}).annotate({ identifier: 'Configuration__NodeInfo' })

export type ConfigurationNodeInfo = Schema.Schema.Type<typeof ConfigurationNodeInfoSchema>

export const NodeIdToConfigurationNodeInfoSchema = Schema.Record(
  Schema.String,
  ConfigurationNodeInfoSchema,
).annotate({ identifier: 'NodeId_to_Configuration__NodeInfo' })

export type NodeIdToConfigurationNodeInfo = Schema.Schema.Type<
  typeof NodeIdToConfigurationNodeInfoSchema
>

export const ConfigurationSchema = Schema.Struct({
  idx: Uint64Schema,
  nodes: NodeIdToConfigurationNodeInfoSchema,
  rid: Uint64Schema,
}).annotate({ identifier: 'Configuration' })

export type Configuration = Schema.Schema.Type<typeof ConfigurationSchema>

export const ConfigurationArraySchema = Schema.Array(ConfigurationSchema).annotate({
  identifier: 'Configuration_array',
})

export type ConfigurationArray = Schema.Schema.Type<typeof ConfigurationArraySchema>

export const ConsensusDetailsAckSchema = Schema.Struct({
  last_received_ms: Uint64Schema,
  seqno: Uint64Schema,
}).annotate({ identifier: 'ConsensusDetails__Ack' })

export type ConsensusDetailsAck = Schema.Schema.Type<typeof ConsensusDetailsAckSchema>

export const NodeIdToConsensusDetailsAckSchema = Schema.Record(
  Schema.String,
  ConsensusDetailsAckSchema,
).annotate({ identifier: 'NodeId_to_ConsensusDetails__Ack' })

export type NodeIdToConsensusDetailsAck = Schema.Schema.Type<
  typeof NodeIdToConsensusDetailsAckSchema
>

export const LeadershipStateSchema = Schema.Literals([
  'None',
  'Leader',
  'Follower',
  'PreVoteCandidate',
  'Candidate',
]).annotate({ identifier: 'LeadershipState' })

export type LeadershipState = Schema.Schema.Type<typeof LeadershipStateSchema>

export const NodeIdToUint64Schema = Schema.Record(Schema.String, Uint64Schema).annotate({
  identifier: 'NodeId_to_uint64',
})

export type NodeIdToUint64 = Schema.Schema.Type<typeof NodeIdToUint64Schema>

export const MembershipStateSchema = Schema.Literals(['Active', 'Retired']).annotate({
  identifier: 'MembershipState',
})

export type MembershipState = Schema.Schema.Type<typeof MembershipStateSchema>

export const ReconfigurationTypeSchema = Schema.Literals([
  'OneTransaction',
  'TwoTransaction',
]).annotate({ identifier: 'ReconfigurationType' })

export type ReconfigurationType = Schema.Schema.Type<typeof ReconfigurationTypeSchema>

export const RetirementPhaseSchema = Schema.Literals([
  'Ordered',
  'Signed',
  'Completed',
  'RetiredCommitted',
]).annotate({ identifier: 'RetirementPhase' })

export type RetirementPhase = Schema.Schema.Type<typeof RetirementPhaseSchema>

export const BooleanSchema = Schema.Boolean.annotate({ identifier: 'boolean' })

export type Boolean = Schema.Schema.Type<typeof BooleanSchema>

export const ConsensusDetailsSchema = Schema.Struct({
  acks: NodeIdToConsensusDetailsAckSchema,
  configs: ConfigurationArraySchema,
  current_view: Uint64Schema,
  leadership_state: Schema.optionalKey(LeadershipStateSchema),
  learners: Schema.optionalKey(NodeIdToUint64Schema),
  membership_state: MembershipStateSchema,
  primary_id: Schema.Union([NodeIdSchema, Schema.NullOr(Schema.Null)]),
  reconfiguration_type: Schema.optionalKey(ReconfigurationTypeSchema),
  retirement_phase: Schema.optionalKey(RetirementPhaseSchema),
  ticking: BooleanSchema,
}).annotate({ identifier: 'ConsensusDetails' })

export type ConsensusDetails = Schema.Schema.Type<typeof ConsensusDetailsSchema>

export const ConsensusConfigDetailsSchema = Schema.Struct({
  details: ConsensusDetailsSchema,
}).annotate({ identifier: 'ConsensusConfigDetails' })

export type ConsensusConfigDetails = Schema.Schema.Type<typeof ConsensusConfigDetailsSchema>

export const ConsensusNodeConfigSchema = Schema.Struct({ address: StringSchema }).annotate({
  identifier: 'ConsensusNodeConfig',
})

export type ConsensusNodeConfig = Schema.Schema.Type<typeof ConsensusNodeConfigSchema>

export const ConsensusTypeSchema = Schema.Literals(['CFT', 'BFT']).annotate({
  identifier: 'ConsensusType',
})

export type ConsensusType = Schema.Schema.Type<typeof ConsensusTypeSchema>

export const CoseSchema = Schema.instanceOf(File).annotate({ identifier: 'Cose' })

export type Cose = Schema.Schema.Type<typeof CoseSchema>

export const EndorsementSchema = Schema.Struct({ authority: AuthoritySchema }).annotate({
  identifier: 'Endorsement',
})

export type Endorsement = Schema.Schema.Type<typeof EndorsementSchema>

export const GetAttestationsOutSchema = Schema.Struct({
  attestations: AttestationArraySchema,
}).annotate({ identifier: 'GetAttestations__Out' })

export type GetAttestationsOut = Schema.Schema.Type<typeof GetAttestationsOutSchema>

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

export const GetHistoricalCacheInfoOutSchema = Schema.Struct({
  estimated_size: Uint64Schema,
}).annotate({ identifier: 'GetHistoricalCacheInfo__Out' })

export type GetHistoricalCacheInfoOut = Schema.Schema.Type<typeof GetHistoricalCacheInfoOutSchema>

export const PemSchema = Schema.String.annotate({ identifier: 'Pem' })

export type Pem = Schema.Schema.Type<typeof PemSchema>

export const JsonSchema = Schema.Unknown.annotate({ identifier: 'json' })

export type Json = Schema.Schema.Type<typeof JsonSchema>

export const ServiceStatusSchema = Schema.Literals([
  'Opening',
  'Open',
  'WaitingForRecoveryShares',
  'Recovering',
]).annotate({ identifier: 'ServiceStatus' })

export type ServiceStatus = Schema.Schema.Type<typeof ServiceStatusSchema>

export const GetNetworkInfoOutSchema = Schema.Struct({
  current_service_create_txid: Schema.Union([TransactionIdSchema, Schema.NullOr(Schema.Null)]),
  current_view: Schema.Union([Uint64Schema, Schema.NullOr(Schema.Null)]),
  pq_service_certificate: Schema.optionalKey(PemSchema),
  primary_id: Schema.Union([NodeIdSchema, Schema.NullOr(Schema.Null)]),
  recovery_count: Uint64Schema,
  service_certificate: PemSchema,
  service_data: JsonSchema,
  service_status: ServiceStatusSchema,
}).annotate({ identifier: 'GetNetworkInfo__Out' })

export type GetNetworkInfoOut = Schema.Schema.Type<typeof GetNetworkInfoOutSchema>

export const NodeInfoNetworkV2NodeToNodeInterfaceSchema = Schema.Struct({
  bind_address: StringSchema,
  published_address: Schema.optionalKey(StringSchema),
}).annotate({ identifier: 'NodeInfoNetwork_v2__NodeToNodeInterface' })

export type NodeInfoNetworkV2NodeToNodeInterface = Schema.Schema.Type<
  typeof NodeInfoNetworkV2NodeToNodeInterfaceSchema
>

export const StringArraySchema = Schema.Array(StringSchema).annotate({ identifier: 'string_array' })

export type StringArray = Schema.Schema.Type<typeof StringArraySchema>

export const OperatorFeatureSchema = Schema.Literals([
  'SnapshotRead',
  'LedgerChunkRead',
  'SnapshotCreate',
]).annotate({ identifier: 'OperatorFeature' })

export type OperatorFeature = Schema.Schema.Type<typeof OperatorFeatureSchema>

export const OperatorFeatureSetSchema = Schema.Array(OperatorFeatureSchema).annotate({
  identifier: 'OperatorFeature_set',
})

export type OperatorFeatureSet = Schema.Schema.Type<typeof OperatorFeatureSetSchema>

export const SizeStringSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]+(B|KB|MB|GB|TB|PB)?$/),
).annotate({ identifier: 'SizeString' })

export type SizeString = Schema.Schema.Type<typeof SizeStringSchema>

export const Uint32Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(4294967295),
).annotate({ identifier: 'uint32' })

export type Uint32 = Schema.Schema.Type<typeof Uint32Schema>

export const ParserConfigurationSchema = Schema.Struct({
  max_body_size: Schema.optionalKey(SizeStringSchema),
  max_header_size: Schema.optionalKey(SizeStringSchema),
  max_headers_count: Schema.optionalKey(Uint32Schema),
  max_request_target_size: Schema.optionalKey(SizeStringSchema),
}).annotate({ identifier: 'ParserConfiguration' })

export type ParserConfiguration = Schema.Schema.Type<typeof ParserConfigurationSchema>

export const RedirectionResolutionKindSchema = Schema.Literals([
  'NodeByRole',
  'StaticAddress',
]).annotate({ identifier: 'RedirectionResolutionKind' })

export type RedirectionResolutionKind = Schema.Schema.Type<typeof RedirectionResolutionKindSchema>

export const RedirectionResolverConfigSchema = Schema.Struct({
  kind: RedirectionResolutionKindSchema,
  target: Schema.optionalKey(JsonSchema),
}).annotate({ identifier: 'RedirectionResolverConfig' })

export type RedirectionResolverConfig = Schema.Schema.Type<typeof RedirectionResolverConfigSchema>

export const NodeInfoNetworkV2NetInterfaceRedirectionsSchema = Schema.Struct({
  to_backup: Schema.optionalKey(RedirectionResolverConfigSchema),
  to_primary: Schema.optionalKey(RedirectionResolverConfigSchema),
}).annotate({ identifier: 'NodeInfoNetwork_v2__NetInterface__Redirections' })

export type NodeInfoNetworkV2NetInterfaceRedirections = Schema.Schema.Type<
  typeof NodeInfoNetworkV2NetInterfaceRedirectionsSchema
>

export const NodeInfoNetworkV2NetInterfaceSchema = Schema.Struct({
  accepted_endpoints: Schema.optionalKey(StringArraySchema),
  app_protocol: Schema.optionalKey(StringSchema),
  bind_address: StringSchema,
  enabled_operator_features: Schema.optionalKey(OperatorFeatureSetSchema),
  endorsement: Schema.optionalKey(EndorsementSchema),
  forwarding_timeout_ms: Schema.optionalKey(Uint64Schema),
  http_configuration: Schema.optionalKey(ParserConfigurationSchema),
  max_open_sessions_hard: Schema.optionalKey(Uint64Schema),
  max_open_sessions_soft: Schema.optionalKey(Uint64Schema),
  protocol: Schema.optionalKey(StringSchema),
  published_address: Schema.optionalKey(StringSchema),
  redirections: Schema.optionalKey(NodeInfoNetworkV2NetInterfaceRedirectionsSchema),
}).annotate({ identifier: 'NodeInfoNetwork_v2__NetInterface' })

export type NodeInfoNetworkV2NetInterface = Schema.Schema.Type<
  typeof NodeInfoNetworkV2NetInterfaceSchema
>

export const StringToNodeInfoNetworkV2NetInterfaceSchema = Schema.Record(
  Schema.String,
  NodeInfoNetworkV2NetInterfaceSchema,
).annotate({ identifier: 'string_to_NodeInfoNetwork_v2__NetInterface' })

export type StringToNodeInfoNetworkV2NetInterface = Schema.Schema.Type<
  typeof StringToNodeInfoNetworkV2NetInterfaceSchema
>

export const NodeStatusSchema = Schema.Literals(['Pending', 'Trusted', 'Retired']).annotate({
  identifier: 'NodeStatus',
})

export type NodeStatus = Schema.Schema.Type<typeof NodeStatusSchema>

export const GetNodeNodeInfoSchema = Schema.Struct({
  last_written: Uint64Schema,
  node_data: JsonSchema,
  node_id: NodeIdSchema,
  node_to_node_tls_interface: Schema.optionalKey(NodeInfoNetworkV2NodeToNodeInterfaceSchema),
  primary: BooleanSchema,
  rpc_interfaces: StringToNodeInfoNetworkV2NetInterfaceSchema,
  status: NodeStatusSchema,
}).annotate({ identifier: 'GetNode__NodeInfo' })

export type GetNodeNodeInfo = Schema.Schema.Type<typeof GetNodeNodeInfoSchema>

export const GetNodeNodeInfoArraySchema = Schema.Array(GetNodeNodeInfoSchema).annotate({
  identifier: 'GetNode__NodeInfo_array',
})

export type GetNodeNodeInfoArray = Schema.Schema.Type<typeof GetNodeNodeInfoArraySchema>

export const GetNodesOutSchema = Schema.Struct({ nodes: GetNodeNodeInfoArraySchema }).annotate({
  identifier: 'GetNodes__Out',
})

export type GetNodesOut = Schema.Schema.Type<typeof GetNodesOutSchema>

export const QuoteSchema = Schema.Struct({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  measurement: Schema.optionalKey(StringSchema),
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  uvm_endorsements: Schema.optionalKey(Base64stringSchema),
}).annotate({ identifier: 'Quote' })

export type Quote = Schema.Schema.Type<typeof QuoteSchema>

export const QuoteArraySchema = Schema.Array(QuoteSchema).annotate({ identifier: 'Quote_array' })

export type QuoteArray = Schema.Schema.Type<typeof QuoteArraySchema>

export const GetQuotesOutSchema = Schema.Struct({ quotes: QuoteArraySchema }).annotate({
  identifier: 'GetQuotes__Out',
})

export type GetQuotesOut = Schema.Schema.Type<typeof GetQuotesOutSchema>

export const GetServicePreviousIdentityOutSchema = Schema.Struct({
  previous_service_identity: PemSchema,
}).annotate({ identifier: 'GetServicePreviousIdentity__Out' })

export type GetServicePreviousIdentityOut = Schema.Schema.Type<
  typeof GetServicePreviousIdentityOutSchema
>

export const CcfNodeStartupStateSchema = Schema.Literals([
  'Uninitialized',
  'Initialized',
  'Pending',
  'PartOfPublicNetwork',
  'PartOfNetwork',
  'ReadingPublicLedger',
  'ReadingPrivateLedger',
]).annotate({ identifier: 'ccf__NodeStartupState' })

export type CcfNodeStartupState = Schema.Schema.Type<typeof CcfNodeStartupStateSchema>

export const GetStateOutSchema = Schema.Struct({
  last_recovered_seqno: Schema.optionalKey(Uint64Schema),
  last_signed_seqno: Uint64Schema,
  node_id: NodeIdSchema,
  recovery_target_seqno: Schema.optionalKey(Uint64Schema),
  startup_seqno: Uint64Schema,
  state: CcfNodeStartupStateSchema,
  stop_notice: BooleanSchema,
}).annotate({ identifier: 'GetState__Out' })

export type GetStateOut = Schema.Schema.Type<typeof GetStateOutSchema>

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

export const GetVersionOutSchema = Schema.Struct({
  ccf_version: StringSchema,
  quickjs_version: StringSchema,
  unsafe: BooleanSchema,
}).annotate({ identifier: 'GetVersion__Out' })

export type GetVersionOut = Schema.Schema.Type<typeof GetVersionOutSchema>

export const IdentityTypeSchema = Schema.Literals(['CLASSICAL', 'PQ']).annotate({
  identifier: 'IdentityType',
})

export type IdentityType = Schema.Schema.Type<typeof IdentityTypeSchema>

export const JWTRefreshMetricsSchema = Schema.Struct({
  attempts: Uint64Schema,
  failures: Uint64Schema,
  successes: Uint64Schema,
}).annotate({ identifier: 'JWTRefreshMetrics' })

export type JWTRefreshMetrics = Schema.Schema.Type<typeof JWTRefreshMetricsSchema>

export const JavaScriptMetricsSchema = Schema.Struct({
  bytecode_size: Uint64Schema,
  bytecode_used: BooleanSchema,
  max_cached_interpreters: Uint64Schema,
  max_execution_time: Uint64Schema,
  max_heap_size: Uint64Schema,
  max_stack_size: Uint64Schema,
}).annotate({ identifier: 'JavaScriptMetrics' })

export type JavaScriptMetrics = Schema.Schema.Type<typeof JavaScriptMetricsSchema>

export const SessionMetricsErrorsSchema = Schema.Struct({
  parsing: Uint64Schema,
  request_header_too_large: Uint64Schema,
  request_payload_too_large: Uint64Schema,
  request_target_too_long: Uint64Schema,
}).annotate({ identifier: 'SessionMetrics__Errors' })

export type SessionMetricsErrors = Schema.Schema.Type<typeof SessionMetricsErrorsSchema>

export const SessionMetricsPerInterfaceSchema = Schema.Struct({
  active: Uint64Schema,
  errors: SessionMetricsErrorsSchema,
  hard_cap: Uint64Schema,
  peak: Uint64Schema,
  soft_cap: Uint64Schema,
}).annotate({ identifier: 'SessionMetrics__PerInterface' })

export type SessionMetricsPerInterface = Schema.Schema.Type<typeof SessionMetricsPerInterfaceSchema>

export const StringToSessionMetricsPerInterfaceSchema = Schema.Record(
  Schema.String,
  SessionMetricsPerInterfaceSchema,
).annotate({ identifier: 'string_to_SessionMetrics__PerInterface' })

export type StringToSessionMetricsPerInterface = Schema.Schema.Type<
  typeof StringToSessionMetricsPerInterfaceSchema
>

export const SessionMetricsSchema = Schema.Struct({
  active: Uint64Schema,
  interfaces: StringToSessionMetricsPerInterfaceSchema,
  peak: Uint64Schema,
}).annotate({ identifier: 'SessionMetrics' })

export type SessionMetrics = Schema.Schema.Type<typeof SessionMetricsSchema>

export const NodeMetricsSchema = Schema.Struct({ sessions: SessionMetricsSchema }).annotate({
  identifier: 'NodeMetrics',
})

export type NodeMetrics = Schema.Schema.Type<typeof NodeMetricsSchema>

export const SelfSignedNodeCertificateInfoSchema = Schema.Struct({
  self_signed_certificate: PemSchema,
}).annotate({ identifier: 'SelfSignedNodeCertificateInfo' })

export type SelfSignedNodeCertificateInfo = Schema.Schema.Type<
  typeof SelfSignedNodeCertificateInfoSchema
>

export const ServiceConfigurationSchema = Schema.Struct({
  consensus: Schema.optionalKey(ConsensusTypeSchema),
  maximum_node_certificate_validity_days: Schema.optionalKey(Uint64Schema),
  maximum_service_certificate_validity_days: Schema.optionalKey(Uint64Schema),
  recent_cose_proposals_window_size: Schema.optionalKey(Uint64Schema),
  reconfiguration_type: Schema.optionalKey(ReconfigurationTypeSchema),
  recovery_threshold: Uint64Schema,
}).annotate({ identifier: 'ServiceConfiguration' })

export type ServiceConfiguration = Schema.Schema.Type<typeof ServiceConfigurationSchema>

export const StringToConsensusNodeConfigSchema = Schema.Record(
  Schema.String,
  ConsensusNodeConfigSchema,
).annotate({ identifier: 'string_to_ConsensusNodeConfig' })

export type StringToConsensusNodeConfig = Schema.Schema.Type<
  typeof StringToConsensusNodeConfigSchema
>

export const DefaultResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(CCFErrorSchema)) } },
  description: 'An error occurred',
}
