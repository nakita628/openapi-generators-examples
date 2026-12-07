import { Elysia, t } from 'elysia'
import {
  AttestationSchema,
  AttestationArraySchema,
  AuthoritySchema,
  CCFErrorSchema,
  ConfigurationSchema,
  ConfigurationNodeInfoSchema,
  ConfigurationArraySchema,
  ConsensusConfigDetailsSchema,
  ConsensusDetailsSchema,
  ConsensusDetailsAckSchema,
  ConsensusNodeConfigSchema,
  ConsensusTypeSchema,
  EndorsementSchema,
  GetAttestationsOutSchema,
  GetCommitOutSchema,
  GetHistoricalCacheInfoOutSchema,
  GetNetworkInfoOutSchema,
  GetNodeNodeInfoSchema,
  GetNodeNodeInfoArraySchema,
  GetNodesOutSchema,
  GetQuotesOutSchema,
  GetServicePreviousIdentityOutSchema,
  GetStateOutSchema,
  GetTxStatusOutSchema,
  GetVersionOutSchema,
  JWTRefreshMetricsSchema,
  JavaScriptMetricsSchema,
  LeadershipStateSchema,
  MembershipStateSchema,
  NodeIdSchema,
  NodeIdToConfigurationNodeInfoSchema,
  NodeIdToConsensusDetailsAckSchema,
  NodeIdToUint64Schema,
  NodeInfoNetworkV2NetInterfaceSchema,
  NodeInfoNetworkV2NetInterfaceRedirectionsSchema,
  NodeInfoNetworkV2NodeToNodeInterfaceSchema,
  NodeMetricsSchema,
  NodeStatusSchema,
  OperatorFeatureSchema,
  OperatorFeatureSetSchema,
  ParserConfigurationSchema,
  PemSchema,
  QuoteSchema,
  QuoteFormatSchema,
  QuoteArraySchema,
  ReconfigurationTypeSchema,
  RedirectionResolutionKindSchema,
  RedirectionResolverConfigSchema,
  RetirementPhaseSchema,
  SelfSignedNodeCertificateInfoSchema,
  ServiceConfigurationSchema,
  ServiceStatusSchema,
  SessionMetricsSchema,
  SessionMetricsErrorsSchema,
  SessionMetricsPerInterfaceSchema,
  SizeStringSchema,
  TransactionIdSchema,
  TransactionIdArraySchema,
  TxStatusSchema,
  Base64stringSchema,
  BooleanSchema,
  CcfNodeStartupStateSchema,
  JsonSchema,
  StringSchema,
  StringArraySchema,
  StringToConsensusNodeConfigSchema,
  StringToNodeInfoNetworkV2NetInterfaceSchema,
  StringToSessionMetricsPerInterfaceSchema,
  Uint32Schema,
  Uint64Schema,
} from '../../components/schemas'
import { NodeModel } from './model'

