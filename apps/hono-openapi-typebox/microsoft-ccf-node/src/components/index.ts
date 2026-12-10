import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const Base64stringSchema = Type.String({ ref: 'base64string' })

export type Base64string = Static<typeof Base64stringSchema>

export const QuoteFormatSchema = Type.Union(
  [Type.Literal('OE_SGX_v1'), Type.Literal('Insecure_Virtual'), Type.Literal('AMD_SEV_SNP_v1')],
  { ref: 'QuoteFormat' },
)

export type QuoteFormat = Static<typeof QuoteFormatSchema>

export const StringSchema = Type.String({ ref: 'string' })

export type String = Static<typeof StringSchema>

export const NodeIdSchema = Type.String({
  ref: 'NodeId',
  pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
  maxLength: 3552,
})

export type NodeId = Static<typeof NodeIdSchema>

export const AttestationSchema = Type.Object(
  {
    endorsements: Base64stringSchema,
    format: QuoteFormatSchema,
    measurement: Type.Optional(StringSchema),
    node_id: NodeIdSchema,
    raw: Base64stringSchema,
    uvm_endorsements: Type.Optional(Base64stringSchema),
  },
  { ref: 'Attestation' },
)

export type Attestation = Static<typeof AttestationSchema>

export const AttestationArraySchema = Type.Array(AttestationSchema, { ref: 'Attestation_array' })

export type AttestationArray = Static<typeof AttestationArraySchema>

export const AuthoritySchema = Type.Union(
  [Type.Literal('Node'), Type.Literal('Service'), Type.Literal('ACME'), Type.Literal('Unsecured')],
  { ref: 'Authority' },
)

export type Authority = Static<typeof AuthoritySchema>

export const BinarySchema = Type.String({ ref: 'Binary' })

export type Binary = Static<typeof BinarySchema>

export const CCFErrorSchema = Type.Object(
  {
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
  },
  { ref: 'CCFError' },
)

export type CCFError = Static<typeof CCFErrorSchema>

export const Uint64Schema = Type.Integer({
  ref: 'uint64',
  minimum: 0,
  maximum: 18446744073709552000,
})

export type Uint64 = Static<typeof Uint64Schema>

export const ConfigurationNodeInfoSchema = Type.Object(
  { address: StringSchema, tls_address: Type.Optional(StringSchema) },
  { ref: 'Configuration__NodeInfo' },
)

export type ConfigurationNodeInfo = Static<typeof ConfigurationNodeInfoSchema>

export const NodeIdToConfigurationNodeInfoSchema = Type.Record(
  Type.String(),
  ConfigurationNodeInfoSchema,
  { ref: 'NodeId_to_Configuration__NodeInfo' },
)

export type NodeIdToConfigurationNodeInfo = Static<typeof NodeIdToConfigurationNodeInfoSchema>

export const ConfigurationSchema = Type.Object(
  { idx: Uint64Schema, nodes: NodeIdToConfigurationNodeInfoSchema, rid: Uint64Schema },
  { ref: 'Configuration' },
)

export type Configuration = Static<typeof ConfigurationSchema>

export const ConfigurationArraySchema = Type.Array(ConfigurationSchema, {
  ref: 'Configuration_array',
})

export type ConfigurationArray = Static<typeof ConfigurationArraySchema>

export const ConsensusDetailsAckSchema = Type.Object(
  { last_received_ms: Uint64Schema, seqno: Uint64Schema },
  { ref: 'ConsensusDetails__Ack' },
)

export type ConsensusDetailsAck = Static<typeof ConsensusDetailsAckSchema>

export const NodeIdToConsensusDetailsAckSchema = Type.Record(
  Type.String(),
  ConsensusDetailsAckSchema,
  { ref: 'NodeId_to_ConsensusDetails__Ack' },
)

export type NodeIdToConsensusDetailsAck = Static<typeof NodeIdToConsensusDetailsAckSchema>

export const LeadershipStateSchema = Type.Union(
  [
    Type.Literal('None'),
    Type.Literal('Leader'),
    Type.Literal('Follower'),
    Type.Literal('PreVoteCandidate'),
    Type.Literal('Candidate'),
  ],
  { ref: 'LeadershipState' },
)

