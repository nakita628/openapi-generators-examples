import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const Base64stringSchema = type('string.base64').configure({ ref: 'base64string' })

export type Base64string = typeof Base64stringSchema.infer

export const QuoteFormatSchema = type(
  "'OE_SGX_v1' | 'Insecure_Virtual' | 'AMD_SEV_SNP_v1'",
).configure({ ref: 'QuoteFormat' })

export type QuoteFormat = typeof QuoteFormatSchema.infer

export const StringSchema = type('string').configure({ ref: 'string' })

export type String = typeof StringSchema.infer

export const NodeIdSchema = type('string')
  .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
  .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters'))
  .configure({ ref: 'NodeId' })

export type NodeId = typeof NodeIdSchema.infer

export const AttestationSchema = type({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  'measurement?': StringSchema,
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  'uvm_endorsements?': Base64stringSchema,
}).configure({ ref: 'Attestation' })

export type Attestation = typeof AttestationSchema.infer

export const AttestationArraySchema = type(AttestationSchema)
  .array()
  .configure({ ref: 'Attestation_array' })

export type AttestationArray = typeof AttestationArraySchema.infer

export const AuthoritySchema = type("'Node' | 'Service' | 'ACME' | 'Unsecured'").configure({
  ref: 'Authority',
})

export type Authority = typeof AuthoritySchema.infer

export const BinarySchema = type('File').configure({ ref: 'Binary' })

export type Binary = typeof BinarySchema.infer

export const CCFErrorSchema = type({
  'error?': type({
    'code?': type('string').describe(
      'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
    ),
    'message?': type('string').describe('Response error message'),
  }),
}).configure({ ref: 'CCFError' })

export type CCFError = typeof CCFErrorSchema.infer

export const Uint64Schema = type(
  'number.integer >= 0 & number.integer <= 18446744073709552000',
).configure({ ref: 'uint64' })

export type Uint64 = typeof Uint64Schema.infer

export const ConfigurationNodeInfoSchema = type({
  address: StringSchema,
  'tls_address?': StringSchema,
}).configure({ ref: 'Configuration__NodeInfo' })

export type ConfigurationNodeInfo = typeof ConfigurationNodeInfoSchema.infer

export const NodeIdToConfigurationNodeInfoSchema = type({
  '[string]': ConfigurationNodeInfoSchema,
}).configure({ ref: 'NodeId_to_Configuration__NodeInfo' })

export type NodeIdToConfigurationNodeInfo = typeof NodeIdToConfigurationNodeInfoSchema.infer

export const ConfigurationSchema = type({
  idx: Uint64Schema,
  nodes: NodeIdToConfigurationNodeInfoSchema,
  rid: Uint64Schema,
}).configure({ ref: 'Configuration' })

export type Configuration = typeof ConfigurationSchema.infer

export const ConfigurationArraySchema = type(ConfigurationSchema)
  .array()
  .configure({ ref: 'Configuration_array' })

export type ConfigurationArray = typeof ConfigurationArraySchema.infer

export const ConsensusDetailsAckSchema = type({
  last_received_ms: Uint64Schema,
  seqno: Uint64Schema,
}).configure({ ref: 'ConsensusDetails__Ack' })

export type ConsensusDetailsAck = typeof ConsensusDetailsAckSchema.infer

export const NodeIdToConsensusDetailsAckSchema = type({
  '[string]': ConsensusDetailsAckSchema,
}).configure({ ref: 'NodeId_to_ConsensusDetails__Ack' })

export type NodeIdToConsensusDetailsAck = typeof NodeIdToConsensusDetailsAckSchema.infer

export const LeadershipStateSchema = type(
  "'None' | 'Leader' | 'Follower' | 'PreVoteCandidate' | 'Candidate'",
).configure({ ref: 'LeadershipState' })

export type LeadershipState = typeof LeadershipStateSchema.infer

export const NodeIdToUint64Schema = type({ '[string]': Uint64Schema }).configure({
  ref: 'NodeId_to_uint64',
})

export type NodeIdToUint64 = typeof NodeIdToUint64Schema.infer

export const MembershipStateSchema = type("'Active' | 'Retired'").configure({
  ref: 'MembershipState',
})

export type MembershipState = typeof MembershipStateSchema.infer

export const ReconfigurationTypeSchema = type("'OneTransaction' | 'TwoTransaction'").configure({
  ref: 'ReconfigurationType',
})

export type ReconfigurationType = typeof ReconfigurationTypeSchema.infer

export const RetirementPhaseSchema = type(
  "'Ordered' | 'Signed' | 'Completed' | 'RetiredCommitted'",
).configure({ ref: 'RetirementPhase' })

