import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const Base64stringSchema = Schema.String.check(Schema.isBase64())

export type Base64string = Schema.Schema.Type<typeof Base64stringSchema>

export const QuoteFormatSchema = Schema.Literals([
  'OE_SGX_v1',
  'Insecure_Virtual',
  'AMD_SEV_SNP_v1',
])

export type QuoteFormat = Schema.Schema.Type<typeof QuoteFormatSchema>

export const StringSchema = Schema.String

export type String = Schema.Schema.Type<typeof StringSchema>

export const NodeIdSchema = Schema.String.check(
  Schema.isPattern(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
  Schema.makeFilter((input) => [...input].length <= 3552, {
    expected: 'a string of at most 3552 characters',
  }),
)

export type NodeId = Schema.Schema.Type<typeof NodeIdSchema>

export const AttestationSchema = Schema.Struct({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  measurement: Schema.optionalKey(StringSchema),
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  uvm_endorsements: Schema.optionalKey(Base64stringSchema),
})

export type Attestation = Schema.Schema.Type<typeof AttestationSchema>

export const AttestationArraySchema = Schema.Array(AttestationSchema)

export type AttestationArray = Schema.Schema.Type<typeof AttestationArraySchema>

export const AuthoritySchema = Schema.Literals(['Node', 'Service', 'ACME', 'Unsecured'])

export type Authority = Schema.Schema.Type<typeof AuthoritySchema>

export const BinarySchema = Schema.instanceOf(File)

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
})

export type CCFError = Schema.Schema.Type<typeof CCFErrorSchema>

export const Uint64Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(18446744073709552000),
)

export type Uint64 = Schema.Schema.Type<typeof Uint64Schema>

export const ConfigurationNodeInfoSchema = Schema.Struct({
  address: StringSchema,
  tls_address: Schema.optionalKey(StringSchema),
})

export type ConfigurationNodeInfo = Schema.Schema.Type<typeof ConfigurationNodeInfoSchema>

export const NodeIdToConfigurationNodeInfoSchema = Schema.Record(
  Schema.String,
  ConfigurationNodeInfoSchema,
)

export type NodeIdToConfigurationNodeInfo = Schema.Schema.Type<
  typeof NodeIdToConfigurationNodeInfoSchema
>

export const ConfigurationSchema = Schema.Struct({
  idx: Uint64Schema,
  nodes: NodeIdToConfigurationNodeInfoSchema,
  rid: Uint64Schema,
})

export type Configuration = Schema.Schema.Type<typeof ConfigurationSchema>

export const ConfigurationArraySchema = Schema.Array(ConfigurationSchema)

export type ConfigurationArray = Schema.Schema.Type<typeof ConfigurationArraySchema>

export const ConsensusDetailsAckSchema = Schema.Struct({
  last_received_ms: Uint64Schema,
  seqno: Uint64Schema,
})

export type ConsensusDetailsAck = Schema.Schema.Type<typeof ConsensusDetailsAckSchema>

export const NodeIdToConsensusDetailsAckSchema = Schema.Record(
  Schema.String,
  ConsensusDetailsAckSchema,
)

export type NodeIdToConsensusDetailsAck = Schema.Schema.Type<
  typeof NodeIdToConsensusDetailsAckSchema
>

export const LeadershipStateSchema = Schema.Literals([
  'None',
  'Leader',
  'Follower',
  'PreVoteCandidate',
  'Candidate',
])

export type LeadershipState = Schema.Schema.Type<typeof LeadershipStateSchema>

export const NodeIdToUint64Schema = Schema.Record(Schema.String, Uint64Schema)

export type NodeIdToUint64 = Schema.Schema.Type<typeof NodeIdToUint64Schema>

export const MembershipStateSchema = Schema.Literals(['Active', 'Retired'])

export type MembershipState = Schema.Schema.Type<typeof MembershipStateSchema>

export const ReconfigurationTypeSchema = Schema.Literals(['OneTransaction', 'TwoTransaction'])

