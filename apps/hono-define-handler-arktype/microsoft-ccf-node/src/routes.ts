import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const Base64stringSchema = type('string.base64')

export type Base64string = typeof Base64stringSchema.infer

export const QuoteFormatSchema = type("'OE_SGX_v1' | 'Insecure_Virtual' | 'AMD_SEV_SNP_v1'")

export type QuoteFormat = typeof QuoteFormatSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const NodeIdSchema = type('string')
  .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters'))

export type NodeId = typeof NodeIdSchema.infer

export const AttestationSchema = type({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  'measurement?': StringSchema,
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  'uvm_endorsements?': Base64stringSchema,
})

export type Attestation = typeof AttestationSchema.infer

export const AttestationArraySchema = type(AttestationSchema).array()

export type AttestationArray = typeof AttestationArraySchema.infer

export const AuthoritySchema = type("'Node' | 'Service' | 'ACME' | 'Unsecured'")

export type Authority = typeof AuthoritySchema.infer

export const BinarySchema = type('File')

export type Binary = typeof BinarySchema.infer

export const CCFErrorSchema = type({
  'error?': type({
    'code?': type('string').describe(
      'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
    ),
    'message?': type('string').describe('Response error message'),
  }),
})

export type CCFError = typeof CCFErrorSchema.infer

export const Uint64Schema = type('number.integer >= 0 & number.integer <= 18446744073709552000')

export type Uint64 = typeof Uint64Schema.infer

export const ConfigurationNodeInfoSchema = type({
  address: StringSchema,
  'tls_address?': StringSchema,
})

export type ConfigurationNodeInfo = typeof ConfigurationNodeInfoSchema.infer

export const NodeIdToConfigurationNodeInfoSchema = type({ '[string]': ConfigurationNodeInfoSchema })

export type NodeIdToConfigurationNodeInfo = typeof NodeIdToConfigurationNodeInfoSchema.infer

export const ConfigurationSchema = type({
  idx: Uint64Schema,
  nodes: NodeIdToConfigurationNodeInfoSchema,
  rid: Uint64Schema,
})

export type Configuration = typeof ConfigurationSchema.infer

export const ConfigurationArraySchema = type(ConfigurationSchema).array()

export type ConfigurationArray = typeof ConfigurationArraySchema.infer

export const ConsensusDetailsAckSchema = type({
  last_received_ms: Uint64Schema,
  seqno: Uint64Schema,
})

export type ConsensusDetailsAck = typeof ConsensusDetailsAckSchema.infer

export const NodeIdToConsensusDetailsAckSchema = type({ '[string]': ConsensusDetailsAckSchema })

export type NodeIdToConsensusDetailsAck = typeof NodeIdToConsensusDetailsAckSchema.infer

export const LeadershipStateSchema = type(
  "'None' | 'Leader' | 'Follower' | 'PreVoteCandidate' | 'Candidate'",
)

export type LeadershipState = typeof LeadershipStateSchema.infer

export const NodeIdToUint64Schema = type({ '[string]': Uint64Schema })

export type NodeIdToUint64 = typeof NodeIdToUint64Schema.infer

export const MembershipStateSchema = type("'Active' | 'Retired'")

export type MembershipState = typeof MembershipStateSchema.infer

export const ReconfigurationTypeSchema = type("'OneTransaction' | 'TwoTransaction'")

export type ReconfigurationType = typeof ReconfigurationTypeSchema.infer

export const RetirementPhaseSchema = type("'Ordered' | 'Signed' | 'Completed' | 'RetiredCommitted'")

export type RetirementPhase = typeof RetirementPhaseSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ConsensusDetailsSchema = type({
  acks: NodeIdToConsensusDetailsAckSchema,
  configs: ConfigurationArraySchema,
  current_view: Uint64Schema,
  'leadership_state?': LeadershipStateSchema,
  'learners?': NodeIdToUint64Schema,
  membership_state: MembershipStateSchema,
  primary_id: type(NodeIdSchema).or('null | null'),
  'reconfiguration_type?': ReconfigurationTypeSchema,
  'retirement_phase?': RetirementPhaseSchema,
  ticking: BooleanSchema,
})

export type ConsensusDetails = typeof ConsensusDetailsSchema.infer

export const ConsensusConfigDetailsSchema = type({ details: ConsensusDetailsSchema })

export type ConsensusConfigDetails = typeof ConsensusConfigDetailsSchema.infer

