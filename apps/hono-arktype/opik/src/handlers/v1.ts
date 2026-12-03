import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ projectId: 'string.uuid' })),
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
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/projects/:projectId/reset',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        workspace_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/reset',
    sValidator(
      'query',
      type({
        workspace_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/projects/:projectId/run',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        workspace_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'night?': 'string',
        'ignore_backfill?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/projects/:projectId/night',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        workspace_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'night?': 'string',
      }),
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
    sValidator('param', type({ project_id: 'string.uuid', mask_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-configs/blueprints/environments',
    sValidator('json', AgentConfigEnvUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    sValidator('param', type({ env_name: 'string', project_id: 'string.uuid' })),
    sValidator('query', type({ 'mask_id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    sValidator('param', type({ env_name: 'string', project_id: 'string.uuid' })),
    sValidator('json', AgentConfigEnvSetByNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    sValidator('param', type({ env_name: 'string', project_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/:blueprint_id',
    sValidator('param', type({ blueprint_id: 'string.uuid' })),
    sValidator('query', type({ 'mask_id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/projects/:project_id/names/:name',
    sValidator('param', type({ name: 'string', project_id: 'string.uuid' })),
    sValidator('query', type({ 'mask_id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/history/projects/:project_id',
    sValidator('param', type({ project_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/:blueprint_id/deltas',
    sValidator('param', type({ blueprint_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/latest/projects/:project_id',
    sValidator('param', type({ project_id: 'string.uuid' })),
    sValidator('query', type({ 'mask_id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-configs/blueprints/remove-keys',
    sValidator('json', AgentConfigRemoveValuesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-insights/jobs/:projectId',
    sValidator('param', type({ projectId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-insights/jobs/:projectId',
    sValidator('param', type({ projectId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/agent-insights/jobs/:projectId',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator('json', AgentInsightsJobUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-insights/jobs/:projectId/trigger',
    sValidator('param', type({ projectId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/agent-insights/jobs/:projectId/guidance',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator('json', AgentInsightsGuidanceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-insights/issues',
    sValidator(
      'query',
      type({
        project_id: 'string.uuid',
        'from_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'status?': "'open' | 'resolved' | 'closed'",
        'severity?': "'critical' | 'high' | 'medium' | 'low'",
        'sorting?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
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
    sValidator('param', type({ issue_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        project_id: 'string.uuid',
        'from_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/agent-insights/issues/:issue_id',
    sValidator('param', type({ issue_id: 'string.uuid' })),
    sValidator('json', AgentInsightsIssueUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/alerts',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'sorting?': 'string',
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/alerts', sValidator('json', AlertWriteSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/alerts/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/alerts/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/private/alerts/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', AlertWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/alerts/webhooks/examples',
    sValidator('query', type({ 'alert_type?': "'general' | 'slack' | 'pagerduty'" })),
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
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', AnnotationQueueItemIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/annotation-queues',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'name?': type('string').describe(
          'Filter annotation queues by name (partial match, case insensitive)',
        ),
        'filters?': 'string',
        'sorting?': 'string',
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
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/annotation-queues/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', AnnotationQueueUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/annotation-queues/:queueId/locks',
    sValidator('param', type({ queueId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/annotation-queues/:queueId/items/:itemId/lock',
    sValidator('param', type({ queueId: 'string.uuid', itemId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/:id/items/delete',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', AnnotationQueueItemIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/:id/items/search',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', AnnotationQueueItemIdsPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/private/assertion-results', sValidator('json', AssertionResultBatchSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/attachment/list',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        project_id: 'string.uuid',
        entity_type: "'trace' | 'span'",
        entity_id: 'string.uuid',
        path: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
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
      type({
        'workspace_name?': 'string',
        container_id: 'string.uuid',
        entity_type: "'trace' | 'span'",
        entity_id: 'string.uuid',
        file_name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        mime_type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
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
      type({
        file_name: 'string',
        'project_name?': type('string')
          .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('If null, the default project is used'),
        'mime_type?': 'string',
        entity_type: "'trace' | 'span'",
        entity_id: 'string.uuid',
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
      type({
        'project_id?': 'string.uuid',
        'id?': type('string').describe(
          'Filter automation rules with rule ID containing this value (partial match, like %id%)',
        ),
        'name?': type('string').describe(
          'Filter automation rule evaluators by name (partial match, case insensitive)',
        ),
        'filters?': 'string',
        'sorting?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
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
    sValidator('query', type({ 'project_id?': 'string.uuid' })),
    sValidator('json', BatchDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'project_id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/automations/evaluators/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', AutomationRuleEvaluatorUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators/:id/logs',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'trace_id?': type('string.uuid').describe('Only the logs about this trace'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators/traces/:trace_id/scoring-statuses',
    sValidator('param', type({ trace_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/chat/completions', sValidator('json', ChatCompletionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/dashboards',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'name?': type('string').describe(
          'Filter dashboards by name (partial match, case insensitive)',
        ),
        'project_id?': 'string.uuid',
        'sorting?': 'string',
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/dashboards', sValidator('json', DashboardWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/dashboards/:dashboardId',
    sValidator('param', type({ dashboardId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/dashboards/:dashboardId',
    sValidator('param', type({ dashboardId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/dashboards/:dashboardId',
    sValidator('param', type({ dashboardId: 'string.uuid' })),
    sValidator('json', DashboardUpdatePublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/dashboards/delete-batch', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/dashboards/:dashboardId/widgets/:widgetId/query',
    sValidator('param', type({ dashboardId: 'string.uuid', widgetId: 'string' })),
    sValidator('json', DashboardWidgetQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/items/changes',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'override?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'with_experiments_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'with_optimizations_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'prompt_id?': 'string.uuid',
        'project_id?': 'string.uuid',
        'name?': type('string').describe(
          'Filter datasets by name (partial match, case insensitive)',
        ),
        'sorting?': 'string',
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/datasets', sValidator('json', DatasetWriteSchema), (c) => { throw new Error('Not implemented') })
  .put('/v1/private/datasets/items', sValidator('json', DatasetItemBatchWriteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/datasets/items/from-csv',
    sValidator('form', type({ file: type({}), dataset_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/from-json',
    sValidator(
      'form',
      type({ file: type({}), dataset_id: 'string.uuid', format: "'json' | 'jsonl'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:dataset_id/items/from-spans',
    sValidator('param', type({ dataset_id: 'string.uuid' })),
    sValidator('json', CreateDatasetItemsFromSpansRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:dataset_id/items/from-traces',
    sValidator('param', type({ dataset_id: 'string.uuid' })),
    sValidator('json', CreateDatasetItemsFromTracesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/datasets/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/private/datasets/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', DatasetUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/private/datasets/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/datasets/delete', sValidator('json', DatasetIdentifierSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/datasets/items/delete',
    sValidator('json', DatasetItemsDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/datasets/delete-batch', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/datasets/export-jobs/:jobId/download',
    sValidator('param', type({ jobId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/expansions',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', DatasetExpansionWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1')
          .describe(
            'Page size. At most 100 when experiment_ids is omitted, since each item then carries a result per experiment',
          ),
        'experiment_ids?': type('string').describe(
          'JSON array of experiment IDs. Omit to include every regular experiment on the dataset (optimizer trial, mini-batch and mutation experiments are excluded); item filters are then evaluated against the newest version of each item that those experiments reference',
        ),
        'dataset_versions?': type('string').describe(
          "JSON array of dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Requires experiment_ids to be omitted. Returns 404 if any version does not exist",
        ),
        'filters?': 'string',
        'sorting?': 'string',
        'search?': 'string',
        'truncate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Truncate image included in either input, output or metadata'),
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
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ experiment_ids: 'string', 'filters?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/export-jobs/:jobId',
    sValidator('param', type({ jobId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/datasets/export-jobs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/datasets/items/:itemId',
    sValidator('param', type({ itemId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/datasets/items/:itemId',
    sValidator('param', type({ itemId: 'string.uuid' })),
    sValidator('json', DatasetItemWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'version?': type('string').describe(
          'Version hash or tag to fetch specific dataset version',
        ),
        'filters?': 'string',
        'truncate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Truncate image included in either input, output or metadata'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items/output/columns',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'experiment_ids?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/datasets/export-jobs/:jobId/mark-viewed',
    sValidator('param', type({ jobId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/export',
    sValidator('param', type({ id: 'string.uuid' })),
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
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/versions/hash/:versionHash/tags',
    sValidator('param', type({ versionHash: 'string', id: 'string.uuid' })),
    sValidator('json', DatasetVersionTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/datasets/:id/versions/:versionHash/tags/:tag',
    sValidator('param', type({ versionHash: 'string', tag: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/versions/hash/:versionHash',
    sValidator('param', type({ versionHash: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/datasets/:id/versions/hash/:versionHash',
    sValidator('param', type({ versionHash: 'string', id: 'string.uuid' })),
    sValidator('json', DatasetVersionUpdatePublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/versions',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/versions/restore',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', DatasetVersionRestorePublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/versions/retrieve',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', DatasetVersionRetrieveRequestPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/environments', (c) => { throw new Error('Not implemented') })
  .post('/v1/private/environments', sValidator('json', EnvironmentWriteSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/environments/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/environments/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/private/environments/:id',
    sValidator('param', type({ id: 'string.uuid' })),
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'datasetId?': 'string.uuid',
        'optimization_id?': 'string.uuid',
        'types?': 'string',
        'name?': type('string').describe(
          'Filter experiments by name (partial match, case insensitive)',
        ),
        'dataset_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'prompt_id?': 'string.uuid',
        'project_id?': 'string.uuid',
        'project_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sorting?': 'string',
        'filters?': 'string',
        'experiment_ids?': type('string').describe(
          'Filter experiments by a list of experiment IDs',
        ),
        'force_sorting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
          ),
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
    sValidator('query', type({ 'experiment_ids?': 'string', 'project_id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/groups',
    sValidator(
      'query',
      type({
        'groups?': 'string',
        'types?': 'string',
        'name?': type('string').describe(
          'Filter experiments by name (partial match, case insensitive)',
        ),
        'project_id?': 'string.uuid',
        'project_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/groups/aggregations',
    sValidator(
      'query',
      type({
        'groups?': 'string',
        'types?': 'string',
        'name?': type('string').describe(
          'Filter experiments by name (partial match, case insensitive)',
        ),
        'project_id?': 'string.uuid',
        'project_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter experiments by deleted projects'),
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/experiments/finish', sValidator('json', DeleteIdsHolderSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/experiments/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/private/experiments/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', ExperimentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/items/:id',
    sValidator('param', type({ id: 'string.uuid' })),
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'name?': type('string').describe(
          'Filter feedback definitions by name (partial match, case insensitive)',
        ),
        'type?': "'numerical' | 'categorical' | 'boolean'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/feedback-definitions', sValidator('json', FeedbackCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/feedback-definitions/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/feedback-definitions/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', FeedbackUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/feedback-definitions/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/feedback-definitions/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/guardrails/models/:id/runs/:runId/cancel',
    sValidator('param', type({ id: 'string.uuid', runId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'name?': type('string').describe('Filter models by name (partial match, case insensitive)'),
        'usable_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Only the models with a serving run, the ones a rule can use'),
        'latest_run_status?': type(
          "'queued' | 'running' | 'completed' | 'failed' | 'cancelled'",
        ).describe("Filter models by their latest run's status"),
        'sorting?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/models',
    sValidator(
      'form',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('A note for people on what the model is for; the classifier never sees it'),
        config: type({
          'version?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('The shape of this config, which the server sets'),
          prompt: type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
            )
            .describe(
              'The task the classifier judges each text with, asked as a yes/no question, yes meaning the text violates; examples, if any, go here. Every check uses the current prompt, so editing it needs no retrain',
            ),
        }).describe(
          'A new config, replacing the current one whole; it applies from the next check, with no retrain',
        ),
        file: type({}).describe(
          'JSON Lines in UTF-8, one {"text": "...", "label": "yes" | "no"} object per line, yes meaning the text violates. The deployment sets the limits; by default 20 to 50,000 rows, at least 5 per label, up to 12,000 characters each, 50 MB',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/guardrails/models/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/guardrails/models/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', GuardrailModelUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models/:id/runs',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/models/:id/runs',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'form',
      type({
        file: type({}).describe(
          'JSON Lines in UTF-8, one {"text": "...", "label": "yes" | "no"} object per line, yes meaning the text violates. The deployment sets the limits; by default 20 to 50,000 rows, at least 5 per label, up to 12,000 characters each, 50 MB',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models/:id/runs/:runId',
    sValidator('param', type({ id: 'string.uuid', runId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/policies',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'name?': type('string').describe(
          'Filter policies by name (partial match, case insensitive)',
        ),
        'names?': type('string').describe(
          'Filter policies by exact names, ignoring case, as a JSON array of names',
        ),
        'execution_scope?': type("'on_request' | 'global'").describe(
          'Filter policies by execution scope',
        ),
        'sorting?': 'string',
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
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/guardrails/policies/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', GuardrailPolicyWriteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/guardrails/policies/:id',
    sValidator('param', type({ id: 'string.uuid' })),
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'name?': type('string').describe(
          'Filter insights views by name (partial match, case insensitive)',
        ),
        'project_id?': 'string.uuid',
        'sorting?': 'string',
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/insights-views', sValidator('json', DashboardWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/insights-views/:insightsViewId',
    sValidator('param', type({ insightsViewId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/insights-views/:insightsViewId',
    sValidator('param', type({ insightsViewId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/insights-views/:insightsViewId',
    sValidator('param', type({ insightsViewId: 'string.uuid' })),
    sValidator('json', DashboardUpdatePublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/insights-views/delete-batch', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/insights-views/:insightsViewId/widgets/:widgetId/query',
    sValidator('param', type({ insightsViewId: 'string.uuid', widgetId: 'string' })),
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
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/llm-provider-key/:id',
    sValidator('param', type({ id: 'string.uuid' })),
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
    sValidator('param', type({ jobId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/logs',
    sValidator('param', type({ jobId: 'string.uuid' })),
    sValidator('json', type(LocalRunnerLogEntrySchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/cancel',
    sValidator('param', type({ jobId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands',
    sValidator('param', type({ runnerId: 'string.uuid' })),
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
    sValidator('param', type({ runnerId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/local-runners/:runnerId',
    sValidator('param', type({ runnerId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/:runnerId/bridge/commands/:commandId',
    sValidator('param', type({ runnerId: 'string.uuid', commandId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/jobs/:jobId',
    sValidator('param', type({ jobId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/heartbeats',
    sValidator('param', type({ runnerId: 'string.uuid' })),
    sValidator('json', LocalRunnerHeartbeatRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/:runnerId/jobs',
    sValidator('param', type({ runnerId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'project_id?': 'string.uuid',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners',
    sValidator(
      'query',
      type({
        project_id: 'string.uuid',
        'status?': "'pairing' | 'connected' | 'disconnected'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands/next',
    sValidator('param', type({ runnerId: 'string.uuid' })),
    sValidator('json', BridgeCommandNextRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/jobs/next',
    sValidator('param', type({ runnerId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/local-runners/:runnerId/checklist',
    sValidator('param', type({ runnerId: 'string.uuid' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/local-runners/:runnerId/agents',
    sValidator('param', type({ runnerId: 'string.uuid' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands/:commandId/results',
    sValidator('param', type({ runnerId: 'string.uuid', commandId: 'string.uuid' })),
    sValidator('json', BridgeCommandResultRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/results',
    sValidator('param', type({ jobId: 'string.uuid' })),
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
      type({
        'content-length?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/private/ollie/state', (c) => { throw new Error('Not implemented') })
  .post('/v1/private/otel/v1/traces', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/optimizations',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'dataset_id?': 'string.uuid',
        'name?': type('string').describe(
          'Filter optimizations by name (partial match, case insensitive)',
        ),
        'dataset_name?': type('string').describe(
          'Filter optimizations by dataset name (partial match)',
        ),
        'dataset_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'project_id?': 'string.uuid',
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/private/optimizations', sValidator('json', OptimizationWriteSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/optimizations', sValidator('json', OptimizationWriteSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/optimizations/delete', sValidator('json', DeleteIdsHolderSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/optimizations/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/private/optimizations/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', OptimizationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/optimizations/studio/:id/logs',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/pairing/sessions/:sessionId/activate',
    sValidator('param', type({ sessionId: 'string.uuid' })),
    sValidator('json', ActivateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/pairing/sessions', sValidator('json', CreateSessionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/projects/:projectId/alerts',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'sorting?': 'string',
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/dashboards',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'name?': type('string').describe(
          'Filter dashboards by name (partial match, case insensitive)',
        ),
        'sorting?': 'string',
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/datasets',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'with_experiments_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'with_optimizations_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'name?': type('string').describe(
          'Filter datasets by name (partial match, case insensitive)',
        ),
        'sorting?': 'string',
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/experiments',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'datasetId?': 'string.uuid',
        'optimization_id?': 'string.uuid',
        'types?': 'string',
        'name?': type('string').describe(
          'Filter experiments by name (partial match, case insensitive)',
        ),
        'dataset_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sorting?': 'string',
        'filters?': 'string',
        'experiment_ids?': type('string').describe(
          'Filter experiments by a list of experiment IDs',
        ),
        'force_sorting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/optimizations',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'dataset_id?': 'string.uuid',
        'dataset_name?': 'string',
        'name?': type('string').describe(
          'Filter optimizations by name (partial match, case insensitive)',
        ),
        'dataset_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/prompts',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'name?': type('string').describe(
          'Filter prompts by name (partial match, case insensitive)',
        ),
        'sorting?': 'string',
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'name?': type('string').describe(
          'Filter projects by name (partial match, case insensitive)',
        ),
        'sorting?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/projects', sValidator('json', ProjectWriteSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/private/projects/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/v1/private/projects/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/private/projects/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', ProjectUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/projects/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/projects/feedback-scores/names',
    sValidator('query', type({ 'project_ids?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:id/token-usage/names',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:id/kpi-cards',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', KpiCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:id/metrics',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', ProjectMetricRequestPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/stats',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'name?': type('string').describe(
          'Filter projects by name (partial match, case insensitive)',
        ),
        'filters?': 'string',
        'from_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'When set, scope the project metrics from this time (ISO-8601 format); omitted keeps the all-time aggregates',
        ),
        'to_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Scope the project metrics up to this time (ISO-8601 format). Must be after 'from_time'.",
        ),
        'sorting?': 'string',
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'name?': type('string').describe(
          'Filter prompts by name (partial match, case insensitive)',
        ),
        'project_id?': 'string.uuid',
        'sorting?': 'string',
        'filters?': 'string',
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
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'mask_id?': 'string.uuid',
        'environment?': type('string')
          .and(/^[A-Za-z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/prompts/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', PromptUpdatableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/private/prompts/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post('/v1/private/prompts/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/prompts/by-commit/:commit',
    sValidator('param', type({ commit: type('string').and(/^[a-zA-Z0-9]{8}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/versions/:versionId',
    sValidator('param', type({ versionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/:promptId/versions/by-number/:versionNumber',
    sValidator(
      'param',
      type({
        promptId: 'string.uuid',
        versionNumber: type('string')
          .and(/v\d+/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/:id/versions',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'search?': 'string',
        'sorting?': 'string',
        'filters?': 'string',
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
    sValidator('param', type({ promptId: 'string.uuid', versionId: 'string.uuid' })),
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
    sValidator('param', type({ versionId: 'string.uuid' })),
    sValidator('json', PromptVersionEnvironmentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/activities',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/report-failures',
    sValidator(
      'query',
      type({
        type: "'agent_insights'",
        project_id: 'string.uuid',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/report-failures', sValidator('json', ReportFailureSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/projects/:projectId/reports/:reportId/complete',
    sValidator('param', type({ projectId: 'string.uuid', reportId: 'string.uuid' })),
    sValidator('json', ReportCompleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:projectId/reports/generate',
    sValidator('param', type({ projectId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/reports/preferences',
    sValidator('param', type({ projectId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/projects/:projectId/reports/preferences',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator('json', ReportPreferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/reports',
    sValidator('param', type({ projectId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/retention/rules',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'include_inactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/retention/rules', sValidator('json', RetentionRuleWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/retention/rules/:ruleId',
    sValidator('param', type({ ruleId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/retention/rules/:ruleId',
    sValidator('param', type({ ruleId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/toggles', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/spans/:id/comments',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/spans/:id/feedback-scores',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', FeedbackScoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/spans/batch', sValidator('json', SpanBatchWriteSchema), (c) => { throw new Error('Not implemented') })
  .patch('/v1/private/spans/batch', sValidator('json', SpanBatchUpdateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/spans',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'project_name?': 'string',
        'project_id?': 'string.uuid',
        'trace_id?': 'string.uuid',
        'type?': "'general' | 'tool' | 'llm' | 'guardrail'",
        'filters?': 'string',
        'truncate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Truncate input, output and metadata to slim payloads'),
        'strip_attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
          ),
        'sorting?': 'string',
        'exclude?': 'string',
        'search?': type('string').describe('Full-text search across span fields'),
        'from_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Filter spans created from this time (ISO-8601 format).'),
        'to_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/spans', sValidator('json', SpanWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/spans/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'strip_attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/private/spans/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/private/spans/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', SpanUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/spans/comments/delete', sValidator('json', BatchDeleteSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/spans/:id/feedback-scores/delete',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', DeleteFeedbackScoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/feedback-scores/names',
    sValidator(
      'query',
      type({ 'project_id?': 'string.uuid', 'type?': "'general' | 'tool' | 'llm' | 'guardrail'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/:spanId/comments/:commentId',
    sValidator('param', type({ commentId: 'string.uuid', spanId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/stats',
    sValidator(
      'query',
      type({
        'project_id?': 'string.uuid',
        'project_name?': 'string',
        'trace_id?': 'string.uuid',
        'type?': "'general' | 'tool' | 'llm' | 'guardrail'",
        'filters?': 'string',
        'search?': type('string').describe('Full-text search across span fields'),
        'from_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Filter spans created from this time (ISO-8601 format).'),
        'to_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
        ),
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
      type({
        'project_id?': 'string.uuid',
        'project_name?': 'string',
        'source?': type('string').describe(
          "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/spans/comments/:commentId',
    sValidator('param', type({ commentId: 'string.uuid' })),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/topics', sValidator('query', type({ project_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/traces/threads/:id/comments',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/:id/comments',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/:id/feedback-scores',
    sValidator('param', type({ id: 'string.uuid' })),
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'project_name?': 'string',
        'project_id?': 'string.uuid',
        'filters?': 'string',
        'truncate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Truncate input, output and metadata to slim payloads'),
        'strip_attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
          ),
        'sorting?': 'string',
        'exclude?': 'string',
        'search?': type('string').describe('Full-text search across trace fields'),
        'from_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Filter traces created from this time (ISO-8601 format).'),
        'to_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
        ),
        'annotation_queue_id?': type('string.uuid').describe(
          'Filter traces belonging to this annotation queue and scope feedback scores/comments to it',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/traces', sValidator('json', TraceWriteSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/traces/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'strip_attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/private/traces/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/private/traces/:id',
    sValidator('param', type({ id: 'string.uuid' })),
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
    sValidator('param', type({ id: 'string.uuid' })),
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
    sValidator('query', type({ 'project_id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads/feedback-scores/names',
    sValidator('query', type({ 'project_id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/stats',
    sValidator(
      'query',
      type({
        'project_id?': 'string.uuid',
        'project_name?': 'string',
        'filters?': 'string',
        'search?': type('string').describe('Full-text search across trace fields'),
        'from_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Filter traces created from this time (ISO-8601 format).'),
        'to_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
        ),
        'annotation_queue_id?': type('string.uuid').describe(
          'Compute stats over the traces belonging to this annotation queue and scope feedback scores to it',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads/:threadId/comments/:commentId',
    sValidator('param', type({ commentId: 'string.uuid', threadId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads/stats',
    sValidator(
      'query',
      type({
        'project_id?': 'string.uuid',
        'project_name?': 'string',
        'filters?': 'string',
        'search?': type('string').describe('Full-text search across thread fields'),
        'from_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Filter trace threads created from this time (ISO-8601 format).'),
        'to_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/:traceId/comments/:commentId',
    sValidator('param', type({ commentId: 'string.uuid', traceId: 'string.uuid' })),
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'project_name?': 'string',
        'project_id?': 'string.uuid',
        'truncate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Truncate input, output and metadata to slim payloads'),
        'strip_attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
          ),
        'filters?': 'string',
        'sorting?': 'string',
        'exclude?': type('string').describe(
          'Enrichment fields to leave out of each thread, e.g. ["annotation_queues"]',
        ),
        'search?': type('string').describe('Full-text search across thread fields'),
        'from_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Filter trace threads created from this time (ISO-8601 format).'),
        'to_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
        ),
        'annotation_queue_id?': type('string.uuid').describe(
          'Filter threads belonging to this annotation queue and scope feedback scores/comments to it',
        ),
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
      type({
        'project_id?': 'string.uuid',
        'project_name?': 'string',
        'source?': type('string').describe(
          "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
        ),
        'thread_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'When true, only considers traces that belong to a thread (thread_id is set) — used by the Threads empty state.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/threads/:threadModelId',
    sValidator('param', type({ threadModelId: 'string.uuid' })),
    sValidator('json', TraceThreadUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/threads/comments/:commentId',
    sValidator('param', type({ commentId: 'string.uuid' })),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/comments/:commentId',
    sValidator('param', type({ commentId: 'string.uuid' })),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/private/views', sValidator('json', ViewCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/views/:id/versions',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/views/:id/versions',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', ViewVersionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/views/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/v1/private/views/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/private/views/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', ViewUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/views/:id/versions/:version',
    sValidator(
      'param',
      type({
        id: 'string.uuid',
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/views/:id/versions/:version',
    sValidator(
      'param',
      type({
        id: 'string.uuid',
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/views/:id/current',
    sValidator('param', type({ id: 'string.uuid' })),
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
      type({ dataset_id: 'string.uuid', 'workspace_name?': 'string', path: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/experiments',
    sValidator(
      'query',
      type({
        dataset_id: 'string.uuid',
        experiment_id: 'string.uuid',
        'workspace_name?': 'string',
        path: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/optimizations',
    sValidator(
      'query',
      type({
        dataset_id: 'string.uuid',
        optimization_id: 'string.uuid',
        'workspace_name?': 'string',
        path: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/projects',
    sValidator(
      'query',
      type({ trace_id: 'string.uuid', 'workspace_name?': 'string', path: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