export type ReconfigurationType = Schema.Schema.Type<typeof ReconfigurationTypeSchema>

export const RetirementPhaseSchema = Schema.Literals([
  'Ordered',
  'Signed',
  'Completed',
  'RetiredCommitted',
])

export type RetirementPhase = Schema.Schema.Type<typeof RetirementPhaseSchema>

export const BooleanSchema = Schema.Boolean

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
})

export type ConsensusDetails = Schema.Schema.Type<typeof ConsensusDetailsSchema>

export const ConsensusConfigDetailsSchema = Schema.Struct({ details: ConsensusDetailsSchema })

export type ConsensusConfigDetails = Schema.Schema.Type<typeof ConsensusConfigDetailsSchema>

export const ConsensusNodeConfigSchema = Schema.Struct({ address: StringSchema })

export type ConsensusNodeConfig = Schema.Schema.Type<typeof ConsensusNodeConfigSchema>

export const ConsensusTypeSchema = Schema.Literals(['CFT', 'BFT'])

export type ConsensusType = Schema.Schema.Type<typeof ConsensusTypeSchema>

export const CoseSchema = Schema.instanceOf(File)

export type Cose = Schema.Schema.Type<typeof CoseSchema>

export const EndorsementSchema = Schema.Struct({ authority: AuthoritySchema })

export type Endorsement = Schema.Schema.Type<typeof EndorsementSchema>

export const GetAttestationsOutSchema = Schema.Struct({ attestations: AttestationArraySchema })

export type GetAttestationsOut = Schema.Schema.Type<typeof GetAttestationsOutSchema>

export const TransactionIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]+\.[0-9]+$/))

export type TransactionId = Schema.Schema.Type<typeof TransactionIdSchema>

export const TransactionIdArraySchema = Schema.Array(TransactionIdSchema)

export type TransactionIdArray = Schema.Schema.Type<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = Schema.Struct({
  transaction_id: TransactionIdSchema,
  view_history: Schema.optionalKey(TransactionIdArraySchema),
})

export type GetCommitOut = Schema.Schema.Type<typeof GetCommitOutSchema>

export const GetHistoricalCacheInfoOutSchema = Schema.Struct({ estimated_size: Uint64Schema })

export type GetHistoricalCacheInfoOut = Schema.Schema.Type<typeof GetHistoricalCacheInfoOutSchema>

export const PemSchema = Schema.String

export type Pem = Schema.Schema.Type<typeof PemSchema>

export const JsonSchema = Schema.Unknown

export type Json = Schema.Schema.Type<typeof JsonSchema>

export const ServiceStatusSchema = Schema.Literals([
  'Opening',
  'Open',
  'WaitingForRecoveryShares',
  'Recovering',
])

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
})

export type GetNetworkInfoOut = Schema.Schema.Type<typeof GetNetworkInfoOutSchema>

export const NodeInfoNetworkV2NodeToNodeInterfaceSchema = Schema.Struct({
  bind_address: StringSchema,
  published_address: Schema.optionalKey(StringSchema),
})

export type NodeInfoNetworkV2NodeToNodeInterface = Schema.Schema.Type<
  typeof NodeInfoNetworkV2NodeToNodeInterfaceSchema
>

export const StringArraySchema = Schema.Array(StringSchema)

export type StringArray = Schema.Schema.Type<typeof StringArraySchema>

export const OperatorFeatureSchema = Schema.Literals([
  'SnapshotRead',
  'LedgerChunkRead',
  'SnapshotCreate',
])

export type OperatorFeature = Schema.Schema.Type<typeof OperatorFeatureSchema>

export const OperatorFeatureSetSchema = Schema.Array(OperatorFeatureSchema)

export type OperatorFeatureSet = Schema.Schema.Type<typeof OperatorFeatureSetSchema>

export const SizeStringSchema = Schema.String.check(Schema.isPattern(/^[0-9]+(B|KB|MB|GB|TB|PB)?$/))