export type RetirementPhase = typeof RetirementPhaseSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'boolean' })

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
}).configure({ ref: 'ConsensusDetails' })

export type ConsensusDetails = typeof ConsensusDetailsSchema.infer

export const ConsensusConfigDetailsSchema = type({ details: ConsensusDetailsSchema }).configure({
  ref: 'ConsensusConfigDetails',
})

export type ConsensusConfigDetails = typeof ConsensusConfigDetailsSchema.infer

export const ConsensusNodeConfigSchema = type({ address: StringSchema }).configure({
  ref: 'ConsensusNodeConfig',
})

export type ConsensusNodeConfig = typeof ConsensusNodeConfigSchema.infer

export const ConsensusTypeSchema = type("'CFT' | 'BFT'").configure({ ref: 'ConsensusType' })

export type ConsensusType = typeof ConsensusTypeSchema.infer

export const CoseSchema = type('File').configure({ ref: 'Cose' })

export type Cose = typeof CoseSchema.infer

export const EndorsementSchema = type({ authority: AuthoritySchema }).configure({
  ref: 'Endorsement',
})

export type Endorsement = typeof EndorsementSchema.infer

export const GetAttestationsOutSchema = type({ attestations: AttestationArraySchema }).configure({
  ref: 'GetAttestations__Out',
})

export type GetAttestationsOut = typeof GetAttestationsOutSchema.infer

export const TransactionIdSchema = type('string')
  .and(/^[0-9]+\.[0-9]+$/)
  .configure({ ref: 'TransactionId' })

export type TransactionId = typeof TransactionIdSchema.infer

export const TransactionIdArraySchema = type(TransactionIdSchema)
  .array()
  .configure({ ref: 'TransactionId_array' })

export type TransactionIdArray = typeof TransactionIdArraySchema.infer

export const GetCommitOutSchema = type({
  transaction_id: TransactionIdSchema,
  'view_history?': TransactionIdArraySchema,
}).configure({ ref: 'GetCommit__Out' })

export type GetCommitOut = typeof GetCommitOutSchema.infer

export const GetHistoricalCacheInfoOutSchema = type({ estimated_size: Uint64Schema }).configure({
  ref: 'GetHistoricalCacheInfo__Out',
})

export type GetHistoricalCacheInfoOut = typeof GetHistoricalCacheInfoOutSchema.infer

export const PemSchema = type('string').configure({ ref: 'Pem' })

export type Pem = typeof PemSchema.infer

export const JsonSchema = type('unknown').configure({ ref: 'json' })

export type Json = typeof JsonSchema.infer

export const ServiceStatusSchema = type(
  "'Opening' | 'Open' | 'WaitingForRecoveryShares' | 'Recovering'",
).configure({ ref: 'ServiceStatus' })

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
}).configure({ ref: 'GetNetworkInfo__Out' })

export type GetNetworkInfoOut = typeof GetNetworkInfoOutSchema.infer

export const NodeInfoNetworkV2NodeToNodeInterfaceSchema = type({
  bind_address: StringSchema,
  'published_address?': StringSchema,
}).configure({ ref: 'NodeInfoNetwork_v2__NodeToNodeInterface' })

export type NodeInfoNetworkV2NodeToNodeInterface =
  typeof NodeInfoNetworkV2NodeToNodeInterfaceSchema.infer

export const StringArraySchema = type(StringSchema).array().configure({ ref: 'string_array' })

export type StringArray = typeof StringArraySchema.infer

export const OperatorFeatureSchema = type(
  "'SnapshotRead' | 'LedgerChunkRead' | 'SnapshotCreate'",
).configure({ ref: 'OperatorFeature' })

export type OperatorFeature = typeof OperatorFeatureSchema.infer

export const OperatorFeatureSetSchema = type(OperatorFeatureSchema)
  .array()
  .configure({ ref: 'OperatorFeature_set' })

export type OperatorFeatureSet = typeof OperatorFeatureSetSchema.infer

export const SizeStringSchema = type('string')
  .and(/^[0-9]+(B|KB|MB|GB|TB|PB)?$/)
  .configure({ ref: 'SizeString' })

export type SizeString = typeof SizeStringSchema.infer

export const Uint32Schema = type('number.integer >= 0 & number.integer <= 4294967295').configure({
  ref: 'uint32',
})

export type Uint32 = typeof Uint32Schema.infer

export const ParserConfigurationSchema = type({
  'max_body_size?': SizeStringSchema,
  'max_header_size?': SizeStringSchema,
  'max_headers_count?': Uint32Schema,
  'max_request_target_size?': SizeStringSchema,
}).configure({ ref: 'ParserConfiguration' })