export const ConsensusNodeConfigSchema = type({ address: StringSchema })

export type ConsensusNodeConfig = typeof ConsensusNodeConfigSchema.infer

export const ConsensusTypeSchema = type("'CFT' | 'BFT'")

export type ConsensusType = typeof ConsensusTypeSchema.infer

export const CoseSchema = type('File')

export type Cose = typeof CoseSchema.infer

export const EndorsementSchema = type({ authority: AuthoritySchema })

export type Endorsement = typeof EndorsementSchema.infer

export const GetAttestationsOutSchema = type({ attestations: AttestationArraySchema })

export type GetAttestationsOut = typeof GetAttestationsOutSchema.infer

export const TransactionIdSchema = type('string').and(/^[0-9]+\.[0-9]+$/)

export type TransactionId = typeof TransactionIdSchema.infer

export const TransactionIdArraySchema = type(TransactionIdSchema).array()

export type TransactionIdArray = typeof TransactionIdArraySchema.infer

export const GetCommitOutSchema = type({
  transaction_id: TransactionIdSchema,
  'view_history?': TransactionIdArraySchema,
})

export type GetCommitOut = typeof GetCommitOutSchema.infer

export const GetHistoricalCacheInfoOutSchema = type({ estimated_size: Uint64Schema })

export type GetHistoricalCacheInfoOut = typeof GetHistoricalCacheInfoOutSchema.infer

export const PemSchema = type('string')

export type Pem = typeof PemSchema.infer

export const JsonSchema = type('unknown')

export type Json = typeof JsonSchema.infer

export const ServiceStatusSchema = type(
  "'Opening' | 'Open' | 'WaitingForRecoveryShares' | 'Recovering'",
)

export type ServiceStatus = typeof ServiceStatusSchema.infer

export const GetNetworkInfoOutSchema = type({
  current_service_create_txid: type(TransactionIdSchema).or('null | null'),
  current_view: type(Uint64Schema).or('null | null'),
  'pq_service_certificate?': PemSchema,
  primary_id: type(NodeIdSchema).or('null | null'),
  recovery_count: Uint64Schema,
  service_certificate: PemSchema,
  service_data: JsonSchema,
  service_status: ServiceStatusSchema,
})

export type GetNetworkInfoOut = typeof GetNetworkInfoOutSchema.infer

export const NodeInfoNetworkV2NodeToNodeInterfaceSchema = type({
  bind_address: StringSchema,
  'published_address?': StringSchema,
})

export type NodeInfoNetworkV2NodeToNodeInterface =
  typeof NodeInfoNetworkV2NodeToNodeInterfaceSchema.infer

export const StringArraySchema = type(StringSchema).array()

export type StringArray = typeof StringArraySchema.infer

export const OperatorFeatureSchema = type("'SnapshotRead' | 'LedgerChunkRead' | 'SnapshotCreate'")

export type OperatorFeature = typeof OperatorFeatureSchema.infer

export const OperatorFeatureSetSchema = type(OperatorFeatureSchema).array()

export type OperatorFeatureSet = typeof OperatorFeatureSetSchema.infer

export const SizeStringSchema = type('string').and(/^[0-9]+(B|KB|MB|GB|TB|PB)?$/)

export type SizeString = typeof SizeStringSchema.infer

export const Uint32Schema = type('number.integer >= 0 & number.integer <= 4294967295')

export type Uint32 = typeof Uint32Schema.infer

export const ParserConfigurationSchema = type({
  'max_body_size?': SizeStringSchema,
  'max_header_size?': SizeStringSchema,
  'max_headers_count?': Uint32Schema,
  'max_request_target_size?': SizeStringSchema,
})

export type ParserConfiguration = typeof ParserConfigurationSchema.infer

export const RedirectionResolutionKindSchema = type("'NodeByRole' | 'StaticAddress'")

export type RedirectionResolutionKind = typeof RedirectionResolutionKindSchema.infer

export const RedirectionResolverConfigSchema = type({
  kind: RedirectionResolutionKindSchema,
  'target?': JsonSchema,
})

export type RedirectionResolverConfig = typeof RedirectionResolverConfigSchema.infer

export const NodeInfoNetworkV2NetInterfaceRedirectionsSchema = type({
  'to_backup?': RedirectionResolverConfigSchema,
  'to_primary?': RedirectionResolverConfigSchema,
})

