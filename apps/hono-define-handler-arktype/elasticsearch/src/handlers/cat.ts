import { Hono } from 'hono'
import {
  getCatAliasesHandler,
  getCatAliasesNameHandler,
  getCatAllocationHandler,
  getCatAllocationNodeIdHandler,
  getCatCircuitBreakerHandler,
  getCatCircuitBreakerCircuitBreakerPatternsHandler,
  getCatComponentTemplatesHandler,
  getCatComponentTemplatesNameHandler,
  getCatCountHandler,
  postCatCountHandler,
  getCatCountIndexHandler,
  postCatCountIndexHandler,
  getCatFielddataHandler,
  getCatFielddataFieldsHandler,
  getCatHealthHandler,
  getCatHandler,
  getCatIndicesHandler,
  getCatIndicesIndexHandler,
  getCatMasterHandler,
  getCatMlDataFrameAnalyticsHandler,
  getCatMlDataFrameAnalyticsIdHandler,
  getCatMlDatafeedsHandler,
  getCatMlDatafeedsDatafeedIdHandler,
  getCatMlAnomalyDetectorsHandler,
  getCatMlAnomalyDetectorsJobIdHandler,
  getCatMlTrainedModelsHandler,
  getCatMlTrainedModelsModelIdHandler,
  getCatNodeattrsHandler,
  getCatNodesHandler,
  getCatPendingTasksHandler,
  getCatPluginsHandler,
  getCatRecoveryHandler,
  getCatRecoveryIndexHandler,
  getCatRepositoriesHandler,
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
  getCatTransformsHandler,
  getCatTransformsTransformIdHandler,
} from '../routes'

export const catHandler = new Hono()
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
    '/_cat/circuit_breaker',
    getCatCircuitBreakerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/circuit_breaker/:circuit_breaker_patterns',
    getCatCircuitBreakerCircuitBreakerPatternsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/component_templates',
    getCatComponentTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/component_templates/:name',
    getCatComponentTemplatesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/count',
    getCatCountHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_cat/count',
    postCatCountHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/count/:index',
    getCatCountIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_cat/count/:index',
    postCatCountIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
    '/_cat',
    getCatHandler(async (c) => { throw new Error('Not implemented') }),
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
    '/_cat/ml/data_frame/analytics',
    getCatMlDataFrameAnalyticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/ml/data_frame/analytics/:id',
    getCatMlDataFrameAnalyticsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/ml/datafeeds',
    getCatMlDatafeedsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/ml/datafeeds/:datafeed_id',
    getCatMlDatafeedsDatafeedIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/ml/anomaly_detectors',
    getCatMlAnomalyDetectorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/ml/anomaly_detectors/:job_id',
    getCatMlAnomalyDetectorsJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/ml/trained_models',
    getCatMlTrainedModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/ml/trained_models/:model_id',
    getCatMlTrainedModelsModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
  .get(
    '/_cat/transforms',
    getCatTransformsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_cat/transforms/:transform_id',
    getCatTransformsTransformIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
