import { Hono } from 'hono'
import {
  getApiAssetsHandler,
  postApiAssetsHandler,
  getApiAssetsIdHandler,
  putApiAssetsIdHandler,
  deleteApiAssetsIdHandler,
  getApiAssetsIdContentHandler,
  postApiAssetsIdTagsHandler,
  deleteApiAssetsIdTagsHandler,
  postApiAssetsFromHashHandler,
  headApiAssetsHashHashHandler,
  postApiAssetsPruneHandler,
  postApiAssetsSeedHandler,
  postApiAssetsSeedCancelHandler,
  getApiAssetsSeedStatusHandler,
  getApiAssetsTagsRefineHandler,
  getApiBillingChurnkeyAuthHandler,
  getApiDefaultWorkflowHandler,
  postApiDeployBundleHandler,
  getApiDeploySummaryHandler,
  getApiEmbeddingsHandler,
  getApiExperimentModelsHandler,
  getApiExperimentModelsFolderHandler,
  getApiExtensionsHandler,
  getApiFeaturesHandler,
  postApiFeedbackHandler,
  getApiFilesMaskLayersHandler,
  postApiFreeHandler,
  getApiGlobalSubgraphsHandler,
  getApiGlobalSubgraphsIdHandler,
  postApiHistoryHandler,
  getApiHistoryV2Handler,
  getApiHistoryV2PromptIdHandler,
  getApiI18nHandler,
  postApiInterruptHandler,
  getApiJobJobIdStatusHandler,
  getApiJobsHandler,
  getApiJobsJobIdHandler,
  getApiJobsJobIdAssetsHandler,
  postApiJobsJobIdCancelHandler,
  postApiJobsCancelHandler,
  getApiNodeReplacementsHandler,
  getApiObjectInfoHandler,
  getApiPromptHandler,
  postApiPromptHandler,
  getApiQueueHandler,
  postApiQueueHandler,
  getApiSettingsHandler,
  postApiSettingsHandler,
  getApiSettingsIdHandler,
  postApiSettingsIdHandler,
  getApiSystemStatsHandler,
  getApiTagsHandler,
  getApiTasksHandler,
  getApiTasksTaskIdHandler,
  postApiUploadImageHandler,
  postApiUploadMaskHandler,
  getApiUserHandler,
  getApiUserdataHandler,
  getApiUserdataFileHandler,
  postApiUserdataFileHandler,
  deleteApiUserdataFileHandler,
  postApiUserdataFileMoveDestHandler,
  getApiUserdataFilePublishHandler,
  postApiUserdataFilePublishHandler,
  getApiUsersHandler,
  getApiVhsQueryvideoHandler,
  getApiViewHandler,
  getApiWorkflowTemplatesHandler,
  getApiWorkflowsHandler,
  postApiWorkflowsHandler,
  getApiWorkflowsWorkflowIdHandler,
  deleteApiWorkflowsWorkflowIdHandler,
  patchApiWorkflowsWorkflowIdHandler,
  getApiWorkflowsWorkflowIdContentHandler,
  postApiWorkflowsWorkflowIdForkHandler,
  postApiWorkflowsWorkflowIdVersionsHandler,
  getApiWorkflowsPublishedShareIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/assets',
    getApiAssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/assets',
    postApiAssetsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/assets/:id',
    getApiAssetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/assets/:id',
    putApiAssetsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/assets/:id',
    deleteApiAssetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/assets/:id/content',
    getApiAssetsIdContentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/assets/:id/tags',
    postApiAssetsIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/assets/:id/tags',
    deleteApiAssetsIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/assets/from-hash',
    postApiAssetsFromHashHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/api/assets/hash/:hash',
    headApiAssetsHashHashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/assets/prune',
    postApiAssetsPruneHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/assets/seed',
    postApiAssetsSeedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/assets/seed/cancel',
    postApiAssetsSeedCancelHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/assets/seed/status',
    getApiAssetsSeedStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/assets/tags/refine',
    getApiAssetsTagsRefineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/billing/churnkey/auth',
    getApiBillingChurnkeyAuthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/default_workflow',
    getApiDefaultWorkflowHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/deploy/bundle',
    postApiDeployBundleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/deploy/summary',
    getApiDeploySummaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/embeddings',
    getApiEmbeddingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/experiment/models',
    getApiExperimentModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/experiment/models/:folder',
    getApiExperimentModelsFolderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/extensions',
    getApiExtensionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/features',
    getApiFeaturesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/feedback',
    postApiFeedbackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/files/mask-layers',
    getApiFilesMaskLayersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/free',
    postApiFreeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/global_subgraphs',
    getApiGlobalSubgraphsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/global_subgraphs/:id',
    getApiGlobalSubgraphsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/history',
    postApiHistoryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/history_v2',
    getApiHistoryV2Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/history_v2/:prompt_id',
    getApiHistoryV2PromptIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/i18n',
    getApiI18nHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/interrupt',
    postApiInterruptHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/job/:job_id/status',
    getApiJobJobIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs',
    getApiJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:job_id',
    getApiJobsJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:job_id/assets',
    getApiJobsJobIdAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/jobs/:job_id/cancel',
    postApiJobsJobIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/jobs/cancel',
    postApiJobsCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/node_replacements',
    getApiNodeReplacementsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/object_info',
    getApiObjectInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/prompt',
    getApiPromptHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/prompt',
    postApiPromptHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/queue',
    getApiQueueHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/queue',
    postApiQueueHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/settings',
    getApiSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/settings',
    postApiSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/settings/:id',
    getApiSettingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/settings/:id',
    postApiSettingsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/system_stats',
    getApiSystemStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tags',
    getApiTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tasks',
    getApiTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tasks/:task_id',
    getApiTasksTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/upload/image',
    postApiUploadImageHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/upload/mask',
    postApiUploadMaskHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user',
    getApiUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/userdata',
    getApiUserdataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/userdata/:file',
    getApiUserdataFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/userdata/:file',
    postApiUserdataFileHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/userdata/:file',
    deleteApiUserdataFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/userdata/:file/move/:dest',
    postApiUserdataFileMoveDestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/userdata/:file/publish',
    getApiUserdataFilePublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/userdata/:file/publish',
    postApiUserdataFilePublishHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users',
    getApiUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/vhs/queryvideo',
    getApiVhsQueryvideoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/view',
    getApiViewHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/workflow_templates',
    getApiWorkflowTemplatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/workflows',
    getApiWorkflowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/workflows',
    postApiWorkflowsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/workflows/:workflow_id',
    getApiWorkflowsWorkflowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/workflows/:workflow_id',
    deleteApiWorkflowsWorkflowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/workflows/:workflow_id',
    patchApiWorkflowsWorkflowIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/workflows/:workflow_id/content',
    getApiWorkflowsWorkflowIdContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/workflows/:workflow_id/fork',
    postApiWorkflowsWorkflowIdForkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/workflows/:workflow_id/versions',
    postApiWorkflowsWorkflowIdVersionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/workflows/published/:share_id',
    getApiWorkflowsPublishedShareIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