export type NodeInfoNetworkV2NetInterfaceRedirections =
  typeof NodeInfoNetworkV2NetInterfaceRedirectionsSchema.infer

export const NodeInfoNetworkV2NetInterfaceSchema = type({
  'accepted_endpoints?': StringArraySchema,
  'app_protocol?': StringSchema,
  bind_address: StringSchema,
  'enabled_operator_features?': OperatorFeatureSetSchema,
  'endorsement?': EndorsementSchema,
  'forwarding_timeout_ms?': Uint64Schema,
  'http_configuration?': ParserConfigurationSchema,
  'max_open_sessions_hard?': Uint64Schema,
  'max_open_sessions_soft?': Uint64Schema,
  'protocol?': StringSchema,
  'published_address?': StringSchema,
  'redirections?': NodeInfoNetworkV2NetInterfaceRedirectionsSchema,
})

export type NodeInfoNetworkV2NetInterface = typeof NodeInfoNetworkV2NetInterfaceSchema.infer

export const StringToNodeInfoNetworkV2NetInterfaceSchema = type({
  '[string]': NodeInfoNetworkV2NetInterfaceSchema,
})

export type StringToNodeInfoNetworkV2NetInterface =
  typeof StringToNodeInfoNetworkV2NetInterfaceSchema.infer

export const NodeStatusSchema = type("'Pending' | 'Trusted' | 'Retired'")

export type NodeStatus = typeof NodeStatusSchema.infer

export const GetNodeNodeInfoSchema = type({
  last_written: Uint64Schema,
  node_data: JsonSchema,
  node_id: NodeIdSchema,
  'node_to_node_tls_interface?': NodeInfoNetworkV2NodeToNodeInterfaceSchema,
  primary: BooleanSchema,
  rpc_interfaces: StringToNodeInfoNetworkV2NetInterfaceSchema,
  status: NodeStatusSchema,
})

export type GetNodeNodeInfo = typeof GetNodeNodeInfoSchema.infer

export const GetNodeNodeInfoArraySchema = type(GetNodeNodeInfoSchema).array()

export type GetNodeNodeInfoArray = typeof GetNodeNodeInfoArraySchema.infer

export const GetNodesOutSchema = type({ nodes: GetNodeNodeInfoArraySchema })

export type GetNodesOut = typeof GetNodesOutSchema.infer

export const QuoteSchema = type({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  'measurement?': StringSchema,
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  'uvm_endorsements?': Base64stringSchema,
})

export type Quote = typeof QuoteSchema.infer

export const QuoteArraySchema = type(QuoteSchema).array()

export type QuoteArray = typeof QuoteArraySchema.infer

export const GetQuotesOutSchema = type({ quotes: QuoteArraySchema })

export type GetQuotesOut = typeof GetQuotesOutSchema.infer

export const GetServicePreviousIdentityOutSchema = type({ previous_service_identity: PemSchema })

export type GetServicePreviousIdentityOut = typeof GetServicePreviousIdentityOutSchema.infer

export const CcfNodeStartupStateSchema = type(
  "'Uninitialized' | 'Initialized' | 'Pending' | 'PartOfPublicNetwork' | 'PartOfNetwork' | 'ReadingPublicLedger' | 'ReadingPrivateLedger'",
)

export type CcfNodeStartupState = typeof CcfNodeStartupStateSchema.infer

export const GetStateOutSchema = type({
  'last_recovered_seqno?': Uint64Schema,
  last_signed_seqno: Uint64Schema,
  node_id: NodeIdSchema,
  'recovery_target_seqno?': Uint64Schema,
  startup_seqno: Uint64Schema,
  state: CcfNodeStartupStateSchema,
  stop_notice: BooleanSchema,
})

export type GetStateOut = typeof GetStateOutSchema.infer

export const TxStatusSchema = type("'Unknown' | 'Pending' | 'Committed' | 'Invalid'")

export type TxStatus = typeof TxStatusSchema.infer

