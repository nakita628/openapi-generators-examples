import { Hono } from 'hono'
import {
  postMlTrainedModelsModelIdDeploymentCacheClearHandler,
  postMlAnomalyDetectorsJobIdCloseHandler,
  getMlCalendarsCalendarIdHandler,
  putMlCalendarsCalendarIdHandler,
  postMlCalendarsCalendarIdHandler,
  deleteMlCalendarsCalendarIdHandler,
  deleteMlCalendarsCalendarIdEventsEventIdHandler,
  putMlCalendarsCalendarIdJobsJobIdHandler,
  deleteMlCalendarsCalendarIdJobsJobIdHandler,
  getMlDataFrameAnalyticsIdHandler,
  putMlDataFrameAnalyticsIdHandler,
  deleteMlDataFrameAnalyticsIdHandler,
  getMlDatafeedsDatafeedIdHandler,
  putMlDatafeedsDatafeedIdHandler,
  deleteMlDatafeedsDatafeedIdHandler,
  deleteMlDeleteExpiredDataJobIdHandler,
  deleteMlDeleteExpiredDataHandler,
  getMlFiltersFilterIdHandler,
  putMlFiltersFilterIdHandler,
  deleteMlFiltersFilterIdHandler,
  postMlAnomalyDetectorsJobIdForecastHandler,
  deleteMlAnomalyDetectorsJobIdForecastHandler,
  deleteMlAnomalyDetectorsJobIdForecastForecastIdHandler,
  getMlAnomalyDetectorsJobIdHandler,
  putMlAnomalyDetectorsJobIdHandler,
  deleteMlAnomalyDetectorsJobIdHandler,
  getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdHandler,
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdHandler,
  deleteMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdHandler,
  getMlTrainedModelsModelIdHandler,
  putMlTrainedModelsModelIdHandler,
  deleteMlTrainedModelsModelIdHandler,
  putMlTrainedModelsModelIdModelAliasesModelAliasHandler,
  deleteMlTrainedModelsModelIdModelAliasesModelAliasHandler,
  postMlAnomalyDetectorsEstimateModelMemoryHandler,
  postMlDataFrameEvaluateHandler,
  getMlDataFrameAnalyticsExplainHandler,
  postMlDataFrameAnalyticsExplainHandler,
  getMlDataFrameAnalyticsIdExplainHandler,
  postMlDataFrameAnalyticsIdExplainHandler,
  postMlAnomalyDetectorsJobIdFlushHandler,
  getMlAnomalyDetectorsJobIdResultsBucketsTimestampHandler,
  postMlAnomalyDetectorsJobIdResultsBucketsTimestampHandler,
  getMlAnomalyDetectorsJobIdResultsBucketsHandler,
  postMlAnomalyDetectorsJobIdResultsBucketsHandler,
  getMlCalendarsCalendarIdEventsHandler,
  postMlCalendarsCalendarIdEventsHandler,
  getMlCalendarsHandler,
  postMlCalendarsHandler,
  getMlAnomalyDetectorsJobIdResultsCategoriesCategoryIdHandler,
  postMlAnomalyDetectorsJobIdResultsCategoriesCategoryIdHandler,
  getMlAnomalyDetectorsJobIdResultsCategoriesHandler,
  postMlAnomalyDetectorsJobIdResultsCategoriesHandler,
  getMlDataFrameAnalyticsHandler,
  getMlDataFrameAnalyticsStatsHandler,
  getMlDataFrameAnalyticsIdStatsHandler,
  getMlDatafeedsDatafeedIdStatsHandler,
  getMlDatafeedsStatsHandler,
  getMlDatafeedsHandler,
  getMlFiltersHandler,
  getMlAnomalyDetectorsJobIdResultsInfluencersHandler,
  postMlAnomalyDetectorsJobIdResultsInfluencersHandler,
  getMlAnomalyDetectorsStatsHandler,
  getMlAnomalyDetectorsJobIdStatsHandler,
  getMlAnomalyDetectorsHandler,
  getMlMemoryStatsHandler,
  getMlMemoryNodeIdStatsHandler,
  getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeStatsHandler,
  getMlAnomalyDetectorsJobIdModelSnapshotsHandler,
  postMlAnomalyDetectorsJobIdModelSnapshotsHandler,
  getMlAnomalyDetectorsJobIdResultsOverallBucketsHandler,
  postMlAnomalyDetectorsJobIdResultsOverallBucketsHandler,
  getMlAnomalyDetectorsJobIdResultsRecordsHandler,
  postMlAnomalyDetectorsJobIdResultsRecordsHandler,
  getMlTrainedModelsHandler,
  getMlTrainedModelsModelIdStatsHandler,
  getMlTrainedModelsStatsHandler,
  postMlTrainedModelsModelIdInferHandler,
  getMlInfoHandler,
  postMlAnomalyDetectorsJobIdOpenHandler,
  postMlAnomalyDetectorsJobIdDataHandler,
  getMlDataFrameAnalyticsPreviewHandler,
  postMlDataFrameAnalyticsPreviewHandler,
  getMlDataFrameAnalyticsIdPreviewHandler,
  postMlDataFrameAnalyticsIdPreviewHandler,
  getMlDatafeedsDatafeedIdPreviewHandler,
  postMlDatafeedsDatafeedIdPreviewHandler,
  getMlDatafeedsPreviewHandler,
  postMlDatafeedsPreviewHandler,
  putMlTrainedModelsModelIdDefinitionPartHandler,
  putMlTrainedModelsModelIdVocabularyHandler,
  postMlAnomalyDetectorsJobIdResetHandler,
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRevertHandler,
  postMlSetUpgradeModeHandler,
  postMlDataFrameAnalyticsIdStartHandler,
  postMlDatafeedsDatafeedIdStartHandler,
  postMlTrainedModelsModelIdDeploymentStartHandler,
  postMlDataFrameAnalyticsIdStopHandler,
  postMlDatafeedsDatafeedIdStopHandler,
  postMlTrainedModelsModelIdDeploymentStopHandler,
  postMlDataFrameAnalyticsIdUpdateHandler,
  postMlDatafeedsDatafeedIdUpdateHandler,
  postMlFiltersFilterIdUpdateHandler,
  postMlAnomalyDetectorsJobIdUpdateHandler,
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpdateHandler,
  postMlTrainedModelsModelIdDeploymentUpdateHandler,
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeHandler,
} from '../routes'