export const node = new Elysia()
  .model({
    Attestation: AttestationSchema,
    AttestationArray: AttestationArraySchema,
    Authority: AuthoritySchema,
    CCFError: CCFErrorSchema,
    Configuration: ConfigurationSchema,
    ConfigurationNodeInfo: ConfigurationNodeInfoSchema,
    ConfigurationArray: ConfigurationArraySchema,
    ConsensusConfigDetails: ConsensusConfigDetailsSchema,
    ConsensusDetails: ConsensusDetailsSchema,
    ConsensusDetailsAck: ConsensusDetailsAckSchema,
    ConsensusNodeConfig: ConsensusNodeConfigSchema,
    ConsensusType: ConsensusTypeSchema,
    Endorsement: EndorsementSchema,
    GetAttestationsOut: GetAttestationsOutSchema,
    GetCommitOut: GetCommitOutSchema,
    GetHistoricalCacheInfoOut: GetHistoricalCacheInfoOutSchema,
    GetNetworkInfoOut: GetNetworkInfoOutSchema,
    GetNodeNodeInfo: GetNodeNodeInfoSchema,
    GetNodeNodeInfoArray: GetNodeNodeInfoArraySchema,
    GetNodesOut: GetNodesOutSchema,
    GetQuotesOut: GetQuotesOutSchema,
    GetServicePreviousIdentityOut: GetServicePreviousIdentityOutSchema,
    GetStateOut: GetStateOutSchema,
    GetTxStatusOut: GetTxStatusOutSchema,
    GetVersionOut: GetVersionOutSchema,
    JWTRefreshMetrics: JWTRefreshMetricsSchema,
    JavaScriptMetrics: JavaScriptMetricsSchema,
    LeadershipState: LeadershipStateSchema,
    MembershipState: MembershipStateSchema,
    NodeId: NodeIdSchema,
    NodeIdToConfigurationNodeInfo: NodeIdToConfigurationNodeInfoSchema,
    NodeIdToConsensusDetailsAck: NodeIdToConsensusDetailsAckSchema,
    NodeIdToUint64: NodeIdToUint64Schema,
    NodeInfoNetworkV2NetInterface: NodeInfoNetworkV2NetInterfaceSchema,
    NodeInfoNetworkV2NetInterfaceRedirections: NodeInfoNetworkV2NetInterfaceRedirectionsSchema,
    NodeInfoNetworkV2NodeToNodeInterface: NodeInfoNetworkV2NodeToNodeInterfaceSchema,
    NodeMetrics: NodeMetricsSchema,
    NodeStatus: NodeStatusSchema,
    OperatorFeature: OperatorFeatureSchema,
    OperatorFeatureSet: OperatorFeatureSetSchema,
    ParserConfiguration: ParserConfigurationSchema,
    Pem: PemSchema,
    Quote: QuoteSchema,
    QuoteFormat: QuoteFormatSchema,
    QuoteArray: QuoteArraySchema,
    ReconfigurationType: ReconfigurationTypeSchema,
    RedirectionResolutionKind: RedirectionResolutionKindSchema,
    RedirectionResolverConfig: RedirectionResolverConfigSchema,
    RetirementPhase: RetirementPhaseSchema,
    SelfSignedNodeCertificateInfo: SelfSignedNodeCertificateInfoSchema,
    ServiceConfiguration: ServiceConfigurationSchema,
    ServiceStatus: ServiceStatusSchema,
    SessionMetrics: SessionMetricsSchema,
    SessionMetricsErrors: SessionMetricsErrorsSchema,
    SessionMetricsPerInterface: SessionMetricsPerInterfaceSchema,
    SizeString: SizeStringSchema,
    TransactionId: TransactionIdSchema,
    TransactionIdArray: TransactionIdArraySchema,
    TxStatus: TxStatusSchema,
    Base64string: Base64stringSchema,
    Boolean: BooleanSchema,
    CcfNodeStartupState: CcfNodeStartupStateSchema,
    Json: JsonSchema,
    String: StringSchema,
    StringArray: StringArraySchema,
    StringToConsensusNodeConfig: StringToConsensusNodeConfigSchema,
    StringToNodeInfoNetworkV2NetInterface: StringToNodeInfoNetworkV2NetInterfaceSchema,
    StringToSessionMetricsPerInterface: StringToSessionMetricsPerInterfaceSchema,
    Uint32: Uint32Schema,
    Uint64: Uint64Schema,
  })
  .get('/node/api', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Json', default: 'CCFError' },
    detail: { tags: [], summary: 'OpenAPI schema', operationId: 'GetNodeApi' },
  })
  .get('/node/attestations', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetAttestationsOut', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeAttestations' },
  })
  .get('/node/attestations/self', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Attestation', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeAttestationsSelf' },
  })
  .get('/node/backup', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeBackup' },
  })
  .get('/node/commit', ({ query }) => { throw new Error('Not implemented') }, {
    query: NodeModel.GetNodeCommitQuery,
    response: { 200: 'GetCommitOut', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Current commit level',
      description: 'Latest transaction ID that has been committed on the service',
      operationId: 'GetNodeCommit',
    },
  })
  .get('/node/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StringToConsensusNodeConfig', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeConfig' },
  })
  .get('/node/consensus', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ConsensusConfigDetails', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeConsensus' },
  })
  .get('/node/historical_cache', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetHistoricalCacheInfoOut', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeHistoricalCache' },
  })
  .get('/node/index/strategies', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Json', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeIndexStrategies' },
  })
  .get('/node/js_metrics', () => { throw new Error('Not implemented') }, {
    response: { 200: 'JavaScriptMetrics', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeJsMetrics' },
  })
  .get('/node/jwt_keys/refresh/metrics', () => { throw new Error('Not implemented') }, {
    response: { 200: 'JWTRefreshMetrics', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeJwtKeysRefreshMetrics' },
  })
  .get('/node/ledger_chunk', ({ query }) => { throw new Error('Not implemented') }, {
    query: NodeModel.GetNodeLedgerChunkQuery,
    response: { 307: t.Void(), 308: t.Void(), 404: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Download ledger chunk',
      description:
        "Redirect to the corresponding /node/ledger_chunk/{chunk_name} endpoint for the ledger chunk including the sequence number specified in the 'since' query parameter. If 'include_committed_prefix' is true and no committed file is available, this may temporarily redirect to a synthetic committed-prefix resource.",
      operationId: 'GetNodeLedgerChunk',
    },
  })
  .head('/node/ledger_chunk', ({ query }) => { throw new Error('Not implemented') }, {
    query: NodeModel.HeadNodeLedgerChunkQuery,
    response: { 307: t.Void(), 308: t.Void(), 404: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Ledger chunk metadata',
      description:
        "Redirect to the corresponding /node/ledger_chunk/{chunk_name} endpoint for the ledger chunk including the sequence number specified in the 'since' query parameter. If 'include_committed_prefix' is true and no committed file is available, this may temporarily redirect to a synthetic committed-prefix resource.",
      operationId: 'HeadNodeLedgerChunk',
    },
  })
  .get('/node/ledger_chunk/committed_prefix/:chunk_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: NodeModel.GetNodeLedgerChunkCommittedPrefixChunkNameParams,
    response: { 200: t.Void(), 206: t.Void(), 304: t.Void(), 404: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Download committed ledger prefix',
      description:
        'Download a synthetic chunk containing only committed ledger entries. Supports HTTP Range and digest headers. The resource is not a canonical .committed ledger file and must not be used for recovery.',
      operationId: 'GetNodeLedgerChunkCommittedPrefixChunkName',
    },
  })
  .head('/node/ledger_chunk/committed_prefix/:chunk_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: NodeModel.HeadNodeLedgerChunkCommittedPrefixChunkNameParams,
    response: { 200: t.Void(), 206: t.Void(), 304: t.Void(), 404: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Committed ledger prefix metadata',
      description:
        'Metadata about a synthetic chunk containing only committed ledger entries. The resource is not a canonical .committed ledger file.',
      operationId: 'HeadNodeLedgerChunkCommittedPrefixChunkName',
    },
  })
  .get('/node/ledger_chunk/:chunk_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: NodeModel.GetNodeLedgerChunkChunkNameParams,
    response: { 200: t.Void(), 206: t.Void(), 304: t.Void(), 404: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Download ledger chunk',
      description:
        'Download a specific ledger chunk by name. Supports HTTP Range header for partial downloads.',
      operationId: 'GetNodeLedgerChunkChunkName',
    },
  })
  .head('/node/ledger_chunk/:chunk_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: NodeModel.HeadNodeLedgerChunkChunkNameParams,
    response: { 200: t.Void(), 206: t.Void(), 304: t.Void(), 404: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Ledger chunk metadata',
      description:
        'Metadata about a specific ledger chunk (Content-Length and x-ms-ccf-ledger-chunk-name)',
      operationId: 'HeadNodeLedgerChunkChunkName',
    },
  })
  .get('/node/metrics', () => { throw new Error('Not implemented') }, {
    response: { 200: 'NodeMetrics', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeMetrics' },
  })
  .get('/node/network', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetNetworkInfoOut', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeNetwork' },
  })
  .get('/node/network/nodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: NodeModel.GetNodeNetworkNodesQuery,
    response: { 200: 'GetNodesOut', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeNetworkNodes' },
  })
  .get('/node/network/nodes/primary', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetNodeNodeInfo', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeNetworkNodesPrimary' },
  })
  .get('/node/network/nodes/self', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetNodeNodeInfo', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeNetworkNodesSelf' },
  })
  .get('/node/network/nodes/:node_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NodeModel.GetNodeNetworkNodesNodeIdParams,
    response: { 200: 'GetNodeNodeInfo', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeNetworkNodesNodeId' },
  })
  .delete('/node/network/nodes/:node_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NodeModel.DeleteNodeNetworkNodesNodeIdParams,
    response: { 200: 'Boolean', default: 'CCFError' },
    detail: { tags: [], operationId: 'DeleteNodeNetworkNodesNodeId' },
  })
  .get('/node/network/removable_nodes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetNodesOut', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeNetworkRemovableNodes' },
  })
  .get('/node/primary', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodePrimary' },
  })
  .head('/node/primary', () => { throw new Error('Not implemented') }, {
    response: { 308: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'HeadNodePrimary' },
  })
  .get('/node/quotes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetQuotesOut', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeQuotes' },
  })
  .get('/node/quotes/self', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Quote', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeQuotesSelf' },
  })
  .get('/node/ready/app', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 503: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeReadyApp' },
  })
  .get('/node/ready/gov', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 503: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeReadyGov' },
  })
  .get('/node/receipt', ({ query }) => { throw new Error('Not implemented') }, {
    query: NodeModel.GetNodeReceiptQuery,
    response: { 200: 'Json', 202: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Receipt for a transaction',
      description: 'A signed statement from the service over a transaction entry in the ledger',
      operationId: 'GetNodeReceipt',
    },
  })
  .get('/node/receipt/cose', ({ query }) => { throw new Error('Not implemented') }, {
    query: NodeModel.GetNodeReceiptCoseQuery,
    response: { 200: t.Void(), 202: t.Void(), default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'COSE receipt for a transaction',
      description:
        'A COSE Sign1 envelope containing a signed statement from the service over a transaction entry in the ledger, with a Merkle proof in the unprotected header. See https://datatracker.ietf.org/doc/draft-ietf-scitt-receipts-ccf-profile/ for a complete description. The statement is signed by the CLASSICAL service identity, or by the PQ service identity if identity_type is PQ, in which case only transactions signed by a service with a PQ identity have a receipt.',
      operationId: 'GetNodeReceiptCose',
    },
  })
  .get('/node/self_signed_certificate', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SelfSignedNodeCertificateInfo', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeSelfSignedCertificate' },
  })
  .get('/node/service/configuration', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServiceConfiguration', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeServiceConfiguration' },
  })
  .get('/node/service/previous_identity', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetServicePreviousIdentityOut', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeServicePreviousIdentity' },
  })
  .get('/node/snapshot', ({ query }) => { throw new Error('Not implemented') }, {
    query: NodeModel.GetNodeSnapshotQuery,
    response: { 308: t.Void(), 404: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeSnapshot' },
  })
  .head('/node/snapshot', ({ query }) => { throw new Error('Not implemented') }, {
    query: NodeModel.HeadNodeSnapshotQuery,
    response: { 308: t.Void(), 404: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'HeadNodeSnapshot' },
  })
  .get('/node/snapshot/:snapshot_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: NodeModel.GetNodeSnapshotSnapshotNameParams,
    response: { 200: t.Void(), 206: t.Void(), 304: t.Void(), 404: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeSnapshotSnapshotName' },
  })
  .head('/node/snapshot/:snapshot_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: NodeModel.HeadNodeSnapshotSnapshotNameParams,
    response: { 200: t.Void(), 206: t.Void(), 304: t.Void(), 404: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'HeadNodeSnapshotSnapshotName' },
  })
  .post('/node/snapshot:create', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 404: t.Void(), default: 'CCFError' },
    detail: { tags: [], operationId: 'PostNodeSnapshotCreate' },
  })
  .get('/node/state', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetStateOut', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeState' },
  })
  .get('/node/tx', ({ query }) => { throw new Error('Not implemented') }, {
    query: NodeModel.GetNodeTxQuery,
    response: { 200: 'GetTxStatusOut', default: 'CCFError' },
    detail: {
      tags: [],
      summary: 'Current status of a transaction',
      description: 'Possible statuses returned are Unknown, Pending, Committed or Invalid.',
      operationId: 'GetNodeTx',
    },
  })
  .get('/node/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetVersionOut', default: 'CCFError' },
    detail: { tags: [], operationId: 'GetNodeVersion' },
  })
