import { Hono } from 'hono'
import {
  getIndexHandler,
  putIndexHandler,
  deleteIndexHandler,
  headIndexHandler,
  getIndexAliasHandler,
  putIndexAliasHandler,
  getIndexAliasNameHandler,
  putIndexAliasNameHandler,
  postIndexAliasNameHandler,
  deleteIndexAliasNameHandler,
  headIndexAliasNameHandler,
  putIndexAliasesHandler,
  putIndexAliasesNameHandler,
  postIndexAliasesNameHandler,
  deleteIndexAliasesNameHandler,
  getIndexAnalyzeHandler,
  postIndexAnalyzeHandler,
  putIndexBlockBlockHandler,
  putIndexBulkHandler,
  postIndexBulkHandler,
  putIndexBulkStreamHandler,
  postIndexBulkStreamHandler,
  postIndexCacheClearHandler,
  putIndexCloneTargetHandler,
  postIndexCloneTargetHandler,
  postIndexCloseHandler,
  getIndexCountHandler,
  postIndexCountHandler,
  putIndexCreateIdHandler,
  postIndexCreateIdHandler,
  postIndexDeleteByQueryHandler,
  postIndexDocHandler,
  getIndexDocIdHandler,
  putIndexDocIdHandler,
  postIndexDocIdHandler,
  deleteIndexDocIdHandler,
  headIndexDocIdHandler,
  getIndexExplainIdHandler,
  postIndexExplainIdHandler,
  getIndexFieldCapsHandler,
  postIndexFieldCapsHandler,
  getIndexFlushHandler,
  postIndexFlushHandler,
  postIndexForcemergeHandler,
  getIndexMappingHandler,
  putIndexMappingHandler,
  postIndexMappingHandler,
  getIndexMappingFieldFieldsHandler,
  getIndexMgetHandler,
  postIndexMgetHandler,
  getIndexMsearchHandler,
  postIndexMsearchHandler,
  getIndexMsearchTemplateHandler,
  postIndexMsearchTemplateHandler,
  getIndexMtermvectorsHandler,
  postIndexMtermvectorsHandler,
  postIndexOpenHandler,
  getIndexRankEvalHandler,
  postIndexRankEvalHandler,
  getIndexRecoveryHandler,
  getIndexRefreshHandler,
  postIndexRefreshHandler,
  getIndexSearchHandler,
  postIndexSearchHandler,
  getIndexSearchShardsHandler,
  postIndexSearchShardsHandler,
  postIndexSearchPointInTimeHandler,
  getIndexSearchTemplateHandler,
  postIndexSearchTemplateHandler,
  getIndexSegmentsHandler,
  getIndexSettingsHandler,
  putIndexSettingsHandler,
  getIndexSettingsNameHandler,
  getIndexShardStoresHandler,
  putIndexShrinkTargetHandler,
  postIndexShrinkTargetHandler,
  getIndexSourceIdHandler,
  headIndexSourceIdHandler,
  putIndexSplitTargetHandler,
  postIndexSplitTargetHandler,
  getIndexStatsHandler,
  getIndexStatsMetricHandler,
  getIndexTermvectorsHandler,
  postIndexTermvectorsHandler,
  getIndexTermvectorsIdHandler,
  postIndexTermvectorsIdHandler,
  postIndexUpdateByQueryHandler,
  postIndexUpdateIdHandler,
  getIndexUpgradeHandler,
  postIndexUpgradeHandler,
  getIndexValidateQueryHandler,
  postIndexValidateQueryHandler,
  postIndexIngestionPauseHandler,
  postIndexIngestionResumeHandler,
  getIndexIngestionStateHandler,
} from '../routes'

export const indexHandler = new Hono()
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
    '/:index/_alias',
    getIndexAliasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_alias',
    putIndexAliasHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
    '/:index/_aliases',
    putIndexAliasesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
  .get(
    '/:index/_analyze',
    getIndexAnalyzeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_analyze',
    postIndexAnalyzeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_block/:block',
    putIndexBlockBlockHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_bulk',
    putIndexBulkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_bulk',
    postIndexBulkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:index/_bulk/stream',
    putIndexBulkStreamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_bulk/stream',
    postIndexBulkStreamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
  .post(
    '/:index/_delete_by_query',
    postIndexDeleteByQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_doc',
    postIndexDocHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
    '/:index/_mapping/field/:fields',
    getIndexMappingFieldFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
    '/:index/_msearch',
    getIndexMsearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_msearch',
    postIndexMsearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_msearch/template',
    getIndexMsearchTemplateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_msearch/template',
    postIndexMsearchTemplateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
    '/:index/_open',
    postIndexOpenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
    '/:index/_search',
    getIndexSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_search',
    postIndexSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_search_shards',
    getIndexSearchShardsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_search_shards',
    postIndexSearchShardsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_search/point_in_time',
    postIndexSearchPointInTimeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_search/template',
    getIndexSearchTemplateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_search/template',
    postIndexSearchTemplateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_segments',
    getIndexSegmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
  .get(
    '/:index/_source/:id',
    getIndexSourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/:index/_source/:id',
    headIndexSourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
    '/:index/_termvectors',
    getIndexTermvectorsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_termvectors',
    postIndexTermvectorsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_termvectors/:id',
    getIndexTermvectorsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_termvectors/:id',
    postIndexTermvectorsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_update_by_query',
    postIndexUpdateByQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_update/:id',
    postIndexUpdateIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_upgrade',
    getIndexUpgradeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_upgrade',
    postIndexUpgradeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/_validate/query',
    getIndexValidateQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/_validate/query',
    postIndexValidateQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/ingestion/_pause',
    postIndexIngestionPauseHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:index/ingestion/_resume',
    postIndexIngestionResumeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:index/ingestion/_state',
    getIndexIngestionStateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
