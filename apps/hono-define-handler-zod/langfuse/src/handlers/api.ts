import { Hono } from 'hono'
import {
  getApiPublicAnnotationQueuesHandler,
  postApiPublicAnnotationQueuesHandler,
  getApiPublicAnnotationQueuesQueueIdHandler,
  getApiPublicAnnotationQueuesQueueIdItemsHandler,
  postApiPublicAnnotationQueuesQueueIdItemsHandler,
  getApiPublicAnnotationQueuesQueueIdItemsItemIdHandler,
  deleteApiPublicAnnotationQueuesQueueIdItemsItemIdHandler,
  patchApiPublicAnnotationQueuesQueueIdItemsItemIdHandler,
  postApiPublicAnnotationQueuesQueueIdAssignmentsHandler,
  deleteApiPublicAnnotationQueuesQueueIdAssignmentsHandler,
  getApiPublicIntegrationsBlobStorageHandler,
  putApiPublicIntegrationsBlobStorageHandler,
  getApiPublicIntegrationsBlobStorageIdHandler,
  deleteApiPublicIntegrationsBlobStorageIdHandler,
  getApiPublicCommentsHandler,
  postApiPublicCommentsHandler,
  getApiPublicCommentsCommentIdHandler,
  getApiPublicDatasetItemsHandler,
  postApiPublicDatasetItemsHandler,
  getApiPublicDatasetItemsIdHandler,
  deleteApiPublicDatasetItemsIdHandler,
  getApiPublicV2DatasetsHandler,
  postApiPublicV2DatasetsHandler,
  getApiPublicV2DatasetsDatasetNameHandler,
  getApiPublicV2EvaluationRulesHandler,
  postApiPublicV2EvaluationRulesHandler,
  getApiPublicV2EvaluationRulesEvaluationRuleIdHandler,
  deleteApiPublicV2EvaluationRulesEvaluationRuleIdHandler,
  patchApiPublicV2EvaluationRulesEvaluationRuleIdHandler,
  getApiPublicV2EvaluatorsHandler,
  postApiPublicV2EvaluatorsHandler,
  getApiPublicV2EvaluatorsEvaluatorIdHandler,
  deleteApiPublicV2EvaluatorsEvaluatorIdHandler,
  patchApiPublicV2EvaluatorsEvaluatorIdHandler,
  getApiPublicV2EvaluatorsEvaluatorIdVersionsHandler,
  getApiPublicExperimentsHandler,
  getApiPublicExperimentItemsHandler,
  postApiPublicFeedbackHandler,
  getApiPublicHealthHandler,
  getApiPublicLlmConnectionsHandler,
  putApiPublicLlmConnectionsHandler,
  deleteApiPublicLlmConnectionsIdHandler,
  getApiPublicOrganizationsLlmConnectionsHandler,
  putApiPublicOrganizationsLlmConnectionsHandler,
  deleteApiPublicOrganizationsLlmConnectionsIdHandler,
  getApiPublicMediaMediaIdHandler,
  patchApiPublicMediaMediaIdHandler,
  postApiPublicMediaHandler,
  getApiPublicV2MetricsHandler,
  getApiPublicModelsHandler,
  postApiPublicModelsHandler,
  getApiPublicModelsIdHandler,
  putApiPublicModelsIdHandler,
  deleteApiPublicModelsIdHandler,
  getApiPublicV2ObservationsHandler,
  postApiPublicOtelV1TracesHandler,
  getApiPublicOrganizationsModelsHandler,
  putApiPublicOrganizationsModelsHandler,
  getApiPublicOrganizationsModelsIdHandler,
  deleteApiPublicOrganizationsModelsIdHandler,
  getApiPublicOrganizationsMembershipsHandler,
  putApiPublicOrganizationsMembershipsHandler,
  deleteApiPublicOrganizationsMembershipsHandler,
  getApiPublicProjectsProjectIdMembershipsHandler,
  putApiPublicProjectsProjectIdMembershipsHandler,
  deleteApiPublicProjectsProjectIdMembershipsHandler,
  getApiPublicOrganizationsProjectsHandler,
  getApiPublicOrganizationsApiKeysHandler,
  getApiPublicProjectsHandler,
  postApiPublicProjectsHandler,
  putApiPublicProjectsProjectIdHandler,
  deleteApiPublicProjectsProjectIdHandler,
  getApiPublicProjectsProjectIdApiKeysHandler,
  postApiPublicProjectsProjectIdApiKeysHandler,
  deleteApiPublicProjectsProjectIdApiKeysApiKeyIdHandler,
  patchApiPublicV2PromptsNameVersionsVersionHandler,
  getApiPublicV2PromptsPromptNameHandler,
  deleteApiPublicV2PromptsPromptNameHandler,
  getApiPublicV3PromptsHandler,
  getApiPublicV2PromptsHandler,
  postApiPublicV2PromptsHandler,
  getApiPublicScimServiceProviderConfigHandler,
  getApiPublicScimResourceTypesHandler,
  getApiPublicScimSchemasHandler,
  getApiPublicScimUsersHandler,
  postApiPublicScimUsersHandler,
  getApiPublicScimUsersUserIdHandler,
  deleteApiPublicScimUsersUserIdHandler,
  getApiPublicScoreConfigsHandler,
  postApiPublicScoreConfigsHandler,
  getApiPublicScoreConfigsConfigIdHandler,
  patchApiPublicScoreConfigsConfigIdHandler,
  postApiPublicScoresHandler,
  deleteApiPublicScoresScoreIdHandler,
  getApiPublicV3ScoresHandler,
  getApiPublicSkillsHandler,
  postApiPublicSkillsHandler,
  getApiPublicSkillsSkillNameHandler,
  patchApiPublicSkillsSkillNameHandler,
  getApiPublicSkillsFilesContentHandler,
  deleteApiPublicSkillsSkillNameVersionsSkillVersionHandler,
  patchApiPublicSkillsSkillNameVersionsSkillVersionHandler,
  deleteApiPublicTracesTraceIdHandler,
  deleteApiPublicTracesHandler,
  getApiPublicUnstableOrganizationsBillableUnitsHandler,
  getApiPublicUnstableDashboardWidgetsHandler,
  postApiPublicUnstableDashboardWidgetsHandler,
  getApiPublicUnstableDashboardWidgetsWidgetIdHandler,
  deleteApiPublicUnstableDashboardWidgetsWidgetIdHandler,
  patchApiPublicUnstableDashboardWidgetsWidgetIdHandler,
  getApiPublicUnstableDashboardsHandler,
  postApiPublicUnstableDashboardsHandler,
  getApiPublicUnstableDashboardsDashboardIdHandler,
  deleteApiPublicUnstableDashboardsDashboardIdHandler,
  patchApiPublicUnstableDashboardsDashboardIdHandler,
  postApiPublicUnstableDashboardsDashboardIdPlacementsHandler,
  deleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdHandler,
  patchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdHandler,
  getApiPublicUnstableTopicFacetsHandler,
  getApiPublicUnstableTopicFacetsFacetIdHandler,
  getApiPublicUnstableTopicsHandler,
  getApiPublicUnstableTopicsTopicStableIdHandler,
  getApiPublicUnstableTopicRulesHandler,
  getApiPublicUnstableTopicRulesRuleIdHandler,
  getApiPublicUnstableTopicSummariesHandler,
  getApiPublicUnstableTopicAssignmentsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/public/annotation-queues',
    getApiPublicAnnotationQueuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/annotation-queues',
    postApiPublicAnnotationQueuesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/annotation-queues/:queueId',
    getApiPublicAnnotationQueuesQueueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/annotation-queues/:queueId/items',
    getApiPublicAnnotationQueuesQueueIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/annotation-queues/:queueId/items',
    postApiPublicAnnotationQueuesQueueIdItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    getApiPublicAnnotationQueuesQueueIdItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    deleteApiPublicAnnotationQueuesQueueIdItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    patchApiPublicAnnotationQueuesQueueIdItemsItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/annotation-queues/:queueId/assignments',
    postApiPublicAnnotationQueuesQueueIdAssignmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/annotation-queues/:queueId/assignments',
    deleteApiPublicAnnotationQueuesQueueIdAssignmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/integrations/blob-storage',
    getApiPublicIntegrationsBlobStorageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/public/integrations/blob-storage',
    putApiPublicIntegrationsBlobStorageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/integrations/blob-storage/:id',
    getApiPublicIntegrationsBlobStorageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/integrations/blob-storage/:id',
    deleteApiPublicIntegrationsBlobStorageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/comments',
    getApiPublicCommentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/comments',
    postApiPublicCommentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/comments/:commentId',
    getApiPublicCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/dataset-items',
    getApiPublicDatasetItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/dataset-items',
    postApiPublicDatasetItemsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/dataset-items/:id',
    getApiPublicDatasetItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/dataset-items/:id',
    deleteApiPublicDatasetItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/v2/datasets',
    getApiPublicV2DatasetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/v2/datasets',
    postApiPublicV2DatasetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/v2/datasets/:datasetName',
    getApiPublicV2DatasetsDatasetNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/v2/evaluation-rules',
    getApiPublicV2EvaluationRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/v2/evaluation-rules',
    postApiPublicV2EvaluationRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    getApiPublicV2EvaluationRulesEvaluationRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    deleteApiPublicV2EvaluationRulesEvaluationRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    patchApiPublicV2EvaluationRulesEvaluationRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/v2/evaluators',
    getApiPublicV2EvaluatorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/v2/evaluators',
    postApiPublicV2EvaluatorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/v2/evaluators/:evaluatorId',
    getApiPublicV2EvaluatorsEvaluatorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/v2/evaluators/:evaluatorId',
    deleteApiPublicV2EvaluatorsEvaluatorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/public/v2/evaluators/:evaluatorId',
    patchApiPublicV2EvaluatorsEvaluatorIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/v2/evaluators/:evaluatorId/versions',
    getApiPublicV2EvaluatorsEvaluatorIdVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/experiments',
    getApiPublicExperimentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/experiment-items',
    getApiPublicExperimentItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/feedback',
    postApiPublicFeedbackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/health',
    getApiPublicHealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/llm-connections',
    getApiPublicLlmConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/public/llm-connections',
    putApiPublicLlmConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/llm-connections/:id',
    deleteApiPublicLlmConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/organizations/llm-connections',
    getApiPublicOrganizationsLlmConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/public/organizations/llm-connections',
    putApiPublicOrganizationsLlmConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/organizations/llm-connections/:id',
    deleteApiPublicOrganizationsLlmConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/media/:mediaId',
    getApiPublicMediaMediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/public/media/:mediaId',
    patchApiPublicMediaMediaIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/media',
    postApiPublicMediaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/v2/metrics',
    getApiPublicV2MetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/models',
    getApiPublicModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/models',
    postApiPublicModelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/models/:id',
    getApiPublicModelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/public/models/:id',
    putApiPublicModelsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/models/:id',
    deleteApiPublicModelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/v2/observations',
    getApiPublicV2ObservationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/otel/v1/traces',
    postApiPublicOtelV1TracesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/organizations/models',
    getApiPublicOrganizationsModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/public/organizations/models',
    putApiPublicOrganizationsModelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/organizations/models/:id',
    getApiPublicOrganizationsModelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/organizations/models/:id',
    deleteApiPublicOrganizationsModelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/organizations/memberships',
    getApiPublicOrganizationsMembershipsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/public/organizations/memberships',
    putApiPublicOrganizationsMembershipsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/organizations/memberships',
    deleteApiPublicOrganizationsMembershipsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/projects/:projectId/memberships',
    getApiPublicProjectsProjectIdMembershipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/public/projects/:projectId/memberships',
    putApiPublicProjectsProjectIdMembershipsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/projects/:projectId/memberships',
    deleteApiPublicProjectsProjectIdMembershipsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/organizations/projects',
    getApiPublicOrganizationsProjectsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/organizations/apiKeys',
    getApiPublicOrganizationsApiKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/projects',
    getApiPublicProjectsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/projects',
    postApiPublicProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/public/projects/:projectId',
    putApiPublicProjectsProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/projects/:projectId',
    deleteApiPublicProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/projects/:projectId/apiKeys',
    getApiPublicProjectsProjectIdApiKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/projects/:projectId/apiKeys',
    postApiPublicProjectsProjectIdApiKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/projects/:projectId/apiKeys/:apiKeyId',
    deleteApiPublicProjectsProjectIdApiKeysApiKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/public/v2/prompts/:name/versions/:version',
    patchApiPublicV2PromptsNameVersionsVersionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/v2/prompts/:promptName',
    getApiPublicV2PromptsPromptNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/v2/prompts/:promptName',
    deleteApiPublicV2PromptsPromptNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/v3/prompts',
    getApiPublicV3PromptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/v2/prompts',
    getApiPublicV2PromptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/v2/prompts',
    postApiPublicV2PromptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/scim/ServiceProviderConfig',
    getApiPublicScimServiceProviderConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/scim/ResourceTypes',
    getApiPublicScimResourceTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/scim/Schemas',
    getApiPublicScimSchemasHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/scim/Users',
    getApiPublicScimUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/scim/Users',
    postApiPublicScimUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/scim/Users/:userId',
    getApiPublicScimUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/scim/Users/:userId',
    deleteApiPublicScimUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/score-configs',
    getApiPublicScoreConfigsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/score-configs',
    postApiPublicScoreConfigsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/score-configs/:configId',
    getApiPublicScoreConfigsConfigIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/public/score-configs/:configId',
    patchApiPublicScoreConfigsConfigIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/scores',
    postApiPublicScoresHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/scores/:scoreId',
    deleteApiPublicScoresScoreIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/v3/scores',
    getApiPublicV3ScoresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/skills',
    getApiPublicSkillsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/skills',
    postApiPublicSkillsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/skills/:skillName',
    getApiPublicSkillsSkillNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/public/skills/:skillName',
    patchApiPublicSkillsSkillNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/skills/files/content',
    getApiPublicSkillsFilesContentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/skills/:skillName/versions/:skillVersion',
    deleteApiPublicSkillsSkillNameVersionsSkillVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/public/skills/:skillName/versions/:skillVersion',
    patchApiPublicSkillsSkillNameVersionsSkillVersionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/traces/:traceId',
    deleteApiPublicTracesTraceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/traces',
    deleteApiPublicTracesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/unstable/organizations/billable-units',
    getApiPublicUnstableOrganizationsBillableUnitsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/unstable/dashboard-widgets',
    getApiPublicUnstableDashboardWidgetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/unstable/dashboard-widgets',
    postApiPublicUnstableDashboardWidgetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    getApiPublicUnstableDashboardWidgetsWidgetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    deleteApiPublicUnstableDashboardWidgetsWidgetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    patchApiPublicUnstableDashboardWidgetsWidgetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/unstable/dashboards',
    getApiPublicUnstableDashboardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/unstable/dashboards',
    postApiPublicUnstableDashboardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/unstable/dashboards/:dashboardId',
    getApiPublicUnstableDashboardsDashboardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/unstable/dashboards/:dashboardId',
    deleteApiPublicUnstableDashboardsDashboardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/public/unstable/dashboards/:dashboardId',
    patchApiPublicUnstableDashboardsDashboardIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/public/unstable/dashboards/:dashboardId/placements',
    postApiPublicUnstableDashboardsDashboardIdPlacementsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/public/unstable/dashboards/:dashboardId/placements/:placementId',
    deleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/public/unstable/dashboards/:dashboardId/placements/:placementId',
    patchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/public/unstable/topic-facets',
    getApiPublicUnstableTopicFacetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/unstable/topic-facets/:facetId',
    getApiPublicUnstableTopicFacetsFacetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/unstable/topics',
    getApiPublicUnstableTopicsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/unstable/topics/:topicStableId',
    getApiPublicUnstableTopicsTopicStableIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/unstable/topic-rules',
    getApiPublicUnstableTopicRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/unstable/topic-rules/:ruleId',
    getApiPublicUnstableTopicRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/unstable/topic-summaries',
    getApiPublicUnstableTopicSummariesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/public/unstable/topic-assignments',
    getApiPublicUnstableTopicAssignmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