export type SizeString = Schema.Schema.Type<typeof SizeStringSchema>

export const Uint32Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(4294967295),
)

export type Uint32 = Schema.Schema.Type<typeof Uint32Schema>

export const ParserConfigurationSchema = Schema.Struct({
  max_body_size: Schema.optionalKey(SizeStringSchema),
  max_header_size: Schema.optionalKey(SizeStringSchema),
  max_headers_count: Schema.optionalKey(Uint32Schema),
  max_request_target_size: Schema.optionalKey(SizeStringSchema),
})

export type ParserConfiguration = Schema.Schema.Type<typeof ParserConfigurationSchema>

export const RedirectionResolutionKindSchema = Schema.Literals(['NodeByRole', 'StaticAddress'])

export type RedirectionResolutionKind = Schema.Schema.Type<typeof RedirectionResolutionKindSchema>

export const RedirectionResolverConfigSchema = Schema.Struct({
  kind: RedirectionResolutionKindSchema,
  target: Schema.optionalKey(JsonSchema),
})

export type RedirectionResolverConfig = Schema.Schema.Type<typeof RedirectionResolverConfigSchema>

export const NodeInfoNetworkV2NetInterfaceRedirectionsSchema = Schema.Struct({
  to_backup: Schema.optionalKey(RedirectionResolverConfigSchema),
  to_primary: Schema.optionalKey(RedirectionResolverConfigSchema),
})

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
})

export type NodeInfoNetworkV2NetInterface = Schema.Schema.Type<
  typeof NodeInfoNetworkV2NetInterfaceSchema
>

export const StringToNodeInfoNetworkV2NetInterfaceSchema = Schema.Record(
  Schema.String,
  NodeInfoNetworkV2NetInterfaceSchema,
)

export type StringToNodeInfoNetworkV2NetInterface = Schema.Schema.Type<
  typeof StringToNodeInfoNetworkV2NetInterfaceSchema
>

export const NodeStatusSchema = Schema.Literals(['Pending', 'Trusted', 'Retired'])

export type NodeStatus = Schema.Schema.Type<typeof NodeStatusSchema>

export const GetNodeNodeInfoSchema = Schema.Struct({
  last_written: Uint64Schema,
  node_data: JsonSchema,
  node_id: NodeIdSchema,
  node_to_node_tls_interface: Schema.optionalKey(NodeInfoNetworkV2NodeToNodeInterfaceSchema),
  primary: BooleanSchema,
  rpc_interfaces: StringToNodeInfoNetworkV2NetInterfaceSchema,
  status: NodeStatusSchema,
})

export type GetNodeNodeInfo = Schema.Schema.Type<typeof GetNodeNodeInfoSchema>

export const GetNodeNodeInfoArraySchema = Schema.Array(GetNodeNodeInfoSchema)

export type GetNodeNodeInfoArray = Schema.Schema.Type<typeof GetNodeNodeInfoArraySchema>

export const GetNodesOutSchema = Schema.Struct({ nodes: GetNodeNodeInfoArraySchema })

export type GetNodesOut = Schema.Schema.Type<typeof GetNodesOutSchema>

export const QuoteSchema = Schema.Struct({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  measurement: Schema.optionalKey(StringSchema),
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  uvm_endorsements: Schema.optionalKey(Base64stringSchema),
})

export type Quote = Schema.Schema.Type<typeof QuoteSchema>

export const QuoteArraySchema = Schema.Array(QuoteSchema)

export type QuoteArray = Schema.Schema.Type<typeof QuoteArraySchema>

export const GetQuotesOutSchema = Schema.Struct({ quotes: QuoteArraySchema })

export type GetQuotesOut = Schema.Schema.Type<typeof GetQuotesOutSchema>

export const GetServicePreviousIdentityOutSchema = Schema.Struct({
  previous_service_identity: PemSchema,
})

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
])

export type CcfNodeStartupState = Schema.Schema.Type<typeof CcfNodeStartupStateSchema>

