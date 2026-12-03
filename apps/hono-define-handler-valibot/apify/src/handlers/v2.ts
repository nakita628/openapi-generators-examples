import { Hono } from 'hono'
import {
  getV2ActorsHandler,
  postV2ActorsHandler,
  getV2ActorsActorIdHandler,
  putV2ActorsActorIdHandler,
  deleteV2ActorsActorIdHandler,
  getV2ActorsActorIdVersionsHandler,
  postV2ActorsActorIdVersionsHandler,
  getV2ActorsActorIdVersionsVersionNumberHandler,
  putV2ActorsActorIdVersionsVersionNumberHandler,
  postV2ActorsActorIdVersionsVersionNumberHandler,
  deleteV2ActorsActorIdVersionsVersionNumberHandler,
  putV2ActorsActorIdVersionsVersionNumberBuildOnPushHandler,
  getV2ActorsActorIdVersionsVersionNumberEnvVarsHandler,
  postV2ActorsActorIdVersionsVersionNumberEnvVarsHandler,
  getV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler,
  putV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler,
  postV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler,
  deleteV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler,
  getV2ActorsActorIdWebhooksHandler,
  getV2ActorsActorIdOauthConnectionsHandler,
  getV2ActorsActorIdBuildsHandler,
  postV2ActorsActorIdBuildsHandler,
  getV2ActorsActorIdBuildsDefaultHandler,
  getV2ActorsActorIdBuildsBuildIdOpenapiJsonHandler,
  getV2ActorsActorIdBuildsBuildIdHandler,
  postV2ActorsActorIdBuildsBuildIdAbortHandler,
  getV2ActorsActorIdRunsHandler,
  postV2ActorsActorIdRunsHandler,
  getV2ActorsActorIdRunSyncHandler,
  postV2ActorsActorIdRunSyncHandler,
  getV2ActorsActorIdRunSyncGetDatasetItemsHandler,
  postV2ActorsActorIdRunSyncGetDatasetItemsHandler,
  postV2ActorsActorIdValidateInputHandler,
  postV2ActorsActorIdRunsRunIdResurrectHandler,
  getV2ActorsActorIdRunsLastHandler,
  getV2ActorsActorIdRunsLastDatasetHandler,
  putV2ActorsActorIdRunsLastDatasetHandler,
  deleteV2ActorsActorIdRunsLastDatasetHandler,
  getV2ActorsActorIdRunsLastDatasetItemsHandler,
  postV2ActorsActorIdRunsLastDatasetItemsHandler,
  getV2ActorsActorIdRunsLastDatasetStatisticsHandler,
  getV2ActorsActorIdRunsLastKeyValueStoreHandler,
  putV2ActorsActorIdRunsLastKeyValueStoreHandler,
  deleteV2ActorsActorIdRunsLastKeyValueStoreHandler,
  getV2ActorsActorIdRunsLastKeyValueStoreKeysHandler,
  getV2ActorsActorIdRunsLastKeyValueStoreRecordsHandler,
  getV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyHandler,
  putV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyHandler,
  postV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyHandler,
  deleteV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyHandler,
  getV2ActorsActorIdRunsLastRequestQueueHandler,
  putV2ActorsActorIdRunsLastRequestQueueHandler,
  deleteV2ActorsActorIdRunsLastRequestQueueHandler,
  getV2ActorsActorIdRunsLastRequestQueueRequestsHandler,
  postV2ActorsActorIdRunsLastRequestQueueRequestsHandler,
  postV2ActorsActorIdRunsLastRequestQueueRequestsBatchHandler,
  deleteV2ActorsActorIdRunsLastRequestQueueRequestsBatchHandler,
  postV2ActorsActorIdRunsLastRequestQueueRequestsUnlockHandler,
  getV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdHandler,
  putV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdHandler,
  deleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdHandler,
  putV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockHandler,
  deleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockHandler,
  getV2ActorsActorIdRunsLastRequestQueueHeadHandler,
  postV2ActorsActorIdRunsLastRequestQueueHeadLockHandler,
  getV2ActorsActorIdRunsLastLogHandler,
  postV2ActorsActorIdRunsLastAbortHandler,
  postV2ActorsActorIdRunsLastMetamorphHandler,
  postV2ActorsActorIdRunsLastRebootHandler,
  getV2ActorsActorIdRunsRunIdHandler,
  postV2ActorsActorIdRunsRunIdAbortHandler,
  postV2ActorsActorIdRunsRunIdMetamorphHandler,
  getV2ActorTasksHandler,
  postV2ActorTasksHandler,
  getV2ActorTasksActorTaskIdHandler,
  putV2ActorTasksActorTaskIdHandler,
  deleteV2ActorTasksActorTaskIdHandler,
  getV2ActorTasksActorTaskIdInputHandler,
  putV2ActorTasksActorTaskIdInputHandler,
  getV2ActorTasksActorTaskIdWebhooksHandler,
  getV2ActorTasksActorTaskIdRunsHandler,
  postV2ActorTasksActorTaskIdRunsHandler,
  getV2ActorTasksActorTaskIdRunSyncHandler,
  postV2ActorTasksActorTaskIdRunSyncHandler,
  getV2ActorTasksActorTaskIdRunSyncGetDatasetItemsHandler,
  postV2ActorTasksActorTaskIdRunSyncGetDatasetItemsHandler,
  getV2ActorTasksActorTaskIdRunsLastHandler,
  getV2ActorTasksActorTaskIdRunsLastLogHandler,
  postV2ActorTasksActorTaskIdRunsLastAbortHandler,
  postV2ActorTasksActorTaskIdRunsLastMetamorphHandler,
  postV2ActorTasksActorTaskIdRunsLastRebootHandler,
  getV2ActorTasksActorTaskIdRunsLastDatasetHandler,
  putV2ActorTasksActorTaskIdRunsLastDatasetHandler,
  deleteV2ActorTasksActorTaskIdRunsLastDatasetHandler,
  getV2ActorTasksActorTaskIdRunsLastDatasetItemsHandler,
  postV2ActorTasksActorTaskIdRunsLastDatasetItemsHandler,
  getV2ActorTasksActorTaskIdRunsLastDatasetStatisticsHandler,
  getV2ActorTasksActorTaskIdRunsLastKeyValueStoreHandler,
  putV2ActorTasksActorTaskIdRunsLastKeyValueStoreHandler,
  deleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreHandler,
  getV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeysHandler,
  getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsHandler,
  getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyHandler,
  putV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyHandler,
  postV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyHandler,
  deleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyHandler,
  getV2ActorTasksActorTaskIdRunsLastRequestQueueHandler,
  putV2ActorTasksActorTaskIdRunsLastRequestQueueHandler,
  deleteV2ActorTasksActorTaskIdRunsLastRequestQueueHandler,
  getV2ActorTasksActorTaskIdRunsLastRequestQueueHeadHandler,
  postV2ActorTasksActorTaskIdRunsLastRequestQueueHeadLockHandler,
  getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsHandler,
  postV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsHandler,
  postV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchHandler,
  deleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchHandler,
  postV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsUnlockHandler,
  getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdHandler,
  putV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdHandler,
  deleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdHandler,
  putV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockHandler,
  deleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockHandler,
  getV2ActorRunsHandler,
  getV2ActorRunsRunIdHandler,
  putV2ActorRunsRunIdHandler,
  deleteV2ActorRunsRunIdHandler,
  postV2ActorRunsRunIdAbortHandler,
  postV2ActorRunsRunIdMetamorphHandler,
  postV2ActorRunsRunIdRebootHandler,
  postV2ActorRunsRunIdResurrectHandler,
  postV2ActorRunsRunIdChargeHandler,
  getV2ActorRunsRunIdDatasetHandler,
  putV2ActorRunsRunIdDatasetHandler,
  deleteV2ActorRunsRunIdDatasetHandler,
  getV2ActorRunsRunIdDatasetItemsHandler,
  postV2ActorRunsRunIdDatasetItemsHandler,
  getV2ActorRunsRunIdDatasetStatisticsHandler,
  getV2ActorRunsRunIdKeyValueStoreHandler,
  putV2ActorRunsRunIdKeyValueStoreHandler,
  deleteV2ActorRunsRunIdKeyValueStoreHandler,
  getV2ActorRunsRunIdKeyValueStoreKeysHandler,
  getV2ActorRunsRunIdKeyValueStoreRecordsHandler,
  getV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyHandler,
  putV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyHandler,
  postV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyHandler,
  deleteV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyHandler,
  getV2ActorRunsRunIdRequestQueueHandler,
  putV2ActorRunsRunIdRequestQueueHandler,
  deleteV2ActorRunsRunIdRequestQueueHandler,
  getV2ActorRunsRunIdRequestQueueRequestsHandler,
  postV2ActorRunsRunIdRequestQueueRequestsHandler,
  postV2ActorRunsRunIdRequestQueueRequestsBatchHandler,
  deleteV2ActorRunsRunIdRequestQueueRequestsBatchHandler,
  postV2ActorRunsRunIdRequestQueueRequestsUnlockHandler,
  getV2ActorRunsRunIdRequestQueueRequestsRequestIdHandler,
  putV2ActorRunsRunIdRequestQueueRequestsRequestIdHandler,
  deleteV2ActorRunsRunIdRequestQueueRequestsRequestIdHandler,
  putV2ActorRunsRunIdRequestQueueRequestsRequestIdLockHandler,
  deleteV2ActorRunsRunIdRequestQueueRequestsRequestIdLockHandler,
  getV2ActorRunsRunIdRequestQueueHeadHandler,
  postV2ActorRunsRunIdRequestQueueHeadLockHandler,
  getV2ActorRunsRunIdLogHandler,
  getV2ActorBuildsHandler,
  getV2ActorBuildsBuildIdHandler,
  deleteV2ActorBuildsBuildIdHandler,
  postV2ActorBuildsBuildIdAbortHandler,
  getV2ActorBuildsBuildIdLogHandler,
  getV2ActorBuildsBuildIdOpenapiJsonHandler,
  getV2ActorOauthAccountsConnectionIdAccountsHandler,
  getV2ActorOauthAccountsAccountIdHandler,
  getV2KeyValueStoresHandler,
  postV2KeyValueStoresHandler,
  getV2KeyValueStoresStoreIdHandler,
  putV2KeyValueStoresStoreIdHandler,
  deleteV2KeyValueStoresStoreIdHandler,
  getV2KeyValueStoresStoreIdKeysHandler,
  getV2KeyValueStoresStoreIdRecordsHandler,
  getV2KeyValueStoresStoreIdRecordsRecordKeyHandler,
  putV2KeyValueStoresStoreIdRecordsRecordKeyHandler,
  postV2KeyValueStoresStoreIdRecordsRecordKeyHandler,
  deleteV2KeyValueStoresStoreIdRecordsRecordKeyHandler,
  headV2KeyValueStoresStoreIdRecordsRecordKeyHandler,
  getV2DatasetsHandler,
  postV2DatasetsHandler,
  getV2DatasetsDatasetIdHandler,
  putV2DatasetsDatasetIdHandler,
  deleteV2DatasetsDatasetIdHandler,
  getV2DatasetsDatasetIdItemsHandler,
  postV2DatasetsDatasetIdItemsHandler,
  headV2DatasetsDatasetIdItemsHandler,
  getV2DatasetsDatasetIdStatisticsHandler,
  getV2RequestQueuesHandler,
  postV2RequestQueuesHandler,
  getV2RequestQueuesQueueIdHandler,
  putV2RequestQueuesQueueIdHandler,
  deleteV2RequestQueuesQueueIdHandler,
  postV2RequestQueuesQueueIdRequestsBatchHandler,
  deleteV2RequestQueuesQueueIdRequestsBatchHandler,
  postV2RequestQueuesQueueIdRequestsUnlockHandler,
  getV2RequestQueuesQueueIdRequestsHandler,
  postV2RequestQueuesQueueIdRequestsHandler,
  getV2RequestQueuesQueueIdRequestsRequestIdHandler,
  putV2RequestQueuesQueueIdRequestsRequestIdHandler,
  deleteV2RequestQueuesQueueIdRequestsRequestIdHandler,
  getV2RequestQueuesQueueIdHeadHandler,
  postV2RequestQueuesQueueIdHeadLockHandler,
  putV2RequestQueuesQueueIdRequestsRequestIdLockHandler,
  deleteV2RequestQueuesQueueIdRequestsRequestIdLockHandler,
  getV2WebhooksHandler,
  postV2WebhooksHandler,
  getV2WebhooksWebhookIdHandler,
  putV2WebhooksWebhookIdHandler,
  deleteV2WebhooksWebhookIdHandler,
  postV2WebhooksWebhookIdTestHandler,
  getV2WebhooksWebhookIdDispatchesHandler,
  getV2WebhookDispatchesHandler,
  getV2WebhookDispatchesDispatchIdHandler,
  getV2SchedulesHandler,
  postV2SchedulesHandler,
  getV2SchedulesScheduleIdHandler,
  putV2SchedulesScheduleIdHandler,
  deleteV2SchedulesScheduleIdHandler,
  postV2SchedulesScheduleIdInvokeHandler,
  getV2SchedulesScheduleIdLogHandler,
  getV2StoreHandler,
  getV2LogsBuildOrRunIdHandler,
  getV2UsersUserIdHandler,
  getV2UsersMeHandler,
  getV2UsersMeUsageMonthlyHandler,
  getV2UsersMeLimitsHandler,
  putV2UsersMeLimitsHandler,
  getV2UsersUserIdUsageMonthlyHandler,
  getV2UsersUserIdLimitsHandler,
  putV2UsersUserIdLimitsHandler,
  getV2IntegrationsGitHandler,
  postV2IntegrationsGitProviderIdCreateRepoHandler,
  postV2IntegrationsGitProviderIdRegisterDeploymentKeyHandler,
  getV2BrowserInfoHandler,
  putV2BrowserInfoHandler,
  postV2BrowserInfoHandler,
  deleteV2BrowserInfoHandler,
  postV2ToolsEncodeAndSignHandler,
  postV2ToolsDecodeAndVerifyHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/actors',
    getV2ActorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors',
    postV2ActorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId',
    getV2ActorsActorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actors/:actorId',
    putV2ActorsActorIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actors/:actorId',
    deleteV2ActorsActorIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/versions',
    getV2ActorsActorIdVersionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/versions',
    postV2ActorsActorIdVersionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/versions/:versionNumber',
    getV2ActorsActorIdVersionsVersionNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actors/:actorId/versions/:versionNumber',
    putV2ActorsActorIdVersionsVersionNumberHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/versions/:versionNumber',
    postV2ActorsActorIdVersionsVersionNumberHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actors/:actorId/versions/:versionNumber',
    deleteV2ActorsActorIdVersionsVersionNumberHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actors/:actorId/versions/:versionNumber/build-on-push',
    putV2ActorsActorIdVersionsVersionNumberBuildOnPushHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars',
    getV2ActorsActorIdVersionsVersionNumberEnvVarsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars',
    postV2ActorsActorIdVersionsVersionNumberEnvVarsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    getV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    putV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    postV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    deleteV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/webhooks',
    getV2ActorsActorIdWebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/oauth-connections',
    getV2ActorsActorIdOauthConnectionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/builds',
    getV2ActorsActorIdBuildsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/builds',
    postV2ActorsActorIdBuildsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/builds/default',
    getV2ActorsActorIdBuildsDefaultHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/builds/:buildId/openapi.json',
    getV2ActorsActorIdBuildsBuildIdOpenapiJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/builds/:buildId',
    getV2ActorsActorIdBuildsBuildIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/builds/:buildId/abort',
    postV2ActorsActorIdBuildsBuildIdAbortHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs',
    getV2ActorsActorIdRunsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/runs',
    postV2ActorsActorIdRunsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/run-sync',
    getV2ActorsActorIdRunSyncHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/run-sync',
    postV2ActorsActorIdRunSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/run-sync-get-dataset-items',
    getV2ActorsActorIdRunSyncGetDatasetItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/run-sync-get-dataset-items',
    postV2ActorsActorIdRunSyncGetDatasetItemsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/validate-input',
    postV2ActorsActorIdValidateInputHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/runs/:runId/resurrect',
    postV2ActorsActorIdRunsRunIdResurrectHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs/last',
    getV2ActorsActorIdRunsLastHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs/last/dataset',
    getV2ActorsActorIdRunsLastDatasetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actors/:actorId/runs/last/dataset',
    putV2ActorsActorIdRunsLastDatasetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actors/:actorId/runs/last/dataset',
    deleteV2ActorsActorIdRunsLastDatasetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs/last/dataset/items',
    getV2ActorsActorIdRunsLastDatasetItemsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/runs/last/dataset/items',
    postV2ActorsActorIdRunsLastDatasetItemsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs/last/dataset/statistics',
    getV2ActorsActorIdRunsLastDatasetStatisticsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs/last/key-value-store',
    getV2ActorsActorIdRunsLastKeyValueStoreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actors/:actorId/runs/last/key-value-store',
    putV2ActorsActorIdRunsLastKeyValueStoreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actors/:actorId/runs/last/key-value-store',
    deleteV2ActorsActorIdRunsLastKeyValueStoreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs/last/key-value-store/keys',
    getV2ActorsActorIdRunsLastKeyValueStoreKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs/last/key-value-store/records',
    getV2ActorsActorIdRunsLastKeyValueStoreRecordsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey',
    getV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey',
    putV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey',
    postV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey',
    deleteV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs/last/request-queue',
    getV2ActorsActorIdRunsLastRequestQueueHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actors/:actorId/runs/last/request-queue',
    putV2ActorsActorIdRunsLastRequestQueueHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actors/:actorId/runs/last/request-queue',
    deleteV2ActorsActorIdRunsLastRequestQueueHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs/last/request-queue/requests',
    getV2ActorsActorIdRunsLastRequestQueueRequestsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/runs/last/request-queue/requests',
    postV2ActorsActorIdRunsLastRequestQueueRequestsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/runs/last/request-queue/requests/batch',
    postV2ActorsActorIdRunsLastRequestQueueRequestsBatchHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actors/:actorId/runs/last/request-queue/requests/batch',
    deleteV2ActorsActorIdRunsLastRequestQueueRequestsBatchHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/runs/last/request-queue/requests/unlock',
    postV2ActorsActorIdRunsLastRequestQueueRequestsUnlockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs/last/request-queue/requests/:requestId',
    getV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actors/:actorId/runs/last/request-queue/requests/:requestId',
    putV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actors/:actorId/runs/last/request-queue/requests/:requestId',
    deleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actors/:actorId/runs/last/request-queue/requests/:requestId/lock',
    putV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actors/:actorId/runs/last/request-queue/requests/:requestId/lock',
    deleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs/last/request-queue/head',
    getV2ActorsActorIdRunsLastRequestQueueHeadHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/runs/last/request-queue/head/lock',
    postV2ActorsActorIdRunsLastRequestQueueHeadLockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs/last/log',
    getV2ActorsActorIdRunsLastLogHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/runs/last/abort',
    postV2ActorsActorIdRunsLastAbortHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/runs/last/metamorph',
    postV2ActorsActorIdRunsLastMetamorphHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/runs/last/reboot',
    postV2ActorsActorIdRunsLastRebootHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actors/:actorId/runs/:runId',
    getV2ActorsActorIdRunsRunIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/runs/:runId/abort',
    postV2ActorsActorIdRunsRunIdAbortHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actors/:actorId/runs/:runId/metamorph',
    postV2ActorsActorIdRunsRunIdMetamorphHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks',
    getV2ActorTasksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-tasks',
    postV2ActorTasksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId',
    getV2ActorTasksActorTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-tasks/:actorTaskId',
    putV2ActorTasksActorTaskIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId',
    deleteV2ActorTasksActorTaskIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/input',
    getV2ActorTasksActorTaskIdInputHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-tasks/:actorTaskId/input',
    putV2ActorTasksActorTaskIdInputHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/webhooks',
    getV2ActorTasksActorTaskIdWebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs',
    getV2ActorTasksActorTaskIdRunsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs',
    postV2ActorTasksActorTaskIdRunsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/run-sync',
    getV2ActorTasksActorTaskIdRunSyncHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/run-sync',
    postV2ActorTasksActorTaskIdRunSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items',
    getV2ActorTasksActorTaskIdRunSyncGetDatasetItemsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items',
    postV2ActorTasksActorTaskIdRunSyncGetDatasetItemsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last',
    getV2ActorTasksActorTaskIdRunsLastHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/log',
    getV2ActorTasksActorTaskIdRunsLastLogHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/abort',
    postV2ActorTasksActorTaskIdRunsLastAbortHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/metamorph',
    postV2ActorTasksActorTaskIdRunsLastMetamorphHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/reboot',
    postV2ActorTasksActorTaskIdRunsLastRebootHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/dataset',
    getV2ActorTasksActorTaskIdRunsLastDatasetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-tasks/:actorTaskId/runs/last/dataset',
    putV2ActorTasksActorTaskIdRunsLastDatasetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/dataset',
    deleteV2ActorTasksActorTaskIdRunsLastDatasetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/dataset/items',
    getV2ActorTasksActorTaskIdRunsLastDatasetItemsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/dataset/items',
    postV2ActorTasksActorTaskIdRunsLastDatasetItemsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/dataset/statistics',
    getV2ActorTasksActorTaskIdRunsLastDatasetStatisticsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store',
    getV2ActorTasksActorTaskIdRunsLastKeyValueStoreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store',
    putV2ActorTasksActorTaskIdRunsLastKeyValueStoreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store',
    deleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/keys',
    getV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records',
    getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey',
    getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey',
    putV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey',
    postV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey',
    deleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue',
    getV2ActorTasksActorTaskIdRunsLastRequestQueueHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue',
    putV2ActorTasksActorTaskIdRunsLastRequestQueueHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue',
    deleteV2ActorTasksActorTaskIdRunsLastRequestQueueHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/head',
    getV2ActorTasksActorTaskIdRunsLastRequestQueueHeadHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/head/lock',
    postV2ActorTasksActorTaskIdRunsLastRequestQueueHeadLockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests',
    getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests',
    postV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/batch',
    postV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/batch',
    deleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/unlock',
    postV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsUnlockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId',
    getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId',
    putV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId',
    deleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId/lock',
    putV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId/lock',
    deleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-runs',
    getV2ActorRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-runs/:runId',
    getV2ActorRunsRunIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-runs/:runId',
    putV2ActorRunsRunIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-runs/:runId',
    deleteV2ActorRunsRunIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-runs/:runId/abort',
    postV2ActorRunsRunIdAbortHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-runs/:runId/metamorph',
    postV2ActorRunsRunIdMetamorphHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-runs/:runId/reboot',
    postV2ActorRunsRunIdRebootHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-runs/:runId/resurrect',
    postV2ActorRunsRunIdResurrectHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-runs/:runId/charge',
    postV2ActorRunsRunIdChargeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-runs/:runId/dataset',
    getV2ActorRunsRunIdDatasetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-runs/:runId/dataset',
    putV2ActorRunsRunIdDatasetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-runs/:runId/dataset',
    deleteV2ActorRunsRunIdDatasetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-runs/:runId/dataset/items',
    getV2ActorRunsRunIdDatasetItemsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-runs/:runId/dataset/items',
    postV2ActorRunsRunIdDatasetItemsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-runs/:runId/dataset/statistics',
    getV2ActorRunsRunIdDatasetStatisticsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-runs/:runId/key-value-store',
    getV2ActorRunsRunIdKeyValueStoreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-runs/:runId/key-value-store',
    putV2ActorRunsRunIdKeyValueStoreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-runs/:runId/key-value-store',
    deleteV2ActorRunsRunIdKeyValueStoreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-runs/:runId/key-value-store/keys',
    getV2ActorRunsRunIdKeyValueStoreKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-runs/:runId/key-value-store/records',
    getV2ActorRunsRunIdKeyValueStoreRecordsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-runs/:runId/key-value-store/records/:recordKey',
    getV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-runs/:runId/key-value-store/records/:recordKey',
    putV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-runs/:runId/key-value-store/records/:recordKey',
    postV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-runs/:runId/key-value-store/records/:recordKey',
    deleteV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-runs/:runId/request-queue',
    getV2ActorRunsRunIdRequestQueueHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-runs/:runId/request-queue',
    putV2ActorRunsRunIdRequestQueueHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-runs/:runId/request-queue',
    deleteV2ActorRunsRunIdRequestQueueHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-runs/:runId/request-queue/requests',
    getV2ActorRunsRunIdRequestQueueRequestsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-runs/:runId/request-queue/requests',
    postV2ActorRunsRunIdRequestQueueRequestsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-runs/:runId/request-queue/requests/batch',
    postV2ActorRunsRunIdRequestQueueRequestsBatchHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-runs/:runId/request-queue/requests/batch',
    deleteV2ActorRunsRunIdRequestQueueRequestsBatchHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-runs/:runId/request-queue/requests/unlock',
    postV2ActorRunsRunIdRequestQueueRequestsUnlockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-runs/:runId/request-queue/requests/:requestId',
    getV2ActorRunsRunIdRequestQueueRequestsRequestIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-runs/:runId/request-queue/requests/:requestId',
    putV2ActorRunsRunIdRequestQueueRequestsRequestIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-runs/:runId/request-queue/requests/:requestId',
    deleteV2ActorRunsRunIdRequestQueueRequestsRequestIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/actor-runs/:runId/request-queue/requests/:requestId/lock',
    putV2ActorRunsRunIdRequestQueueRequestsRequestIdLockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-runs/:runId/request-queue/requests/:requestId/lock',
    deleteV2ActorRunsRunIdRequestQueueRequestsRequestIdLockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-runs/:runId/request-queue/head',
    getV2ActorRunsRunIdRequestQueueHeadHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-runs/:runId/request-queue/head/lock',
    postV2ActorRunsRunIdRequestQueueHeadLockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-runs/:runId/log',
    getV2ActorRunsRunIdLogHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-builds',
    getV2ActorBuildsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-builds/:buildId',
    getV2ActorBuildsBuildIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/actor-builds/:buildId',
    deleteV2ActorBuildsBuildIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/actor-builds/:buildId/abort',
    postV2ActorBuildsBuildIdAbortHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-builds/:buildId/log',
    getV2ActorBuildsBuildIdLogHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-builds/:buildId/openapi.json',
    getV2ActorBuildsBuildIdOpenapiJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-oauth-accounts/:connectionId/accounts',
    getV2ActorOauthAccountsConnectionIdAccountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actor-oauth-accounts/:accountId',
    getV2ActorOauthAccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/key-value-stores',
    getV2KeyValueStoresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/key-value-stores',
    postV2KeyValueStoresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/key-value-stores/:storeId',
    getV2KeyValueStoresStoreIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/key-value-stores/:storeId',
    putV2KeyValueStoresStoreIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/key-value-stores/:storeId',
    deleteV2KeyValueStoresStoreIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/key-value-stores/:storeId/keys',
    getV2KeyValueStoresStoreIdKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/key-value-stores/:storeId/records',
    getV2KeyValueStoresStoreIdRecordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/key-value-stores/:storeId/records/:recordKey',
    getV2KeyValueStoresStoreIdRecordsRecordKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/key-value-stores/:storeId/records/:recordKey',
    putV2KeyValueStoresStoreIdRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/key-value-stores/:storeId/records/:recordKey',
    postV2KeyValueStoresStoreIdRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/key-value-stores/:storeId/records/:recordKey',
    deleteV2KeyValueStoresStoreIdRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/v2/key-value-stores/:storeId/records/:recordKey',
    headV2KeyValueStoresStoreIdRecordsRecordKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/datasets',
    getV2DatasetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/datasets',
    postV2DatasetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/datasets/:datasetId',
    getV2DatasetsDatasetIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/datasets/:datasetId',
    putV2DatasetsDatasetIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/datasets/:datasetId',
    deleteV2DatasetsDatasetIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/datasets/:datasetId/items',
    getV2DatasetsDatasetIdItemsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/datasets/:datasetId/items',
    postV2DatasetsDatasetIdItemsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/v2/datasets/:datasetId/items',
    headV2DatasetsDatasetIdItemsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/datasets/:datasetId/statistics',
    getV2DatasetsDatasetIdStatisticsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/request-queues',
    getV2RequestQueuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/request-queues',
    postV2RequestQueuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/request-queues/:queueId',
    getV2RequestQueuesQueueIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/request-queues/:queueId',
    putV2RequestQueuesQueueIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/request-queues/:queueId',
    deleteV2RequestQueuesQueueIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/request-queues/:queueId/requests/batch',
    postV2RequestQueuesQueueIdRequestsBatchHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/request-queues/:queueId/requests/batch',
    deleteV2RequestQueuesQueueIdRequestsBatchHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/request-queues/:queueId/requests/unlock',
    postV2RequestQueuesQueueIdRequestsUnlockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/request-queues/:queueId/requests',
    getV2RequestQueuesQueueIdRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/request-queues/:queueId/requests',
    postV2RequestQueuesQueueIdRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/request-queues/:queueId/requests/:requestId',
    getV2RequestQueuesQueueIdRequestsRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/request-queues/:queueId/requests/:requestId',
    putV2RequestQueuesQueueIdRequestsRequestIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/request-queues/:queueId/requests/:requestId',
    deleteV2RequestQueuesQueueIdRequestsRequestIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/request-queues/:queueId/head',
    getV2RequestQueuesQueueIdHeadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/request-queues/:queueId/head/lock',
    postV2RequestQueuesQueueIdHeadLockHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/request-queues/:queueId/requests/:requestId/lock',
    putV2RequestQueuesQueueIdRequestsRequestIdLockHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/request-queues/:queueId/requests/:requestId/lock',
    deleteV2RequestQueuesQueueIdRequestsRequestIdLockHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/webhooks',
    getV2WebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/webhooks',
    postV2WebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/webhooks/:webhookId',
    getV2WebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/webhooks/:webhookId',
    putV2WebhooksWebhookIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/webhooks/:webhookId',
    deleteV2WebhooksWebhookIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/webhooks/:webhookId/test',
    postV2WebhooksWebhookIdTestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/webhooks/:webhookId/dispatches',
    getV2WebhooksWebhookIdDispatchesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/webhook-dispatches',
    getV2WebhookDispatchesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/webhook-dispatches/:dispatchId',
    getV2WebhookDispatchesDispatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/schedules',
    getV2SchedulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/schedules',
    postV2SchedulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/schedules/:scheduleId',
    getV2SchedulesScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/schedules/:scheduleId',
    putV2SchedulesScheduleIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/schedules/:scheduleId',
    deleteV2SchedulesScheduleIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/schedules/:scheduleId/invoke',
    postV2SchedulesScheduleIdInvokeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/schedules/:scheduleId/log',
    getV2SchedulesScheduleIdLogHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/store',
    getV2StoreHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/logs/:buildOrRunId',
    getV2LogsBuildOrRunIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/users/:userId',
    getV2UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/users/me',
    getV2UsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/users/me/usage/monthly',
    getV2UsersMeUsageMonthlyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/users/me/limits',
    getV2UsersMeLimitsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/users/me/limits',
    putV2UsersMeLimitsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/users/:userId/usage/monthly',
    getV2UsersUserIdUsageMonthlyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/users/:userId/limits',
    getV2UsersUserIdLimitsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/users/:userId/limits',
    putV2UsersUserIdLimitsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/integrations/git',
    getV2IntegrationsGitHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/integrations/git/:providerId/create-repo',
    postV2IntegrationsGitProviderIdCreateRepoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/integrations/git/:providerId/register-deployment-key',
    postV2IntegrationsGitProviderIdRegisterDeploymentKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/browser-info',
    getV2BrowserInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/browser-info',
    putV2BrowserInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/browser-info',
    postV2BrowserInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/browser-info',
    deleteV2BrowserInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/tools/encode-and-sign',
    postV2ToolsEncodeAndSignHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/tools/decode-and-verify',
    postV2ToolsDecodeAndVerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
