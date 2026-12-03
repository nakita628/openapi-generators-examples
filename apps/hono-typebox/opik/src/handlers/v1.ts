import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/v1/internal/agent-insights/enrollment', tbValidator('json', RequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/internal/analytics-queries/projects/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AnalyticsQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/analytics-queries',
    tbValidator('json', ScopedAnalyticsQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/dashboard-saved-queries',
    tbValidator('json', DashboardSavedQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/internal/dashboard-saved-queries/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/projects/:projectId/reset',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ workspace_id: Type.String({ minLength: 1 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/reset',
    tbValidator('query', Type.Object({ workspace_id: Type.String({ minLength: 1 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/projects/:projectId/run',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        workspace_id: Type.String({ minLength: 1 }),
        night: Type.Optional(Type.String()),
        ignore_backfill: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/projects/:projectId/night',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        workspace_id: Type.String({ minLength: 1 }),
        night: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/internal/usage/projects', tbValidator('json', UsageProjectsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/bi-datasets', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/bi-experiments', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/bi-spans', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/workspace-span-counts-breakdown', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/workspace-span-counts', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/bi-traces', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/workspace-trace-counts', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/agent-configs/blueprints',
    tbValidator('json', AgentConfigCreateWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/agent-configs/blueprints',
    tbValidator('json', AgentConfigCreateWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-configs/blueprints/projects/:project_id/masks/:mask_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ format: 'uuid' }),
        mask_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-configs/blueprints/environments',
    tbValidator('json', AgentConfigEnvUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    tbValidator(
      'param',
      Type.Object({ env_name: Type.String(), project_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('query', Type.Object({ mask_id: Type.Optional(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    tbValidator(
      'param',
      Type.Object({ env_name: Type.String(), project_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', AgentConfigEnvSetByNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    tbValidator(
      'param',
      Type.Object({ env_name: Type.String(), project_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/:blueprint_id',
    tbValidator('param', Type.Object({ blueprint_id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ mask_id: Type.Optional(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/projects/:project_id/names/:name',
    tbValidator(
      'param',
      Type.Object({ name: Type.String(), project_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('query', Type.Object({ mask_id: Type.Optional(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/history/projects/:project_id',
    tbValidator('param', Type.Object({ project_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/:blueprint_id/deltas',
    tbValidator('param', Type.Object({ blueprint_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/latest/projects/:project_id',
    tbValidator('param', Type.Object({ project_id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ mask_id: Type.Optional(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-configs/blueprints/remove-keys',
    tbValidator('json', AgentConfigRemoveValuesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-insights/jobs/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-insights/jobs/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/agent-insights/jobs/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AgentInsightsJobUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-insights/jobs/:projectId/trigger',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/agent-insights/jobs/:projectId/guidance',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AgentInsightsGuidanceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-insights/issues',
    tbValidator(
      'query',
      Type.Object({
        project_id: Type.String({ format: 'uuid' }),
        from_date: Type.Optional(Type.String({ format: 'date' })),
        to_date: Type.Optional(Type.String({ format: 'date' })),
        status: Type.Optional(
          Type.Union([Type.Literal('open'), Type.Literal('resolved'), Type.Literal('closed')]),
        ),
        severity: Type.Optional(
          Type.Union([
            Type.Literal('critical'),
            Type.Literal('high'),
            Type.Literal('medium'),
            Type.Literal('low'),
          ]),
        ),
        sorting: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-insights/issues',
    tbValidator('json', AgentInsightsReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-insights/issues/:issue_id',
    tbValidator('param', Type.Object({ issue_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        project_id: Type.String({ format: 'uuid' }),
        from_date: Type.Optional(Type.String({ format: 'date' })),
        to_date: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/agent-insights/issues/:issue_id',
    tbValidator('param', Type.Object({ issue_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AgentInsightsIssueUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/alerts',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sorting: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/alerts', tbValidator('json', AlertWriteSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/alerts/delete', tbValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/alerts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/alerts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AlertWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/alerts/webhooks/examples',
    tbValidator(
      'query',
      Type.Object({
        alert_type: Type.Optional(
          Type.Union([Type.Literal('general'), Type.Literal('slack'), Type.Literal('pagerduty')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/alerts/webhooks/tests', tbValidator('json', AlertWriteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/analytics-queries',
    tbValidator('json', ScopedAnalyticsQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/:id/items/add',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AnnotationQueueItemIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/annotation-queues',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.String({
            description: 'Filter annotation queues by name (partial match, case insensitive)',
          }),
        ),
        filters: Type.Optional(Type.String()),
        sorting: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/annotation-queues', tbValidator('json', AnnotationQueueWriteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/annotation-queues/batch',
    tbValidator('json', AnnotationQueueBatchWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/annotation-queues/delete', tbValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/annotation-queues/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/annotation-queues/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AnnotationQueueUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/annotation-queues/:queueId/locks',
    tbValidator('param', Type.Object({ queueId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/annotation-queues/:queueId/items/:itemId/lock',
    tbValidator(
      'param',
      Type.Object({
        queueId: Type.String({ format: 'uuid' }),
        itemId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/:id/items/delete',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AnnotationQueueItemIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/:id/items/search',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AnnotationQueueItemIdsPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/private/assertion-results', tbValidator('json', AssertionResultBatchSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/attachment/list',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        project_id: Type.String({ format: 'uuid' }),
        entity_type: Type.Union([Type.Literal('trace'), Type.Literal('span')]),
        entity_id: Type.String({ format: 'uuid' }),
        path: Type.String({ minLength: 1 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/attachment/upload-complete',
    tbValidator('json', CompleteMultipartUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/attachment/delete',
    tbValidator('json', CompleteMultipartUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/attachment/download',
    tbValidator(
      'query',
      Type.Object({
        workspace_name: Type.Optional(Type.String()),
        container_id: Type.String({ format: 'uuid' }),
        entity_type: Type.Union([Type.Literal('trace'), Type.Literal('span')]),
        entity_id: Type.String({ format: 'uuid' }),
        file_name: Type.String({ minLength: 1 }),
        mime_type: Type.String({ minLength: 1 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/attachment/upload-start',
    tbValidator('json', StartMultipartUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/attachment/upload',
    tbValidator(
      'query',
      Type.Object({
        file_name: Type.String(),
        project_name: Type.Optional(
          Type.String({
            pattern: '(?s)^\\s*(\\S.*\\S|\\S)\\s*$',
            minLength: 0,
            maxLength: 150,
            description: 'If null, the default project is used',
          }),
        ),
        mime_type: Type.Optional(Type.String()),
        entity_type: Type.Union([Type.Literal('trace'), Type.Literal('span')]),
        entity_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/auth', tbValidator('json', AuthDetailsHolderSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/auth/workspace', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/automations/evaluators',
    tbValidator(
      'query',
      Type.Object({
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        id: Type.Optional(
          Type.String({
            description:
              'Filter automation rules with rule ID containing this value (partial match, like %id%)',
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'Filter automation rule evaluators by name (partial match, case insensitive)',
          }),
        ),
        filters: Type.Optional(Type.String()),
        sorting: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/automations/evaluators',
    tbValidator('json', AutomationRuleEvaluatorWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/automations/evaluators/delete',
    tbValidator(
      'query',
      Type.Object({ project_id: Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator('json', BatchDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({ project_id: Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/automations/evaluators/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AutomationRuleEvaluatorUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators/:id/logs',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        trace_id: Type.Optional(
          Type.String({ format: 'uuid', description: 'Only the logs about this trace' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators/traces/:trace_id/scoring-statuses',
    tbValidator('param', Type.Object({ trace_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/chat/completions', tbValidator('json', ChatCompletionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/dashboards',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.String({
            description: 'Filter dashboards by name (partial match, case insensitive)',
          }),
        ),
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        sorting: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/dashboards', tbValidator('json', DashboardWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/dashboards/:dashboardId',
    tbValidator('param', Type.Object({ dashboardId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/dashboards/:dashboardId',
    tbValidator('param', Type.Object({ dashboardId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/dashboards/:dashboardId',
    tbValidator('param', Type.Object({ dashboardId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DashboardUpdatePublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/dashboards/delete-batch', tbValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/dashboards/:dashboardId/widgets/:widgetId/query',
    tbValidator(
      'param',
      Type.Object({ dashboardId: Type.String({ format: 'uuid' }), widgetId: Type.String() }),
    ),
    tbValidator('json', DashboardWidgetQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/items/changes',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        override: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', DatasetItemChangesPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/datasets/items/batch',
    tbValidator('json', DatasetItemBatchUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        with_experiments_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        with_optimizations_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        prompt_id: Type.Optional(Type.String({ format: 'uuid' })),
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        name: Type.Optional(
          Type.String({ description: 'Filter datasets by name (partial match, case insensitive)' }),
        ),
        sorting: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/datasets', tbValidator('json', DatasetWriteSchema), (c) => { throw new Error('Not implemented') })
  .put('/v1/private/datasets/items', tbValidator('json', DatasetItemBatchWriteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/datasets/items/from-csv',
    tbValidator(
      'form',
      Type.Object({ file: Type.Object({}), dataset_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/from-json',
    tbValidator(
      'form',
      Type.Object({
        file: Type.Object({}),
        dataset_id: Type.String({ format: 'uuid' }),
        format: Type.Union([Type.Literal('json'), Type.Literal('jsonl')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:dataset_id/items/from-spans',
    tbValidator('param', Type.Object({ dataset_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateDatasetItemsFromSpansRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:dataset_id/items/from-traces',
    tbValidator('param', Type.Object({ dataset_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateDatasetItemsFromTracesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/datasets/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DatasetUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/datasets/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/datasets/delete', tbValidator('json', DatasetIdentifierSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/datasets/items/delete',
    tbValidator('json', DatasetItemsDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/datasets/delete-batch', tbValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/datasets/export-jobs/:jobId/download',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/expansions',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DatasetExpansionWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        experiment_ids: Type.Optional(
          Type.String({
            description:
              'JSON array of experiment IDs. Omit to include every regular experiment on the dataset (optimizer trial, mini-batch and mutation experiments are excluded); item filters are then evaluated against the newest version of each item that those experiments reference',
          }),
        ),
        dataset_versions: Type.Optional(
          Type.String({
            description:
              "JSON array of dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Requires experiment_ids to be omitted. Returns 404 if any version does not exist",
          }),
        ),
        filters: Type.Optional(Type.String()),
        sorting: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        truncate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/retrieve',
    tbValidator('json', DatasetIdentifierPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items/stats',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({ experiment_ids: Type.String(), filters: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/export-jobs/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/datasets/export-jobs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/datasets/items/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/datasets/items/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DatasetItemWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        version: Type.Optional(
          Type.String({ description: 'Version hash or tag to fetch specific dataset version' }),
        ),
        filters: Type.Optional(Type.String()),
        truncate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items/output/columns',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ experiment_ids: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/datasets/export-jobs/:jobId/mark-viewed',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/export',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/experiments/items/stream',
    tbValidator('json', DatasetExperimentItemStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/stream',
    tbValidator('json', DatasetItemStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/versions/diff',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/versions/hash/:versionHash/tags',
    tbValidator(
      'param',
      Type.Object({ versionHash: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', DatasetVersionTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/datasets/:id/versions/:versionHash/tags/:tag',
    tbValidator(
      'param',
      Type.Object({
        versionHash: Type.String(),
        tag: Type.String(),
        id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/versions/hash/:versionHash',
    tbValidator(
      'param',
      Type.Object({ versionHash: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/datasets/:id/versions/hash/:versionHash',
    tbValidator(
      'param',
      Type.Object({ versionHash: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', DatasetVersionUpdatePublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/versions',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/versions/restore',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DatasetVersionRestorePublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/versions/retrieve',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DatasetVersionRetrieveRequestPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/environments', (c) => { throw new Error('Not implemented') })
  .post('/v1/private/environments', tbValidator('json', EnvironmentWriteSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/environments/delete', tbValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/environments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/environments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', EnvironmentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/experiments/batch',
    tbValidator('json', ExperimentBatchUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/private/experiments/cancel', tbValidator('json', IdsHolderSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/experiments',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        datasetId: Type.Optional(Type.String({ format: 'uuid' })),
        optimization_id: Type.Optional(Type.String({ format: 'uuid' })),
        types: Type.Optional(Type.String()),
        name: Type.Optional(
          Type.String({
            description: 'Filter experiments by name (partial match, case insensitive)',
          }),
        ),
        dataset_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        prompt_id: Type.Optional(Type.String({ format: 'uuid' })),
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        project_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sorting: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
        experiment_ids: Type.Optional(
          Type.String({ description: 'Filter experiments by a list of experiment IDs' }),
        ),
        force_sorting: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/experiments', tbValidator('json', ExperimentWriteSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/experiments/items', tbValidator('json', ExperimentItemsBatchSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/experiments/items/delete',
    tbValidator('json', ExperimentItemsDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/experiments/delete', tbValidator('json', DeleteIdsHolderSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/experiments/execute',
    tbValidator('json', ExperimentExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/experiments/items/bulk',
    tbValidator('json', ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/feedback-scores/names',
    tbValidator(
      'query',
      Type.Object({
        experiment_ids: Type.Optional(Type.String()),
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/groups',
    tbValidator(
      'query',
      Type.Object({
        groups: Type.Optional(Type.String()),
        types: Type.Optional(Type.String()),
        name: Type.Optional(
          Type.String({
            description: 'Filter experiments by name (partial match, case insensitive)',
          }),
        ),
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        project_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/groups/aggregations',
    tbValidator(
      'query',
      Type.Object({
        groups: Type.Optional(Type.String()),
        types: Type.Optional(Type.String()),
        name: Type.Optional(
          Type.String({
            description: 'Filter experiments by name (partial match, case insensitive)',
          }),
        ),
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        project_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/experiments/finish', tbValidator('json', DeleteIdsHolderSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/experiments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/experiments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ExperimentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/items/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/items/stream',
    tbValidator('json', ExperimentItemStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/stream',
    tbValidator('json', ExperimentStreamRequestPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/feedback-definitions',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.String({
            description: 'Filter feedback definitions by name (partial match, case insensitive)',
          }),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Literal('numerical'),
            Type.Literal('categorical'),
            Type.Literal('boolean'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/feedback-definitions', tbValidator('json', FeedbackCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/feedback-definitions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/feedback-definitions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FeedbackUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/feedback-definitions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/feedback-definitions/delete',
    tbValidator('json', BatchDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/models/:id/runs/:runId/cancel',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ format: 'uuid' }), runId: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.String({ description: 'Filter models by name (partial match, case insensitive)' }),
        ),
        usable_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        latest_run_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('queued'),
              Type.Literal('running'),
              Type.Literal('completed'),
              Type.Literal('failed'),
              Type.Literal('cancelled'),
            ],
            { description: "Filter models by their latest run's status" },
          ),
        ),
        sorting: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/models',
    tbValidator(
      'form',
      Type.Object({
        name: Type.String({ minLength: 0, maxLength: 255 }),
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 1000,
            description: 'A note for people on what the model is for; the classifier never sees it',
          }),
        ),
        config: Type.Object(
          {
            version: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            prompt: Type.String({
              minLength: 0,
              maxLength: 10000,
              description:
                'The task the classifier judges each text with, asked as a yes/no question, yes meaning the text violates; examples, if any, go here. Every check uses the current prompt, so editing it needs no retrain',
            }),
          },
          {
            description:
              'A new config, replacing the current one whole; it applies from the next check, with no retrain',
          },
        ),
        file: Type.Object(
          {},
          {
            description:
              'JSON Lines in UTF-8, one {"text": "...", "label": "yes" | "no"} object per line, yes meaning the text violates. The deployment sets the limits; by default 20 to 50,000 rows, at least 5 per label, up to 12,000 characters each, 50 MB',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/guardrails/models/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/guardrails/models/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', GuardrailModelUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models/:id/runs',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/models/:id/runs',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Object(
          {},
          {
            description:
              'JSON Lines in UTF-8, one {"text": "...", "label": "yes" | "no"} object per line, yes meaning the text violates. The deployment sets the limits; by default 20 to 50,000 rows, at least 5 per label, up to 12,000 characters each, 50 MB',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models/:id/runs/:runId',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ format: 'uuid' }), runId: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/policies',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.String({ description: 'Filter policies by name (partial match, case insensitive)' }),
        ),
        names: Type.Optional(
          Type.String({
            description: 'Filter policies by exact names, ignoring case, as a JSON array of names',
          }),
        ),
        execution_scope: Type.Optional(
          Type.Union([Type.Literal('on_request'), Type.Literal('global')], {
            description: 'Filter policies by execution scope',
          }),
        ),
        sorting: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/policies',
    tbValidator('json', GuardrailPolicyWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/policies/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/guardrails/policies/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', GuardrailPolicyWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/guardrails/policies/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/guardrails', tbValidator('json', GuardrailBatchWriteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/guardrails/validations',
    tbValidator('json', GuardrailsValidationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/insights-views',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.String({
            description: 'Filter insights views by name (partial match, case insensitive)',
          }),
        ),
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        sorting: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/insights-views', tbValidator('json', DashboardWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/insights-views/:insightsViewId',
    tbValidator('param', Type.Object({ insightsViewId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/insights-views/:insightsViewId',
    tbValidator('param', Type.Object({ insightsViewId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/insights-views/:insightsViewId',
    tbValidator('param', Type.Object({ insightsViewId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DashboardUpdatePublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/insights-views/delete-batch',
    tbValidator('json', BatchDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/insights-views/:insightsViewId/widgets/:widgetId/query',
    tbValidator(
      'param',
      Type.Object({ insightsViewId: Type.String({ format: 'uuid' }), widgetId: Type.String() }),
    ),
    tbValidator('json', DashboardWidgetQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/llm/models', (c) => { throw new Error('Not implemented') })
  .get('/v1/private/llm/models/profiles', (c) => { throw new Error('Not implemented') })
  .post('/v1/private/llm-provider-key/delete', tbValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/llm-provider-key', (c) => { throw new Error('Not implemented') })
  .post('/v1/private/llm-provider-key', tbValidator('json', ProviderApiKeyWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/llm-provider-key/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/llm-provider-key/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ProviderApiKeyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/llm-provider-key/openrouter/region', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/llm-provider-key/auth-config/test',
    tbValidator('json', ProviderAuthCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/jobs/:jobId/logs',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/logs',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', Type.Array(LocalRunnerLogEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/cancel',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands',
    tbValidator('param', Type.Object({ runnerId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', BridgeCommandSubmitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs',
    tbValidator('json', CreateLocalRunnerJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/:runnerId',
    tbValidator('param', Type.Object({ runnerId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/local-runners/:runnerId',
    tbValidator('param', Type.Object({ runnerId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/:runnerId/bridge/commands/:commandId',
    tbValidator(
      'param',
      Type.Object({
        runnerId: Type.String({ format: 'uuid' }),
        commandId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        wait: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/jobs/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/heartbeats',
    tbValidator('param', Type.Object({ runnerId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', LocalRunnerHeartbeatRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/:runnerId/jobs',
    tbValidator('param', Type.Object({ runnerId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners',
    tbValidator(
      'query',
      Type.Object({
        project_id: Type.String({ format: 'uuid' }),
        status: Type.Optional(
          Type.Union([
            Type.Literal('pairing'),
            Type.Literal('connected'),
            Type.Literal('disconnected'),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands/next',
    tbValidator('param', Type.Object({ runnerId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', BridgeCommandNextRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/jobs/next',
    tbValidator('param', Type.Object({ runnerId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/local-runners/:runnerId/checklist',
    tbValidator('param', Type.Object({ runnerId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/local-runners/:runnerId/agents',
    tbValidator('param', Type.Object({ runnerId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands/:commandId/results',
    tbValidator(
      'param',
      Type.Object({
        runnerId: Type.String({ format: 'uuid' }),
        commandId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', BridgeCommandResultRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/results',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', LocalRunnerJobResultRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/manual-evaluation/spans',
    tbValidator('json', ManualEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/manual-evaluation/threads',
    tbValidator('json', ManualEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/manual-evaluation/traces',
    tbValidator('json', ManualEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/ollama/models',
    tbValidator('json', OllamaInstanceBaseUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/ollama/test-connection',
    tbValidator('json', OllamaInstanceBaseUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/ollie/state', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/private/ollie/state',
    tbValidator(
      'header',
      Type.Object({
        'content-length': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/private/ollie/state', (c) => { throw new Error('Not implemented') })
  .post('/v1/private/otel/v1/traces', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/optimizations',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataset_id: Type.Optional(Type.String({ format: 'uuid' })),
        name: Type.Optional(
          Type.String({
            description: 'Filter optimizations by name (partial match, case insensitive)',
          }),
        ),
        dataset_name: Type.Optional(
          Type.String({ description: 'Filter optimizations by dataset name (partial match)' }),
        ),
        dataset_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/private/optimizations', tbValidator('json', OptimizationWriteSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/optimizations', tbValidator('json', OptimizationWriteSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/optimizations/delete', tbValidator('json', DeleteIdsHolderSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/optimizations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/optimizations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', OptimizationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/optimizations/studio/:id/logs',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/pairing/sessions/:sessionId/activate',
    tbValidator('param', Type.Object({ sessionId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ActivateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/pairing/sessions', tbValidator('json', CreateSessionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/projects/:projectId/alerts',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sorting: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/dashboards',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.String({
            description: 'Filter dashboards by name (partial match, case insensitive)',
          }),
        ),
        sorting: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/datasets',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        with_experiments_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        with_optimizations_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        name: Type.Optional(
          Type.String({ description: 'Filter datasets by name (partial match, case insensitive)' }),
        ),
        sorting: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/experiments',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        datasetId: Type.Optional(Type.String({ format: 'uuid' })),
        optimization_id: Type.Optional(Type.String({ format: 'uuid' })),
        types: Type.Optional(Type.String()),
        name: Type.Optional(
          Type.String({
            description: 'Filter experiments by name (partial match, case insensitive)',
          }),
        ),
        dataset_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sorting: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
        experiment_ids: Type.Optional(
          Type.String({ description: 'Filter experiments by a list of experiment IDs' }),
        ),
        force_sorting: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/optimizations',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataset_id: Type.Optional(Type.String({ format: 'uuid' })),
        dataset_name: Type.Optional(Type.String()),
        name: Type.Optional(
          Type.String({
            description: 'Filter optimizations by name (partial match, case insensitive)',
          }),
        ),
        dataset_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/prompts',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.String({ description: 'Filter prompts by name (partial match, case insensitive)' }),
        ),
        sorting: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.String({ description: 'Filter projects by name (partial match, case insensitive)' }),
        ),
        sorting: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/projects', tbValidator('json', ProjectWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/projects/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/projects/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/projects/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ProjectUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/projects/delete', tbValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/projects/feedback-scores/names',
    tbValidator('query', Type.Object({ project_ids: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:id/token-usage/names',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:id/kpi-cards',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', KpiCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:id/metrics',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ProjectMetricRequestPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/stats',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.String({ description: 'Filter projects by name (partial match, case insensitive)' }),
        ),
        filters: Type.Optional(Type.String()),
        from_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'When set, scope the project metrics from this time (ISO-8601 format); omitted keeps the all-time aggregates',
          }),
        ),
        to_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "Scope the project metrics up to this time (ISO-8601 format). Must be after 'from_time'.",
          }),
        ),
        sorting: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/retrieve',
    tbValidator('json', ProjectRetrieveDetailedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.String({ description: 'Filter prompts by name (partial match, case insensitive)' }),
        ),
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        sorting: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/prompts', tbValidator('json', PromptWriteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/prompts/versions',
    tbValidator('json', CreatePromptVersionDetailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/prompts/versions',
    tbValidator('json', PromptVersionBatchUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        mask_id: Type.Optional(Type.String({ format: 'uuid' })),
        environment: Type.Optional(
          Type.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 0, maxLength: 150 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/prompts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PromptUpdatableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/prompts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/prompts/delete', tbValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/prompts/by-commit/:commit',
    tbValidator('param', Type.Object({ commit: Type.String({ pattern: '^[a-zA-Z0-9]{8}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/versions/:versionId',
    tbValidator('param', Type.Object({ versionId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/:promptId/versions/by-number/:versionNumber',
    tbValidator(
      'param',
      Type.Object({
        promptId: Type.String({ format: 'uuid' }),
        versionNumber: Type.String({ pattern: 'v\\d+', minLength: 0, maxLength: 10 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/:id/versions',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        sorting: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/retrieve-by-commits',
    tbValidator('json', PromptVersionCommitsRequestPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/:promptId/versions/:versionId/restore',
    tbValidator(
      'param',
      Type.Object({
        promptId: Type.String({ format: 'uuid' }),
        versionId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/versions/retrieve',
    tbValidator('json', PromptVersionRetrieveDetailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/versions/retrieve-by-ids',
    tbValidator('json', PromptVersionIdsRequestDetailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/prompts/versions/:versionId/environments',
    tbValidator('param', Type.Object({ versionId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PromptVersionEnvironmentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/activities',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/report-failures',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Literal('agent_insights'),
        project_id: Type.String({ format: 'uuid' }),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/report-failures', tbValidator('json', ReportFailureSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/projects/:projectId/reports/:reportId/complete',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({ format: 'uuid' }),
        reportId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ReportCompleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:projectId/reports/generate',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/reports/preferences',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/projects/:projectId/reports/preferences',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ReportPreferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/reports',
    tbValidator('param', Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/retention/rules',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include_inactive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/retention/rules', tbValidator('json', RetentionRuleWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/retention/rules/:ruleId',
    tbValidator('param', Type.Object({ ruleId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/retention/rules/:ruleId',
    tbValidator('param', Type.Object({ ruleId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/toggles', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/spans/:id/comments',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/spans/:id/feedback-scores',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FeedbackScoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/spans/batch', tbValidator('json', SpanBatchWriteSchema), (c) => { throw new Error('Not implemented') })
  .patch('/v1/private/spans/batch', tbValidator('json', SpanBatchUpdateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/spans',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        project_name: Type.Optional(Type.String()),
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        trace_id: Type.Optional(Type.String({ format: 'uuid' })),
        type: Type.Optional(
          Type.Union([
            Type.Literal('general'),
            Type.Literal('tool'),
            Type.Literal('llm'),
            Type.Literal('guardrail'),
          ]),
        ),
        filters: Type.Optional(Type.String()),
        truncate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        strip_attachments: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sorting: Type.Optional(Type.String()),
        exclude: Type.Optional(Type.String()),
        search: Type.Optional(Type.String({ description: 'Full-text search across span fields' })),
        from_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Filter spans created from this time (ISO-8601 format).',
          }),
        ),
        to_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/spans', tbValidator('json', SpanWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/spans/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        strip_attachments: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/spans/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/spans/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', SpanUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/spans/comments/delete', tbValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/spans/:id/feedback-scores/delete',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DeleteFeedbackScoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/feedback-scores/names',
    tbValidator(
      'query',
      Type.Object({
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        type: Type.Optional(
          Type.Union([
            Type.Literal('general'),
            Type.Literal('tool'),
            Type.Literal('llm'),
            Type.Literal('guardrail'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/:spanId/comments/:commentId',
    tbValidator(
      'param',
      Type.Object({
        commentId: Type.String({ format: 'uuid' }),
        spanId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/stats',
    tbValidator(
      'query',
      Type.Object({
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        project_name: Type.Optional(Type.String()),
        trace_id: Type.Optional(Type.String({ format: 'uuid' })),
        type: Type.Optional(
          Type.Union([
            Type.Literal('general'),
            Type.Literal('tool'),
            Type.Literal('llm'),
            Type.Literal('guardrail'),
          ]),
        ),
        filters: Type.Optional(Type.String()),
        search: Type.Optional(Type.String({ description: 'Full-text search across span fields' })),
        from_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Filter spans created from this time (ISO-8601 format).',
          }),
        ),
        to_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/spans/feedback-scores',
    tbValidator('json', FeedbackScoreBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/spans/search',
    tbValidator('json', SpanSearchStreamRequestPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/exists',
    tbValidator(
      'query',
      Type.Object({
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        project_name: Type.Optional(Type.String()),
        source: Type.Optional(
          Type.String({
            description:
              "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/spans/comments/:commentId',
    tbValidator('param', Type.Object({ commentId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/topics',
    tbValidator('query', Type.Object({ project_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/:id/comments',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/:id/comments',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/:id/feedback-scores',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FeedbackScoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/traces/batch', tbValidator('json', TraceBatchWriteSchema), (c) => { throw new Error('Not implemented') })
  .patch('/v1/private/traces/batch', tbValidator('json', TraceBatchUpdateSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/private/traces/threads/batch',
    tbValidator('json', TraceThreadBatchUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/threads/close',
    tbValidator('json', TraceThreadBatchIdentifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        project_name: Type.Optional(Type.String()),
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        filters: Type.Optional(Type.String()),
        truncate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        strip_attachments: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sorting: Type.Optional(Type.String()),
        exclude: Type.Optional(Type.String()),
        search: Type.Optional(Type.String({ description: 'Full-text search across trace fields' })),
        from_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Filter traces created from this time (ISO-8601 format).',
          }),
        ),
        to_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          }),
        ),
        annotation_queue_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Filter traces belonging to this annotation queue and scope feedback scores/comments to it',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/traces', tbValidator('json', TraceWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/traces/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        strip_attachments: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/traces/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', TraceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/comments/delete',
    tbValidator('json', BatchDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/feedback-scores/delete',
    tbValidator('json', DeleteThreadFeedbackScoresSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/traces/comments/delete', tbValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/traces/:id/feedback-scores/delete',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DeleteFeedbackScoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/delete',
    tbValidator('json', DeleteTraceThreadsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/traces/delete', tbValidator('json', BatchDeleteByProjectSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/traces/feedback-scores/names',
    tbValidator(
      'query',
      Type.Object({ project_id: Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads/feedback-scores/names',
    tbValidator(
      'query',
      Type.Object({ project_id: Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/stats',
    tbValidator(
      'query',
      Type.Object({
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        project_name: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
        search: Type.Optional(Type.String({ description: 'Full-text search across trace fields' })),
        from_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Filter traces created from this time (ISO-8601 format).',
          }),
        ),
        to_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          }),
        ),
        annotation_queue_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Compute stats over the traces belonging to this annotation queue and scope feedback scores to it',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads/:threadId/comments/:commentId',
    tbValidator(
      'param',
      Type.Object({
        commentId: Type.String({ format: 'uuid' }),
        threadId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads/stats',
    tbValidator(
      'query',
      Type.Object({
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        project_name: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
        search: Type.Optional(
          Type.String({ description: 'Full-text search across thread fields' }),
        ),
        from_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Filter trace threads created from this time (ISO-8601 format).',
          }),
        ),
        to_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/:traceId/comments/:commentId',
    tbValidator(
      'param',
      Type.Object({
        commentId: Type.String({ format: 'uuid' }),
        traceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/retrieve',
    tbValidator('json', TraceThreadIdentifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        project_name: Type.Optional(Type.String()),
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        truncate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        strip_attachments: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filters: Type.Optional(Type.String()),
        sorting: Type.Optional(Type.String()),
        exclude: Type.Optional(
          Type.String({
            description:
              'Enrichment fields to leave out of each thread, e.g. ["annotation_queues"]',
          }),
        ),
        search: Type.Optional(
          Type.String({ description: 'Full-text search across thread fields' }),
        ),
        from_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Filter trace threads created from this time (ISO-8601 format).',
          }),
        ),
        to_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          }),
        ),
        annotation_queue_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Filter threads belonging to this annotation queue and scope feedback scores/comments to it',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/threads/open',
    tbValidator('json', TraceThreadIdentifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/threads/feedback-scores',
    tbValidator('json', FeedbackScoreBatchThreadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/feedback-scores',
    tbValidator('json', FeedbackScoreBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/search',
    tbValidator('json', TraceThreadSearchStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/search',
    tbValidator('json', TraceSearchStreamRequestPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/exists',
    tbValidator(
      'query',
      Type.Object({
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        project_name: Type.Optional(Type.String()),
        source: Type.Optional(
          Type.String({
            description:
              "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
          }),
        ),
        thread_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/threads/:threadModelId',
    tbValidator('param', Type.Object({ threadModelId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', TraceThreadUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/threads/comments/:commentId',
    tbValidator('param', Type.Object({ commentId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/comments/:commentId',
    tbValidator('param', Type.Object({ commentId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/views', tbValidator('json', ViewCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/views/:id/versions',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/views/:id/versions',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ViewVersionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/views/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/views/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/views/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ViewUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/views/:id/versions/:version',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        version: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/views/:id/versions/:version',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        version: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/views/:id/current',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ViewCurrentVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/welcome-wizard', (c) => { throw new Error('Not implemented') })
  .post('/v1/private/welcome-wizard', tbValidator('json', WelcomeWizardSubmissionSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/workspace-permissions', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/workspaces/costs/summaries',
    tbValidator('json', WorkspaceMetricsSummaryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/workspaces/configurations', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/private/workspaces/configurations',
    tbValidator('json', WorkspaceConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/private/workspaces/configurations', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/workspaces/costs',
    tbValidator('json', WorkspaceMetricsSummaryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/metrics',
    tbValidator('json', WorkspaceMetricsSummaryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/metrics/spans',
    tbValidator('json', WorkspaceSpanMetricRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/token-usage/names',
    tbValidator('json', WorkspaceTokenUsageNamesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/metrics/summaries',
    tbValidator('json', WorkspaceMetricsSummaryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/datasets',
    tbValidator(
      'query',
      Type.Object({
        dataset_id: Type.String({ format: 'uuid' }),
        workspace_name: Type.Optional(Type.String()),
        path: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/experiments',
    tbValidator(
      'query',
      Type.Object({
        dataset_id: Type.String({ format: 'uuid' }),
        experiment_id: Type.String({ format: 'uuid' }),
        workspace_name: Type.Optional(Type.String()),
        path: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/optimizations',
    tbValidator(
      'query',
      Type.Object({
        dataset_id: Type.String({ format: 'uuid' }),
        optimization_id: Type.String({ format: 'uuid' }),
        workspace_name: Type.Optional(Type.String()),
        path: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/projects',
    tbValidator(
      'query',
      Type.Object({
        trace_id: Type.String({ format: 'uuid' }),
        workspace_name: Type.Optional(Type.String()),
        path: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
