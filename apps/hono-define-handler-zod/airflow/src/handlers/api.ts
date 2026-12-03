import { Hono } from 'hono'
import {
  getApiV2AssetsHandler,
  getApiV2AssetsAliasesHandler,
  getApiV2AssetsAliasesAssetAliasIdHandler,
  getApiV2AssetsEventsHandler,
  postApiV2AssetsEventsHandler,
  postApiV2AssetsAssetIdMaterializeHandler,
  getApiV2AssetsAssetIdQueuedEventsHandler,
  deleteApiV2AssetsAssetIdQueuedEventsHandler,
  getApiV2AssetsAssetIdHandler,
  getApiV2DagsDagIdAssetsQueuedEventsHandler,
  deleteApiV2DagsDagIdAssetsQueuedEventsHandler,
  getApiV2DagsDagIdAssetsAssetIdQueuedEventsHandler,
  deleteApiV2DagsDagIdAssetsAssetIdQueuedEventsHandler,
  getApiV2BackfillsHandler,
  postApiV2BackfillsHandler,
  getApiV2BackfillsBackfillIdHandler,
  getApiV2BackfillsBackfillIdDagRunsHandler,
  putApiV2BackfillsBackfillIdPauseHandler,
  putApiV2BackfillsBackfillIdUnpauseHandler,
  putApiV2BackfillsBackfillIdCancelHandler,
  postApiV2BackfillsDryRunHandler,
  getApiV2ConnectionsConnectionIdHandler,
  deleteApiV2ConnectionsConnectionIdHandler,
  patchApiV2ConnectionsConnectionIdHandler,
  getApiV2ConnectionsEnqueueTestHandler,
  postApiV2ConnectionsEnqueueTestHandler,
  getApiV2ConnectionsHandler,
  postApiV2ConnectionsHandler,
  patchApiV2ConnectionsHandler,
  postApiV2ConnectionsTestHandler,
  postApiV2ConnectionsDefaultsHandler,
  getApiV2DagsDagIdDagRunsDagRunIdHandler,
  deleteApiV2DagsDagIdDagRunsDagRunIdHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdHandler,
  getApiV2DagsDagIdDagRunsHandler,
  postApiV2DagsDagIdDagRunsHandler,
  patchApiV2DagsDagIdDagRunsHandler,
  getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsHandler,
  postApiV2DagsDagIdDagRunsDagRunIdClearHandler,
  getApiV2DagsDagIdDagRunsDagRunIdWaitHandler,
  postApiV2DagsDagIdDagRunsListHandler,
  postApiV2DagsDagIdClearDagRunsHandler,
  postApiV2DagsDagIdClearPartitionsHandler,
  getApiV2DagSourcesDagIdHandler,
  getApiV2DagBundlesHandler,
  getApiV2DagBundlesBundleNameHandler,
  getApiV2DagBundlesBundleNameFilesHandler,
  getApiV2DagStatsHandler,
  getApiV2ConfigHandler,
  getApiV2ConfigSectionSectionOptionOptionHandler,
  getApiV2DagWarningsHandler,
  getApiV2DagsHandler,
  patchApiV2DagsHandler,
  getApiV2DagsDagIdHandler,
  deleteApiV2DagsDagIdHandler,
  patchApiV2DagsDagIdHandler,
  getApiV2DagsDagIdDetailsHandler,
  patchApiV2DagsBulkHandler,
  postApiV2DagsDagIdFavoriteHandler,
  postApiV2DagsDagIdUnfavoriteHandler,
  getApiV2EventLogsEventLogIdHandler,
  getApiV2EventLogsHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksHandler,
  getApiV2ImportErrorsImportErrorIdHandler,
  getApiV2ImportErrorsHandler,
  getApiV2JobsHandler,
  getApiV2PluginsHandler,
  getApiV2PluginsImportErrorsHandler,
  getApiV2PoolsPoolNameHandler,
  deleteApiV2PoolsPoolNameHandler,
  patchApiV2PoolsPoolNameHandler,
  getApiV2PoolsHandler,
  postApiV2PoolsHandler,
  patchApiV2PoolsHandler,
  getApiV2ProvidersHandler,
  getApiV2ProvidersProviderNameHandler,
  getApiV2AssetsAssetIdStateStoreHandler,
  deleteApiV2AssetsAssetIdStateStoreHandler,
  getApiV2AssetsAssetIdStateStoreKeyHandler,
  putApiV2AssetsAssetIdStateStoreKeyHandler,
  deleteApiV2AssetsAssetIdStateStoreKeyHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreHandler,
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler,
  putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler,
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler,
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler,
  postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler,
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesHandler,
  postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberHandler,
  postApiV2DagsDagIdClearTaskInstancesHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunHandler,
  getApiV2DagsDagIdTasksHandler,
  getApiV2DagsDagIdTasksTaskIdHandler,
  getApiV2TriggersHandler,
  getApiV2TriggersTriggerIdHandler,
  getApiV2VariablesVariableKeyHandler,
  deleteApiV2VariablesVariableKeyHandler,
  patchApiV2VariablesVariableKeyHandler,
  getApiV2VariablesHandler,
  postApiV2VariablesHandler,
  patchApiV2VariablesHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberHandler,
  putApiV2ParseDagFileFileTokenHandler,
  getApiV2DagTagsHandler,
  getApiV2DagsDagIdDagVersionsDiffHandler,
  getApiV2DagsDagIdDagVersionsVersionNumberHandler,
  getApiV2DagsDagIdDagVersionsHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsHandler,
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsHandler,
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberHandler,
  getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsHandler,
  getApiV2MonitorHealthHandler,
  getApiV2VersionHandler,
  getApiV2AuthLoginHandler,
  getApiV2AuthCliMetadataHandler,
  getApiV2AuthLogoutHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v2/assets',
    getApiV2AssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/assets/aliases',
    getApiV2AssetsAliasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/assets/aliases/:asset_alias_id',
    getApiV2AssetsAliasesAssetAliasIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/assets/events',
    getApiV2AssetsEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/assets/events',
    postApiV2AssetsEventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/assets/:asset_id/materialize',
    postApiV2AssetsAssetIdMaterializeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/assets/:asset_id/queuedEvents',
    getApiV2AssetsAssetIdQueuedEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/assets/:asset_id/queuedEvents',
    deleteApiV2AssetsAssetIdQueuedEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/assets/:asset_id',
    getApiV2AssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/assets/queuedEvents',
    getApiV2DagsDagIdAssetsQueuedEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/dags/:dag_id/assets/queuedEvents',
    deleteApiV2DagsDagIdAssetsQueuedEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/assets/:asset_id/queuedEvents',
    getApiV2DagsDagIdAssetsAssetIdQueuedEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/dags/:dag_id/assets/:asset_id/queuedEvents',
    deleteApiV2DagsDagIdAssetsAssetIdQueuedEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/backfills',
    getApiV2BackfillsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/backfills',
    postApiV2BackfillsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/backfills/:backfill_id',
    getApiV2BackfillsBackfillIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/backfills/:backfill_id/dag_runs',
    getApiV2BackfillsBackfillIdDagRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/backfills/:backfill_id/pause',
    putApiV2BackfillsBackfillIdPauseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/backfills/:backfill_id/unpause',
    putApiV2BackfillsBackfillIdUnpauseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/backfills/:backfill_id/cancel',
    putApiV2BackfillsBackfillIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/backfills/dry_run',
    postApiV2BackfillsDryRunHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/connections/:connection_id',
    getApiV2ConnectionsConnectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/connections/:connection_id',
    deleteApiV2ConnectionsConnectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/connections/:connection_id',
    patchApiV2ConnectionsConnectionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/connections/enqueue-test',
    getApiV2ConnectionsEnqueueTestHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/connections/enqueue-test',
    postApiV2ConnectionsEnqueueTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/connections',
    getApiV2ConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/connections',
    postApiV2ConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/connections',
    patchApiV2ConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/connections/test',
    postApiV2ConnectionsTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/connections/defaults',
    postApiV2ConnectionsDefaultsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id',
    getApiV2DagsDagIdDagRunsDagRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id',
    deleteApiV2DagsDagIdDagRunsDagRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id',
    patchApiV2DagsDagIdDagRunsDagRunIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns',
    getApiV2DagsDagIdDagRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns',
    postApiV2DagsDagIdDagRunsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns',
    patchApiV2DagsDagIdDagRunsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/upstreamAssetEvents',
    getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/clear',
    postApiV2DagsDagIdDagRunsDagRunIdClearHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/wait',
    getApiV2DagsDagIdDagRunsDagRunIdWaitHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns/list',
    postApiV2DagsDagIdDagRunsListHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/dags/:dag_id/clearDagRuns',
    postApiV2DagsDagIdClearDagRunsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/dags/:dag_id/clearPartitions',
    postApiV2DagsDagIdClearPartitionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dagSources/:dag_id',
    getApiV2DagSourcesDagIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dagBundles',
    getApiV2DagBundlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dagBundles/:bundle_name',
    getApiV2DagBundlesBundleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dagBundles/:bundle_name/files',
    getApiV2DagBundlesBundleNameFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dagStats',
    getApiV2DagStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/config',
    getApiV2ConfigHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/config/section/:section/option/:option',
    getApiV2ConfigSectionSectionOptionOptionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dagWarnings',
    getApiV2DagWarningsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags',
    getApiV2DagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/dags',
    patchApiV2DagsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id',
    getApiV2DagsDagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/dags/:dag_id',
    deleteApiV2DagsDagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/dags/:dag_id',
    patchApiV2DagsDagIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/details',
    getApiV2DagsDagIdDetailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/dags/bulk',
    patchApiV2DagsBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/dags/:dag_id/favorite',
    postApiV2DagsDagIdFavoriteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/dags/:dag_id/unfavorite',
    postApiV2DagsDagIdUnfavoriteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/eventLogs/:event_log_id',
    getApiV2EventLogsEventLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/eventLogs',
    getApiV2EventLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/links',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/importErrors/:import_error_id',
    getApiV2ImportErrorsImportErrorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/importErrors',
    getApiV2ImportErrorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/jobs',
    getApiV2JobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/plugins',
    getApiV2PluginsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/plugins/importErrors',
    getApiV2PluginsImportErrorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pools/:pool_name',
    getApiV2PoolsPoolNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/pools/:pool_name',
    deleteApiV2PoolsPoolNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/pools/:pool_name',
    patchApiV2PoolsPoolNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pools',
    getApiV2PoolsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/pools',
    postApiV2PoolsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/pools',
    patchApiV2PoolsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/providers',
    getApiV2ProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/providers/:provider_name',
    getApiV2ProvidersProviderNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/assets/:asset_id/state-store',
    getApiV2AssetsAssetIdStateStoreHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/assets/:asset_id/state-store',
    deleteApiV2AssetsAssetIdStateStoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/assets/:asset_id/state-store/:key',
    getApiV2AssetsAssetIdStateStoreKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/assets/:asset_id/state-store/:key',
    putApiV2AssetsAssetIdStateStoreKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/assets/:asset_id/state-store/:key',
    deleteApiV2AssetsAssetIdStateStoreKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store',
    deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store/:key',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store/:key',
    putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store/:key',
    deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store/:key',
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key',
    deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key',
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries',
    postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id',
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/listMapped',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/dependencies',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/dependencies',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/tries',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/tries',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index',
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances',
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/list',
    postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/tries/:task_try_number',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/tries/:task_try_number',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/dags/:dag_id/clearTaskInstances',
    postApiV2DagsDagIdClearTaskInstancesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskGroupInstances/:group_id',
    patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskGroupInstances/:group_id/dry_run',
    patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/dry_run',
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/dry_run',
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/tasks',
    getApiV2DagsDagIdTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/tasks/:task_id',
    getApiV2DagsDagIdTasksTaskIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/triggers',
    getApiV2TriggersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/triggers/:trigger_id',
    getApiV2TriggersTriggerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/variables/:variable_key',
    getApiV2VariablesVariableKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/variables/:variable_key',
    deleteApiV2VariablesVariableKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/variables/:variable_key',
    patchApiV2VariablesVariableKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/variables',
    getApiV2VariablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/variables',
    postApiV2VariablesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/variables',
    patchApiV2VariablesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/logs/:try_number',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/externalLogUrl/:try_number',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/parseDagFile/:file_token',
    putApiV2ParseDagFileFileTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dagTags',
    getApiV2DagTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/dagVersions/diff',
    getApiV2DagsDagIdDagVersionsDiffHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/dagVersions/:version_number',
    getApiV2DagsDagIdDagVersionsVersionNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/dagVersions',
    getApiV2DagsDagIdDagVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/hitlDetails',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/hitlDetails',
    patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/hitlDetails/tries/:try_number',
    getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/hitlDetails',
    getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/monitor/health',
    getApiV2MonitorHealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/version',
    getApiV2VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/auth/login',
    getApiV2AuthLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/auth/cli/metadata',
    getApiV2AuthCliMetadataHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/auth/logout',
    getApiV2AuthLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
