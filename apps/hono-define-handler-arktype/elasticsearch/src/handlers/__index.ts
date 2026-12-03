import { Hono } from 'hono'
import {
  postIndexAsyncSearchHandler,
  putIndexBulkHandler,
  postIndexBulkHandler,
  putIndexCcrFollowHandler,
  getIndexCcrInfoHandler,
  getIndexCcrStatsHandler,
  postIndexCcrForgetFollowerHandler,
  postIndexCcrPauseFollowHandler,
  postIndexCcrResumeFollowHandler,
  postIndexCcrUnfollowHandler,
  getIndexCountHandler,
  postIndexCountHandler,
  putIndexCreateIdHandler,
  postIndexCreateIdHandler,
  getIndexDocIdHandler,
  putIndexDocIdHandler,
  postIndexDocIdHandler,
  deleteIndexDocIdHandler,
  headIndexDocIdHandler,
  postIndexDeleteByQueryHandler,
  getIndexEqlSearchHandler,
  postIndexEqlSearchHandler,
  getIndexSourceIdHandler,
  headIndexSourceIdHandler,
  getIndexExplainIdHandler,
  postIndexExplainIdHandler,
  getIndexFieldCapsHandler,
  postIndexFieldCapsHandler,
  getIndexFleetGlobalCheckpointsHandler,
  getIndexFleetFleetMsearchHandler,
  postIndexFleetFleetMsearchHandler,
  getIndexFleetFleetSearchHandler,
  postIndexFleetFleetSearchHandler,
  getIndexGraphExploreHandler,
  postIndexGraphExploreHandler,
  getIndexIlmExplainHandler,
  postIndexIlmRemoveHandler,
  postIndexIlmRetryHandler,
  postIndexDocHandler,
  putIndexBlockBlockHandler,
  deleteIndexBlockBlockHandler,
  getIndexAnalyzeHandler,
  postIndexAnalyzeHandler,
  postIndexCacheClearHandler,
  putIndexCloneTargetHandler,
  postIndexCloneTargetHandler,
  postIndexCloseHandler,
  getIndexHandler,
  putIndexHandler,
  deleteIndexHandler,
  headIndexHandler,
  getIndexAliasNameHandler,
  putIndexAliasNameHandler,
  postIndexAliasNameHandler,
  deleteIndexAliasNameHandler,
  headIndexAliasNameHandler,
  putIndexAliasesNameHandler,
  postIndexAliasesNameHandler,
  deleteIndexAliasesNameHandler,
  postIndexDiskUsageHandler,
  postIndexDownsampleTargetIndexHandler,
  getIndexLifecycleExplainHandler,
  getIndexFieldUsageStatsHandler,
  getIndexFlushHandler,
  postIndexFlushHandler,
  postIndexForcemergeHandler,
  getIndexAliasHandler,
  getIndexMappingFieldFieldsHandler,
  getIndexMappingHandler,
  putIndexMappingHandler,
  postIndexMappingHandler,
  getIndexSettingsHandler,
  putIndexSettingsHandler,
  getIndexSettingsNameHandler,
  postIndexOpenHandler,
  getIndexRecoveryHandler,
  getIndexRefreshHandler,
  postIndexRefreshHandler,
  getIndexReloadSearchAnalyzersHandler,
  postIndexReloadSearchAnalyzersHandler,
  getIndexSegmentsHandler,
  getIndexShardStoresHandler,
  putIndexShrinkTargetHandler,
  postIndexShrinkTargetHandler,
  putIndexSplitTargetHandler,
  postIndexSplitTargetHandler,
  getIndexStatsHandler,
  getIndexStatsMetricHandler,
  getIndexValidateQueryHandler,
  postIndexValidateQueryHandler,
  getIndexKnnEvalHandler,
  postIndexKnnEvalHandler,
  getIndexMgetHandler,
  postIndexMgetHandler,
  getIndexMigrationDeprecationsHandler,
  getIndexMsearchHandler,
  postIndexMsearchHandler,
  getIndexMsearchTemplateHandler,
  postIndexMsearchTemplateHandler,
  getIndexMtermvectorsHandler,
  postIndexMtermvectorsHandler,
  postIndexPitHandler,
  getIndexRankEvalHandler,
  postIndexRankEvalHandler,
  getIndexRollupDataHandler,
  getIndexRollupSearchHandler,
  postIndexRollupSearchHandler,
  getIndexSearchHandler,
  postIndexSearchHandler,
  getIndexMvtFieldZoomXYHandler,
  postIndexMvtFieldZoomXYHandler,
  getIndexSearchShardsHandler,
  postIndexSearchShardsHandler,
  getIndexSearchTemplateHandler,
  postIndexSearchTemplateHandler,
  postIndexSearchableSnapshotsCacheClearHandler,
  getIndexSearchableSnapshotsStatsHandler,
  getIndexTermsEnumHandler,
  postIndexTermsEnumHandler,
  getIndexTermvectorsIdHandler,
  postIndexTermvectorsIdHandler,
  getIndexTermvectorsHandler,
  postIndexTermvectorsHandler,
  postIndexUpdateIdHandler,
  postIndexUpdateByQueryHandler,
} from '../routes'

