import { Hono } from 'hono'
import {
  getCatHandler,
  getCatAliasesHandler,
  getCatAliasesNameHandler,
  getCatAllocationHandler,
  getCatAllocationNodeIdHandler,
  getCatClusterManagerHandler,
  getCatCountHandler,
  getCatCountIndexHandler,
  getCatFielddataHandler,
  getCatFielddataFieldsHandler,
  getCatHealthHandler,
  getCatIndicesHandler,
  getCatIndicesIndexHandler,
  getCatMasterHandler,
  getCatNodeattrsHandler,
  getCatNodesHandler,
  getCatPendingTasksHandler,
  getCatPitSegmentsHandler,
  getCatPitSegmentsAllHandler,
  getCatPluginsHandler,
  getCatRecoveryHandler,
  getCatRecoveryIndexHandler,
  getCatRepositoriesHandler,
  getCatSegmentReplicationHandler,
  getCatSegmentReplicationIndexHandler,
  getCatSegmentsHandler,
  getCatSegmentsIndexHandler,
  getCatShardsHandler,
  getCatShardsIndexHandler,
  getCatSnapshotsHandler,
  getCatSnapshotsRepositoryHandler,
  getCatTasksHandler,
  getCatTemplatesHandler,
  getCatTemplatesNameHandler,
  getCatThreadPoolHandler,
  getCatThreadPoolThreadPoolPatternsHandler,
} from '../routes'

export const catHandler = new Hono()
  .get(
    '/_cat',
    getCatHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/aliases',
    getCatAliasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/aliases/:name',
    getCatAliasesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/allocation',
    getCatAllocationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/allocation/:node_id',
    getCatAllocationNodeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/cluster_manager',
    getCatClusterManagerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/count',
    getCatCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/count/:index',
    getCatCountIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/fielddata',
    getCatFielddataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/fielddata/:fields',
    getCatFielddataFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/health',
    getCatHealthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/indices',
    getCatIndicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/indices/:index',
    getCatIndicesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/master',
    getCatMasterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/nodeattrs',
    getCatNodeattrsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/nodes',
    getCatNodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/pending_tasks',
    getCatPendingTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/pit_segments',
    getCatPitSegmentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/pit_segments/_all',
    getCatPitSegmentsAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/plugins',
    getCatPluginsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/recovery',
    getCatRecoveryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/recovery/:index',
    getCatRecoveryIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/repositories',
    getCatRepositoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/segment_replication',
    getCatSegmentReplicationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/segment_replication/:index',
    getCatSegmentReplicationIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/segments',
    getCatSegmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/segments/:index',
    getCatSegmentsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/shards',
    getCatShardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/shards/:index',
    getCatShardsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/snapshots',
    getCatSnapshotsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/snapshots/:repository',
    getCatSnapshotsRepositoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/tasks',
    getCatTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/templates',
    getCatTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/templates/:name',
    getCatTemplatesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/thread_pool',
    getCatThreadPoolHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/thread_pool/:thread_pool_patterns',
    getCatThreadPoolThreadPoolPatternsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