export const GetTxStatusOutSchema = type({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOut = typeof GetTxStatusOutSchema.infer

export const GetVersionOutSchema = type({
  ccf_version: StringSchema,
  quickjs_version: StringSchema,
  unsafe: BooleanSchema,
})

export type GetVersionOut = typeof GetVersionOutSchema.infer

export const IdentityTypeSchema = type("'CLASSICAL' | 'PQ'")

export type IdentityType = typeof IdentityTypeSchema.infer

export const JWTRefreshMetricsSchema = type({
  attempts: Uint64Schema,
  failures: Uint64Schema,
  successes: Uint64Schema,
})

export type JWTRefreshMetrics = typeof JWTRefreshMetricsSchema.infer

export const JavaScriptMetricsSchema = type({
  bytecode_size: Uint64Schema,
  bytecode_used: BooleanSchema,
  max_cached_interpreters: Uint64Schema,
  max_execution_time: Uint64Schema,
  max_heap_size: Uint64Schema,
  max_stack_size: Uint64Schema,
})

export type JavaScriptMetrics = typeof JavaScriptMetricsSchema.infer

export const SessionMetricsErrorsSchema = type({
  parsing: Uint64Schema,
  request_header_too_large: Uint64Schema,
  request_payload_too_large: Uint64Schema,
  request_target_too_long: Uint64Schema,
})

export type SessionMetricsErrors = typeof SessionMetricsErrorsSchema.infer

export const SessionMetricsPerInterfaceSchema = type({
  active: Uint64Schema,
  errors: SessionMetricsErrorsSchema,
  hard_cap: Uint64Schema,
  peak: Uint64Schema,
  soft_cap: Uint64Schema,
})

export type SessionMetricsPerInterface = typeof SessionMetricsPerInterfaceSchema.infer

export const StringToSessionMetricsPerInterfaceSchema = type({
  '[string]': SessionMetricsPerInterfaceSchema,
})

export type StringToSessionMetricsPerInterface =
  typeof StringToSessionMetricsPerInterfaceSchema.infer

export const SessionMetricsSchema = type({
  active: Uint64Schema,
  interfaces: StringToSessionMetricsPerInterfaceSchema,
  peak: Uint64Schema,
})

export type SessionMetrics = typeof SessionMetricsSchema.infer

export const NodeMetricsSchema = type({ sessions: SessionMetricsSchema })

export type NodeMetrics = typeof NodeMetricsSchema.infer

export const SelfSignedNodeCertificateInfoSchema = type({ self_signed_certificate: PemSchema })

export type SelfSignedNodeCertificateInfo = typeof SelfSignedNodeCertificateInfoSchema.infer

export const ServiceConfigurationSchema = type({
  'consensus?': ConsensusTypeSchema,
  'maximum_node_certificate_validity_days?': Uint64Schema,
  'maximum_service_certificate_validity_days?': Uint64Schema,
  'recent_cose_proposals_window_size?': Uint64Schema,
  'reconfiguration_type?': ReconfigurationTypeSchema,
  recovery_threshold: Uint64Schema,
})

export type ServiceConfiguration = typeof ServiceConfigurationSchema.infer

export const StringToConsensusNodeConfigSchema = type({ '[string]': ConsensusNodeConfigSchema })

export type StringToConsensusNodeConfig = typeof StringToConsensusNodeConfigSchema.infer

export const DefaultResponse = {
  content: { 'application/json': { schema: CCFErrorSchema } },
  description: 'An error occurred',
}

export const getNodeApiHandler = defineHandler({
  response: { '~standard': JsonSchema['~standard'] },
})

export const getNodeAttestationsHandler = defineHandler({
  response: { '~standard': GetAttestationsOutSchema['~standard'] },
})

export const getNodeAttestationsSelfHandler = defineHandler({
  response: { '~standard': AttestationSchema['~standard'] },
})

export const getNodeBackupHandler = defineHandler({})

export const getNodeCommitHandler = defineHandler({
  query: {
    '~standard': type({
      'view_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'view_history_since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': GetCommitOutSchema['~standard'] },
})

export const getNodeConfigHandler = defineHandler({
  response: { '~standard': StringToConsensusNodeConfigSchema['~standard'] },
})

export const getNodeConsensusHandler = defineHandler({
  response: { '~standard': ConsensusConfigDetailsSchema['~standard'] },
})

export const getNodeHistoricalCacheHandler = defineHandler({
  response: { '~standard': GetHistoricalCacheInfoOutSchema['~standard'] },
})

export const getNodeIndexStrategiesHandler = defineHandler({
  response: { '~standard': JsonSchema['~standard'] },
})

export const getNodeJsMetricsHandler = defineHandler({
  response: { '~standard': JavaScriptMetricsSchema['~standard'] },
})

export const getNodeJwtKeysRefreshMetricsHandler = defineHandler({
  response: { '~standard': JWTRefreshMetricsSchema['~standard'] },
})

export const getNodeLedgerChunkHandler = defineHandler({
  query: {
    '~standard': type({
      since: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'include_committed_prefix?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const headNodeLedgerChunkHandler = defineHandler({
  query: {
    '~standard': type({
      since: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'include_committed_prefix?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const getNodeLedgerChunkCommittedPrefixChunkNameHandler = defineHandler({
  param: { '~standard': type({ chunk_name: 'string' })['~standard'] },
})

export const headNodeLedgerChunkCommittedPrefixChunkNameHandler = defineHandler({
  param: { '~standard': type({ chunk_name: 'string' })['~standard'] },
})

export const getNodeLedgerChunkChunkNameHandler = defineHandler({
  param: { '~standard': type({ chunk_name: 'string' })['~standard'] },
})

export const headNodeLedgerChunkChunkNameHandler = defineHandler({
  param: { '~standard': type({ chunk_name: 'string' })['~standard'] },
})

export const getNodeMetricsHandler = defineHandler({
  response: { '~standard': NodeMetricsSchema['~standard'] },
})

export const getNodeNetworkHandler = defineHandler({
  response: { '~standard': GetNetworkInfoOutSchema['~standard'] },
})

export const getNodeNetworkNodesHandler = defineHandler({
  query: {
    '~standard': type({ 'host?': StringSchema, 'port?': StringSchema, 'status?': StringSchema })[
      '~standard'
    ],
  },
  response: { '~standard': GetNodesOutSchema['~standard'] },
})

export const getNodeNetworkNodesPrimaryHandler = defineHandler({
  response: { '~standard': GetNodeNodeInfoSchema['~standard'] },
})

export const getNodeNetworkNodesSelfHandler = defineHandler({
  response: { '~standard': GetNodeNodeInfoSchema['~standard'] },
})

export const getNodeNetworkNodesNodeIdHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
  response: { '~standard': GetNodeNodeInfoSchema['~standard'] },
})

export const deleteNodeNetworkNodesNodeIdHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
  response: { '~standard': BooleanSchema['~standard'] },
})

export const getNodeNetworkRemovableNodesHandler = defineHandler({
  response: { '~standard': GetNodesOutSchema['~standard'] },
})

export const getNodePrimaryHandler = defineHandler({})

export const headNodePrimaryHandler = defineHandler({})

export const getNodeQuotesHandler = defineHandler({
  response: { '~standard': GetQuotesOutSchema['~standard'] },
})

export const getNodeQuotesSelfHandler = defineHandler({
  response: { '~standard': QuoteSchema['~standard'] },
})

export const getNodeReadyAppHandler = defineHandler({})

export const getNodeReadyGovHandler = defineHandler({})

export const getNodeReceiptHandler = defineHandler({
  query: { '~standard': type({ transaction_id: TransactionIdSchema })['~standard'] },
  response: { '~standard': JsonSchema['~standard'] },
})

export const getNodeReceiptCoseHandler = defineHandler({
  query: {
    '~standard': type({
      transaction_id: TransactionIdSchema,
      'identity_type?': IdentityTypeSchema,
    })['~standard'],
  },
})

export const getNodeSelfSignedCertificateHandler = defineHandler({
  response: { '~standard': SelfSignedNodeCertificateInfoSchema['~standard'] },
})

export const getNodeServiceConfigurationHandler = defineHandler({
  response: { '~standard': ServiceConfigurationSchema['~standard'] },
})

export const getNodeServicePreviousIdentityHandler = defineHandler({
  response: { '~standard': GetServicePreviousIdentityOutSchema['~standard'] },
})

export const getNodeSnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
})

export const headNodeSnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
})

export const getNodeSnapshotSnapshotNameHandler = defineHandler({
  param: { '~standard': type({ snapshot_name: 'string' })['~standard'] },
})

export const headNodeSnapshotSnapshotNameHandler = defineHandler({
  param: { '~standard': type({ snapshot_name: 'string' })['~standard'] },
})

export const postNodeSnapshotCreateHandler = defineHandler({})

export const getNodeStateHandler = defineHandler({
  response: { '~standard': GetStateOutSchema['~standard'] },
})

export const getNodeTxHandler = defineHandler({
  query: { '~standard': type({ transaction_id: TransactionIdSchema })['~standard'] },
  response: { '~standard': GetTxStatusOutSchema['~standard'] },
})

export const getNodeVersionHandler = defineHandler({
  response: { '~standard': GetVersionOutSchema['~standard'] },
})
