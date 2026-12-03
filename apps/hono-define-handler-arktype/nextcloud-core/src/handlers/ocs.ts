import { Hono } from 'hono'
import {
  getOcsV2PhpCoreGetapppasswordHandler,
  deleteOcsV2PhpCoreApppasswordHandler,
  postOcsV2PhpCoreApppasswordRotateHandler,
  putOcsV2PhpCoreApppasswordConfirmHandler,
  getOcsV2PhpCoreGetapppasswordOnetimeHandler,
  getOcsV2PhpCoreAutocompleteGetHandler,
  getOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler,
  putOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler,
  postOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler,
  deleteOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler,
  getOcsV2PhpCollaborationResourcesCollectionsSearchFilterHandler,
  getOcsV2PhpCollaborationResourcesResourceTypeResourceIdHandler,
  postOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceIdHandler,
  getOcsV2PhpHovercardV1UserIdHandler,
  getOcsV2PhpCoreNavigationAppsHandler,
  getOcsV2PhpCoreNavigationSettingsHandler,
  getOcsV2PhpCloudCapabilitiesHandler,
  getOcsV2PhpProfileTargetUserIdHandler,
  putOcsV2PhpProfileTargetUserIdHandler,
  postOcsV2PhpReferencesExtractHandler,
  postOcsV2PhpReferencesExtractPublicHandler,
  getOcsV2PhpReferencesResolveHandler,
  postOcsV2PhpReferencesResolveHandler,
  getOcsV2PhpReferencesResolvePublicHandler,
  postOcsV2PhpReferencesResolvePublicHandler,
  getOcsV2PhpReferencesProvidersHandler,
  putOcsV2PhpReferencesProviderProviderIdHandler,
  getOcsV2PhpTaskprocessingTasktypesHandler,
  postOcsV2PhpTaskprocessingScheduleHandler,
  getOcsV2PhpTaskprocessingTaskIdHandler,
  deleteOcsV2PhpTaskprocessingTaskIdHandler,
  getOcsV2PhpTaskprocessingTasksAppAppIdHandler,
  getOcsV2PhpTaskprocessingTasksHandler,
  getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdHandler,
  postOcsV2PhpTaskprocessingTasksTaskIdCancelHandler,
  getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionHandler,
  getOcsV2PhpTeamsTeamIdResourcesHandler,
  getOcsV2PhpTeamsResourcesProviderIdResourceIdHandler,
  getOcsV2PhpTextprocessingTasktypesHandler,
  postOcsV2PhpTextprocessingScheduleHandler,
  getOcsV2PhpTextprocessingTaskIdHandler,
  deleteOcsV2PhpTextprocessingTaskIdHandler,
  getOcsV2PhpTextprocessingTasksAppAppIdHandler,
  getOcsV2PhpText2imageIsAvailableHandler,
  postOcsV2PhpText2imageScheduleHandler,
  getOcsV2PhpText2imageTaskIdHandler,
  deleteOcsV2PhpText2imageTaskIdHandler,
  getOcsV2PhpText2imageTaskIdImageIndexHandler,
  getOcsV2PhpText2imageTasksAppAppIdHandler,
  getOcsV2PhpTranslationLanguagesHandler,
  postOcsV2PhpTranslationTranslateHandler,
  getOcsV2PhpSearchProvidersHandler,
  getOcsV2PhpSearchProvidersProviderIdSearchHandler,
  getOcsV2PhpTaskprocessingTasksConsumerTasktypesHandler,
  postOcsV2PhpTaskprocessingTasksConsumerScheduleHandler,
  getOcsV2PhpTaskprocessingTasksConsumerTaskIdHandler,
  deleteOcsV2PhpTaskprocessingTasksConsumerTaskIdHandler,
  getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdHandler,
  postOcsV2PhpTaskprocessingTasksProviderTaskIdFileHandler,
  postOcsV2PhpTaskprocessingTasksProviderTaskIdProgressHandler,
  postOcsV2PhpTaskprocessingTasksProviderTaskIdResultHandler,
  postOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResultHandler,
  postOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancelHandler,
  getOcsV2PhpTaskprocessingTasksProviderNextHandler,
  getOcsV2PhpTaskprocessingTasksProviderNextBatchHandler,
  getOcsV2PhpTaskprocessingQueueStatsHandler,
  getOcsV2PhpTwofactorStateHandler,
  postOcsV2PhpTwofactorEnableHandler,
  postOcsV2PhpTwofactorDisableHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/core/getapppassword',
    getOcsV2PhpCoreGetapppasswordHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/core/apppassword',
    deleteOcsV2PhpCoreApppasswordHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/core/apppassword/rotate',
    postOcsV2PhpCoreApppasswordRotateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/core/apppassword/confirm',
    putOcsV2PhpCoreApppasswordConfirmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/core/getapppassword-onetime',
    getOcsV2PhpCoreGetapppasswordOnetimeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/core/autocomplete/get',
    getOcsV2PhpCoreAutocompleteGetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    getOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    putOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    postOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    deleteOcsV2PhpCollaborationResourcesCollectionsCollectionIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/collaboration/resources/collections/search/:filter',
    getOcsV2PhpCollaborationResourcesCollectionsSearchFilterHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/collaboration/resources/:resourceType/:resourceId',
    getOcsV2PhpCollaborationResourcesResourceTypeResourceIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/collaboration/resources/:baseResourceType/:baseResourceId',
    postOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/hovercard/v1/:userId',
    getOcsV2PhpHovercardV1UserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/core/navigation/apps',
    getOcsV2PhpCoreNavigationAppsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/core/navigation/settings',
    getOcsV2PhpCoreNavigationSettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/capabilities',
    getOcsV2PhpCloudCapabilitiesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/profile/:targetUserId',
    getOcsV2PhpProfileTargetUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/profile/:targetUserId',
    putOcsV2PhpProfileTargetUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/references/extract',
    postOcsV2PhpReferencesExtractHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/references/extractPublic',
    postOcsV2PhpReferencesExtractPublicHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/references/resolve',
    getOcsV2PhpReferencesResolveHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/references/resolve',
    postOcsV2PhpReferencesResolveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/references/resolvePublic',
    getOcsV2PhpReferencesResolvePublicHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/references/resolvePublic',
    postOcsV2PhpReferencesResolvePublicHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/references/providers',
    getOcsV2PhpReferencesProvidersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/references/provider/:providerId',
    putOcsV2PhpReferencesProviderProviderIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasktypes',
    getOcsV2PhpTaskprocessingTasktypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/taskprocessing/schedule',
    postOcsV2PhpTaskprocessingScheduleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/taskprocessing/task/:id',
    getOcsV2PhpTaskprocessingTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/taskprocessing/task/:id',
    deleteOcsV2PhpTaskprocessingTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks/app/:appId',
    getOcsV2PhpTaskprocessingTasksAppAppIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks',
    getOcsV2PhpTaskprocessingTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks/:taskId/file/:fileId',
    getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks/:taskId/cancel',
    postOcsV2PhpTaskprocessingTasksTaskIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks/:taskId/queue_position',
    getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/teams/:teamId/resources',
    getOcsV2PhpTeamsTeamIdResourcesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/teams/resources/:providerId/:resourceId',
    getOcsV2PhpTeamsResourcesProviderIdResourceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/textprocessing/tasktypes',
    getOcsV2PhpTextprocessingTasktypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/textprocessing/schedule',
    postOcsV2PhpTextprocessingScheduleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/textprocessing/task/:id',
    getOcsV2PhpTextprocessingTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/textprocessing/task/:id',
    deleteOcsV2PhpTextprocessingTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/textprocessing/tasks/app/:appId',
    getOcsV2PhpTextprocessingTasksAppAppIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/text2image/is_available',
    getOcsV2PhpText2imageIsAvailableHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/text2image/schedule',
    postOcsV2PhpText2imageScheduleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/text2image/task/:id',
    getOcsV2PhpText2imageTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/text2image/task/:id',
    deleteOcsV2PhpText2imageTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/text2image/task/:id/image/:index',
    getOcsV2PhpText2imageTaskIdImageIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/text2image/tasks/app/:appId',
    getOcsV2PhpText2imageTasksAppAppIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/translation/languages',
    getOcsV2PhpTranslationLanguagesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/translation/translate',
    postOcsV2PhpTranslationTranslateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/search/providers',
    getOcsV2PhpSearchProvidersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/search/providers/:providerId/search',
    getOcsV2PhpSearchProvidersProviderIdSearchHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_consumer/tasktypes',
    getOcsV2PhpTaskprocessingTasksConsumerTasktypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_consumer/schedule',
    postOcsV2PhpTaskprocessingTasksConsumerScheduleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_consumer/task/:id',
    getOcsV2PhpTaskprocessingTasksConsumerTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/taskprocessing/tasks_consumer/task/:id',
    deleteOcsV2PhpTaskprocessingTasksConsumerTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/file/:fileId',
    getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/file',
    postOcsV2PhpTaskprocessingTasksProviderTaskIdFileHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/progress',
    postOcsV2PhpTaskprocessingTasksProviderTaskIdProgressHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/result',
    postOcsV2PhpTaskprocessingTasksProviderTaskIdResultHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/stream-result',
    postOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResultHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_consumer/tasks/:taskId/cancel',
    postOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancelHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_provider/next',
    getOcsV2PhpTaskprocessingTasksProviderNextHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_provider/next_batch',
    getOcsV2PhpTaskprocessingTasksProviderNextBatchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/taskprocessing/queue_stats',
    getOcsV2PhpTaskprocessingQueueStatsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/twofactor/state',
    getOcsV2PhpTwofactorStateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/twofactor/enable',
    postOcsV2PhpTwofactorEnableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/twofactor/disable',
    postOcsV2PhpTwofactorDisableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