export type ParserConfiguration = typeof ParserConfigurationSchema.infer

export const RedirectionResolutionKindSchema = type("'NodeByRole' | 'StaticAddress'").configure({
  ref: 'RedirectionResolutionKind',
})

export type RedirectionResolutionKind = typeof RedirectionResolutionKindSchema.infer

export const RedirectionResolverConfigSchema = type({
  kind: RedirectionResolutionKindSchema,
  'target?': JsonSchema,
}).configure({ ref: 'RedirectionResolverConfig' })

export type RedirectionResolverConfig = typeof RedirectionResolverConfigSchema.infer

export const NodeInfoNetworkV2NetInterfaceRedirectionsSchema = type({
  'to_backup?': RedirectionResolverConfigSchema,
  'to_primary?': RedirectionResolverConfigSchema,
}).configure({ ref: 'NodeInfoNetwork_v2__NetInterface__Redirections' })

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
}).configure({ ref: 'NodeInfoNetwork_v2__NetInterface' })

export type NodeInfoNetworkV2NetInterface = typeof NodeInfoNetworkV2NetInterfaceSchema.infer

export const StringToNodeInfoNetworkV2NetInterfaceSchema = type({
  '[string]': NodeInfoNetworkV2NetInterfaceSchema,
}).configure({ ref: 'string_to_NodeInfoNetwork_v2__NetInterface' })

export type StringToNodeInfoNetworkV2NetInterface =
  typeof StringToNodeInfoNetworkV2NetInterfaceSchema.infer

export const NodeStatusSchema = type("'Pending' | 'Trusted' | 'Retired'").configure({
  ref: 'NodeStatus',
})

export type NodeStatus = typeof NodeStatusSchema.infer

export const GetNodeNodeInfoSchema = type({
  last_written: Uint64Schema,
  node_data: JsonSchema,
  node_id: NodeIdSchema,
  'node_to_node_tls_interface?': NodeInfoNetworkV2NodeToNodeInterfaceSchema,
  primary: BooleanSchema,
  rpc_interfaces: StringToNodeInfoNetworkV2NetInterfaceSchema,
  status: NodeStatusSchema,
}).configure({ ref: 'GetNode__NodeInfo' })

export type GetNodeNodeInfo = typeof GetNodeNodeInfoSchema.infer

export const GetNodeNodeInfoArraySchema = type(GetNodeNodeInfoSchema)
  .array()
  .configure({ ref: 'GetNode__NodeInfo_array' })

export type GetNodeNodeInfoArray = typeof GetNodeNodeInfoArraySchema.infer

export const GetNodesOutSchema = type({ nodes: GetNodeNodeInfoArraySchema }).configure({
  ref: 'GetNodes__Out',
})

export type GetNodesOut = typeof GetNodesOutSchema.infer

export const QuoteSchema = type({
  endorsements: Base64stringSchema,
  format: QuoteFormatSchema,
  'measurement?': StringSchema,
  node_id: NodeIdSchema,
  raw: Base64stringSchema,
  'uvm_endorsements?': Base64stringSchema,
}).configure({ ref: 'Quote' })

export type Quote = typeof QuoteSchema.infer

export const QuoteArraySchema = type(QuoteSchema).array().configure({ ref: 'Quote_array' })

export type QuoteArray = typeof QuoteArraySchema.infer

export const GetQuotesOutSchema = type({ quotes: QuoteArraySchema }).configure({
  ref: 'GetQuotes__Out',
})

export type GetQuotesOut = typeof GetQuotesOutSchema.infer

export const GetServicePreviousIdentityOutSchema = type({
  previous_service_identity: PemSchema,
}).configure({ ref: 'GetServicePreviousIdentity__Out' })

export type GetServicePreviousIdentityOut = typeof GetServicePreviousIdentityOutSchema.infer

export const CcfNodeStartupStateSchema = type(
  "'Uninitialized' | 'Initialized' | 'Pending' | 'PartOfPublicNetwork' | 'PartOfNetwork' | 'ReadingPublicLedger' | 'ReadingPrivateLedger'",
).configure({ ref: 'ccf__NodeStartupState' })

export type CcfNodeStartupState = typeof CcfNodeStartupStateSchema.infer

export const GetStateOutSchema = type({
  'last_recovered_seqno?': Uint64Schema,
  last_signed_seqno: Uint64Schema,
  node_id: NodeIdSchema,
  'recovery_target_seqno?': Uint64Schema,
  startup_seqno: Uint64Schema,
  state: CcfNodeStartupStateSchema,
  stop_notice: BooleanSchema,
}).configure({ ref: 'GetState__Out' })