export const indexHandler = new Hono()
  .post(
    '/:index/_async_search',
    postIndexAsyncSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_bulk',
    putIndexBulkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_bulk',
    postIndexBulkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_ccr/follow',
    putIndexCcrFollowHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_ccr/info',
    getIndexCcrInfoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_ccr/stats',
    getIndexCcrStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_ccr/forget_follower',
    postIndexCcrForgetFollowerHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_ccr/pause_follow',
    postIndexCcrPauseFollowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_ccr/resume_follow',
    postIndexCcrResumeFollowHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_ccr/unfollow',
    postIndexCcrUnfollowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_count',
    getIndexCountHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_count',
    postIndexCountHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_create/:id',
    putIndexCreateIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_create/:id',
    postIndexCreateIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_doc/:id',
    getIndexDocIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_doc/:id',
    putIndexDocIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_doc/:id',
    postIndexDocIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:index/_doc/:id',
    deleteIndexDocIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/:index/_doc/:id',
    headIndexDocIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_delete_by_query',
    postIndexDeleteByQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_eql/search',
    getIndexEqlSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_eql/search',
    postIndexEqlSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_source/:id',
    getIndexSourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/:index/_source/:id',
    headIndexSourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_explain/:id',
    getIndexExplainIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_explain/:id',
    postIndexExplainIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_field_caps',
    getIndexFieldCapsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_field_caps',
    postIndexFieldCapsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_fleet/global_checkpoints',
    getIndexFleetGlobalCheckpointsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_fleet/_fleet_msearch',
    getIndexFleetFleetMsearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_fleet/_fleet_msearch',
    postIndexFleetFleetMsearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_fleet/_fleet_search',
    getIndexFleetFleetSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_fleet/_fleet_search',
    postIndexFleetFleetSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_graph/explore',
    getIndexGraphExploreHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_graph/explore',
    postIndexGraphExploreHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_ilm/explain',
    getIndexIlmExplainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_ilm/remove',
    postIndexIlmRemoveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_ilm/retry',
    postIndexIlmRetryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_doc',
    postIndexDocHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_block/:block',
    putIndexBlockBlockHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:index/_block/:block',
    deleteIndexBlockBlockHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_analyze',
    getIndexAnalyzeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_analyze',
    postIndexAnalyzeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_cache/clear',
    postIndexCacheClearHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_clone/:target',
    putIndexCloneTargetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_clone/:target',
    postIndexCloneTargetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_close',
    postIndexCloseHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index',
    getIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index',
    putIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:index',
    deleteIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/:index',
    headIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_alias/:name',
    getIndexAliasNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_alias/:name',
    putIndexAliasNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_alias/:name',
    postIndexAliasNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:index/_alias/:name',
    deleteIndexAliasNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/:index/_alias/:name',
    headIndexAliasNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_aliases/:name',
    putIndexAliasesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_aliases/:name',
    postIndexAliasesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:index/_aliases/:name',
    deleteIndexAliasesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_disk_usage',
    postIndexDiskUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_downsample/:target_index',
    postIndexDownsampleTargetIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_lifecycle/explain',
    getIndexLifecycleExplainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_field_usage_stats',
    getIndexFieldUsageStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_flush',
    getIndexFlushHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_flush',
    postIndexFlushHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_forcemerge',
    postIndexForcemergeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_alias',
    getIndexAliasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_mapping/field/:fields',
    getIndexMappingFieldFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_mapping',
    getIndexMappingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_mapping',
    putIndexMappingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_mapping',
    postIndexMappingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_settings',
    getIndexSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_settings',
    putIndexSettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_settings/:name',
    getIndexSettingsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_open',
    postIndexOpenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_recovery',
    getIndexRecoveryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_refresh',
    getIndexRefreshHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_refresh',
    postIndexRefreshHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_reload_search_analyzers',
    getIndexReloadSearchAnalyzersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_reload_search_analyzers',
    postIndexReloadSearchAnalyzersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_segments',
    getIndexSegmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_shard_stores',
    getIndexShardStoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_shrink/:target',
    putIndexShrinkTargetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_shrink/:target',
    postIndexShrinkTargetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_split/:target',
    putIndexSplitTargetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_split/:target',
    postIndexSplitTargetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_stats',
    getIndexStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_stats/:metric',
    getIndexStatsMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_validate/query',
    getIndexValidateQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_validate/query',
    postIndexValidateQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_knn_eval',
    getIndexKnnEvalHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_knn_eval',
    postIndexKnnEvalHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_mget',
    getIndexMgetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_mget',
    postIndexMgetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_migration/deprecations',
    getIndexMigrationDeprecationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_msearch',
    getIndexMsearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_msearch',
    postIndexMsearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_msearch/template',
    getIndexMsearchTemplateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_msearch/template',
    postIndexMsearchTemplateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_mtermvectors',
    getIndexMtermvectorsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_mtermvectors',
    postIndexMtermvectorsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_pit',
    postIndexPitHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_rank_eval',
    getIndexRankEvalHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_rank_eval',
    postIndexRankEvalHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_rollup/data',
    getIndexRollupDataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_rollup_search',
    getIndexRollupSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_rollup_search',
    postIndexRollupSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_search',
    getIndexSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_search',
    postIndexSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_mvt/:field/:zoom/:x/:y',
    getIndexMvtFieldZoomXYHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_mvt/:field/:zoom/:x/:y',
    postIndexMvtFieldZoomXYHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_search_shards',
    getIndexSearchShardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_search_shards',
    postIndexSearchShardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_search/template',
    getIndexSearchTemplateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_search/template',
    postIndexSearchTemplateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_searchable_snapshots/cache/clear',
    postIndexSearchableSnapshotsCacheClearHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_searchable_snapshots/stats',
    getIndexSearchableSnapshotsStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_terms_enum',
    getIndexTermsEnumHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_terms_enum',
    postIndexTermsEnumHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_termvectors/:id',
    getIndexTermvectorsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_termvectors/:id',
    postIndexTermvectorsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_termvectors',
    getIndexTermvectorsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_termvectors',
    postIndexTermvectorsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_update/:id',
    postIndexUpdateIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_update_by_query',
    postIndexUpdateByQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
