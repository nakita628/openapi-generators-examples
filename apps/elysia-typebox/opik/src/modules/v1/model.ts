import { t, type UnwrapSchema } from 'elysia'
import {
  DatasetExportJobPublicSchema,
  GuardrailModelConfigSchema,
  LocalRunnerJobSchema,
  LocalRunnerLogEntrySchema,
  ModelParamsSchema,
  OllamaModelSchema,
  PromptVersionLinkPublicSchema,
  PromptVersionDetailSchema,
} from '../../components/schemas'

export const V1Model = {
  executeAnalyticsQueryParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  getDashboardSavedQueryParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  resetProjectTopicsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  resetProjectTopicsQuery: t.Object({ workspace_id: t.String({ minLength: 1 }) }),
  resetWorkspaceTopicsQuery: t.Object({ workspace_id: t.String({ minLength: 1 }) }),
  runProjectTopicsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  runProjectTopicsQuery: t.Object({
    workspace_id: t.String({ minLength: 1 }),
    night: t.Optional(t.String()),
    ignore_backfill: t.Optional(t.Boolean({ default: false })),
  }),
  runProjectTopicsNightParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  runProjectTopicsNightQuery: t.Object({
    workspace_id: t.String({ minLength: 1 }),
    night: t.Optional(t.String()),
  }),
  createBlueprintFromMaskParams: t.Object({
    project_id: t.String({ format: 'uuid' }),
    mask_id: t.String({ format: 'uuid' }),
  }),
  getBlueprintByEnvParams: t.Object({
    env_name: t.String(),
    project_id: t.String({ format: 'uuid' }),
  }),
  getBlueprintByEnvQuery: t.Object({ mask_id: t.Optional(t.String({ format: 'uuid' })) }),
  setEnvByBlueprintNameParams: t.Object({
    env_name: t.String(),
    project_id: t.String({ format: 'uuid' }),
  }),
  deleteEnvParams: t.Object({ env_name: t.String(), project_id: t.String({ format: 'uuid' }) }),
  getBlueprintByIdParams: t.Object({ blueprint_id: t.String({ format: 'uuid' }) }),
  getBlueprintByIdQuery: t.Object({ mask_id: t.Optional(t.String({ format: 'uuid' })) }),
  getBlueprintByNameParams: t.Object({
    name: t.String(),
    project_id: t.String({ format: 'uuid' }),
  }),
  getBlueprintByNameQuery: t.Object({ mask_id: t.Optional(t.String({ format: 'uuid' })) }),
  getBlueprintHistoryParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  getBlueprintHistoryQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
  }),
  getDeltaByIdParams: t.Object({ blueprint_id: t.String({ format: 'uuid' }) }),
  getLatestBlueprintParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  getLatestBlueprintQuery: t.Object({ mask_id: t.Optional(t.String({ format: 'uuid' })) }),
  getAgentInsightsJobParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  createAgentInsightsJobParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  updateAgentInsightsJobParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  triggerAgentInsightsJobParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  updateAgentInsightsGuidanceParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  findAgentInsightsIssuesQuery: t.Object({
    project_id: t.String({ format: 'uuid' }),
    from_date: t.Optional(t.Date()),
    to_date: t.Optional(t.Date()),
    status: t.Optional(t.UnionEnum(['open', 'resolved', 'closed'], { default: undefined })),
    severity: t.Optional(
      t.UnionEnum(['critical', 'high', 'medium', 'low'], { default: undefined }),
    ),
    sorting: t.Optional(t.String()),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
  }),
  getAgentInsightsIssueByIdParams: t.Object({ issue_id: t.String({ format: 'uuid' }) }),
  getAgentInsightsIssueByIdQuery: t.Object({
    project_id: t.String({ format: 'uuid' }),
    from_date: t.Optional(t.Date()),
    to_date: t.Optional(t.Date()),
  }),
  updateAgentInsightsIssueParams: t.Object({ issue_id: t.String({ format: 'uuid' }) }),
  findAlertsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    sorting: t.Optional(t.String()),
    filters: t.Optional(t.String()),
  }),
  getAlertByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateAlertParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getWebhookExamplesQuery: t.Object({
    alert_type: t.Optional(t.UnionEnum(['general', 'slack', 'pagerduty'], { default: undefined })),
  }),
  addItemsToAnnotationQueueParams: t.Object({ queueId: t.String({ format: 'uuid' }) }),
  findAnnotationQueuesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    name: t.Optional(
      t.String({
        description: 'Filter annotation queues by name (partial match, case insensitive)',
      }),
    ),
    filters: t.Optional(t.String()),
    sorting: t.Optional(t.String()),
  }),
  getAnnotationQueueByIdParams: t.Object({ queueId: t.String({ format: 'uuid' }) }),
  updateAnnotationQueueParams: t.Object({ queueId: t.String({ format: 'uuid' }) }),
  getAnnotationQueueLocksParams: t.Object({ queueId: t.String({ format: 'uuid' }) }),
  lockAnnotationQueueItemParams: t.Object({
    queueId: t.String({ format: 'uuid' }),
    itemId: t.String({ format: 'uuid' }),
  }),
  removeItemsFromAnnotationQueueParams: t.Object({ queueId: t.String({ format: 'uuid' }) }),
  searchAnnotationQueueItemsParams: t.Object({ queueId: t.String({ format: 'uuid' }) }),
  attachmentListQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 100 })),
    project_id: t.String({ format: 'uuid' }),
    entity_type: t.UnionEnum(['trace', 'span'], { default: undefined }),
    entity_id: t.String({ format: 'uuid' }),
    path: t.String({ minLength: 1 }),
  }),
  downloadAttachmentQuery: t.Object({
    workspace_name: t.Optional(t.String()),
    container_id: t.String({ format: 'uuid' }),
    entity_type: t.UnionEnum(['trace', 'span'], { default: undefined }),
    entity_id: t.String({ format: 'uuid' }),
    file_name: t.String({ minLength: 1 }),
    mime_type: t.String({ minLength: 1 }),
  }),
  uploadAttachmentQuery: t.Object({
    file_name: t.String(),
    project_name: t.Optional(
      t.String({
        pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
        minLength: 0,
        maxLength: 150,
        description: 'If null, the default project is used',
      }),
    ),
    mime_type: t.Optional(t.String()),
    entity_type: t.UnionEnum(['trace', 'span'], { default: undefined }),
    entity_id: t.String({ format: 'uuid' }),
  }),
  findEvaluatorsQuery: t.Object({
    project_id: t.Optional(t.String({ format: 'uuid' })),
    id: t.Optional(
      t.String({
        description:
          'Filter automation rules with rule ID containing this value (partial match, like %id%)',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'Filter automation rule evaluators by name (partial match, case insensitive)',
      }),
    ),
    filters: t.Optional(t.String()),
    sorting: t.Optional(t.String()),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
  }),
  deleteAutomationRuleEvaluatorBatchQuery: t.Object({
    project_id: t.Optional(t.String({ format: 'uuid' })),
  }),
  getEvaluatorByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getEvaluatorByIdQuery: t.Object({ project_id: t.Optional(t.String({ format: 'uuid' })) }),
  updateAutomationRuleEvaluatorParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getEvaluatorLogsByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getEvaluatorLogsByIdQuery: t.Object({
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1000 }),
    ),
    trace_id: t.Optional(
      t.String({ format: 'uuid', description: 'Only the logs about this trace' }),
    ),
  }),
  getOnlineScoringStatusesParams: t.Object({ trace_id: t.String({ format: 'uuid' }) }),
  findDashboardsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    name: t.Optional(
      t.String({ description: 'Filter dashboards by name (partial match, case insensitive)' }),
    ),
    project_id: t.Optional(t.String({ format: 'uuid' })),
    sorting: t.Optional(t.String()),
    filters: t.Optional(t.String()),
  }),
  getDashboardByIdParams: t.Object({ dashboardId: t.String({ format: 'uuid' }) }),
  deleteDashboardParams: t.Object({ dashboardId: t.String({ format: 'uuid' }) }),
  updateDashboardParams: t.Object({ dashboardId: t.String({ format: 'uuid' }) }),
  runDashboardWidgetQueryParams: t.Object({
    dashboardId: t.String({ format: 'uuid' }),
    widgetId: t.String(),
  }),
  applyDatasetItemChangesParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  applyDatasetItemChangesQuery: t.Object({ override: t.Optional(t.Boolean({ default: false })) }),
  findDatasetsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    with_experiments_only: t.Optional(t.Boolean()),
    with_optimizations_only: t.Optional(t.Boolean()),
    prompt_id: t.Optional(t.String({ format: 'uuid' })),
    project_id: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(
      t.String({ description: 'Filter datasets by name (partial match, case insensitive)' }),
    ),
    sorting: t.Optional(t.String()),
    filters: t.Optional(t.String()),
  }),
  createDatasetItemsFromCsvBody: t.Form({
    file: t.Form({}),
    dataset_id: t.String({ format: 'uuid' }),
  }),
  createDatasetItemsFromJsonBody: t.Form({
    file: t.Form({}),
    dataset_id: t.String({ format: 'uuid' }),
    format: t.UnionEnum(['json', 'jsonl'], { default: undefined }),
  }),
  createDatasetItemsFromSpansParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  createDatasetItemsFromTracesParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  getDatasetByIdParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  updateDatasetParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  deleteDatasetParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  downloadDatasetExportParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  expandDatasetParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  findDatasetItemsWithExperimentItemsParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  findDatasetItemsWithExperimentItemsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        description:
          'Page size. At most 100 when experiment_ids is omitted, since each item then carries a result per experiment',
        default: 10,
      }),
    ),
    experiment_ids: t.Optional(
      t.String({
        description:
          'JSON array of experiment IDs. Omit to include every regular experiment on the dataset (optimizer trial, mini-batch and mutation experiments are excluded); item filters are then evaluated against the newest version of each item that those experiments reference',
      }),
    ),
    dataset_versions: t.Optional(
      t.String({
        description:
          "JSON array of dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Requires experiment_ids to be omitted. Returns 404 if any version does not exist",
      }),
    ),
    filters: t.Optional(t.String()),
    sorting: t.Optional(t.String()),
    search: t.Optional(t.String()),
    truncate: t.Optional(
      t.Boolean({ description: 'Truncate image included in either input, output or metadata' }),
    ),
  }),
  getDatasetExperimentItemsStatsParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  getDatasetExperimentItemsStatsQuery: t.Object({
    experiment_ids: t.String(),
    filters: t.Optional(t.String()),
  }),
  getDatasetExportJobParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  getDatasetExportJobsResponse200: t.Array(DatasetExportJobPublicSchema),
  getDatasetItemByIdParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  patchDatasetItemParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  getDatasetItemsParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  getDatasetItemsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    version: t.Optional(
      t.String({ description: 'Version hash or tag to fetch specific dataset version' }),
    ),
    filters: t.Optional(t.String()),
    truncate: t.Optional(
      t.Boolean({ description: 'Truncate image included in either input, output or metadata' }),
    ),
  }),
  getDatasetItemsOutputColumnsParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  getDatasetItemsOutputColumnsQuery: t.Object({ experiment_ids: t.Optional(t.String()) }),
  markDatasetExportJobViewedParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  startDatasetExportParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  compareDatasetVersionsParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  createVersionTagParams: t.Object({
    versionHash: t.String(),
    dataset_id: t.String({ format: 'uuid' }),
  }),
  deleteVersionTagParams: t.Object({
    versionHash: t.String(),
    tag: t.String(),
    dataset_id: t.String({ format: 'uuid' }),
  }),
  getDatasetVersionByHashParams: t.Object({
    versionHash: t.String(),
    dataset_id: t.String({ format: 'uuid' }),
  }),
  updateDatasetVersionParams: t.Object({
    versionHash: t.String(),
    dataset_id: t.String({ format: 'uuid' }),
  }),
  listDatasetVersionsParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  listDatasetVersionsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
  }),
  restoreDatasetVersionParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  retrieveDatasetVersionParams: t.Object({ dataset_id: t.String({ format: 'uuid' }) }),
  getEnvironmentByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateEnvironmentParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findExperimentsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    datasetId: t.Optional(t.String({ format: 'uuid' })),
    optimization_id: t.Optional(t.String({ format: 'uuid' })),
    types: t.Optional(t.String()),
    name: t.Optional(
      t.String({ description: 'Filter experiments by name (partial match, case insensitive)' }),
    ),
    dataset_deleted: t.Optional(t.Boolean()),
    prompt_id: t.Optional(t.String({ format: 'uuid' })),
    project_id: t.Optional(t.String({ format: 'uuid' })),
    project_deleted: t.Optional(t.Boolean()),
    sorting: t.Optional(t.String()),
    filters: t.Optional(t.String()),
    experiment_ids: t.Optional(
      t.String({ description: 'Filter experiments by a list of experiment IDs' }),
    ),
    force_sorting: t.Optional(
      t.Boolean({
        description:
          'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
        default: false,
      }),
    ),
  }),
  findFeedbackScoreNamesQuery: t.Object({
    experiment_ids: t.Optional(t.String()),
    project_id: t.Optional(t.String({ format: 'uuid' })),
  }),
  findExperimentGroupsQuery: t.Object({
    groups: t.Optional(t.String()),
    types: t.Optional(t.String()),
    name: t.Optional(
      t.String({ description: 'Filter experiments by name (partial match, case insensitive)' }),
    ),
    project_id: t.Optional(t.String({ format: 'uuid' })),
    project_deleted: t.Optional(t.Boolean()),
    filters: t.Optional(t.String()),
  }),
  findExperimentGroupsAggregationsQuery: t.Object({
    groups: t.Optional(t.String()),
    types: t.Optional(t.String()),
    name: t.Optional(
      t.String({ description: 'Filter experiments by name (partial match, case insensitive)' }),
    ),
    project_id: t.Optional(t.String({ format: 'uuid' })),
    project_deleted: t.Optional(
      t.Boolean({ description: 'Filter experiments by deleted projects' }),
    ),
    filters: t.Optional(t.String()),
  }),
  getExperimentByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateExperimentParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getExperimentItemByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findFeedbackDefinitionsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    name: t.Optional(
      t.String({
        description: 'Filter feedback definitions by name (partial match, case insensitive)',
      }),
    ),
    type: t.Optional(t.UnionEnum(['numerical', 'categorical', 'boolean'], { default: undefined })),
  }),
  getFeedbackDefinitionByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateFeedbackDefinitionParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteFeedbackDefinitionByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  cancelGuardrailTrainingRunParams: t.Object({
    id: t.String({ format: 'uuid' }),
    runId: t.String({ format: 'uuid' }),
  }),
  findGuardrailModelsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    name: t.Optional(
      t.String({ description: 'Filter models by name (partial match, case insensitive)' }),
    ),
    usable_only: t.Optional(
      t.Boolean({
        description: 'Only the models with a serving run, the ones a rule can use',
        default: false,
      }),
    ),
    latest_run_status: t.Optional(
      t.UnionEnum(['queued', 'running', 'completed', 'failed', 'cancelled'], {
        description: "Filter models by their latest run's status",
        default: undefined,
      }),
    ),
    sorting: t.Optional(t.String()),
  }),
  createGuardrailModelBody: t.Form({
    name: t.String({ minLength: 0, maxLength: 255 }),
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1000,
        description: 'A note for people on what the model is for; the classifier never sees it',
      }),
    ),
    config: GuardrailModelConfigSchema,
    file: t.Form(
      {},
      {
        description:
          'JSON Lines in UTF-8, one {"text": "...", "label": "yes" | "no"} object per line, yes meaning the text violates. The deployment sets the limits; by default 20 to 50,000 rows, at least 5 per label, up to 12,000 characters each, 50 MB',
      },
    ),
  }),
  getGuardrailModelByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteGuardrailModelParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateGuardrailModelParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findGuardrailTrainingRunsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findGuardrailTrainingRunsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
  }),
  retrainGuardrailModelParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  retrainGuardrailModelBody: t.Form({
    file: t.Form(
      {},
      {
        description:
          'JSON Lines in UTF-8, one {"text": "...", "label": "yes" | "no"} object per line, yes meaning the text violates. The deployment sets the limits; by default 20 to 50,000 rows, at least 5 per label, up to 12,000 characters each, 50 MB',
      },
    ),
  }),
  getGuardrailTrainingRunByIdParams: t.Object({
    id: t.String({ format: 'uuid' }),
    runId: t.String({ format: 'uuid' }),
  }),
  findGuardrailPoliciesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    name: t.Optional(
      t.String({ description: 'Filter policies by name (partial match, case insensitive)' }),
    ),
    names: t.Optional(
      t.String({
        description: 'Filter policies by exact names, ignoring case, as a JSON array of names',
      }),
    ),
    execution_scope: t.Optional(
      t.UnionEnum(['on_request', 'global'], {
        description: 'Filter policies by execution scope',
        default: undefined,
      }),
    ),
    sorting: t.Optional(t.String()),
  }),
  getGuardrailPolicyByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateGuardrailPolicyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteGuardrailPolicyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findInsightsViewsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    name: t.Optional(
      t.String({ description: 'Filter insights views by name (partial match, case insensitive)' }),
    ),
    project_id: t.Optional(t.String({ format: 'uuid' })),
    sorting: t.Optional(t.String()),
    filters: t.Optional(t.String()),
  }),
  getInsightsViewByIdParams: t.Object({ insightsViewId: t.String({ format: 'uuid' }) }),
  deleteInsightsViewParams: t.Object({ insightsViewId: t.String({ format: 'uuid' }) }),
  updateInsightsViewParams: t.Object({ insightsViewId: t.String({ format: 'uuid' }) }),
  runInsightsViewWidgetQueryParams: t.Object({
    insightsViewId: t.String({ format: 'uuid' }),
    widgetId: t.String(),
  }),
  getLlmModelsResponse200: t.String(),
  getLlmModelProfilesResponse200: t.Record(t.String(), ModelParamsSchema),
  getLlmProviderApiKeyByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateLlmProviderApiKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getJobLogsParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  getJobLogsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  getJobLogsResponse200: t.Array(LocalRunnerLogEntrySchema),
  appendJobLogsParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  appendJobLogsBody: t.Array(LocalRunnerLogEntrySchema),
  cancelJobParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  createBridgeCommandParams: t.Object({ runnerId: t.String({ format: 'uuid' }) }),
  getRunnerParams: t.Object({ runnerId: t.String({ format: 'uuid' }) }),
  disconnectRunnerParams: t.Object({ runnerId: t.String({ format: 'uuid' }) }),
  getBridgeCommandParams: t.Object({
    runnerId: t.String({ format: 'uuid' }),
    commandId: t.String({ format: 'uuid' }),
  }),
  getBridgeCommandQuery: t.Object({
    wait: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 30 }),
    ),
  }),
  getJobParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  heartbeatParams: t.Object({ runnerId: t.String({ format: 'uuid' }) }),
  listJobsParams: t.Object({ runnerId: t.String({ format: 'uuid' }) }),
  listJobsQuery: t.Object({
    project_id: t.Optional(t.String({ format: 'uuid' })),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 25 })),
  }),
  listRunnersQuery: t.Object({
    project_id: t.String({ format: 'uuid' }),
    status: t.Optional(
      t.UnionEnum(['pairing', 'connected', 'disconnected'], { default: undefined }),
    ),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 25 })),
  }),
  nextBridgeCommandsParams: t.Object({ runnerId: t.String({ format: 'uuid' }) }),
  nextJobParams: t.Object({ runnerId: t.String({ format: 'uuid' }) }),
  nextJobResponse200: t.Union([LocalRunnerJobSchema, t.Null()]),
  patchChecklistParams: t.Object({ runnerId: t.String({ format: 'uuid' }) }),
  patchChecklistBody: t.Object({}),
  registerAgentsParams: t.Object({ runnerId: t.String({ format: 'uuid' }) }),
  registerAgentsBody: t.Object({}),
  reportBridgeResultParams: t.Object({
    runnerId: t.String({ format: 'uuid' }),
    commandId: t.String({ format: 'uuid' }),
  }),
  reportJobResultParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  listModelsResponse200: t.Array(OllamaModelSchema),
  replaceOllieStateHeaders: t.Object({
    'content-length': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  findOptimizationsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    dataset_id: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(
      t.String({ description: 'Filter optimizations by name (partial match, case insensitive)' }),
    ),
    dataset_name: t.Optional(
      t.String({ description: 'Filter optimizations by dataset name (partial match)' }),
    ),
    dataset_deleted: t.Optional(t.Boolean()),
    project_id: t.Optional(t.String({ format: 'uuid' })),
    filters: t.Optional(t.String()),
  }),
  getOptimizationByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateOptimizationsByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getStudioOptimizationLogsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  activatePairingSessionParams: t.Object({ sessionId: t.String({ format: 'uuid' }) }),
  findAlertsByProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  findAlertsByProjectQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    sorting: t.Optional(t.String()),
    filters: t.Optional(t.String()),
  }),
  findDashboardsByProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  findDashboardsByProjectQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    name: t.Optional(
      t.String({ description: 'Filter dashboards by name (partial match, case insensitive)' }),
    ),
    sorting: t.Optional(t.String()),
    filters: t.Optional(t.String()),
  }),
  findDatasetsByProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  findDatasetsByProjectQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    with_experiments_only: t.Optional(t.Boolean()),
    with_optimizations_only: t.Optional(t.Boolean()),
    name: t.Optional(
      t.String({ description: 'Filter datasets by name (partial match, case insensitive)' }),
    ),
    sorting: t.Optional(t.String()),
    filters: t.Optional(t.String()),
  }),
  findExperimentsByProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  findExperimentsByProjectQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    datasetId: t.Optional(t.String({ format: 'uuid' })),
    optimization_id: t.Optional(t.String({ format: 'uuid' })),
    types: t.Optional(t.String()),
    name: t.Optional(
      t.String({ description: 'Filter experiments by name (partial match, case insensitive)' }),
    ),
    dataset_deleted: t.Optional(t.Boolean()),
    sorting: t.Optional(t.String()),
    filters: t.Optional(t.String()),
    experiment_ids: t.Optional(
      t.String({ description: 'Filter experiments by a list of experiment IDs' }),
    ),
    force_sorting: t.Optional(
      t.Boolean({
        description:
          'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
        default: false,
      }),
    ),
  }),
  findOptimizationsByProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  findOptimizationsByProjectQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    dataset_id: t.Optional(t.String({ format: 'uuid' })),
    dataset_name: t.Optional(t.String()),
    name: t.Optional(
      t.String({ description: 'Filter optimizations by name (partial match, case insensitive)' }),
    ),
    dataset_deleted: t.Optional(t.Boolean()),
    filters: t.Optional(t.String()),
  }),
  getPromptsByProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  getPromptsByProjectQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    name: t.Optional(
      t.String({ description: 'Filter prompts by name (partial match, case insensitive)' }),
    ),
    sorting: t.Optional(t.String()),
    filters: t.Optional(t.String()),
  }),
  findProjectsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    name: t.Optional(
      t.String({ description: 'Filter projects by name (partial match, case insensitive)' }),
    ),
    sorting: t.Optional(t.String()),
  }),
  getProjectByIdParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  deleteProjectByIdParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  updateProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  findFeedbackScoreNamesByProjectIdsQuery: t.Object({ project_ids: t.Optional(t.String()) }),
  findTokenUsageNamesParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  getProjectKpiCardsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  getProjectMetricsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  getProjectStatsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    name: t.Optional(
      t.String({ description: 'Filter projects by name (partial match, case insensitive)' }),
    ),
    filters: t.Optional(t.String()),
    from_time: t.Optional(
      t.Date({
        description:
          'When set, scope the project metrics from this time (ISO-8601 format); omitted keeps the all-time aggregates',
      }),
    ),
    to_time: t.Optional(
      t.Date({
        description:
          "Scope the project metrics up to this time (ISO-8601 format). Must be after 'from_time'.",
      }),
    ),
    sorting: t.Optional(t.String()),
  }),
  getPromptsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    name: t.Optional(
      t.String({ description: 'Filter prompts by name (partial match, case insensitive)' }),
    ),
    project_id: t.Optional(t.String({ format: 'uuid' })),
    sorting: t.Optional(t.String()),
    filters: t.Optional(t.String()),
  }),
  getPromptByIdParams: t.Object({ promptId: t.String({ format: 'uuid' }) }),
  getPromptByIdQuery: t.Object({
    mask_id: t.Optional(t.String({ format: 'uuid' })),
    environment: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }),
    ),
  }),
  updatePromptParams: t.Object({ promptId: t.String({ format: 'uuid' }) }),
  deletePromptParams: t.Object({ promptId: t.String({ format: 'uuid' }) }),
  getPromptByCommitParams: t.Object({ commit: t.String({ pattern: '^[a-zA-Z0-9]{8}$' }) }),
  getPromptVersionByIdParams: t.Object({ versionId: t.String({ format: 'uuid' }) }),
  getPromptVersionByNumberParams: t.Object({
    promptId: t.String({ format: 'uuid' }),
    versionNumber: t.String({ pattern: 'v\\d+', minLength: 0, maxLength: 10 }),
  }),
  getPromptVersionsParams: t.Object({ promptId: t.String({ format: 'uuid' }) }),
  getPromptVersionsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    search: t.Optional(t.String()),
    sorting: t.Optional(t.String()),
    filters: t.Optional(t.String()),
  }),
  getPromptsByCommitsResponse200: t.Array(PromptVersionLinkPublicSchema),
  restorePromptVersionParams: t.Object({
    promptId: t.String({ format: 'uuid' }),
    versionId: t.String({ format: 'uuid' }),
  }),
  retrievePromptVersionsByIdsResponse200: t.Array(PromptVersionDetailSchema),
  setPromptVersionEnvironmentParams: t.Object({ versionId: t.String({ format: 'uuid' }) }),
  getRecentActivityParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  getRecentActivityQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
  }),
  findReportFailuresQuery: t.Object({
    type: t.Literal('agent_insights'),
    project_id: t.String({ format: 'uuid' }),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
  }),
  completeReportParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    reportId: t.String({ format: 'uuid' }),
  }),
  generateReportParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  getReportPreferenceParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  updateReportPreferenceParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  getReportsParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  getReportsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
  }),
  findRetentionRulesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    include_inactive: t.Optional(t.Boolean({ default: false })),
  }),
  getRetentionRuleByIdParams: t.Object({ ruleId: t.String({ format: 'uuid' }) }),
  deactivateRetentionRuleParams: t.Object({ ruleId: t.String({ format: 'uuid' }) }),
  addSpanCommentParams: t.Object({ spanId: t.String({ format: 'uuid' }) }),
  addSpanFeedbackScoreParams: t.Object({ spanId: t.String({ format: 'uuid' }) }),
  getSpansByProjectQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    project_name: t.Optional(t.String()),
    project_id: t.Optional(t.String({ format: 'uuid' })),
    trace_id: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(t.UnionEnum(['general', 'tool', 'llm', 'guardrail'], { default: undefined })),
    filters: t.Optional(t.String()),
    truncate: t.Optional(
      t.Boolean({
        description: 'Truncate input, output and metadata to slim payloads',
        default: false,
      }),
    ),
    strip_attachments: t.Optional(
      t.Boolean({
        description:
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
        default: false,
      }),
    ),
    sorting: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    search: t.Optional(t.String({ description: 'Full-text search across span fields' })),
    from_time: t.Optional(
      t.Date({ description: 'Filter spans created from this time (ISO-8601 format).' }),
    ),
    to_time: t.Optional(
      t.Date({
        description:
          "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      }),
    ),
  }),
  getSpanByIdParams: t.Object({ spanId: t.String({ format: 'uuid' }) }),
  getSpanByIdQuery: t.Object({
    strip_attachments: t.Optional(
      t.Boolean({
        description:
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
        default: false,
      }),
    ),
  }),
  deleteSpanByIdParams: t.Object({ spanId: t.String() }),
  updateSpanParams: t.Object({ spanId: t.String({ format: 'uuid' }) }),
  deleteSpanFeedbackScoreParams: t.Object({ spanId: t.String({ format: 'uuid' }) }),
  findFeedbackScoreNames_1Query: t.Object({
    project_id: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(t.UnionEnum(['general', 'tool', 'llm', 'guardrail'], { default: undefined })),
  }),
  getSpanCommentParams: t.Object({
    commentId: t.String({ format: 'uuid' }),
    spanId: t.String({ format: 'uuid' }),
  }),
  getSpanStatsQuery: t.Object({
    project_id: t.Optional(t.String({ format: 'uuid' })),
    project_name: t.Optional(t.String()),
    trace_id: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(t.UnionEnum(['general', 'tool', 'llm', 'guardrail'], { default: undefined })),
    filters: t.Optional(t.String()),
    search: t.Optional(t.String({ description: 'Full-text search across span fields' })),
    from_time: t.Optional(
      t.Date({ description: 'Filter spans created from this time (ISO-8601 format).' }),
    ),
    to_time: t.Optional(
      t.Date({
        description:
          "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      }),
    ),
  }),
  spansExistQuery: t.Object({
    project_id: t.Optional(t.String({ format: 'uuid' })),
    project_name: t.Optional(t.String()),
    source: t.Optional(
      t.String({
        description:
          "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
      }),
    ),
  }),
  updateSpanCommentParams: t.Object({ commentId: t.String({ format: 'uuid' }) }),
  getProjectTopicsQuery: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  addThreadCommentParams: t.Object({ threadModelId: t.String({ format: 'uuid' }) }),
  addTraceCommentParams: t.Object({ traceId: t.String({ format: 'uuid' }) }),
  addTraceFeedbackScoreParams: t.Object({ traceId: t.String({ format: 'uuid' }) }),
  getTracesByProjectQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    project_name: t.Optional(t.String()),
    project_id: t.Optional(t.String({ format: 'uuid' })),
    filters: t.Optional(t.String()),
    truncate: t.Optional(
      t.Boolean({
        description: 'Truncate input, output and metadata to slim payloads',
        default: false,
      }),
    ),
    strip_attachments: t.Optional(
      t.Boolean({
        description:
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
        default: false,
      }),
    ),
    sorting: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    search: t.Optional(t.String({ description: 'Full-text search across trace fields' })),
    from_time: t.Optional(
      t.Date({ description: 'Filter traces created from this time (ISO-8601 format).' }),
    ),
    to_time: t.Optional(
      t.Date({
        description:
          "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      }),
    ),
    annotation_queue_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Filter traces belonging to this annotation queue and scope feedback scores/comments to it',
      }),
    ),
  }),
  getTraceByIdParams: t.Object({ traceId: t.String({ format: 'uuid' }) }),
  getTraceByIdQuery: t.Object({
    strip_attachments: t.Optional(
      t.Boolean({
        description:
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
        default: false,
      }),
    ),
  }),
  deleteTraceByIdParams: t.Object({ traceId: t.String({ format: 'uuid' }) }),
  updateTraceParams: t.Object({ traceId: t.String({ format: 'uuid' }) }),
  deleteTraceFeedbackScoreParams: t.Object({ traceId: t.String({ format: 'uuid' }) }),
  findFeedbackScoreNames_2Query: t.Object({ project_id: t.Optional(t.String({ format: 'uuid' })) }),
  findTraceThreadsFeedbackScoreNamesQuery: t.Object({
    project_id: t.Optional(t.String({ format: 'uuid' })),
  }),
  getTraceStatsQuery: t.Object({
    project_id: t.Optional(t.String({ format: 'uuid' })),
    project_name: t.Optional(t.String()),
    filters: t.Optional(t.String()),
    search: t.Optional(t.String({ description: 'Full-text search across trace fields' })),
    from_time: t.Optional(
      t.Date({ description: 'Filter traces created from this time (ISO-8601 format).' }),
    ),
    to_time: t.Optional(
      t.Date({
        description:
          "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      }),
    ),
    annotation_queue_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Compute stats over the traces belonging to this annotation queue and scope feedback scores to it',
      }),
    ),
  }),
  getThreadCommentParams: t.Object({
    commentId: t.String({ format: 'uuid' }),
    threadModelId: t.String({ format: 'uuid' }),
  }),
  getTraceThreadStatsQuery: t.Object({
    project_id: t.Optional(t.String({ format: 'uuid' })),
    project_name: t.Optional(t.String()),
    filters: t.Optional(t.String()),
    search: t.Optional(t.String({ description: 'Full-text search across thread fields' })),
    from_time: t.Optional(
      t.Date({ description: 'Filter trace threads created from this time (ISO-8601 format).' }),
    ),
    to_time: t.Optional(
      t.Date({
        description:
          "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      }),
    ),
  }),
  getTraceCommentParams: t.Object({
    commentId: t.String({ format: 'uuid' }),
    traceId: t.String({ format: 'uuid' }),
  }),
  getTraceThreadsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 10 })),
    project_name: t.Optional(t.String()),
    project_id: t.Optional(t.String({ format: 'uuid' })),
    truncate: t.Optional(
      t.Boolean({
        description: 'Truncate input, output and metadata to slim payloads',
        default: false,
      }),
    ),
    strip_attachments: t.Optional(
      t.Boolean({
        description:
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
        default: false,
      }),
    ),
    filters: t.Optional(t.String()),
    sorting: t.Optional(t.String()),
    exclude: t.Optional(
      t.String({
        description: 'Enrichment fields to leave out of each thread, e.g. ["annotation_queues"]',
      }),
    ),
    search: t.Optional(t.String({ description: 'Full-text search across thread fields' })),
    from_time: t.Optional(
      t.Date({ description: 'Filter trace threads created from this time (ISO-8601 format).' }),
    ),
    to_time: t.Optional(
      t.Date({
        description:
          "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      }),
    ),
    annotation_queue_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Filter threads belonging to this annotation queue and scope feedback scores/comments to it',
      }),
    ),
  }),
  tracesExistQuery: t.Object({
    project_id: t.Optional(t.String({ format: 'uuid' })),
    project_name: t.Optional(t.String()),
    source: t.Optional(
      t.String({
        description:
          "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
      }),
    ),
    thread_only: t.Optional(
      t.Boolean({
        description:
          'When true, only considers traces that belong to a thread (thread_id is set) — used by the Threads empty state.',
        default: false,
      }),
    ),
  }),
  updateThreadParams: t.Object({ threadModelId: t.String({ format: 'uuid' }) }),
  updateThreadCommentParams: t.Object({ commentId: t.String({ format: 'uuid' }) }),
  updateTraceCommentParams: t.Object({ commentId: t.String({ format: 'uuid' }) }),
  getViewVersionsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getViewVersionsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
  }),
  createViewVersionParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getViewByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteViewParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateViewParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getViewVersionParams: t.Object({
    id: t.String({ format: 'uuid' }),
    version: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  deleteViewVersionParams: t.Object({
    id: t.String({ format: 'uuid' }),
    version: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  setViewCurrentVersionParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  datasetsRedirectQuery: t.Object({
    dataset_id: t.String({ format: 'uuid' }),
    workspace_name: t.Optional(t.String()),
    path: t.String(),
  }),
  experimentsRedirectQuery: t.Object({
    dataset_id: t.String({ format: 'uuid' }),
    experiment_id: t.String({ format: 'uuid' }),
    workspace_name: t.Optional(t.String()),
    path: t.String(),
  }),
  optimizationsRedirectQuery: t.Object({
    dataset_id: t.String({ format: 'uuid' }),
    optimization_id: t.String({ format: 'uuid' }),
    workspace_name: t.Optional(t.String()),
    path: t.String(),
  }),
  projectsRedirectQuery: t.Object({
    trace_id: t.String({ format: 'uuid' }),
    workspace_name: t.Optional(t.String()),
    path: t.String(),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