export const GetStateOutSchema = Schema.Struct({
  last_recovered_seqno: Schema.optionalKey(Uint64Schema),
  last_signed_seqno: Uint64Schema,
  node_id: NodeIdSchema,
  recovery_target_seqno: Schema.optionalKey(Uint64Schema),
  startup_seqno: Uint64Schema,
  state: CcfNodeStartupStateSchema,
  stop_notice: BooleanSchema,
})

export type GetStateOut = Schema.Schema.Type<typeof GetStateOutSchema>

export const TxStatusSchema = Schema.Literals(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatus = Schema.Schema.Type<typeof TxStatusSchema>

export const GetTxStatusOutSchema = Schema.Struct({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOut = Schema.Schema.Type<typeof GetTxStatusOutSchema>

export const GetVersionOutSchema = Schema.Struct({
  ccf_version: StringSchema,
  quickjs_version: StringSchema,
  unsafe: BooleanSchema,
})

export type GetVersionOut = Schema.Schema.Type<typeof GetVersionOutSchema>

export const IdentityTypeSchema = Schema.Literals(['CLASSICAL', 'PQ'])

export type IdentityType = Schema.Schema.Type<typeof IdentityTypeSchema>

export const JWTRefreshMetricsSchema = Schema.Struct({
  attempts: Uint64Schema,
  failures: Uint64Schema,
  successes: Uint64Schema,
})

export type JWTRefreshMetrics = Schema.Schema.Type<typeof JWTRefreshMetricsSchema>

export const JavaScriptMetricsSchema = Schema.Struct({
  bytecode_size: Uint64Schema,
  bytecode_used: BooleanSchema,
  max_cached_interpreters: Uint64Schema,
  max_execution_time: Uint64Schema,
  max_heap_size: Uint64Schema,
  max_stack_size: Uint64Schema,
})

export type JavaScriptMetrics = Schema.Schema.Type<typeof JavaScriptMetricsSchema>

export const SessionMetricsErrorsSchema = Schema.Struct({
  parsing: Uint64Schema,
  request_header_too_large: Uint64Schema,
  request_payload_too_large: Uint64Schema,
  request_target_too_long: Uint64Schema,
})

export type SessionMetricsErrors = Schema.Schema.Type<typeof SessionMetricsErrorsSchema>

export const SessionMetricsPerInterfaceSchema = Schema.Struct({
  active: Uint64Schema,
  errors: SessionMetricsErrorsSchema,
  hard_cap: Uint64Schema,
  peak: Uint64Schema,
  soft_cap: Uint64Schema,
})

export type SessionMetricsPerInterface = Schema.Schema.Type<typeof SessionMetricsPerInterfaceSchema>

export const StringToSessionMetricsPerInterfaceSchema = Schema.Record(
  Schema.String,
  SessionMetricsPerInterfaceSchema,
)

export type StringToSessionMetricsPerInterface = Schema.Schema.Type<
  typeof StringToSessionMetricsPerInterfaceSchema
>

export const SessionMetricsSchema = Schema.Struct({
  active: Uint64Schema,
  interfaces: StringToSessionMetricsPerInterfaceSchema,
  peak: Uint64Schema,
})

export type SessionMetrics = Schema.Schema.Type<typeof SessionMetricsSchema>

export const NodeMetricsSchema = Schema.Struct({ sessions: SessionMetricsSchema })

export type NodeMetrics = Schema.Schema.Type<typeof NodeMetricsSchema>

export const SelfSignedNodeCertificateInfoSchema = Schema.Struct({
  self_signed_certificate: PemSchema,
})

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
})

export type ServiceConfiguration = Schema.Schema.Type<typeof ServiceConfigurationSchema>

export const StringToConsensusNodeConfigSchema = Schema.Record(
  Schema.String,
  ConsensusNodeConfigSchema,
)

export type StringToConsensusNodeConfig = Schema.Schema.Type<
  typeof StringToConsensusNodeConfigSchema
>

export const DefaultResponse = {
  content: { 'application/json': { schema: CCFErrorSchema } },
  description: 'An error occurred',
}

export const getNodeApiHandler = defineHandler({ response: Schema.toStandardSchemaV1(JsonSchema) })

export const getNodeAttestationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetAttestationsOutSchema),
})

export const getNodeAttestationsSelfHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AttestationSchema),
})

export const getNodeBackupHandler = defineHandler({})

export const getNodeCommitHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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

export const getNodeConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StringToConsensusNodeConfigSchema),
})

export const getNodeConsensusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ConsensusConfigDetailsSchema),
})

export const getNodeHistoricalCacheHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetHistoricalCacheInfoOutSchema),
})

export const getNodeIndexStrategiesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(JsonSchema),
})

export const getNodeJsMetricsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(JavaScriptMetricsSchema),
})

export const getNodeJwtKeysRefreshMetricsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(JWTRefreshMetricsSchema),
})

export const getNodeLedgerChunkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      include_committed_prefix: Schema.optionalKey(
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
    }),
  ),
})

export const headNodeLedgerChunkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      include_committed_prefix: Schema.optionalKey(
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
    }),
  ),
})

export const getNodeLedgerChunkCommittedPrefixChunkNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ chunk_name: Schema.String })),
})

export const headNodeLedgerChunkCommittedPrefixChunkNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ chunk_name: Schema.String })),
})

export const getNodeLedgerChunkChunkNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ chunk_name: Schema.String })),
})

export const headNodeLedgerChunkChunkNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ chunk_name: Schema.String })),
})

export const getNodeMetricsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NodeMetricsSchema),
})

export const getNodeNetworkHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetNetworkInfoOutSchema),
})

export const getNodeNetworkNodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      host: Schema.optionalKey(StringSchema),
      port: Schema.optionalKey(StringSchema),
      status: Schema.optionalKey(StringSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetNodesOutSchema),
})

export const getNodeNetworkNodesPrimaryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetNodeNodeInfoSchema),
})

export const getNodeNetworkNodesSelfHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetNodeNodeInfoSchema),
})

export const getNodeNetworkNodesNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetNodeNodeInfoSchema),
})

export const deleteNodeNetworkNodesNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String })),
  response: Schema.toStandardSchemaV1(BooleanSchema),
})

export const getNodeNetworkRemovableNodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetNodesOutSchema),
})

export const getNodePrimaryHandler = defineHandler({})

export const headNodePrimaryHandler = defineHandler({})

export const getNodeQuotesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetQuotesOutSchema),
})

export const getNodeQuotesSelfHandler = defineHandler({
  response: Schema.toStandardSchemaV1(QuoteSchema),
})

export const getNodeReadyAppHandler = defineHandler({})

export const getNodeReadyGovHandler = defineHandler({})

export const getNodeReceiptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: TransactionIdSchema })),
  response: Schema.toStandardSchemaV1(JsonSchema),
})

export const getNodeReceiptCoseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      transaction_id: TransactionIdSchema,
      identity_type: Schema.optionalKey(IdentityTypeSchema),
    }),
  ),
})

export const getNodeSelfSignedCertificateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SelfSignedNodeCertificateInfoSchema),
})

export const getNodeServiceConfigurationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServiceConfigurationSchema),
})

export const getNodeServicePreviousIdentityHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetServicePreviousIdentityOutSchema),
})

export const getNodeSnapshotHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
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
})

export const headNodeSnapshotHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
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
})

export const getNodeSnapshotSnapshotNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ snapshot_name: Schema.String })),
})

export const headNodeSnapshotSnapshotNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ snapshot_name: Schema.String })),
})

export const postNodeSnapshotCreateHandler = defineHandler({})

export const getNodeStateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetStateOutSchema),
})

export const getNodeTxHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: TransactionIdSchema })),
  response: Schema.toStandardSchemaV1(GetTxStatusOutSchema),
})

export const getNodeVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetVersionOutSchema),
})