export const mlHandler = new Hono()
  .post(
    '/_ml/trained_models/:model_id/deployment/cache/_clear',
    postMlTrainedModelsModelIdDeploymentCacheClearHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_close',
    postMlAnomalyDetectorsJobIdCloseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/calendars/:calendar_id',
    getMlCalendarsCalendarIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ml/calendars/:calendar_id',
    putMlCalendarsCalendarIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/calendars/:calendar_id',
    postMlCalendarsCalendarIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ml/calendars/:calendar_id',
    deleteMlCalendarsCalendarIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ml/calendars/:calendar_id/events/:event_id',
    deleteMlCalendarsCalendarIdEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ml/calendars/:calendar_id/jobs/:job_id',
    putMlCalendarsCalendarIdJobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ml/calendars/:calendar_id/jobs/:job_id',
    deleteMlCalendarsCalendarIdJobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/data_frame/analytics/:id',
    getMlDataFrameAnalyticsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ml/data_frame/analytics/:id',
    putMlDataFrameAnalyticsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ml/data_frame/analytics/:id',
    deleteMlDataFrameAnalyticsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/datafeeds/:datafeed_id',
    getMlDatafeedsDatafeedIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ml/datafeeds/:datafeed_id',
    putMlDatafeedsDatafeedIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ml/datafeeds/:datafeed_id',
    deleteMlDatafeedsDatafeedIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ml/_delete_expired_data/:job_id',
    deleteMlDeleteExpiredDataJobIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ml/_delete_expired_data',
    deleteMlDeleteExpiredDataHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/filters/:filter_id',
    getMlFiltersFilterIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ml/filters/:filter_id',
    putMlFiltersFilterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ml/filters/:filter_id',
    deleteMlFiltersFilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_forecast',
    postMlAnomalyDetectorsJobIdForecastHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ml/anomaly_detectors/:job_id/_forecast',
    deleteMlAnomalyDetectorsJobIdForecastHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ml/anomaly_detectors/:job_id/_forecast/:forecast_id',
    deleteMlAnomalyDetectorsJobIdForecastForecastIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/anomaly_detectors/:job_id',
    getMlAnomalyDetectorsJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ml/anomaly_detectors/:job_id',
    putMlAnomalyDetectorsJobIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ml/anomaly_detectors/:job_id',
    deleteMlAnomalyDetectorsJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id',
    getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id',
    postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id',
    deleteMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/trained_models/:model_id',
    getMlTrainedModelsModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ml/trained_models/:model_id',
    putMlTrainedModelsModelIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ml/trained_models/:model_id',
    deleteMlTrainedModelsModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ml/trained_models/:model_id/model_aliases/:model_alias',
    putMlTrainedModelsModelIdModelAliasesModelAliasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ml/trained_models/:model_id/model_aliases/:model_alias',
    deleteMlTrainedModelsModelIdModelAliasesModelAliasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/_estimate_model_memory',
    postMlAnomalyDetectorsEstimateModelMemoryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/data_frame/_evaluate',
    postMlDataFrameEvaluateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/data_frame/analytics/_explain',
    getMlDataFrameAnalyticsExplainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/data_frame/analytics/_explain',
    postMlDataFrameAnalyticsExplainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/data_frame/analytics/:id/_explain',
    getMlDataFrameAnalyticsIdExplainHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/data_frame/analytics/:id/_explain',
    postMlDataFrameAnalyticsIdExplainHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_flush',
    postMlAnomalyDetectorsJobIdFlushHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/buckets/:timestamp',
    getMlAnomalyDetectorsJobIdResultsBucketsTimestampHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/buckets/:timestamp',
    postMlAnomalyDetectorsJobIdResultsBucketsTimestampHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/buckets',
    getMlAnomalyDetectorsJobIdResultsBucketsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/buckets',
    postMlAnomalyDetectorsJobIdResultsBucketsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/calendars/:calendar_id/events',
    getMlCalendarsCalendarIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/calendars/:calendar_id/events',
    postMlCalendarsCalendarIdEventsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/calendars',
    getMlCalendarsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/calendars',
    postMlCalendarsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/categories/:category_id',
    getMlAnomalyDetectorsJobIdResultsCategoriesCategoryIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/categories/:category_id',
    postMlAnomalyDetectorsJobIdResultsCategoriesCategoryIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/categories',
    getMlAnomalyDetectorsJobIdResultsCategoriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/categories',
    postMlAnomalyDetectorsJobIdResultsCategoriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/data_frame/analytics',
    getMlDataFrameAnalyticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/data_frame/analytics/_stats',
    getMlDataFrameAnalyticsStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/data_frame/analytics/:id/_stats',
    getMlDataFrameAnalyticsIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/datafeeds/:datafeed_id/_stats',
    getMlDatafeedsDatafeedIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/datafeeds/_stats',
    getMlDatafeedsStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/datafeeds',
    getMlDatafeedsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/filters',
    getMlFiltersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/influencers',
    getMlAnomalyDetectorsJobIdResultsInfluencersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/influencers',
    postMlAnomalyDetectorsJobIdResultsInfluencersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/anomaly_detectors/_stats',
    getMlAnomalyDetectorsStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/_stats',
    getMlAnomalyDetectorsJobIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/anomaly_detectors',
    getMlAnomalyDetectorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/memory/_stats',
    getMlMemoryStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/memory/:node_id/_stats',
    getMlMemoryNodeIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id/_upgrade/_stats',
    getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeStatsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/model_snapshots',
    getMlAnomalyDetectorsJobIdModelSnapshotsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots',
    postMlAnomalyDetectorsJobIdModelSnapshotsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/overall_buckets',
    getMlAnomalyDetectorsJobIdResultsOverallBucketsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/overall_buckets',
    postMlAnomalyDetectorsJobIdResultsOverallBucketsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/records',
    getMlAnomalyDetectorsJobIdResultsRecordsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/records',
    postMlAnomalyDetectorsJobIdResultsRecordsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/trained_models',
    getMlTrainedModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/trained_models/:model_id/_stats',
    getMlTrainedModelsModelIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/trained_models/_stats',
    getMlTrainedModelsStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/trained_models/:model_id/_infer',
    postMlTrainedModelsModelIdInferHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/info',
    getMlInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_open',
    postMlAnomalyDetectorsJobIdOpenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_data',
    postMlAnomalyDetectorsJobIdDataHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/data_frame/analytics/_preview',
    getMlDataFrameAnalyticsPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/data_frame/analytics/_preview',
    postMlDataFrameAnalyticsPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/data_frame/analytics/:id/_preview',
    getMlDataFrameAnalyticsIdPreviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/data_frame/analytics/:id/_preview',
    postMlDataFrameAnalyticsIdPreviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/datafeeds/:datafeed_id/_preview',
    getMlDatafeedsDatafeedIdPreviewHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/datafeeds/:datafeed_id/_preview',
    postMlDatafeedsDatafeedIdPreviewHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ml/datafeeds/_preview',
    getMlDatafeedsPreviewHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/datafeeds/_preview',
    postMlDatafeedsPreviewHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ml/trained_models/:model_id/definition/:part',
    putMlTrainedModelsModelIdDefinitionPartHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ml/trained_models/:model_id/vocabulary',
    putMlTrainedModelsModelIdVocabularyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_reset',
    postMlAnomalyDetectorsJobIdResetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id/_revert',
    postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRevertHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/_ml/set_upgrade_mode',
    postMlSetUpgradeModeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/data_frame/analytics/:id/_start',
    postMlDataFrameAnalyticsIdStartHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/datafeeds/:datafeed_id/_start',
    postMlDatafeedsDatafeedIdStartHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/trained_models/:model_id/deployment/_start',
    postMlTrainedModelsModelIdDeploymentStartHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/data_frame/analytics/:id/_stop',
    postMlDataFrameAnalyticsIdStopHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/datafeeds/:datafeed_id/_stop',
    postMlDatafeedsDatafeedIdStopHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/trained_models/:model_id/deployment/_stop',
    postMlTrainedModelsModelIdDeploymentStopHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/data_frame/analytics/:id/_update',
    postMlDataFrameAnalyticsIdUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/datafeeds/:datafeed_id/_update',
    postMlDatafeedsDatafeedIdUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/filters/:filter_id/_update',
    postMlFiltersFilterIdUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_update',
    postMlAnomalyDetectorsJobIdUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id/_update',
    postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpdateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/_ml/trained_models/:model_id/deployment/_update',
    postMlTrainedModelsModelIdDeploymentUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id/_upgrade',
    postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
