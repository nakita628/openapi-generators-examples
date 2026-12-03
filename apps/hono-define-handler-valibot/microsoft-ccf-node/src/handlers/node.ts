import { Hono } from 'hono'
import {
  getNodeApiHandler,
  getNodeAttestationsHandler,
  getNodeAttestationsSelfHandler,
  getNodeBackupHandler,
  getNodeCommitHandler,
  getNodeConfigHandler,
  getNodeConsensusHandler,
  getNodeHistoricalCacheHandler,
  getNodeIndexStrategiesHandler,
  getNodeJsMetricsHandler,
  getNodeJwtKeysRefreshMetricsHandler,
  getNodeLedgerChunkHandler,
  headNodeLedgerChunkHandler,
  getNodeLedgerChunkCommittedPrefixChunkNameHandler,
  headNodeLedgerChunkCommittedPrefixChunkNameHandler,
  getNodeLedgerChunkChunkNameHandler,
  headNodeLedgerChunkChunkNameHandler,
  getNodeMetricsHandler,
  getNodeNetworkHandler,
  getNodeNetworkNodesHandler,
  getNodeNetworkNodesPrimaryHandler,
  getNodeNetworkNodesSelfHandler,
  getNodeNetworkNodesNodeIdHandler,
  deleteNodeNetworkNodesNodeIdHandler,
  getNodeNetworkRemovableNodesHandler,
  getNodePrimaryHandler,
  headNodePrimaryHandler,
  getNodeQuotesHandler,
  getNodeQuotesSelfHandler,
  getNodeReadyAppHandler,
  getNodeReadyGovHandler,
  getNodeReceiptHandler,
  getNodeReceiptCoseHandler,
  getNodeSelfSignedCertificateHandler,
  getNodeServiceConfigurationHandler,
  getNodeServicePreviousIdentityHandler,
  getNodeSnapshotHandler,
  headNodeSnapshotHandler,
  getNodeSnapshotSnapshotNameHandler,
  headNodeSnapshotSnapshotNameHandler,
  postNodeSnapshotCreateHandler,
  getNodeStateHandler,
  getNodeTxHandler,
  getNodeVersionHandler,
} from '../routes'

export const nodeHandler = new Hono()
  .get(
    '/node/api',
    getNodeApiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/attestations',
    getNodeAttestationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/attestations/self',
    getNodeAttestationsSelfHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/backup',
    getNodeBackupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/commit',
    getNodeCommitHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/config',
    getNodeConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/consensus',
    getNodeConsensusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/historical_cache',
    getNodeHistoricalCacheHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/index/strategies',
    getNodeIndexStrategiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/js_metrics',
    getNodeJsMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/jwt_keys/refresh/metrics',
    getNodeJwtKeysRefreshMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/ledger_chunk',
    getNodeLedgerChunkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/node/ledger_chunk',
    headNodeLedgerChunkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/ledger_chunk/committed_prefix/:chunk_name',
    getNodeLedgerChunkCommittedPrefixChunkNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/node/ledger_chunk/committed_prefix/:chunk_name',
    headNodeLedgerChunkCommittedPrefixChunkNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/ledger_chunk/:chunk_name',
    getNodeLedgerChunkChunkNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/node/ledger_chunk/:chunk_name',
    headNodeLedgerChunkChunkNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/metrics',
    getNodeMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/network',
    getNodeNetworkHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/network/nodes',
    getNodeNetworkNodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/network/nodes/primary',
    getNodeNetworkNodesPrimaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/network/nodes/self',
    getNodeNetworkNodesSelfHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/network/nodes/:node_id',
    getNodeNetworkNodesNodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/node/network/nodes/:node_id',
    deleteNodeNetworkNodesNodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/network/removable_nodes',
    getNodeNetworkRemovableNodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/primary',
    getNodePrimaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/node/primary',
    headNodePrimaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/quotes',
    getNodeQuotesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/quotes/self',
    getNodeQuotesSelfHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/ready/app',
    getNodeReadyAppHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/ready/gov',
    getNodeReadyGovHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/receipt',
    getNodeReceiptHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/receipt/cose',
    getNodeReceiptCoseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/self_signed_certificate',
    getNodeSelfSignedCertificateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/service/configuration',
    getNodeServiceConfigurationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/service/previous_identity',
    getNodeServicePreviousIdentityHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/snapshot',
    getNodeSnapshotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/node/snapshot',
    headNodeSnapshotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/snapshot/:snapshot_name',
    getNodeSnapshotSnapshotNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/node/snapshot/:snapshot_name',
    headNodeSnapshotSnapshotNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/node/snapshot:create',
    postNodeSnapshotCreateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/state',
    getNodeStateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/tx',
    getNodeTxHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/node/version',
    getNodeVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