export type GetStateOut = typeof GetStateOutSchema.infer

export const TxStatusSchema = type("'Unknown' | 'Pending' | 'Committed' | 'Invalid'").configure({
  ref: 'TxStatus',
})

export type TxStatus = typeof TxStatusSchema.infer

export const GetTxStatusOutSchema = type({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
}).configure({ ref: 'GetTxStatus__Out' })

export type GetTxStatusOut = typeof GetTxStatusOutSchema.infer

export const GetVersionOutSchema = type({
  ccf_version: StringSchema,
  quickjs_version: StringSchema,
  unsafe: BooleanSchema,
}).configure({ ref: 'GetVersion__Out' })

export type GetVersionOut = typeof GetVersionOutSchema.infer

export const IdentityTypeSchema = type("'CLASSICAL' | 'PQ'").configure({ ref: 'IdentityType' })

export type IdentityType = typeof IdentityTypeSchema.infer

export const JWTRefreshMetricsSchema = type({
  attempts: Uint64Schema,
  failures: Uint64Schema,
  successes: Uint64Schema,
}).configure({ ref: 'JWTRefreshMetrics' })

export type JWTRefreshMetrics = typeof JWTRefreshMetricsSchema.infer

export const JavaScriptMetricsSchema = type({
  bytecode_size: Uint64Schema,
  bytecode_used: BooleanSchema,
  max_cached_interpreters: Uint64Schema,
  max_execution_time: Uint64Schema,
  max_heap_size: Uint64Schema,
  max_stack_size: Uint64Schema,
}).configure({ ref: 'JavaScriptMetrics' })

export type JavaScriptMetrics = typeof JavaScriptMetricsSchema.infer

export const SessionMetricsErrorsSchema = type({
  parsing: Uint64Schema,
  request_header_too_large: Uint64Schema,
  request_payload_too_large: Uint64Schema,
  request_target_too_long: Uint64Schema,
}).configure({ ref: 'SessionMetrics__Errors' })

export type SessionMetricsErrors = typeof SessionMetricsErrorsSchema.infer

export const SessionMetricsPerInterfaceSchema = type({
  active: Uint64Schema,
  errors: SessionMetricsErrorsSchema,
  hard_cap: Uint64Schema,
  peak: Uint64Schema,
  soft_cap: Uint64Schema,
}).configure({ ref: 'SessionMetrics__PerInterface' })

export type SessionMetricsPerInterface = typeof SessionMetricsPerInterfaceSchema.infer

export const StringToSessionMetricsPerInterfaceSchema = type({
  '[string]': SessionMetricsPerInterfaceSchema,
}).configure({ ref: 'string_to_SessionMetrics__PerInterface' })

export type StringToSessionMetricsPerInterface =
  typeof StringToSessionMetricsPerInterfaceSchema.infer

export const SessionMetricsSchema = type({
  active: Uint64Schema,
  interfaces: StringToSessionMetricsPerInterfaceSchema,
  peak: Uint64Schema,
}).configure({ ref: 'SessionMetrics' })

export type SessionMetrics = typeof SessionMetricsSchema.infer

export const NodeMetricsSchema = type({ sessions: SessionMetricsSchema }).configure({
  ref: 'NodeMetrics',
})

export type NodeMetrics = typeof NodeMetricsSchema.infer

export const SelfSignedNodeCertificateInfoSchema = type({
  self_signed_certificate: PemSchema,
}).configure({ ref: 'SelfSignedNodeCertificateInfo' })

export type SelfSignedNodeCertificateInfo = typeof SelfSignedNodeCertificateInfoSchema.infer

export const ServiceConfigurationSchema = type({
  'consensus?': ConsensusTypeSchema,
  'maximum_node_certificate_validity_days?': Uint64Schema,
  'maximum_service_certificate_validity_days?': Uint64Schema,
  'recent_cose_proposals_window_size?': Uint64Schema,
  'reconfiguration_type?': ReconfigurationTypeSchema,
  recovery_threshold: Uint64Schema,
}).configure({ ref: 'ServiceConfiguration' })

export type ServiceConfiguration = typeof ServiceConfigurationSchema.infer

export const StringToConsensusNodeConfigSchema = type({
  '[string]': ConsensusNodeConfigSchema,
}).configure({ ref: 'string_to_ConsensusNodeConfig' })

export type StringToConsensusNodeConfig = typeof StringToConsensusNodeConfigSchema.infer

export const DefaultResponse = {
  content: { 'application/json': { schema: resolver(CCFErrorSchema) } },
  description: 'An error occurred',
}
