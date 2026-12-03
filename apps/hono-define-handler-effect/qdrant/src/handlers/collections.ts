import { Hono } from 'hono'
import {
  getCollectionsCollectionNameShardsHandler,
  putCollectionsCollectionNameShardsHandler,
  postCollectionsCollectionNameShardsDeleteHandler,
  getCollectionsHandler,
  getCollectionsCollectionNameHandler,
  putCollectionsCollectionNameHandler,
  deleteCollectionsCollectionNameHandler,
  patchCollectionsCollectionNameHandler,
  postCollectionsAliasesHandler,
  putCollectionsCollectionNameIndexHandler,
  getCollectionsCollectionNameExistsHandler,
  deleteCollectionsCollectionNameIndexFieldNameHandler,
  putCollectionsCollectionNameVectorsVectorNameHandler,
  deleteCollectionsCollectionNameVectorsVectorNameHandler,
  getCollectionsCollectionNameClusterHandler,
  postCollectionsCollectionNameClusterHandler,
  getCollectionsCollectionNameOptimizationsHandler,
  getCollectionsCollectionNameAliasesHandler,
  postCollectionsCollectionNameSnapshotsUploadHandler,
  putCollectionsCollectionNameSnapshotsRecoverHandler,
  getCollectionsCollectionNameSnapshotsHandler,
  postCollectionsCollectionNameSnapshotsHandler,
  getCollectionsCollectionNameSnapshotsSnapshotNameHandler,
  deleteCollectionsCollectionNameSnapshotsSnapshotNameHandler,
  getCollectionsCollectionNameShardsShardIdSnapshotHandler,
  postCollectionsCollectionNameShardsShardIdSnapshotsUploadHandler,
  putCollectionsCollectionNameShardsShardIdSnapshotsRecoverHandler,
  getCollectionsCollectionNameShardsShardIdSnapshotsHandler,
  postCollectionsCollectionNameShardsShardIdSnapshotsHandler,
  getCollectionsCollectionNameShardsShardIdSnapshotsSnapshotNameHandler,
  deleteCollectionsCollectionNameShardsShardIdSnapshotsSnapshotNameHandler,
  getCollectionsCollectionNamePointsIdHandler,
  putCollectionsCollectionNamePointsHandler,
  postCollectionsCollectionNamePointsHandler,
  postCollectionsCollectionNamePointsDeleteHandler,
  putCollectionsCollectionNamePointsVectorsHandler,
  postCollectionsCollectionNamePointsVectorsDeleteHandler,
  putCollectionsCollectionNamePointsPayloadHandler,
  postCollectionsCollectionNamePointsPayloadHandler,
  postCollectionsCollectionNamePointsPayloadDeleteHandler,
  postCollectionsCollectionNamePointsPayloadClearHandler,
  postCollectionsCollectionNamePointsBatchHandler,
  postCollectionsCollectionNamePointsScrollHandler,
  postCollectionsCollectionNamePointsCountHandler,
  postCollectionsCollectionNameFacetHandler,
  postCollectionsCollectionNamePointsQueryHandler,
  postCollectionsCollectionNamePointsQueryBatchHandler,
  postCollectionsCollectionNamePointsQueryGroupsHandler,
  postCollectionsCollectionNamePointsSearchMatrixPairsHandler,
  postCollectionsCollectionNamePointsSearchMatrixOffsetsHandler,
} from '../routes'