export type LeadershipState = Static<typeof LeadershipStateSchema>

export const NodeIdToUint64Schema = Type.Record(Type.String(), Uint64Schema, {
  ref: 'NodeId_to_uint64',
})

export type NodeIdToUint64 = Static<typeof NodeIdToUint64Schema>

export const MembershipStateSchema = Type.Union([Type.Literal('Active'), Type.Literal('Retired')], {
  ref: 'MembershipState',
})

export type MembershipState = Static<typeof MembershipStateSchema>

export const ReconfigurationTypeSchema = Type.Union(
  [Type.Literal('OneTransaction'), Type.Literal('TwoTransaction')],
  { ref: 'ReconfigurationType' },
)

export type ReconfigurationType = Static<typeof ReconfigurationTypeSchema>

export const RetirementPhaseSchema = Type.Union(
  [
    Type.Literal('Ordered'),
    Type.Literal('Signed'),
    Type.Literal('Completed'),
    Type.Literal('RetiredCommitted'),
  ],
  { ref: 'RetirementPhase' },
)

export type RetirementPhase = Static<typeof RetirementPhaseSchema>

export const BooleanSchema = Type.Boolean({ ref: 'boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ConsensusDetailsSchema = Type.Object(
  {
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
  },
  { ref: 'ConsensusDetails' },
)

export type ConsensusDetails = Static<typeof ConsensusDetailsSchema>

export const ConsensusConfigDetailsSchema = Type.Object(
  { details: ConsensusDetailsSchema },
  { ref: 'ConsensusConfigDetails' },
)

export type ConsensusConfigDetails = Static<typeof ConsensusConfigDetailsSchema>

export const ConsensusNodeConfigSchema = Type.Object(
  { address: StringSchema },
  { ref: 'ConsensusNodeConfig' },
)

export type ConsensusNodeConfig = Static<typeof ConsensusNodeConfigSchema>

export const ConsensusTypeSchema = Type.Union([Type.Literal('CFT'), Type.Literal('BFT')], {
  ref: 'ConsensusType',
})

export type ConsensusType = Static<typeof ConsensusTypeSchema>

export const CoseSchema = Type.String({ ref: 'Cose' })

export type Cose = Static<typeof CoseSchema>

export const EndorsementSchema = Type.Object({ authority: AuthoritySchema }, { ref: 'Endorsement' })

export type Endorsement = Static<typeof EndorsementSchema>

export const GetAttestationsOutSchema = Type.Object(
  { attestations: AttestationArraySchema },
  { ref: 'GetAttestations__Out' },
)

export type GetAttestationsOut = Static<typeof GetAttestationsOutSchema>

export const TransactionIdSchema = Type.String({
  ref: 'TransactionId',
  pattern: '^[0-9]+\\.[0-9]+$',
})

export type TransactionId = Static<typeof TransactionIdSchema>

export const TransactionIdArraySchema = Type.Array(TransactionIdSchema, {
  ref: 'TransactionId_array',
})

export type TransactionIdArray = Static<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = Type.Object(
  { transaction_id: TransactionIdSchema, view_history: Type.Optional(TransactionIdArraySchema) },
  { ref: 'GetCommit__Out' },
)

export type GetCommitOut = Static<typeof GetCommitOutSchema>

export const GetHistoricalCacheInfoOutSchema = Type.Object(
  { estimated_size: Uint64Schema },
  { ref: 'GetHistoricalCacheInfo__Out' },
)

export type GetHistoricalCacheInfoOut = Static<typeof GetHistoricalCacheInfoOutSchema>

export const PemSchema = Type.String({ ref: 'Pem' })

export type Pem = Static<typeof PemSchema>

export const JsonSchema = Type.Any({ ref: 'json' })

export type Json = Static<typeof JsonSchema>

export const ServiceStatusSchema = Type.Union(
  [
    Type.Literal('Opening'),
    Type.Literal('Open'),
    Type.Literal('WaitingForRecoveryShares'),
    Type.Literal('Recovering'),
  ],
  { ref: 'ServiceStatus' },
)

export type ServiceStatus = Static<typeof ServiceStatusSchema>

export const GetNetworkInfoOutSchema = Type.Object(
  {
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
  },
  { ref: 'GetNetworkInfo__Out' },
)

export type GetNetworkInfoOut = Static<typeof GetNetworkInfoOutSchema>

export const NodeInfoNetworkV2NodeToNodeInterfaceSchema = Type.Object(
  { bind_address: StringSchema, published_address: Type.Optional(StringSchema) },
  { ref: 'NodeInfoNetwork_v2__NodeToNodeInterface' },
)

export type NodeInfoNetworkV2NodeToNodeInterface = Static<
  typeof NodeInfoNetworkV2NodeToNodeInterfaceSchema
>

export const StringArraySchema = Type.Array(StringSchema, { ref: 'string_array' })

export type StringArray = Static<typeof StringArraySchema>

export const OperatorFeatureSchema = Type.Union(
  [Type.Literal('SnapshotRead'), Type.Literal('LedgerChunkRead'), Type.Literal('SnapshotCreate')],
  { ref: 'OperatorFeature' },
)

export type OperatorFeature = Static<typeof OperatorFeatureSchema>

export const OperatorFeatureSetSchema = Type.Array(OperatorFeatureSchema, {
  ref: 'OperatorFeature_set',
})

export type OperatorFeatureSet = Static<typeof OperatorFeatureSetSchema>

export const SizeStringSchema = Type.String({
  ref: 'SizeString',
  pattern: '^[0-9]+(B|KB|MB|GB|TB|PB)?$',
})

export type SizeString = Static<typeof SizeStringSchema>

export const Uint32Schema = Type.Integer({ ref: 'uint32', minimum: 0, maximum: 4294967295 })

export type Uint32 = Static<typeof Uint32Schema>

export const ParserConfigurationSchema = Type.Object(
  {
    max_body_size: Type.Optional(SizeStringSchema),
    max_header_size: Type.Optional(SizeStringSchema),
    max_headers_count: Type.Optional(Uint32Schema),
    max_request_target_size: Type.Optional(SizeStringSchema),
  },
  { ref: 'ParserConfiguration' },
)

export type ParserConfiguration = Static<typeof ParserConfigurationSchema>

export const RedirectionResolutionKindSchema = Type.Union(
  [Type.Literal('NodeByRole'), Type.Literal('StaticAddress')],
  { ref: 'RedirectionResolutionKind' },
)

export type RedirectionResolutionKind = Static<typeof RedirectionResolutionKindSchema>

export const RedirectionResolverConfigSchema = Type.Object(
  { kind: RedirectionResolutionKindSchema, target: Type.Optional(JsonSchema) },
  { ref: 'RedirectionResolverConfig' },
)

export type RedirectionResolverConfig = Static<typeof RedirectionResolverConfigSchema>

export const NodeInfoNetworkV2NetInterfaceRedirectionsSchema = Type.Object(
  {
    to_backup: Type.Optional(RedirectionResolverConfigSchema),
    to_primary: Type.Optional(RedirectionResolverConfigSchema),
  },
  { ref: 'NodeInfoNetwork_v2__NetInterface__Redirections' },
)

export type NodeInfoNetworkV2NetInterfaceRedirections = Static<
  typeof NodeInfoNetworkV2NetInterfaceRedirectionsSchema
>

export const NodeInfoNetworkV2NetInterfaceSchema = Type.Object(
  {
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
  },
  { ref: 'NodeInfoNetwork_v2__NetInterface' },
)

export type NodeInfoNetworkV2NetInterface = Static<typeof NodeInfoNetworkV2NetInterfaceSchema>

export const StringToNodeInfoNetworkV2NetInterfaceSchema = Type.Record(
  Type.String(),
  NodeInfoNetworkV2NetInterfaceSchema,
  { ref: 'string_to_NodeInfoNetwork_v2__NetInterface' },
)

export type StringToNodeInfoNetworkV2NetInterface = Static<
  typeof StringToNodeInfoNetworkV2NetInterfaceSchema
>

export const NodeStatusSchema = Type.Union(
  [Type.Literal('Pending'), Type.Literal('Trusted'), Type.Literal('Retired')],
  { ref: 'NodeStatus' },
)

export type NodeStatus = Static<typeof NodeStatusSchema>

export const GetNodeNodeInfoSchema = Type.Object(
  {
    last_written: Uint64Schema,
    node_data: JsonSchema,
    node_id: NodeIdSchema,
    node_to_node_tls_interface: Type.Optional(NodeInfoNetworkV2NodeToNodeInterfaceSchema),
    primary: BooleanSchema,
    rpc_interfaces: StringToNodeInfoNetworkV2NetInterfaceSchema,
    status: NodeStatusSchema,
  },
  { ref: 'GetNode__NodeInfo' },
)

export type GetNodeNodeInfo = Static<typeof GetNodeNodeInfoSchema>

export const GetNodeNodeInfoArraySchema = Type.Array(GetNodeNodeInfoSchema, {
  ref: 'GetNode__NodeInfo_array',
})

export type GetNodeNodeInfoArray = Static<typeof GetNodeNodeInfoArraySchema>

export const GetNodesOutSchema = Type.Object(
  { nodes: GetNodeNodeInfoArraySchema },
  { ref: 'GetNodes__Out' },
)

export type GetNodesOut = Static<typeof GetNodesOutSchema>

export const QuoteSchema = Type.Object(
  {
    endorsements: Base64stringSchema,
    format: QuoteFormatSchema,
    measurement: Type.Optional(StringSchema),
    node_id: NodeIdSchema,
    raw: Base64stringSchema,
    uvm_endorsements: Type.Optional(Base64stringSchema),
  },
  { ref: 'Quote' },
)

export type Quote = Static<typeof QuoteSchema>

export const QuoteArraySchema = Type.Array(QuoteSchema, { ref: 'Quote_array' })

export type QuoteArray = Static<typeof QuoteArraySchema>

export const GetQuotesOutSchema = Type.Object(
  { quotes: QuoteArraySchema },
  { ref: 'GetQuotes__Out' },
)

export type GetQuotesOut = Static<typeof GetQuotesOutSchema>

export const GetServicePreviousIdentityOutSchema = Type.Object(
  { previous_service_identity: PemSchema },
  { ref: 'GetServicePreviousIdentity__Out' },
)

export type GetServicePreviousIdentityOut = Static<typeof GetServicePreviousIdentityOutSchema>

export const CcfNodeStartupStateSchema = Type.Union(
  [
    Type.Literal('Uninitialized'),
    Type.Literal('Initialized'),
    Type.Literal('Pending'),
    Type.Literal('PartOfPublicNetwork'),
    Type.Literal('PartOfNetwork'),
    Type.Literal('ReadingPublicLedger'),
    Type.Literal('ReadingPrivateLedger'),
  ],
  { ref: 'ccf__NodeStartupState' },
)

export type CcfNodeStartupState = Static<typeof CcfNodeStartupStateSchema>

export const GetStateOutSchema = Type.Object(
  {
    last_recovered_seqno: Type.Optional(Uint64Schema),
    last_signed_seqno: Uint64Schema,
    node_id: NodeIdSchema,
    recovery_target_seqno: Type.Optional(Uint64Schema),
    startup_seqno: Uint64Schema,
    state: CcfNodeStartupStateSchema,
    stop_notice: BooleanSchema,
  },
  { ref: 'GetState__Out' },
)

export type GetStateOut = Static<typeof GetStateOutSchema>

export const TxStatusSchema = Type.Union(
  [
    Type.Literal('Unknown'),
    Type.Literal('Pending'),
    Type.Literal('Committed'),
    Type.Literal('Invalid'),
  ],
  { ref: 'TxStatus' },
)

export type TxStatus = Static<typeof TxStatusSchema>

export const GetTxStatusOutSchema = Type.Object(
  { status: TxStatusSchema, transaction_id: TransactionIdSchema },
  { ref: 'GetTxStatus__Out' },
)

export type GetTxStatusOut = Static<typeof GetTxStatusOutSchema>

export const GetVersionOutSchema = Type.Object(
  { ccf_version: StringSchema, quickjs_version: StringSchema, unsafe: BooleanSchema },
  { ref: 'GetVersion__Out' },
)

export type GetVersionOut = Static<typeof GetVersionOutSchema>

export const IdentityTypeSchema = Type.Union([Type.Literal('CLASSICAL'), Type.Literal('PQ')], {
  ref: 'IdentityType',
})

export type IdentityType = Static<typeof IdentityTypeSchema>

export const JWTRefreshMetricsSchema = Type.Object(
  { attempts: Uint64Schema, failures: Uint64Schema, successes: Uint64Schema },
  { ref: 'JWTRefreshMetrics' },
)

export type JWTRefreshMetrics = Static<typeof JWTRefreshMetricsSchema>

export const JavaScriptMetricsSchema = Type.Object(
  {
    bytecode_size: Uint64Schema,
    bytecode_used: BooleanSchema,
    max_cached_interpreters: Uint64Schema,
    max_execution_time: Uint64Schema,
    max_heap_size: Uint64Schema,
    max_stack_size: Uint64Schema,
  },
  { ref: 'JavaScriptMetrics' },
)

export type JavaScriptMetrics = Static<typeof JavaScriptMetricsSchema>

export const SessionMetricsErrorsSchema = Type.Object(
  {
    parsing: Uint64Schema,
    request_header_too_large: Uint64Schema,
    request_payload_too_large: Uint64Schema,
    request_target_too_long: Uint64Schema,
  },
  { ref: 'SessionMetrics__Errors' },
)

export type SessionMetricsErrors = Static<typeof SessionMetricsErrorsSchema>

export const SessionMetricsPerInterfaceSchema = Type.Object(
  {
    active: Uint64Schema,
    errors: SessionMetricsErrorsSchema,
    hard_cap: Uint64Schema,
    peak: Uint64Schema,
    soft_cap: Uint64Schema,
  },
  { ref: 'SessionMetrics__PerInterface' },
)

export type SessionMetricsPerInterface = Static<typeof SessionMetricsPerInterfaceSchema>

export const StringToSessionMetricsPerInterfaceSchema = Type.Record(
  Type.String(),
  SessionMetricsPerInterfaceSchema,
  { ref: 'string_to_SessionMetrics__PerInterface' },
)

export type StringToSessionMetricsPerInterface = Static<
  typeof StringToSessionMetricsPerInterfaceSchema
>

export const SessionMetricsSchema = Type.Object(
  {
    active: Uint64Schema,
    interfaces: StringToSessionMetricsPerInterfaceSchema,
    peak: Uint64Schema,
  },
  { ref: 'SessionMetrics' },
)

export type SessionMetrics = Static<typeof SessionMetricsSchema>

export const NodeMetricsSchema = Type.Object(
  { sessions: SessionMetricsSchema },
  { ref: 'NodeMetrics' },
)

export type NodeMetrics = Static<typeof NodeMetricsSchema>

export const SelfSignedNodeCertificateInfoSchema = Type.Object(
  { self_signed_certificate: PemSchema },
  { ref: 'SelfSignedNodeCertificateInfo' },
)

export type SelfSignedNodeCertificateInfo = Static<typeof SelfSignedNodeCertificateInfoSchema>

export const ServiceConfigurationSchema = Type.Object(
  {
    consensus: Type.Optional(ConsensusTypeSchema),
    maximum_node_certificate_validity_days: Type.Optional(Uint64Schema),
    maximum_service_certificate_validity_days: Type.Optional(Uint64Schema),
    recent_cose_proposals_window_size: Type.Optional(Uint64Schema),
    reconfiguration_type: Type.Optional(ReconfigurationTypeSchema),
    recovery_threshold: Uint64Schema,
  },
  { ref: 'ServiceConfiguration' },
)

export type ServiceConfiguration = Static<typeof ServiceConfigurationSchema>

export const StringToConsensusNodeConfigSchema = Type.Record(
  Type.String(),
  ConsensusNodeConfigSchema,
  { ref: 'string_to_ConsensusNodeConfig' },
)

export type StringToConsensusNodeConfig = Static<typeof StringToConsensusNodeConfigSchema>

export const DefaultResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CCFErrorSchema)) } },
  description: 'An error occurred',
}
