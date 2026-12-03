import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  RequestSchema,
  AnalyticsQueryRequestSchema,
  ScopedAnalyticsQueryRequestSchema,
  DashboardSavedQuerySchema,
  UsageProjectsRequestSchema,
  AgentConfigCreateWriteSchema,
  AgentConfigEnvUpdateSchema,
  AgentConfigRemoveValuesSchema,
  AgentConfigEnvSetByNameSchema,
  AgentInsightsJobUpdateSchema,
  AgentInsightsGuidanceUpdateSchema,
  AgentInsightsReportSchema,
  AgentInsightsIssueUpdateSchema,
  AlertWriteSchema,
  BatchDeleteSchema,
  AnnotationQueueItemIdsSchema,
  AnnotationQueueWriteSchema,
  AnnotationQueueBatchWriteSchema,
  AnnotationQueueItemIdsPublicSchema,
  AnnotationQueueUpdateSchema,
  AssertionResultBatchSchema,
  CompleteMultipartUploadRequestSchema,
  StartMultipartUploadRequestSchema,
  AuthDetailsHolderSchema,
  AutomationRuleEvaluatorWriteSchema,
  AutomationRuleEvaluatorUpdateSchema,
  ChatCompletionRequestSchema,
  DashboardWriteSchema,
  DashboardWidgetQueryRequestSchema,
  DashboardUpdatePublicSchema,
  DatasetItemChangesPublicSchema,
  DatasetItemBatchUpdateSchema,
  DatasetWriteSchema,
  CommentSchema,
  FeedbackScoreSchema,
  DatasetItemBatchWriteSchema,
  DatasetItemWriteSchema,
  CreateDatasetItemsFromSpansRequestSchema,
  CreateDatasetItemsFromTracesRequestSchema,
  DatasetIdentifierSchema,
  DatasetItemsDeleteSchema,
  DatasetExpansionWriteSchema,
  DatasetIdentifierPublicSchema,
  DatasetExperimentItemStreamRequestSchema,
  DatasetItemStreamRequestSchema,
  DatasetUpdateSchema,
  DatasetVersionTagSchema,
  DatasetVersionRestorePublicSchema,
  DatasetVersionRetrieveRequestPublicSchema,
  DatasetVersionUpdatePublicSchema,
  EnvironmentWriteSchema,
  EnvironmentUpdateSchema,
  ExperimentBatchUpdateSchema,
  ExperimentUpdateSchema,
  IdsHolderSchema,
  ExperimentWriteSchema,
  ExperimentItemsBatchSchema,
  ExperimentItemsDeleteSchema,
  DeleteIdsHolderSchema,
  ExperimentExecutionRequestSchema,
  ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema,
  ExperimentItemStreamRequestSchema,
  ExperimentStreamRequestPublicSchema,
  FeedbackCreateSchema,
  FeedbackUpdateSchema,
  GuardrailModelUpdateSchema,
  GuardrailPolicyWriteSchema,
  GuardrailBatchWriteSchema,
  GuardrailsValidationRequestSchema,
  ProviderApiKeyWriteSchema,
  ProviderAuthCheckSchema,
  ProviderApiKeyUpdateSchema,
  LocalRunnerLogEntrySchema,
  BridgeCommandSubmitRequestSchema,
  CreateLocalRunnerJobRequestSchema,
  LocalRunnerHeartbeatRequestSchema,
  BridgeCommandNextRequestSchema,
  BridgeCommandResultRequestSchema,
  LocalRunnerJobResultRequestSchema,
  ManualEvaluationRequestSchema,
  OllamaInstanceBaseUrlRequestSchema,
  OptimizationWriteSchema,
  OptimizationUpdateSchema,
  ActivateRequestSchema,
  CreateSessionRequestSchema,
  ProjectWriteSchema,
  KpiCardRequestSchema,
  ProjectMetricRequestPublicSchema,
  ProjectRetrieveDetailedSchema,
  ProjectUpdateSchema,
  PromptWriteSchema,
  CreatePromptVersionDetailSchema,
  PromptVersionCommitsRequestPublicSchema,
  PromptVersionRetrieveDetailSchema,
  PromptVersionIdsRequestDetailSchema,
  PromptVersionEnvironmentUpdateSchema,
  PromptUpdatableSchema,
  PromptVersionBatchUpdateSchema,
  ReportFailureSchema,
  ReportCompleteRequestSchema,
  ReportPreferenceSchema,
  RetentionRuleWriteSchema,
  SpanBatchUpdateSchema,
  SpanUpdateSchema,
  SpanWriteSchema,
  SpanBatchWriteSchema,
  DeleteFeedbackScoreSchema,
  FeedbackScoreBatchSchema,
  SpanSearchStreamRequestPublicSchema,
  TraceBatchUpdateSchema,
  TraceUpdateSchema,
  TraceThreadBatchUpdateSchema,
  TraceThreadUpdateSchema,
  TraceThreadBatchIdentifierSchema,
  TraceWriteSchema,
  TraceBatchWriteSchema,
  DeleteThreadFeedbackScoresSchema,
  DeleteTraceThreadsSchema,
  BatchDeleteByProjectSchema,
  TraceThreadIdentifierSchema,
  FeedbackScoreBatchThreadSchema,
  TraceThreadSearchStreamRequestSchema,
  TraceSearchStreamRequestPublicSchema,
  ViewCreateSchema,
  ViewVersionCreateSchema,
  ViewCurrentVersionSchema,
  ViewUpdateSchema,
  WelcomeWizardSubmissionSchema,
  WorkspaceMetricsSummaryRequestSchema,
  WorkspaceConfigurationSchema,
  WorkspaceSpanMetricRequestSchema,
  WorkspaceTokenUsageNamesRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .post('/v1/internal/agent-insights/enrollment', sValidator('json', RequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/internal/analytics-queries/projects/:projectId',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('json', AnalyticsQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/analytics-queries',
    sValidator('json', ScopedAnalyticsQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/dashboard-saved-queries',
    sValidator('json', DashboardSavedQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/internal/dashboard-saved-queries/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/projects/:projectId/reset',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('query', z.object({ workspace_id: z.string().min(1) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/reset',
    sValidator('query', z.object({ workspace_id: z.string().min(1) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/projects/:projectId/run',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        workspace_id: z.string().min(1),
        night: z.string().exactOptional(),
        ignore_backfill: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/projects/:projectId/night',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'query',
      z.object({ workspace_id: z.string().min(1), night: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/internal/usage/projects', sValidator('json', UsageProjectsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/bi-datasets', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/bi-experiments', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/bi-spans', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/workspace-span-counts-breakdown', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/workspace-span-counts', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/bi-traces', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/workspace-trace-counts', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/agent-configs/blueprints',
    sValidator('json', AgentConfigCreateWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/agent-configs/blueprints',
    sValidator('json', AgentConfigCreateWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-configs/blueprints/projects/:project_id/masks/:mask_id',
    sValidator('param', z.object({ project_id: z.uuid(), mask_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-configs/blueprints/environments',
    sValidator('json', AgentConfigEnvUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    sValidator('param', z.object({ env_name: z.string(), project_id: z.uuid() })),
    sValidator('query', z.object({ mask_id: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    sValidator('param', z.object({ env_name: z.string(), project_id: z.uuid() })),
    sValidator('json', AgentConfigEnvSetByNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    sValidator('param', z.object({ env_name: z.string(), project_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/:blueprint_id',
    sValidator('param', z.object({ blueprint_id: z.uuid() })),
    sValidator('query', z.object({ mask_id: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/projects/:project_id/names/:name',
    sValidator('param', z.object({ name: z.string(), project_id: z.uuid() })),
    sValidator('query', z.object({ mask_id: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/history/projects/:project_id',
    sValidator('param', z.object({ project_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/:blueprint_id/deltas',
    sValidator('param', z.object({ blueprint_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/latest/projects/:project_id',
    sValidator('param', z.object({ project_id: z.uuid() })),
    sValidator('query', z.object({ mask_id: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-configs/blueprints/remove-keys',
    sValidator('json', AgentConfigRemoveValuesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-insights/jobs/:projectId',
    sValidator('param', z.object({ projectId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-insights/jobs/:projectId',
    sValidator('param', z.object({ projectId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/agent-insights/jobs/:projectId',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('json', AgentInsightsJobUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-insights/jobs/:projectId/trigger',
    sValidator('param', z.object({ projectId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/agent-insights/jobs/:projectId/guidance',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('json', AgentInsightsGuidanceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-insights/issues',
    sValidator(
      'query',
      z.object({
        project_id: z.uuid(),
        from_date: z.iso.date().exactOptional(),
        to_date: z.iso.date().exactOptional(),
        status: z.enum(['open', 'resolved', 'closed']).exactOptional(),
        severity: z.enum(['critical', 'high', 'medium', 'low']).exactOptional(),
        sorting: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-insights/issues',
    sValidator('json', AgentInsightsReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-insights/issues/:issue_id',
    sValidator('param', z.object({ issue_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        project_id: z.uuid(),
        from_date: z.iso.date().exactOptional(),
        to_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/agent-insights/issues/:issue_id',
    sValidator('param', z.object({ issue_id: z.uuid() })),
    sValidator('json', AgentInsightsIssueUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/alerts',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/alerts', sValidator('json', AlertWriteSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/alerts/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/alerts/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/private/alerts/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', AlertWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/alerts/webhooks/examples',
    sValidator(
      'query',
      z.object({ alert_type: z.enum(['general', 'slack', 'pagerduty']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/alerts/webhooks/tests', sValidator('json', AlertWriteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/analytics-queries',
    sValidator('json', ScopedAnalyticsQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/:id/items/add',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', AnnotationQueueItemIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/annotation-queues',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Filter annotation queues by name (partial match, case insensitive)',
          })
          .exactOptional(),
        filters: z.string().exactOptional(),
        sorting: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/annotation-queues', sValidator('json', AnnotationQueueWriteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/annotation-queues/batch',
    sValidator('json', AnnotationQueueBatchWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/annotation-queues/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/annotation-queues/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/annotation-queues/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', AnnotationQueueUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/annotation-queues/:queueId/locks',
    sValidator('param', z.object({ queueId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/annotation-queues/:queueId/items/:itemId/lock',
    sValidator('param', z.object({ queueId: z.uuid(), itemId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/:id/items/delete',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', AnnotationQueueItemIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/:id/items/search',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', AnnotationQueueItemIdsPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/private/assertion-results', sValidator('json', AssertionResultBatchSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/attachment/list',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(100)
          .exactOptional(),
        project_id: z.uuid(),
        entity_type: z.enum(['trace', 'span']),
        entity_id: z.uuid(),
        path: z.string().min(1),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/attachment/upload-complete',
    sValidator('json', CompleteMultipartUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/attachment/delete',
    sValidator('json', CompleteMultipartUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/attachment/download',
    sValidator(
      'query',
      z.object({
        workspace_name: z.string().exactOptional(),
        container_id: z.uuid(),
        entity_type: z.enum(['trace', 'span']),
        entity_id: z.uuid(),
        file_name: z.string().min(1),
        mime_type: z.string().min(1),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/attachment/upload-start',
    sValidator('json', StartMultipartUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/attachment/upload',
    sValidator(
      'query',
      z.object({
        file_name: z.string(),
        project_name: z
          .string()
          .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .min(0)
          .max(150)
          .meta({ description: 'If null, the default project is used' })
          .exactOptional(),
        mime_type: z.string().exactOptional(),
        entity_type: z.enum(['trace', 'span']),
        entity_id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/auth', sValidator('json', AuthDetailsHolderSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/auth/workspace', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/automations/evaluators',
    sValidator(
      'query',
      z.object({
        project_id: z.uuid().exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Filter automation rules with rule ID containing this value (partial match, like %id%)',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Filter automation rule evaluators by name (partial match, case insensitive)',
          })
          .exactOptional(),
        filters: z.string().exactOptional(),
        sorting: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/automations/evaluators',
    sValidator('json', AutomationRuleEvaluatorWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/automations/evaluators/delete',
    sValidator('query', z.object({ project_id: z.uuid().exactOptional() })),
    sValidator('json', BatchDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ project_id: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/automations/evaluators/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', AutomationRuleEvaluatorUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators/:id/logs',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1000)
          .exactOptional(),
        trace_id: z.uuid().meta({ description: 'Only the logs about this trace' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators/traces/:trace_id/scoring-statuses',
    sValidator('param', z.object({ trace_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/chat/completions', sValidator('json', ChatCompletionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/dashboards',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter dashboards by name (partial match, case insensitive)' })
          .exactOptional(),
        project_id: z.uuid().exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/dashboards', sValidator('json', DashboardWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/dashboards/:dashboardId',
    sValidator('param', z.object({ dashboardId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/dashboards/:dashboardId',
    sValidator('param', z.object({ dashboardId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/dashboards/:dashboardId',
    sValidator('param', z.object({ dashboardId: z.uuid() })),
    sValidator('json', DashboardUpdatePublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/dashboards/delete-batch', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/dashboards/:dashboardId/widgets/:widgetId/query',
    sValidator('param', z.object({ dashboardId: z.uuid(), widgetId: z.string() })),
    sValidator('json', DashboardWidgetQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/items/changes',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ override: z.stringbool().default(false).exactOptional() })),
    sValidator('json', DatasetItemChangesPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/datasets/items/batch',
    sValidator('json', DatasetItemBatchUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        with_experiments_only: z.stringbool().exactOptional(),
        with_optimizations_only: z.stringbool().exactOptional(),
        prompt_id: z.uuid().exactOptional(),
        project_id: z.uuid().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter datasets by name (partial match, case insensitive)' })
          .exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/datasets', sValidator('json', DatasetWriteSchema), (c) => { throw new Error('Not implemented') })
  .put('/v1/private/datasets/items', sValidator('json', DatasetItemBatchWriteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/datasets/items/from-csv',
    sValidator('form', z.object({ file: z.object({}), dataset_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/from-json',
    sValidator(
      'form',
      z.object({ file: z.object({}), dataset_id: z.uuid(), format: z.enum(['json', 'jsonl']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:dataset_id/items/from-spans',
    sValidator('param', z.object({ dataset_id: z.uuid() })),
    sValidator('json', CreateDatasetItemsFromSpansRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:dataset_id/items/from-traces',
    sValidator('param', z.object({ dataset_id: z.uuid() })),
    sValidator('json', CreateDatasetItemsFromTracesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/datasets/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/private/datasets/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', DatasetUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/private/datasets/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/datasets/delete', sValidator('json', DatasetIdentifierSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/datasets/items/delete',
    sValidator('json', DatasetItemsDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/datasets/delete-batch', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/datasets/export-jobs/:jobId/download',
    sValidator('param', z.object({ jobId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/expansions',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', DatasetExpansionWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .meta({
            description:
              'Page size. At most 100 when experiment_ids is omitted, since each item then carries a result per experiment',
          })
          .exactOptional(),
        experiment_ids: z
          .string()
          .meta({
            description:
              'JSON array of experiment IDs. Omit to include every regular experiment on the dataset (optimizer trial, mini-batch and mutation experiments are excluded); item filters are then evaluated against the newest version of each item that those experiments reference',
          })
          .exactOptional(),
        dataset_versions: z
          .string()
          .meta({
            description:
              "JSON array of dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Requires experiment_ids to be omitted. Returns 404 if any version does not exist",
          })
          .exactOptional(),
        filters: z.string().exactOptional(),
        sorting: z.string().exactOptional(),
        search: z.string().exactOptional(),
        truncate: z
          .stringbool()
          .meta({ description: 'Truncate image included in either input, output or metadata' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/retrieve',
    sValidator('json', DatasetIdentifierPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items/stats',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({ experiment_ids: z.string(), filters: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/export-jobs/:jobId',
    sValidator('param', z.object({ jobId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/datasets/export-jobs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/datasets/items/:itemId',
    sValidator('param', z.object({ itemId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/datasets/items/:itemId',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator('json', DatasetItemWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        version: z
          .string()
          .meta({ description: 'Version hash or tag to fetch specific dataset version' })
          .exactOptional(),
        filters: z.string().exactOptional(),
        truncate: z
          .stringbool()
          .meta({ description: 'Truncate image included in either input, output or metadata' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items/output/columns',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ experiment_ids: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/datasets/export-jobs/:jobId/mark-viewed',
    sValidator('param', z.object({ jobId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/export',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/experiments/items/stream',
    sValidator('json', DatasetExperimentItemStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/stream',
    sValidator('json', DatasetItemStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/versions/diff',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/versions/hash/:versionHash/tags',
    sValidator('param', z.object({ versionHash: z.string(), id: z.uuid() })),
    sValidator('json', DatasetVersionTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/datasets/:id/versions/:versionHash/tags/:tag',
    sValidator('param', z.object({ versionHash: z.string(), tag: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/versions/hash/:versionHash',
    sValidator('param', z.object({ versionHash: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/datasets/:id/versions/hash/:versionHash',
    sValidator('param', z.object({ versionHash: z.string(), id: z.uuid() })),
    sValidator('json', DatasetVersionUpdatePublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/versions',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/versions/restore',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', DatasetVersionRestorePublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/versions/retrieve',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', DatasetVersionRetrieveRequestPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/environments', (c) => { throw new Error('Not implemented') })
  .post('/v1/private/environments', sValidator('json', EnvironmentWriteSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/environments/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/environments/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/private/environments/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', EnvironmentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/experiments/batch',
    sValidator('json', ExperimentBatchUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/private/experiments/cancel', sValidator('json', IdsHolderSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/experiments',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        datasetId: z.uuid().exactOptional(),
        optimization_id: z.uuid().exactOptional(),
        types: z.string().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter experiments by name (partial match, case insensitive)' })
          .exactOptional(),
        dataset_deleted: z.stringbool().exactOptional(),
        prompt_id: z.uuid().exactOptional(),
        project_id: z.uuid().exactOptional(),
        project_deleted: z.stringbool().exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        experiment_ids: z
          .string()
          .meta({ description: 'Filter experiments by a list of experiment IDs' })
          .exactOptional(),
        force_sorting: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/experiments', sValidator('json', ExperimentWriteSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/experiments/items', sValidator('json', ExperimentItemsBatchSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/experiments/items/delete',
    sValidator('json', ExperimentItemsDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/experiments/delete', sValidator('json', DeleteIdsHolderSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/experiments/execute',
    sValidator('json', ExperimentExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/experiments/items/bulk',
    sValidator('json', ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/feedback-scores/names',
    sValidator(
      'query',
      z.object({
        experiment_ids: z.string().exactOptional(),
        project_id: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/groups',
    sValidator(
      'query',
      z.object({
        groups: z.string().exactOptional(),
        types: z.string().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter experiments by name (partial match, case insensitive)' })
          .exactOptional(),
        project_id: z.uuid().exactOptional(),
        project_deleted: z.stringbool().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/groups/aggregations',
    sValidator(
      'query',
      z.object({
        groups: z.string().exactOptional(),
        types: z.string().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter experiments by name (partial match, case insensitive)' })
          .exactOptional(),
        project_id: z.uuid().exactOptional(),
        project_deleted: z
          .stringbool()
          .meta({ description: 'Filter experiments by deleted projects' })
          .exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/experiments/finish', sValidator('json', DeleteIdsHolderSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/experiments/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/private/experiments/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', ExperimentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/items/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/items/stream',
    sValidator('json', ExperimentItemStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/stream',
    sValidator('json', ExperimentStreamRequestPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/feedback-definitions',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Filter feedback definitions by name (partial match, case insensitive)',
          })
          .exactOptional(),
        type: z.enum(['numerical', 'categorical', 'boolean']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/feedback-definitions', sValidator('json', FeedbackCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/feedback-definitions/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/feedback-definitions/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', FeedbackUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/feedback-definitions/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/feedback-definitions/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/guardrails/models/:id/runs/:runId/cancel',
    sValidator('param', z.object({ id: z.uuid(), runId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter models by name (partial match, case insensitive)' })
          .exactOptional(),
        usable_only: z
          .stringbool()
          .default(false)
          .meta({ description: 'Only the models with a serving run, the ones a rule can use' })
          .exactOptional(),
        latest_run_status: z
          .enum(['queued', 'running', 'completed', 'failed', 'cancelled'])
          .meta({ description: "Filter models by their latest run's status" })
          .exactOptional(),
        sorting: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/models',
    sValidator(
      'form',
      z.object({
        name: z.string().min(0).max(255),
        description: z.string().min(0).max(1000),
        file: z
          .object({})
          .meta({
            description:
              'JSON Lines in UTF-8, one {"text": "...", "label": "yes" | "no"} object per line, yes meaning the text violates. The deployment sets the limits; by default 20 to 50,000 rows, at least 5 per label, up to 12,000 characters each, 50 MB',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/guardrails/models/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/guardrails/models/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', GuardrailModelUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models/:id/runs',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/models/:id/runs',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'form',
      z.object({
        file: z
          .object({})
          .meta({
            description:
              'JSON Lines in UTF-8, one {"text": "...", "label": "yes" | "no"} object per line, yes meaning the text violates. The deployment sets the limits; by default 20 to 50,000 rows, at least 5 per label, up to 12,000 characters each, 50 MB',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models/:id/runs/:runId',
    sValidator('param', z.object({ id: z.uuid(), runId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/policies',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter policies by name (partial match, case insensitive)' })
          .exactOptional(),
        names: z
          .string()
          .meta({
            description: 'Filter policies by exact names, ignoring case, as a JSON array of names',
          })
          .exactOptional(),
        execution_scope: z
          .enum(['on_request', 'global'])
          .meta({ description: 'Filter policies by execution scope' })
          .exactOptional(),
        sorting: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/policies',
    sValidator('json', GuardrailPolicyWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/policies/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/guardrails/policies/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', GuardrailPolicyWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/guardrails/policies/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/guardrails', sValidator('json', GuardrailBatchWriteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/guardrails/validations',
    sValidator('json', GuardrailsValidationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/insights-views',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter insights views by name (partial match, case insensitive)' })
          .exactOptional(),
        project_id: z.uuid().exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/insights-views', sValidator('json', DashboardWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/insights-views/:insightsViewId',
    sValidator('param', z.object({ insightsViewId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/insights-views/:insightsViewId',
    sValidator('param', z.object({ insightsViewId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/insights-views/:insightsViewId',
    sValidator('param', z.object({ insightsViewId: z.uuid() })),
    sValidator('json', DashboardUpdatePublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/insights-views/delete-batch', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/insights-views/:insightsViewId/widgets/:widgetId/query',
    sValidator('param', z.object({ insightsViewId: z.uuid(), widgetId: z.string() })),
    sValidator('json', DashboardWidgetQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/llm/models', (c) => { throw new Error('Not implemented') })
  .get('/v1/private/llm/models/profiles', (c) => { throw new Error('Not implemented') })
  .post('/v1/private/llm-provider-key/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/llm-provider-key', (c) => { throw new Error('Not implemented') })
  .post('/v1/private/llm-provider-key', sValidator('json', ProviderApiKeyWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/llm-provider-key/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/llm-provider-key/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', ProviderApiKeyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/llm-provider-key/openrouter/region', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/llm-provider-key/auth-config/test',
    sValidator('json', ProviderAuthCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/jobs/:jobId/logs',
    sValidator('param', z.object({ jobId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/logs',
    sValidator('param', z.object({ jobId: z.uuid() })),
    sValidator('json', z.array(LocalRunnerLogEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/cancel',
    sValidator('param', z.object({ jobId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands',
    sValidator('param', z.object({ runnerId: z.uuid() })),
    sValidator('json', BridgeCommandSubmitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs',
    sValidator('json', CreateLocalRunnerJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/:runnerId',
    sValidator('param', z.object({ runnerId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/local-runners/:runnerId',
    sValidator('param', z.object({ runnerId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/:runnerId/bridge/commands/:commandId',
    sValidator('param', z.object({ runnerId: z.uuid(), commandId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        wait: z.stringbool().default(false).exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/jobs/:jobId',
    sValidator('param', z.object({ jobId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/heartbeats',
    sValidator('param', z.object({ runnerId: z.uuid() })),
    sValidator('json', LocalRunnerHeartbeatRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/:runnerId/jobs',
    sValidator('param', z.object({ runnerId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        project_id: z.uuid().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners',
    sValidator(
      'query',
      z.object({
        project_id: z.uuid(),
        status: z.enum(['pairing', 'connected', 'disconnected']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands/next',
    sValidator('param', z.object({ runnerId: z.uuid() })),
    sValidator('json', BridgeCommandNextRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/jobs/next',
    sValidator('param', z.object({ runnerId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/local-runners/:runnerId/checklist',
    sValidator('param', z.object({ runnerId: z.uuid() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/local-runners/:runnerId/agents',
    sValidator('param', z.object({ runnerId: z.uuid() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands/:commandId/results',
    sValidator('param', z.object({ runnerId: z.uuid(), commandId: z.uuid() })),
    sValidator('json', BridgeCommandResultRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/results',
    sValidator('param', z.object({ jobId: z.uuid() })),
    sValidator('json', LocalRunnerJobResultRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/manual-evaluation/spans',
    sValidator('json', ManualEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/manual-evaluation/threads',
    sValidator('json', ManualEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/manual-evaluation/traces',
    sValidator('json', ManualEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/ollama/models',
    sValidator('json', OllamaInstanceBaseUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/ollama/test-connection',
    sValidator('json', OllamaInstanceBaseUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/ollie/state', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/private/ollie/state',
    sValidator(
      'header',
      z.object({ 'content-length': z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/private/ollie/state', (c) => { throw new Error('Not implemented') })
  .post('/v1/private/otel/v1/traces', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/optimizations',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        dataset_id: z.uuid().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter optimizations by name (partial match, case insensitive)' })
          .exactOptional(),
        dataset_name: z
          .string()
          .meta({ description: 'Filter optimizations by dataset name (partial match)' })
          .exactOptional(),
        dataset_deleted: z.stringbool().exactOptional(),
        project_id: z.uuid().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/private/optimizations', sValidator('json', OptimizationWriteSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/optimizations', sValidator('json', OptimizationWriteSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/optimizations/delete', sValidator('json', DeleteIdsHolderSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/optimizations/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/private/optimizations/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', OptimizationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/optimizations/studio/:id/logs',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/pairing/sessions/:sessionId/activate',
    sValidator('param', z.object({ sessionId: z.uuid() })),
    sValidator('json', ActivateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/pairing/sessions', sValidator('json', CreateSessionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/projects/:projectId/alerts',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/dashboards',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter dashboards by name (partial match, case insensitive)' })
          .exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/datasets',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        with_experiments_only: z.stringbool().exactOptional(),
        with_optimizations_only: z.stringbool().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter datasets by name (partial match, case insensitive)' })
          .exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/experiments',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        datasetId: z.uuid().exactOptional(),
        optimization_id: z.uuid().exactOptional(),
        types: z.string().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter experiments by name (partial match, case insensitive)' })
          .exactOptional(),
        dataset_deleted: z.stringbool().exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        experiment_ids: z
          .string()
          .meta({ description: 'Filter experiments by a list of experiment IDs' })
          .exactOptional(),
        force_sorting: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/optimizations',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        dataset_id: z.uuid().exactOptional(),
        dataset_name: z.string().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter optimizations by name (partial match, case insensitive)' })
          .exactOptional(),
        dataset_deleted: z.stringbool().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/prompts',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter prompts by name (partial match, case insensitive)' })
          .exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter projects by name (partial match, case insensitive)' })
          .exactOptional(),
        sorting: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/projects', sValidator('json', ProjectWriteSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/projects/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/v1/private/projects/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/private/projects/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', ProjectUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/projects/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/projects/feedback-scores/names',
    sValidator('query', z.object({ project_ids: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:id/token-usage/names',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:id/kpi-cards',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', KpiCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:id/metrics',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', ProjectMetricRequestPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/stats',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter projects by name (partial match, case insensitive)' })
          .exactOptional(),
        filters: z.string().exactOptional(),
        from_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'When set, scope the project metrics from this time (ISO-8601 format); omitted keeps the all-time aggregates',
          })
          .exactOptional(),
        to_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Scope the project metrics up to this time (ISO-8601 format). Must be after 'from_time'.",
          })
          .exactOptional(),
        sorting: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/retrieve',
    sValidator('json', ProjectRetrieveDetailedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter prompts by name (partial match, case insensitive)' })
          .exactOptional(),
        project_id: z.uuid().exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/prompts', sValidator('json', PromptWriteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/prompts/versions',
    sValidator('json', CreatePromptVersionDetailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/prompts/versions',
    sValidator('json', PromptVersionBatchUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        mask_id: z.uuid().exactOptional(),
        environment: z
          .string()
          .regex(/^[A-Za-z0-9_-]+$/)
          .min(0)
          .max(150)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/prompts/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', PromptUpdatableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/private/prompts/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/prompts/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/prompts/by-commit/:commit',
    sValidator('param', z.object({ commit: z.string().regex(/^[a-zA-Z0-9]{8}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/versions/:versionId',
    sValidator('param', z.object({ versionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/:promptId/versions/by-number/:versionNumber',
    sValidator(
      'param',
      z.object({ promptId: z.uuid(), versionNumber: z.string().regex(/v\d+/).min(0).max(10) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/:id/versions',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/retrieve-by-commits',
    sValidator('json', PromptVersionCommitsRequestPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/:promptId/versions/:versionId/restore',
    sValidator('param', z.object({ promptId: z.uuid(), versionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/versions/retrieve',
    sValidator('json', PromptVersionRetrieveDetailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/versions/retrieve-by-ids',
    sValidator('json', PromptVersionIdsRequestDetailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/prompts/versions/:versionId/environments',
    sValidator('param', z.object({ versionId: z.uuid() })),
    sValidator('json', PromptVersionEnvironmentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/activities',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/report-failures',
    sValidator(
      'query',
      z.object({
        type: z.literal('agent_insights'),
        project_id: z.uuid(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/report-failures', sValidator('json', ReportFailureSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/projects/:projectId/reports/:reportId/complete',
    sValidator('param', z.object({ projectId: z.uuid(), reportId: z.uuid() })),
    sValidator('json', ReportCompleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:projectId/reports/generate',
    sValidator('param', z.object({ projectId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/reports/preferences',
    sValidator('param', z.object({ projectId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/projects/:projectId/reports/preferences',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('json', ReportPreferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/reports',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/retention/rules',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        include_inactive: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/retention/rules', sValidator('json', RetentionRuleWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/retention/rules/:ruleId',
    sValidator('param', z.object({ ruleId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/retention/rules/:ruleId',
    sValidator('param', z.object({ ruleId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/toggles', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/spans/:id/comments',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/spans/:id/feedback-scores',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', FeedbackScoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/spans/batch', sValidator('json', SpanBatchWriteSchema), (c) => { throw new Error('Not implemented') })
  .patch('/v1/private/spans/batch', sValidator('json', SpanBatchUpdateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/spans',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        project_name: z.string().exactOptional(),
        project_id: z.uuid().exactOptional(),
        trace_id: z.uuid().exactOptional(),
        type: z.enum(['general', 'tool', 'llm', 'guardrail']).exactOptional(),
        filters: z.string().exactOptional(),
        truncate: z
          .stringbool()
          .default(false)
          .meta({ description: 'Truncate input, output and metadata to slim payloads' })
          .exactOptional(),
        strip_attachments: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
          })
          .exactOptional(),
        sorting: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        search: z
          .string()
          .meta({ description: 'Full-text search across span fields' })
          .exactOptional(),
        from_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Filter spans created from this time (ISO-8601 format).' })
          .exactOptional(),
        to_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/spans', sValidator('json', SpanWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/spans/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        strip_attachments: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/private/spans/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/private/spans/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', SpanUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/spans/comments/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/spans/:id/feedback-scores/delete',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', DeleteFeedbackScoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/feedback-scores/names',
    sValidator(
      'query',
      z.object({
        project_id: z.uuid().exactOptional(),
        type: z.enum(['general', 'tool', 'llm', 'guardrail']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/:spanId/comments/:commentId',
    sValidator('param', z.object({ commentId: z.uuid(), spanId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/stats',
    sValidator(
      'query',
      z.object({
        project_id: z.uuid().exactOptional(),
        project_name: z.string().exactOptional(),
        trace_id: z.uuid().exactOptional(),
        type: z.enum(['general', 'tool', 'llm', 'guardrail']).exactOptional(),
        filters: z.string().exactOptional(),
        search: z
          .string()
          .meta({ description: 'Full-text search across span fields' })
          .exactOptional(),
        from_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Filter spans created from this time (ISO-8601 format).' })
          .exactOptional(),
        to_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/private/spans/feedback-scores', sValidator('json', FeedbackScoreBatchSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/spans/search',
    sValidator('json', SpanSearchStreamRequestPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/exists',
    sValidator(
      'query',
      z.object({
        project_id: z.uuid().exactOptional(),
        project_name: z.string().exactOptional(),
        source: z
          .string()
          .meta({
            description:
              "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/spans/comments/:commentId',
    sValidator('param', z.object({ commentId: z.uuid() })),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/topics', sValidator('query', z.object({ project_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/traces/threads/:id/comments',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/:id/comments',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/:id/feedback-scores',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', FeedbackScoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/traces/batch', sValidator('json', TraceBatchWriteSchema), (c) => { throw new Error('Not implemented') })
  .patch('/v1/private/traces/batch', sValidator('json', TraceBatchUpdateSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/private/traces/threads/batch',
    sValidator('json', TraceThreadBatchUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/threads/close',
    sValidator('json', TraceThreadBatchIdentifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        project_name: z.string().exactOptional(),
        project_id: z.uuid().exactOptional(),
        filters: z.string().exactOptional(),
        truncate: z
          .stringbool()
          .default(false)
          .meta({ description: 'Truncate input, output and metadata to slim payloads' })
          .exactOptional(),
        strip_attachments: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
          })
          .exactOptional(),
        sorting: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        search: z
          .string()
          .meta({ description: 'Full-text search across trace fields' })
          .exactOptional(),
        from_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Filter traces created from this time (ISO-8601 format).' })
          .exactOptional(),
        to_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          })
          .exactOptional(),
        annotation_queue_id: z
          .uuid()
          .meta({
            description:
              'Filter traces belonging to this annotation queue and scope feedback scores/comments to it',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/traces', sValidator('json', TraceWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/traces/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        strip_attachments: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/private/traces/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/private/traces/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', TraceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/comments/delete',
    sValidator('json', BatchDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/feedback-scores/delete',
    sValidator('json', DeleteThreadFeedbackScoresSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/traces/comments/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/traces/:id/feedback-scores/delete',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', DeleteFeedbackScoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/delete',
    sValidator('json', DeleteTraceThreadsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/traces/delete', sValidator('json', BatchDeleteByProjectSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/traces/feedback-scores/names',
    sValidator('query', z.object({ project_id: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads/feedback-scores/names',
    sValidator('query', z.object({ project_id: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/stats',
    sValidator(
      'query',
      z.object({
        project_id: z.uuid().exactOptional(),
        project_name: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        search: z
          .string()
          .meta({ description: 'Full-text search across trace fields' })
          .exactOptional(),
        from_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Filter traces created from this time (ISO-8601 format).' })
          .exactOptional(),
        to_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          })
          .exactOptional(),
        annotation_queue_id: z
          .uuid()
          .meta({
            description:
              'Compute stats over the traces belonging to this annotation queue and scope feedback scores to it',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads/:threadId/comments/:commentId',
    sValidator('param', z.object({ commentId: z.uuid(), threadId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads/stats',
    sValidator(
      'query',
      z.object({
        project_id: z.uuid().exactOptional(),
        project_name: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        search: z
          .string()
          .meta({ description: 'Full-text search across thread fields' })
          .exactOptional(),
        from_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Filter trace threads created from this time (ISO-8601 format).' })
          .exactOptional(),
        to_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/:traceId/comments/:commentId',
    sValidator('param', z.object({ commentId: z.uuid(), traceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/retrieve',
    sValidator('json', TraceThreadIdentifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(10)
          .exactOptional(),
        project_name: z.string().exactOptional(),
        project_id: z.uuid().exactOptional(),
        truncate: z
          .stringbool()
          .default(false)
          .meta({ description: 'Truncate input, output and metadata to slim payloads' })
          .exactOptional(),
        strip_attachments: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
          })
          .exactOptional(),
        filters: z.string().exactOptional(),
        sorting: z.string().exactOptional(),
        exclude: z
          .string()
          .meta({
            description:
              'Enrichment fields to leave out of each thread, e.g. ["annotation_queues"]',
          })
          .exactOptional(),
        search: z
          .string()
          .meta({ description: 'Full-text search across thread fields' })
          .exactOptional(),
        from_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Filter trace threads created from this time (ISO-8601 format).' })
          .exactOptional(),
        to_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          })
          .exactOptional(),
        annotation_queue_id: z
          .uuid()
          .meta({
            description:
              'Filter threads belonging to this annotation queue and scope feedback scores/comments to it',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/threads/open',
    sValidator('json', TraceThreadIdentifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/threads/feedback-scores',
    sValidator('json', FeedbackScoreBatchThreadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/feedback-scores',
    sValidator('json', FeedbackScoreBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/search',
    sValidator('json', TraceThreadSearchStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/search',
    sValidator('json', TraceSearchStreamRequestPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/exists',
    sValidator(
      'query',
      z.object({
        project_id: z.uuid().exactOptional(),
        project_name: z.string().exactOptional(),
        source: z
          .string()
          .meta({
            description:
              "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
          })
          .exactOptional(),
        thread_only: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When true, only considers traces that belong to a thread (thread_id is set) — used by the Threads empty state.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/threads/:threadModelId',
    sValidator('param', z.object({ threadModelId: z.uuid() })),
    sValidator('json', TraceThreadUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/threads/comments/:commentId',
    sValidator('param', z.object({ commentId: z.uuid() })),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/comments/:commentId',
    sValidator('param', z.object({ commentId: z.uuid() })),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/views', sValidator('json', ViewCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/views/:id/versions',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/views/:id/versions',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', ViewVersionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/views/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/v1/private/views/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/private/views/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', ViewUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/views/:id/versions/:version',
    sValidator(
      'param',
      z.object({
        id: z.uuid(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/views/:id/versions/:version',
    sValidator(
      'param',
      z.object({
        id: z.uuid(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/views/:id/current',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', ViewCurrentVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/welcome-wizard', (c) => { throw new Error('Not implemented') })
  .post('/v1/private/welcome-wizard', sValidator('json', WelcomeWizardSubmissionSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/workspace-permissions', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/workspaces/costs/summaries',
    sValidator('json', WorkspaceMetricsSummaryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/workspaces/configurations', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/private/workspaces/configurations',
    sValidator('json', WorkspaceConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/private/workspaces/configurations', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/workspaces/costs',
    sValidator('json', WorkspaceMetricsSummaryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/metrics',
    sValidator('json', WorkspaceMetricsSummaryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/metrics/spans',
    sValidator('json', WorkspaceSpanMetricRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/token-usage/names',
    sValidator('json', WorkspaceTokenUsageNamesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/metrics/summaries',
    sValidator('json', WorkspaceMetricsSummaryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/datasets',
    sValidator(
      'query',
      z.object({
        dataset_id: z.uuid(),
        workspace_name: z.string().exactOptional(),
        path: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/experiments',
    sValidator(
      'query',
      z.object({
        dataset_id: z.uuid(),
        experiment_id: z.uuid(),
        workspace_name: z.string().exactOptional(),
        path: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/optimizations',
    sValidator(
      'query',
      z.object({
        dataset_id: z.uuid(),
        optimization_id: z.uuid(),
        workspace_name: z.string().exactOptional(),
        path: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/projects',
    sValidator(
      'query',
      z.object({
        trace_id: z.uuid(),
        workspace_name: z.string().exactOptional(),
        path: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