export const collectionsHandler = new Hono()
  .get(
    '/collections/:collection_name/shards',
    getCollectionsCollectionNameShardsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/collections/:collection_name/shards',
    putCollectionsCollectionNameShardsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/shards/delete',
    postCollectionsCollectionNameShardsDeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections',
    getCollectionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_name',
    getCollectionsCollectionNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/collections/:collection_name',
    putCollectionsCollectionNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/:collection_name',
    deleteCollectionsCollectionNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/collections/:collection_name',
    patchCollectionsCollectionNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/aliases',
    postCollectionsAliasesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/collections/:collection_name/index',
    putCollectionsCollectionNameIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_name/exists',
    getCollectionsCollectionNameExistsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/:collection_name/index/:field_name',
    deleteCollectionsCollectionNameIndexFieldNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/collections/:collection_name/vectors/:vector_name',
    putCollectionsCollectionNameVectorsVectorNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/:collection_name/vectors/:vector_name',
    deleteCollectionsCollectionNameVectorsVectorNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_name/cluster',
    getCollectionsCollectionNameClusterHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/cluster',
    postCollectionsCollectionNameClusterHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_name/optimizations',
    getCollectionsCollectionNameOptimizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_name/aliases',
    getCollectionsCollectionNameAliasesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/snapshots/upload',
    postCollectionsCollectionNameSnapshotsUploadHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/collections/:collection_name/snapshots/recover',
    putCollectionsCollectionNameSnapshotsRecoverHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_name/snapshots',
    getCollectionsCollectionNameSnapshotsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/snapshots',
    postCollectionsCollectionNameSnapshotsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_name/snapshots/:snapshot_name',
    getCollectionsCollectionNameSnapshotsSnapshotNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/:collection_name/snapshots/:snapshot_name',
    deleteCollectionsCollectionNameSnapshotsSnapshotNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_name/shards/:shard_id/snapshot',
    getCollectionsCollectionNameShardsShardIdSnapshotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/shards/:shard_id/snapshots/upload',
    postCollectionsCollectionNameShardsShardIdSnapshotsUploadHandler(
      async (c, { param, query, form }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/collections/:collection_name/shards/:shard_id/snapshots/recover',
    putCollectionsCollectionNameShardsShardIdSnapshotsRecoverHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/collections/:collection_name/shards/:shard_id/snapshots',
    getCollectionsCollectionNameShardsShardIdSnapshotsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/shards/:shard_id/snapshots',
    postCollectionsCollectionNameShardsShardIdSnapshotsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_name/shards/:shard_id/snapshots/:snapshot_name',
    getCollectionsCollectionNameShardsShardIdSnapshotsSnapshotNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/collections/:collection_name/shards/:shard_id/snapshots/:snapshot_name',
    deleteCollectionsCollectionNameShardsShardIdSnapshotsSnapshotNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/collections/:collection_name/points/:id',
    getCollectionsCollectionNamePointsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/collections/:collection_name/points',
    putCollectionsCollectionNamePointsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/points',
    postCollectionsCollectionNamePointsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/points/delete',
    postCollectionsCollectionNamePointsDeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/collections/:collection_name/points/vectors',
    putCollectionsCollectionNamePointsVectorsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/points/vectors/delete',
    postCollectionsCollectionNamePointsVectorsDeleteHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/collections/:collection_name/points/payload',
    putCollectionsCollectionNamePointsPayloadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/points/payload',
    postCollectionsCollectionNamePointsPayloadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/points/payload/delete',
    postCollectionsCollectionNamePointsPayloadDeleteHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/collections/:collection_name/points/payload/clear',
    postCollectionsCollectionNamePointsPayloadClearHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/points/batch',
    postCollectionsCollectionNamePointsBatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/points/scroll',
    postCollectionsCollectionNamePointsScrollHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/points/count',
    postCollectionsCollectionNamePointsCountHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/facet',
    postCollectionsCollectionNameFacetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/points/query',
    postCollectionsCollectionNamePointsQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/points/query/batch',
    postCollectionsCollectionNamePointsQueryBatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/points/query/groups',
    postCollectionsCollectionNamePointsQueryGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_name/points/search/matrix/pairs',
    postCollectionsCollectionNamePointsSearchMatrixPairsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/collections/:collection_name/points/search/matrix/offsets',
    postCollectionsCollectionNamePointsSearchMatrixOffsetsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
