import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgentBlueprintPublicSchema,
  AgentConfigCreateWriteSchema,
  AgentConfigEnvUpdateSchema,
  AgentConfigRemoveValuesSchema,
  AgentInsightsIssuePageSchema,
  AgentInsightsIssueWithDetailsSchema,
  AgentInsightsJobSchema,
  AgentInsightsReportSchema,
  AlertPagePublicSchema,
  AlertPublicSchema,
  AlertTriggerWriteSchema,
  AlertWriteSchema,
  AnalyticsQueryResponseSchema,
  AnnotationQueueAnnotatorViewSchema,
  AnnotationQueueAutomationSchema,
  AnnotationQueueBatchWriteSchema,
  AnnotationQueueItemsPublicSchema,
  AnnotationQueuePagePublicSchema,
  AnnotationQueuePublicSchema,
  AnnotationQueueWriteSchema,
  AssertionResultBatchSchema,
  AttachmentPageSchema,
  AuthDetailsHolderSchema,
  AutomationRuleEvaluatorPagePublicSchema,
  AutomationRuleEvaluatorPublicSchema,
  AutomationRuleEvaluatorWriteSchema,
  BatchDeleteByProjectSchema,
  BatchDeleteSchema,
  BiInformationResponseSchema,
  BlueprintPageHistorySchema,
  BreakdownConfigPublicSchema,
  BridgeCommandBatchResponseSchema,
  BridgeCommandSchema,
  BridgeCommandSubmitResponseSchema,
  ChatCompletionRequestSchema,
  ChatCompletionResponseSchema,
  CommentSchema,
  CompleteMultipartUploadRequestSchema,
  CreateLocalRunnerJobRequestSchema,
  CreatePromptVersionDetailSchema,
  CreateSessionRequestSchema,
  CreateSessionResponseSchema,
  DashboardPagePublicSchema,
  DashboardPublicSchema,
  DashboardSavedQuerySchema,
  DashboardWriteSchema,
  DatasetExpansionResponseSchema,
  DatasetExperimentItemStreamRequestSchema,
  DatasetExportJobPublicSchema,
  DatasetIdentifierPublicSchema,
  DatasetIdentifierSchema,
  DatasetItemBatchUpdateSchema,
  DatasetItemBatchWriteSchema,
  DatasetItemChangesPublicSchema,
  DatasetItemPageCompareSchema,
  DatasetItemPagePublicSchema,
  DatasetItemPublicSchema,
  DatasetItemStreamRequestSchema,
  DatasetItemsDeleteSchema,
  DatasetPagePublicSchema,
  DatasetPublicSchema,
  DatasetVersionDiffSchema,
  DatasetVersionPagePublicSchema,
  DatasetVersionPublicSchema,
  DatasetWriteSchema,
  DeleteIdsHolderSchema,
  DeleteThreadFeedbackScoresSchema,
  DeleteTraceThreadsSchema,
  EnvironmentPagePublicSchema,
  EnvironmentPublicSchema,
  EnvironmentWriteSchema,
  ErrorInfoSchema,
  EvaluatorItemSchema,
  EvaluatorItemWriteSchema,
  ExecutionPolicySchema,
  ExecutionPolicyWriteSchema,
  ExistenceResponseSchema,
  ExperimentBatchUpdateSchema,
  ExperimentExecutionRequestSchema,
  ExperimentExecutionResponseSchema,
  ExperimentGroupAggregationsResponseSchema,
  ExperimentGroupResponseSchema,
  ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema,
  ExperimentItemPublicSchema,
  ExperimentItemStreamRequestSchema,
  ExperimentItemsBatchSchema,
  ExperimentItemsDeleteSchema,
  ExperimentPagePublicSchema,
  ExperimentPublicSchema,
  ExperimentScoreSchema,
  ExperimentStreamRequestPublicSchema,
  ExperimentWriteSchema,
  FeedbackCreateSchema,
  FeedbackDefinitionPagePublicSchema,
  FeedbackPublicSchema,
  FeedbackScoreBatchSchema,
  FeedbackScoreBatchThreadSchema,
  FeedbackScoreNamesPublicSchema,
  FeedbackScoreNamesSchema,
  GenerateReportResponseSchema,
  GuardrailBatchWriteSchema,
  GuardrailModelPageSchema,
  GuardrailModelSchema,
  GuardrailPolicyPagePublicSchema,
  GuardrailPolicyPublicSchema,
  GuardrailPolicyRuleWriteSchema,
  GuardrailPolicyWriteSchema,
  GuardrailTrainingRunPageSchema,
  GuardrailTrainingRunSchema,
  GuardrailsValidationRequestSchema,
  GuardrailsValidationResponseSchema,
  IdsHolderSchema,
  JsonListStringSchema,
  JsonNodePublicSchema,
  JsonNodeSchema,
  KpiCardResponseSchema,
  LocalRunnerHeartbeatResponseSchema,
  LocalRunnerJobPageSchema,
  LocalRunnerJobSchema,
  LocalRunnerLogEntrySchema,
  LocalRunnerPageSchema,
  LocalRunnerSchema,
  LockResponseSchema,
  LocksResponseSchema,
  LogPageSchema,
  ManualEvaluationRequestSchema,
  ManualEvaluationResponseSchema,
  ModelParamsSchema,
  OllamaConnectionTestResponseSchema,
  OllamaInstanceBaseUrlRequestSchema,
  OllamaModelSchema,
  OllieReportPageSchema,
  OnlineScoringStatusListSchema,
  OpenRouterRegionResponseSchema,
  OptimizationPagePublicSchema,
  OptimizationPublicSchema,
  OptimizationStudioLogSchema,
  OptimizationWriteSchema,
  PageColumnsSchema,
  ProjectDetailedSchema,
  ProjectMetricResponsePublicSchema,
  ProjectPagePublicSchema,
  ProjectPublicSchema,
  ProjectRetrieveDetailedSchema,
  ProjectStatsPublicSchema,
  ProjectStatsSummarySchema,
  ProjectTopicsSchema,
  ProjectWriteSchema,
  PromptDetailSchema,
  PromptPagePublicSchema,
  PromptVersionBatchUpdateSchema,
  PromptVersionCommitsRequestPublicSchema,
  PromptVersionDetailSchema,
  PromptVersionIdsRequestDetailSchema,
  PromptVersionLinkPublicSchema,
  PromptVersionPagePublicSchema,
  PromptVersionRetrieveDetailSchema,
  PromptWriteSchema,
  ProviderApiKeyPagePublicSchema,
  ProviderApiKeyPublicSchema,
  ProviderApiKeyWriteSchema,
  ProviderAuthCheckSchema,
  ProviderAuthConfigSchema,
  RecentActivityPagePublicSchema,
  ReportFailurePageSchema,
  ReportFailureSchema,
  ReportPreferenceSchema,
  RequestSchema,
  ResponseSchema,
  ResultSchema,
  RetentionRulePagePublicSchema,
  RetentionRulePublicSchema,
  RetentionRuleWriteSchema,
  ScopedAnalyticsQueryRequestSchema,
  ServiceTogglesConfigSchema,
  SpanBatchUpdateSchema,
  SpanBatchWriteSchema,
  SpanEnrichmentOptionsSchema,
  SpanFilterPublicSchema,
  SpanPagePublicSchema,
  SpanPublicSchema,
  SpanSearchStreamRequestPublicSchema,
  SpanWriteSchema,
  SpansCountResponseSchema,
  StartMultipartUploadRequestSchema,
  StartMultipartUploadResponseSchema,
  TokenUsageNamesSchema,
  TraceBatchUpdateSchema,
  TraceBatchWriteSchema,
  TraceCountResponseSchema,
  TraceEnrichmentOptionsSchema,
  TraceFilterPublicSchema,
  TracePagePublicSchema,
  TracePublicSchema,
  TraceSearchStreamRequestPublicSchema,
  TraceThreadBatchIdentifierSchema,
  TraceThreadBatchUpdateSchema,
  TraceThreadFilterPublicSchema,
  TraceThreadIdentifierSchema,
  TraceThreadPageSchema,
  TraceThreadSchema,
  TraceThreadSearchStreamRequestSchema,
  TraceWriteSchema,
  UsageByWorkspaceProjectUserResponseSchema,
  UsageProjectsRequestSchema,
  UsageProjectsResponseSchema,
  ValueEntrySchema,
  ViewCreateSchema,
  ViewInputSchema,
  ViewSchema,
  ViewVersionPageSchema,
  ViewVersionSchema,
  WebhookExamplesSchema,
  WebhookTestResultSchema,
  WebhookWriteSchema,
  WelcomeWizardSubmissionSchema,
  WelcomeWizardTrackingSchema,
  WorkspaceConfigurationSchema,
  WorkspaceMetricResponseSchema,
  WorkspaceMetricsSummaryRequestSchema,
  WorkspaceMetricsSummaryResponseSchema,
  WorkspaceNameHolderSchema,
  WorkspaceSpanMetricRequestSchema,
  WorkspaceTokenUsageNamesRequestSchema,
  WorkspaceUserPermissionsSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1InternalAgentInsightsEnrollment: t.procedure
    .input(RequestSchema)
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalAnalyticsQueriesProjectsProjectId: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
          ),
      }),
    )
    .output(AnalyticsQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalAnalyticsQueries: t.procedure
    .input(ScopedAnalyticsQueryRequestSchema)
    .output(AnalyticsQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalDashboardSavedQueries: t.procedure
    .input(DashboardSavedQuerySchema)
    .output(DashboardSavedQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InternalDashboardSavedQueriesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DashboardSavedQuerySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalTopicsProjectsProjectIdReset: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        workspace_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalTopicsReset: t.procedure
    .input(
      type({
        workspace_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalTopicsProjectsProjectIdRun: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        workspace_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'night?': 'string',
        'ignore_backfill?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalTopicsProjectsProjectIdNight: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        workspace_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'night?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalUsageProjects: t.procedure
    .input(UsageProjectsRequestSchema)
    .output(UsageProjectsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InternalUsageBiDatasets: t.procedure.output(BiInformationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InternalUsageBiExperiments: t.procedure.output(BiInformationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InternalUsageBiSpans: t.procedure.output(BiInformationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InternalUsageWorkspaceSpanCountsBreakdown: t.procedure
    .output(UsageByWorkspaceProjectUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InternalUsageWorkspaceSpanCounts: t.procedure.output(SpansCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InternalUsageBiTraces: t.procedure.output(BiInformationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InternalUsageWorkspaceTraceCounts: t.procedure.output(TraceCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateAgentConfigsBlueprints: t.procedure
    .input(AgentConfigCreateWriteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAgentConfigsBlueprints: t.procedure
    .input(AgentConfigCreateWriteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskId: t.procedure
    .input(type({ project_id: 'string.uuid', mask_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentConfigsBlueprintsEnvironments: t.procedure
    .input(AgentConfigEnvUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId: t.procedure
    .input(type({ env_name: 'string', project_id: 'string.uuid', 'mask_id?': 'string.uuid' }))
    .output(AgentBlueprintPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId: t.procedure
    .input(type({ env_name: 'string', project_id: 'string.uuid', blueprint_name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId: t.procedure
    .input(type({ env_name: 'string', project_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsBlueprintId: t.procedure
    .input(type({ blueprint_id: 'string.uuid', 'mask_id?': 'string.uuid' }))
    .output(AgentBlueprintPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesName: t.procedure
    .input(type({ name: 'string', project_id: 'string.uuid', 'mask_id?': 'string.uuid' }))
    .output(AgentBlueprintPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectId: t.procedure
    .input(
      type({
        project_id: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(BlueprintPageHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltas: t.procedure
    .input(type({ blueprint_id: 'string.uuid' }))
    .output(AgentBlueprintPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectId: t.procedure
    .input(type({ project_id: 'string.uuid', 'mask_id?': 'string.uuid' }))
    .output(AgentBlueprintPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentConfigsBlueprintsRemoveKeys: t.procedure
    .input(AgentConfigRemoveValuesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentInsightsJobsProjectId: t.procedure
    .input(type({ projectId: 'string.uuid' }))
    .output(AgentInsightsJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentInsightsJobsProjectId: t.procedure
    .input(type({ projectId: 'string.uuid' }))
    .output(AgentInsightsJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAgentInsightsJobsProjectId: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        status: type("'enabled' | 'disabled'").describe('New status for the job'),
      }),
    )
    .output(AgentInsightsJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentInsightsJobsProjectIdTrigger: t.procedure
    .input(type({ projectId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAgentInsightsJobsProjectIdGuidance: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        guidance: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('Project guidance for Agent Insights runs. Empty or whitespace-only clears it'),
      }),
    )
    .output(AgentInsightsJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentInsightsIssues: t.procedure
    .input(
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
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(AgentInsightsIssuePageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentInsightsIssues: t.procedure.input(AgentInsightsReportSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateAgentInsightsIssuesIssueId: t.procedure
    .input(
      type({
        issue_id: 'string.uuid',
        project_id: 'string.uuid',
        'from_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(AgentInsightsIssueWithDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAgentInsightsIssuesIssueId: t.procedure
    .input(
      type({
        issue_id: 'string.uuid',
        project_id: 'string.uuid',
        status: "'open' | 'resolved' | 'closed'",
        'close_note?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'Why the issue is closed as not useful. Stored only with status closed; any other status clears it',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAlerts: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'sorting?': 'string',
        'filters?': 'string',
      }),
    )
    .output(AlertPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAlerts: t.procedure.input(AlertWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateAlertsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateAlertsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(AlertPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAlertsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'enabled?': 'boolean',
        'alert_type?': "'general' | 'slack' | 'pagerduty'",
        'metadata?': type({ '[string]': 'string' }),
        'custom_fields?': type({
          '[string]': type('string').describe(
            "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
          ),
        }).describe(
          "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
        ),
        webhook: WebhookWriteSchema,
        'triggers?': type(AlertTriggerWriteSchema).array(),
        'project_id?': type('string.uuid').describe(
          "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAlertsWebhooksExamples: t.procedure
    .input(type({ 'alert_type?': "'general' | 'slack' | 'pagerduty'" }))
    .output(WebhookExamplesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAlertsWebhooksTests: t.procedure
    .input(AlertWriteSchema)
    .output(WebhookTestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnalyticsQueries: t.procedure
    .input(ScopedAnalyticsQueryRequestSchema)
    .output(AnalyticsQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueuesIdItemsAdd: t.procedure
    .input(
      type({
        id: 'string.uuid',
        ids: type('string.uuid[]')
          .and(type('1 <= unknown[] <= 1000'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAnnotationQueues: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'name?': type('string').describe(
          'Filter annotation queues by name (partial match, case insensitive)',
        ),
        'filters?': 'string',
        'sorting?': 'string',
      }),
    )
    .output(AnnotationQueuePagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueues: t.procedure.input(AnnotationQueueWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateAnnotationQueuesBatch: t.procedure
    .input(AnnotationQueueBatchWriteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueuesDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateAnnotationQueuesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(AnnotationQueuePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAnnotationQueuesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
        'description?': 'string',
        'instructions?': 'string',
        'comments_enabled?': 'boolean',
        'feedback_definition_names?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'annotators_per_item?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'lock_timeout_seconds?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 3600',
        'automation?': AnnotationQueueAutomationSchema,
        'annotator_view?': AnnotationQueueAnnotatorViewSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAnnotationQueuesQueueIdLocks: t.procedure
    .input(type({ queueId: 'string.uuid' }))
    .output(LocksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAnnotationQueuesQueueIdItemsItemIdLock: t.procedure
    .input(type({ queueId: 'string.uuid', itemId: 'string.uuid' }))
    .output(LockResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueuesIdItemsDelete: t.procedure
    .input(
      type({
        id: 'string.uuid',
        ids: type('string.uuid[]')
          .and(type('1 <= unknown[] <= 1000'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueuesIdItemsSearch: t.procedure
    .input(
      type({
        id: 'string.uuid',
        ids: type('string.uuid[]')
          .and(type('1 <= unknown[] <= 1000'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(AnnotationQueueItemsPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAssertionResults: t.procedure.input(AssertionResultBatchSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateAttachmentList: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        project_id: 'string.uuid',
        entity_type: "'trace' | 'span'",
        entity_id: 'string.uuid',
        path: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(AttachmentPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAttachmentUploadComplete: t.procedure
    .input(CompleteMultipartUploadRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAttachmentDelete: t.procedure
    .input(CompleteMultipartUploadRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAttachmentDownload: t.procedure
    .input(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAttachmentUploadStart: t.procedure
    .input(StartMultipartUploadRequestSchema)
    .output(StartMultipartUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAttachmentUpload: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAuth: t.procedure.input(AuthDetailsHolderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateAuthWorkspace: t.procedure.output(WorkspaceNameHolderSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateAutomationsEvaluators: t.procedure
    .input(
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
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(AutomationRuleEvaluatorPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAutomationsEvaluators: t.procedure
    .input(AutomationRuleEvaluatorWriteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAutomationsEvaluatorsDelete: t.procedure
    .input(
      type({
        'project_id?': 'string.uuid',
        ids: type('string.uuid[]')
          .and(type('1 <= unknown[] <= 1000'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAutomationsEvaluatorsId: t.procedure
    .input(type({ 'project_id?': 'string.uuid', id: 'string.uuid' }))
    .output(AutomationRuleEvaluatorPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAutomationsEvaluatorsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        'sampling_rate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0)
          .atMost(1)
          .describe(
            'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
          ),
        'enabled?': 'boolean',
        'trigger_scope?': "'production' | 'experiment' | 'both'",
        'project_id?': type('string.uuid').describe(
          'Primary project ID (legacy field, maintained for backwards compatibility)',
        ),
        'project_ids?': type(
          type('string.uuid').describe(
            'Multiple project IDs (new field for multi-project support)',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Multiple project IDs (new field for multi-project support)'),
        'type?':
          "'llm_as_judge' | 'user_defined_metric_python' | 'trace_thread_llm_as_judge' | 'trace_thread_user_defined_metric_python' | 'span_llm_as_judge' | 'span_user_defined_metric_python'",
        action: "'evaluator' | 'annotation_queue_router'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAutomationsEvaluatorsIdLogs: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'trace_id?': type('string.uuid').describe('Only the logs about this trace'),
      }),
    )
    .output(LogPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatuses: t.procedure
    .input(type({ trace_id: 'string.uuid' }))
    .output(OnlineScoringStatusListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateChatCompletions: t.procedure
    .input(ChatCompletionRequestSchema)
    .output(ChatCompletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDashboards: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'name?': type('string').describe(
          'Filter dashboards by name (partial match, case insensitive)',
        ),
        'project_id?': 'string.uuid',
        'sorting?': 'string',
        'filters?': 'string',
      }),
    )
    .output(DashboardPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDashboards: t.procedure
    .input(DashboardWriteSchema)
    .output(DashboardPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDashboardsDashboardId: t.procedure
    .input(type({ dashboardId: 'string.uuid' }))
    .output(DashboardPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateDashboardsDashboardId: t.procedure
    .input(type({ dashboardId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateDashboardsDashboardId: t.procedure
    .input(
      type({
        dashboardId: 'string.uuid',
        'name?': type('string')
          .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
        'type?': "'multi_project' | 'experiments'",
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'config?': JsonNodePublicSchema,
      }),
    )
    .output(DashboardPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDashboardsDeleteBatch: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateDashboardsDashboardIdWidgetsWidgetIdQuery: t.procedure
    .input(
      type({
        dashboardId: 'string.uuid',
        widgetId: 'string',
        'interval_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Start of the date range, bound to {{window_start}} in the dashboard saved query. Omit for all time.',
        ),
        'interval_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'End of the date range, bound to {{window_end}} in the dashboard saved query. Omit for now.',
        ),
      }),
    )
    .output(AnalyticsQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdItemsChanges: t.procedure
    .input(
      type({ id: 'string.uuid', 'override?': 'boolean', body: DatasetItemChangesPublicSchema }),
    )
    .output(DatasetVersionPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateDatasetsItemsBatch: t.procedure.input(DatasetItemBatchUpdateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateDatasets: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'with_experiments_only?': 'boolean',
        'with_optimizations_only?': 'boolean',
        'prompt_id?': 'string.uuid',
        'project_id?': 'string.uuid',
        'name?': type('string').describe(
          'Filter datasets by name (partial match, case insensitive)',
        ),
        'sorting?': 'string',
        'filters?': 'string',
      }),
    )
    .output(DatasetPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasets: t.procedure.input(DatasetWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PrivateDatasetsItems: t.procedure.input(DatasetItemBatchWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateDatasetsItemsFromCsv: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateDatasetsItemsFromJson: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateDatasetsDatasetIdItemsFromSpans: t.procedure
    .input(
      type({
        dataset_id: 'string.uuid',
        span_ids: type(
          type(type('string.uuid').describe('Set of span IDs to add to the dataset')).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Set of span IDs to add to the dataset'),
        enrichment_options: SpanEnrichmentOptionsSchema,
        'evaluators?': type(EvaluatorItemSchema)
          .array()
          .describe('Optional evaluators to apply to the created items'),
        'execution_policy?': ExecutionPolicySchema,
        'field_mappings?': type({
          '[string]': type('string').describe(
            "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
          ),
        }).describe(
          "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsDatasetIdItemsFromTraces: t.procedure
    .input(
      type({
        dataset_id: 'string.uuid',
        trace_ids: type(
          type(type('string.uuid').describe('Set of trace IDs to add to the dataset')).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Set of trace IDs to add to the dataset'),
        enrichment_options: TraceEnrichmentOptionsSchema,
        'evaluators?': type(EvaluatorItemSchema)
          .array()
          .describe('Optional evaluators to apply to the created items'),
        'execution_policy?': ExecutionPolicySchema,
        'field_mappings?': type({
          '[string]': type('string').describe(
            "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
          ),
        }).describe(
          "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DatasetPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateDatasetsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'description?': type('string')
          .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'visibility?': "'private' | 'public'",
        'tags?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateDatasetsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateDatasetsDelete: t.procedure.input(DatasetIdentifierSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateDatasetsItemsDelete: t.procedure.input(DatasetItemsDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateDatasetsDeleteBatch: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateDatasetsExportJobsJobIdDownload: t.procedure
    .input(type({ jobId: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdExpansions: t.procedure
    .input(
      type({
        id: 'string.uuid',
        model: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The model to use for synthetic data generation'),
        'sample_count?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 200',
        ).describe('Number of synthetic samples to generate'),
        'preserve_fields?': type(
          type('string').describe('Fields to preserve patterns from original data'),
        )
          .array()
          .describe('Fields to preserve patterns from original data'),
        'variation_instructions?': type('string').describe(
          'Additional instructions for data variation',
        ),
        'custom_prompt?': type('string').describe(
          'Custom prompt to use for generation instead of auto-generated one',
        ),
        'max_completion_tokens?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 100',
        ).describe(
          'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
        ),
      }),
    )
    .output(DatasetExpansionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdItemsExperimentsItems: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        ).describe(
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
        'truncate?': type('boolean').describe(
          'Truncate image included in either input, output or metadata',
        ),
      }),
    )
    .output(DatasetItemPageCompareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsRetrieve: t.procedure
    .input(DatasetIdentifierPublicSchema)
    .output(DatasetPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdItemsExperimentsItemsStats: t.procedure
    .input(type({ id: 'string.uuid', experiment_ids: 'string', 'filters?': 'string' }))
    .output(ProjectStatsPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsExportJobsJobId: t.procedure
    .input(type({ jobId: 'string.uuid' }))
    .output(DatasetExportJobPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsExportJobs: t.procedure
    .output(type(DatasetExportJobPublicSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsItemsItemId: t.procedure
    .input(type({ itemId: 'string.uuid' }))
    .output(DatasetItemPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateDatasetsItemsItemId: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'id?': type('string.uuid').describe(
          'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
        ),
        'trace_id?': 'string.uuid',
        'span_id?': 'string.uuid',
        source: "'manual' | 'trace' | 'span' | 'sdk'",
        data: JsonNodeSchema,
        'description?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
        'tags?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'evaluators?': type(EvaluatorItemWriteSchema).array(),
        'execution_policy?': ExecutionPolicyWriteSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdItems: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'version?': type('string').describe(
          'Version hash or tag to fetch specific dataset version',
        ),
        'filters?': 'string',
        'truncate?': type('boolean').describe(
          'Truncate image included in either input, output or metadata',
        ),
      }),
    )
    .output(DatasetItemPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumns: t.procedure
    .input(type({ id: 'string.uuid', 'experiment_ids?': 'string' }))
    .output(PageColumnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateDatasetsExportJobsJobIdMarkViewed: t.procedure
    .input(type({ jobId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdExport: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DatasetExportJobPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsItemsExperimentsItemsStream: t.procedure
    .input(DatasetExperimentItemStreamRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsItemsStream: t.procedure
    .input(DatasetItemStreamRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdVersionsDiff: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DatasetVersionDiffSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdVersionsHashVersionHashTags: t.procedure
    .input(
      type({
        versionHash: 'string',
        id: 'string.uuid',
        tag: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateDatasetsIdVersionsVersionHashTagsTag: t.procedure
    .input(type({ versionHash: 'string', tag: 'string', id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdVersionsHashVersionHash: t.procedure
    .input(type({ versionHash: 'string', id: 'string.uuid' }))
    .output(DatasetVersionPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateDatasetsIdVersionsHashVersionHash: t.procedure
    .input(
      type({
        versionHash: 'string',
        id: 'string.uuid',
        'change_description?': type('string').describe(
          'Optional description of changes in this version',
        ),
        'tags_to_add?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('Optional list of tags to add to this version'),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 100'))
          .describe('Optional list of tags to add to this version'),
      }),
    )
    .output(DatasetVersionPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdVersions: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        id: 'string.uuid',
      }),
    )
    .output(DatasetVersionPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdVersionsRestore: t.procedure
    .input(
      type({
        id: 'string.uuid',
        version_ref: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Version hash or tag to restore from'),
      }),
    )
    .output(DatasetVersionPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdVersionsRetrieve: t.procedure
    .input(
      type({
        id: 'string.uuid',
        version_name: type('string')
          .and(/^v\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Version name in format 'vN' (e.g., 'v1', 'v373')"),
      }),
    )
    .output(DatasetVersionPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateEnvironments: t.procedure.output(EnvironmentPagePublicSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateEnvironments: t.procedure.input(EnvironmentWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateEnvironmentsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateEnvironmentsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(EnvironmentPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateEnvironmentsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': type('string')
          .and(/^[A-Za-z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        'color?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'position?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateExperimentsBatch: t.procedure.input(ExperimentBatchUpdateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PrivateExperimentsCancel: t.procedure.input(IdsHolderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateExperiments: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'datasetId?': 'string.uuid',
        'optimization_id?': 'string.uuid',
        'types?': 'string',
        'name?': type('string').describe(
          'Filter experiments by name (partial match, case insensitive)',
        ),
        'dataset_deleted?': 'boolean',
        'prompt_id?': 'string.uuid',
        'project_id?': 'string.uuid',
        'project_deleted?': 'boolean',
        'sorting?': 'string',
        'filters?': 'string',
        'experiment_ids?': type('string').describe(
          'Filter experiments by a list of experiment IDs',
        ),
        'force_sorting?': type('boolean').describe(
          'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
        ),
      }),
    )
    .output(ExperimentPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperiments: t.procedure.input(ExperimentWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateExperimentsItems: t.procedure.input(ExperimentItemsBatchSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateExperimentsItemsDelete: t.procedure
    .input(ExperimentItemsDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsDelete: t.procedure.input(DeleteIdsHolderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateExperimentsExecute: t.procedure
    .input(ExperimentExecutionRequestSchema)
    .output(ExperimentExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateExperimentsItemsBulk: t.procedure
    .input(ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateExperimentsFeedbackScoresNames: t.procedure
    .input(type({ 'experiment_ids?': 'string', 'project_id?': 'string.uuid' }))
    .output(FeedbackScoreNamesPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateExperimentsGroups: t.procedure
    .input(
      type({
        'groups?': 'string',
        'types?': 'string',
        'name?': type('string').describe(
          'Filter experiments by name (partial match, case insensitive)',
        ),
        'project_id?': 'string.uuid',
        'project_deleted?': 'boolean',
        'filters?': 'string',
      }),
    )
    .output(ExperimentGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateExperimentsGroupsAggregations: t.procedure
    .input(
      type({
        'groups?': 'string',
        'types?': 'string',
        'name?': type('string').describe(
          'Filter experiments by name (partial match, case insensitive)',
        ),
        'project_id?': 'string.uuid',
        'project_deleted?': type('boolean').describe('Filter experiments by deleted projects'),
        'filters?': 'string',
      }),
    )
    .output(ExperimentGroupAggregationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsFinish: t.procedure.input(DeleteIdsHolderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateExperimentsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ExperimentPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateExperimentsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': type('string').and(/(?s)^\s*(\S.*\S|\S)\s*$/),
        'metadata?': JsonNodeSchema,
        'tags?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('Tags'),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Tags'),
        'tags_to_add?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('Tags to add'),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Tags to add'),
        'tags_to_remove?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('Tags to remove'),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Tags to remove'),
        'type?': "'regular' | 'trial' | 'mini-batch' | 'mutation'",
        'status?': type("'running' | 'completed' | 'cancelled' | 'failed'").describe(
          'The status of the experiment',
        ),
        'experiment_scores?': type(ExperimentScoreSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateExperimentsItemsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ExperimentItemPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsItemsStream: t.procedure
    .input(ExperimentItemStreamRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsStream: t.procedure
    .input(ExperimentStreamRequestPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateFeedbackDefinitions: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'name?': type('string').describe(
          'Filter feedback definitions by name (partial match, case insensitive)',
        ),
        'type?': "'numerical' | 'categorical' | 'boolean'",
      }),
    )
    .output(FeedbackDefinitionPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateFeedbackDefinitions: t.procedure.input(FeedbackCreateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateFeedbackDefinitionsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(FeedbackPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateFeedbackDefinitionsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Optional description for the feedback definition'),
        type: "'numerical' | 'categorical' | 'boolean'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateFeedbackDefinitionsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateFeedbackDefinitionsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateGuardrailsModelsIdRunsRunIdCancel: t.procedure
    .input(type({ id: 'string.uuid', runId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateGuardrailsModels: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'name?': type('string').describe('Filter models by name (partial match, case insensitive)'),
        'usable_only?': type('boolean').describe(
          'Only the models with a serving run, the ones a rule can use',
        ),
        'latest_run_status?': type(
          "'queued' | 'running' | 'completed' | 'failed' | 'cancelled'",
        ).describe("Filter models by their latest run's status"),
        'sorting?': 'string',
      }),
    )
    .output(GuardrailModelPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateGuardrailsModels: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateGuardrailsModelsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(GuardrailModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateGuardrailsModelsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateGuardrailsModelsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        description: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateGuardrailsModelsIdRuns: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(GuardrailTrainingRunPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateGuardrailsModelsIdRuns: t.procedure
    .input(type({ id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateGuardrailsModelsIdRunsRunId: t.procedure
    .input(type({ id: 'string.uuid', runId: 'string.uuid' }))
    .output(GuardrailTrainingRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateGuardrailsPolicies: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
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
    )
    .output(GuardrailPolicyPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateGuardrailsPolicies: t.procedure.input(GuardrailPolicyWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateGuardrailsPoliciesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(GuardrailPolicyPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateGuardrailsPoliciesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The SDK names policies by name, so it is unique in the workspace, ignoring case',
          ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'execution_scope?': type("'on_request' | 'global'").describe(
          'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
        ),
        rules: type(type(GuardrailPolicyRuleWriteSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('At most one rule per type'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateGuardrailsPoliciesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateGuardrails: t.procedure.input(GuardrailBatchWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateGuardrailsValidations: t.procedure
    .input(GuardrailsValidationRequestSchema)
    .output(GuardrailsValidationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateInsightsViews: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'name?': type('string').describe(
          'Filter insights views by name (partial match, case insensitive)',
        ),
        'project_id?': 'string.uuid',
        'sorting?': 'string',
        'filters?': 'string',
      }),
    )
    .output(DashboardPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateInsightsViews: t.procedure
    .input(DashboardWriteSchema)
    .output(DashboardPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateInsightsViewsInsightsViewId: t.procedure
    .input(type({ insightsViewId: 'string.uuid' }))
    .output(DashboardPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateInsightsViewsInsightsViewId: t.procedure
    .input(type({ insightsViewId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateInsightsViewsInsightsViewId: t.procedure
    .input(
      type({
        insightsViewId: 'string.uuid',
        'name?': type('string')
          .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
        'type?': "'multi_project' | 'experiments'",
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'config?': JsonNodePublicSchema,
      }),
    )
    .output(DashboardPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateInsightsViewsDeleteBatch: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQuery: t.procedure
    .input(
      type({
        insightsViewId: 'string.uuid',
        widgetId: 'string',
        'interval_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Start of the date range, bound to {{window_start}} in the dashboard saved query. Omit for all time.',
        ),
        'interval_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'End of the date range, bound to {{window_end}} in the dashboard saved query. Omit for now.',
        ),
      }),
    )
    .output(AnalyticsQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLlmModels: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateLlmModelsProfiles: t.procedure
    .output(type({ '[string]': ModelParamsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLlmProviderKeyDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateLlmProviderKey: t.procedure.output(ProviderApiKeyPagePublicSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateLlmProviderKey: t.procedure.input(ProviderApiKeyWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateLlmProviderKeyId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ProviderApiKeyPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateLlmProviderKeyId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'api_key?': 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        'provider_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe(
            'Provider name - can be set to migrate legacy custom LLM or Bedrock providers to the new multi-provider format. Once set, it cannot be changed. Should only be set for custom LLM and Bedrock providers.',
          ),
        'headers?': type({ '[string]': 'string' }),
        'configuration?': type({ '[string]': 'string' }),
        'base_url?': 'string',
        'auth_config?': ProviderAuthConfigSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLlmProviderKeyOpenrouterRegion: t.procedure
    .output(OpenRouterRegionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLlmProviderKeyAuthConfigTest: t.procedure
    .input(ProviderAuthCheckSchema)
    .output(ResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersJobsJobIdLogs: t.procedure
    .input(
      type({
        jobId: 'string.uuid',
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(type(LocalRunnerLogEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersJobsJobIdLogs: t.procedure
    .input(type({ jobId: 'string.uuid', body: type(LocalRunnerLogEntrySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersJobsJobIdCancel: t.procedure
    .input(type({ jobId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdBridgeCommands: t.procedure
    .input(
      type({
        runnerId: 'string.uuid',
        type: "'ReadFile' | 'WriteFile' | 'EditFile' | 'ListFiles' | 'SearchFiles' | 'Exec'",
        args: JsonNodeSchema,
        'timeout_seconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BridgeCommandSubmitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersJobs: t.procedure
    .input(CreateLocalRunnerJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersRunnerId: t.procedure
    .input(type({ runnerId: 'string.uuid' }))
    .output(LocalRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateLocalRunnersRunnerId: t.procedure
    .input(type({ runnerId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandId: t.procedure
    .input(
      type({
        runnerId: 'string.uuid',
        commandId: 'string.uuid',
        'wait?': 'boolean',
        'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BridgeCommandSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersJobsJobId: t.procedure
    .input(type({ jobId: 'string.uuid' }))
    .output(LocalRunnerJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdHeartbeats: t.procedure
    .input(type({ runnerId: 'string.uuid', 'capabilities?': 'string[]' }))
    .output(LocalRunnerHeartbeatResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersRunnerIdJobs: t.procedure
    .input(
      type({
        runnerId: 'string.uuid',
        'project_id?': 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(LocalRunnerJobPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunners: t.procedure
    .input(
      type({
        project_id: 'string.uuid',
        'status?': "'pairing' | 'connected' | 'disconnected'",
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(LocalRunnerPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdBridgeCommandsNext: t.procedure
    .input(
      type({
        runnerId: 'string.uuid',
        'max_commands?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BridgeCommandBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdJobsNext: t.procedure
    .input(type({ runnerId: 'string.uuid' }))
    .output(type(LocalRunnerJobSchema).or('null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateLocalRunnersRunnerIdChecklist: t.procedure
    .input(type({ runnerId: 'string.uuid', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateLocalRunnersRunnerIdAgents: t.procedure
    .input(type({ runnerId: 'string.uuid', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResults: t.procedure
    .input(
      type({
        runnerId: 'string.uuid',
        commandId: 'string.uuid',
        status: "'pending' | 'picked_up' | 'completed' | 'failed' | 'timed_out'",
        'result?': JsonNodeSchema,
        'error?': JsonNodeSchema,
        'duration_ms?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersJobsJobIdResults: t.procedure
    .input(
      type({
        jobId: 'string.uuid',
        status: "'pending' | 'running' | 'completed' | 'failed' | 'cancelled'",
        'result?': JsonNodeSchema,
        'error?': 'string',
        'trace_id?': 'string.uuid',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateManualEvaluationSpans: t.procedure
    .input(ManualEvaluationRequestSchema)
    .output(ManualEvaluationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateManualEvaluationThreads: t.procedure
    .input(ManualEvaluationRequestSchema)
    .output(ManualEvaluationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateManualEvaluationTraces: t.procedure
    .input(ManualEvaluationRequestSchema)
    .output(ManualEvaluationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateOllamaModels: t.procedure
    .input(OllamaInstanceBaseUrlRequestSchema)
    .output(type(OllamaModelSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateOllamaTestConnection: t.procedure
    .input(OllamaInstanceBaseUrlRequestSchema)
    .output(OllamaConnectionTestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateOllieState: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PrivateOllieState: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1PrivateOllieState: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateOtelV1Traces: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateOptimizations: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'dataset_id?': 'string.uuid',
        'name?': type('string').describe(
          'Filter optimizations by name (partial match, case insensitive)',
        ),
        'dataset_name?': type('string').describe(
          'Filter optimizations by dataset name (partial match)',
        ),
        'dataset_deleted?': 'boolean',
        'project_id?': 'string.uuid',
        'filters?': 'string',
      }),
    )
    .output(OptimizationPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateOptimizations: t.procedure.input(OptimizationWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateOptimizations: t.procedure.input(OptimizationWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateOptimizationsDelete: t.procedure.input(DeleteIdsHolderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateOptimizationsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OptimizationPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateOptimizationsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': 'string',
        'status?': "'running' | 'completed' | 'cancelled' | 'initialized' | 'error'",
        'error_info?': ErrorInfoSchema,
        'metadata?': JsonListStringSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateOptimizationsStudioIdLogs: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OptimizationStudioLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePairingSessionsSessionIdActivate: t.procedure
    .input(
      type({
        sessionId: 'string.uuid',
        runner_name: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        hmac: type('string')
          .narrow((data, ctx) => [...data].length >= 43 || ctx.mustBe('at least 43 characters'))
          .narrow((data, ctx) => [...data].length <= 44 || ctx.mustBe('at most 44 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePairingSessions: t.procedure
    .input(CreateSessionRequestSchema)
    .output(CreateSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdAlerts: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'sorting?': 'string',
        'filters?': 'string',
      }),
    )
    .output(AlertPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdDashboards: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'name?': type('string').describe(
          'Filter dashboards by name (partial match, case insensitive)',
        ),
        'sorting?': 'string',
        'filters?': 'string',
      }),
    )
    .output(DashboardPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdDatasets: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'with_experiments_only?': 'boolean',
        'with_optimizations_only?': 'boolean',
        'name?': type('string').describe(
          'Filter datasets by name (partial match, case insensitive)',
        ),
        'sorting?': 'string',
        'filters?': 'string',
      }),
    )
    .output(DatasetPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdExperiments: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'datasetId?': 'string.uuid',
        'optimization_id?': 'string.uuid',
        'types?': 'string',
        'name?': type('string').describe(
          'Filter experiments by name (partial match, case insensitive)',
        ),
        'dataset_deleted?': 'boolean',
        'sorting?': 'string',
        'filters?': 'string',
        'experiment_ids?': type('string').describe(
          'Filter experiments by a list of experiment IDs',
        ),
        'force_sorting?': type('boolean').describe(
          'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
        ),
      }),
    )
    .output(ExperimentPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdOptimizations: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'dataset_id?': 'string.uuid',
        'dataset_name?': 'string',
        'name?': type('string').describe(
          'Filter optimizations by name (partial match, case insensitive)',
        ),
        'dataset_deleted?': 'boolean',
        'filters?': 'string',
      }),
    )
    .output(OptimizationPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdPrompts: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'name?': type('string').describe(
          'Filter prompts by name (partial match, case insensitive)',
        ),
        'sorting?': 'string',
        'filters?': 'string',
      }),
    )
    .output(PromptPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjects: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'name?': type('string').describe(
          'Filter projects by name (partial match, case insensitive)',
        ),
        'sorting?': 'string',
      }),
    )
    .output(ProjectPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjects: t.procedure.input(ProjectWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateProjectsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ProjectPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateProjectsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateProjectsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': type('string')
          .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'visibility?': "'private' | 'public'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateProjectsFeedbackScoresNames: t.procedure
    .input(type({ 'project_ids?': 'string' }))
    .output(FeedbackScoreNamesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsIdTokenUsageNames: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(TokenUsageNamesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsIdKpiCards: t.procedure
    .input(
      type({
        id: 'string.uuid',
        entity_type: "'traces' | 'spans' | 'threads'",
        'filters?': 'string',
        interval_start: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'interval_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(KpiCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsIdMetrics: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'metric_type?': type.enumerated(
          'FEEDBACK_SCORES',
          'TRACE_COUNT',
          'TOKEN_USAGE',
          'DURATION',
          'COST',
          'GUARDRAILS_FAILED_COUNT',
          'THREAD_COUNT',
          'THREAD_DURATION',
          'THREAD_FEEDBACK_SCORES',
          'SPAN_FEEDBACK_SCORES',
          'SPAN_COUNT',
          'SPAN_DURATION',
          'SPAN_TOKEN_USAGE',
          'TRACE_AVERAGE_DURATION',
          'TRACE_ERROR_RATE',
          'SPAN_AVERAGE_DURATION',
          'SPAN_COST',
          'SPAN_ERROR_RATE',
          'THREAD_AVERAGE_DURATION',
          'THREAD_COST',
        ),
        'interval?': "'HOURLY' | 'DAILY' | 'WEEKLY' | 'TOTAL'",
        'interval_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'interval_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'span_filters?': type(SpanFilterPublicSchema).array(),
        'trace_filters?': type(TraceFilterPublicSchema).array(),
        'thread_filters?': type(TraceThreadFilterPublicSchema).array(),
        'breakdown?': BreakdownConfigPublicSchema,
      }),
    )
    .output(ProjectMetricResponsePublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsStats: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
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
    )
    .output(ProjectStatsSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsRetrieve: t.procedure
    .input(ProjectRetrieveDetailedSchema)
    .output(ProjectDetailedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivatePrompts: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'name?': type('string').describe(
          'Filter prompts by name (partial match, case insensitive)',
        ),
        'project_id?': 'string.uuid',
        'sorting?': 'string',
        'filters?': 'string',
      }),
    )
    .output(PromptPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePrompts: t.procedure.input(PromptWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivatePromptsVersions: t.procedure
    .input(CreatePromptVersionDetailSchema)
    .output(PromptVersionDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivatePromptsVersions: t.procedure.input(PromptVersionBatchUpdateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivatePromptsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'mask_id?': 'string.uuid',
        'environment?': type('string')
          .and(/^[A-Za-z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
      }),
    )
    .output(PromptDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivatePromptsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'description?': type('string')
          .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'tags?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivatePromptsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivatePromptsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivatePromptsByCommitCommit: t.procedure
    .input(type({ commit: type('string').and(/^[a-zA-Z0-9]{8}$/) }))
    .output(PromptDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivatePromptsVersionsVersionId: t.procedure
    .input(type({ versionId: 'string.uuid' }))
    .output(PromptVersionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivatePromptsPromptIdVersionsByNumberVersionNumber: t.procedure
    .input(
      type({
        promptId: 'string.uuid',
        versionNumber: type('string')
          .and(/v\d+/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
      }),
    )
    .output(PromptVersionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivatePromptsIdVersions: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'search?': 'string',
        'sorting?': 'string',
        'filters?': 'string',
      }),
    )
    .output(PromptVersionPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePromptsRetrieveByCommits: t.procedure
    .input(PromptVersionCommitsRequestPublicSchema)
    .output(type(PromptVersionLinkPublicSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePromptsPromptIdVersionsVersionIdRestore: t.procedure
    .input(type({ promptId: 'string.uuid', versionId: 'string.uuid' }))
    .output(PromptVersionDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePromptsVersionsRetrieve: t.procedure
    .input(PromptVersionRetrieveDetailSchema)
    .output(PromptVersionDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePromptsVersionsRetrieveByIds: t.procedure
    .input(PromptVersionIdsRequestDetailSchema)
    .output(type(PromptVersionDetailSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivatePromptsVersionsVersionIdEnvironments: t.procedure
    .input(
      type({
        versionId: 'string.uuid',
        environments: type(
          type(
            type('string')
              .and(/^[A-Za-z0-9_-]+$/)
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
              ),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 100'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdActivities: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(RecentActivityPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateReportFailures: t.procedure
    .input(
      type({
        type: "'agent_insights'",
        project_id: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ReportFailurePageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateReportFailures: t.procedure.input(ReportFailureSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateProjectsProjectIdReportsReportIdComplete: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        reportId: 'string.uuid',
        'content?': 'string',
        status: "'pending' | 'completed' | 'failed'",
        'session_id?': 'string',
        'recommended_actions?': JsonNodeSchema,
        'failure_reason?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            "Why the report failed. Only 'out_of_credits' is acted on; any other value is recorded but renders as a generic failure.",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsProjectIdReportsGenerate: t.procedure
    .input(type({ projectId: 'string.uuid' }))
    .output(GenerateReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdReportsPreferences: t.procedure
    .input(type({ projectId: 'string.uuid' }))
    .output(ReportPreferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateProjectsProjectIdReportsPreferences: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'project_id?': 'string.uuid',
        'enabled?': 'boolean',
        'schedule_time?': type('string').and(/\d{2}:\d{2}:\d{2}/),
        'custom_prompt?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters')),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ReportPreferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdReports: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(OllieReportPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateRetentionRules: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'include_inactive?': 'boolean',
      }),
    )
    .output(RetentionRulePagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateRetentionRules: t.procedure
    .input(RetentionRuleWriteSchema)
    .output(RetentionRulePublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateRetentionRulesRuleId: t.procedure
    .input(type({ ruleId: 'string.uuid' }))
    .output(RetentionRulePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateRetentionRulesRuleId: t.procedure
    .input(type({ ruleId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateToggles: t.procedure.output(ServiceTogglesConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateSpansIdComments: t.procedure
    .input(
      type({
        id: 'string.uuid',
        text: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'source_queue_id?': 'string.uuid',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': 'string',
        'last_updated_by?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateSpansIdFeedbackScores: t.procedure
    .input(
      type({
        id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'category_name?': 'string',
        value: 'number >= -1000000000 & number <= 1000000000',
        'reason?': 'string',
        source: "'ui' | 'sdk' | 'online_scoring'",
        'source_queue_id?': 'string.uuid',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': 'string',
        'last_updated_by?': 'string',
        'value_by_author?': type({ '[string]': ValueEntrySchema }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateSpansBatch: t.procedure.input(SpanBatchWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateSpansBatch: t.procedure.input(SpanBatchUpdateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateSpans: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'project_name?': 'string',
        'project_id?': 'string.uuid',
        'trace_id?': 'string.uuid',
        'type?': "'general' | 'tool' | 'llm' | 'guardrail'",
        'filters?': 'string',
        'truncate?': type('boolean').describe(
          'Truncate input, output and metadata to slim payloads',
        ),
        'strip_attachments?': type('boolean').describe(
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
    )
    .output(SpanPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateSpans: t.procedure.input(SpanWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateSpansId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'strip_attachments?': type('boolean').describe(
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
        ),
      }),
    )
    .output(SpanPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateSpansId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateSpansId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'project_name?': type('string')
          .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('If null and project_id not specified, Default Project is assumed'),
        'project_id?': type('string.uuid').describe(
          'If null and project_name not specified, Default Project is assumed',
        ),
        trace_id: 'string.uuid',
        'parent_span_id?': 'string.uuid',
        'name?': 'string',
        'type?': "'general' | 'tool' | 'llm' | 'guardrail'",
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'input?': JsonListStringSchema,
        'output?': JsonListStringSchema,
        'metadata?': JsonListStringSchema,
        'model?': 'string',
        'provider?': 'string',
        'tags?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('Tags'),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Tags'),
        'tags_to_add?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('Tags to add'),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Tags to add'),
        'tags_to_remove?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('Tags to remove'),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Tags to remove'),
        'usage?': type({
          '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
        'total_estimated_cost?': 'number >= 0',
        'error_info?': ErrorInfoSchema,
        'ttft?': 'number',
        'source?': "'sdk' | 'experiment' | 'playground' | 'optimization' | 'evaluator'",
        'environment?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateSpansCommentsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateSpansIdFeedbackScoresDelete: t.procedure
    .input(
      type({
        id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'author?': 'string',
        'source_queue_id?': 'string.uuid',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateSpansFeedbackScoresNames: t.procedure
    .input(
      type({ 'project_id?': 'string.uuid', 'type?': "'general' | 'tool' | 'llm' | 'guardrail'" }),
    )
    .output(FeedbackScoreNamesPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateSpansSpanIdCommentsCommentId: t.procedure
    .input(type({ commentId: 'string.uuid', spanId: 'string.uuid' }))
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateSpansStats: t.procedure
    .input(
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
    )
    .output(ProjectStatsPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateSpansFeedbackScores: t.procedure.input(FeedbackScoreBatchSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateSpansSearch: t.procedure.input(SpanSearchStreamRequestPublicSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateSpansExists: t.procedure
    .input(
      type({
        'project_id?': 'string.uuid',
        'project_name?': 'string',
        'source?': type('string').describe(
          "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
        ),
      }),
    )
    .output(ExistenceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateSpansCommentsCommentId: t.procedure
    .input(
      type({
        commentId: 'string.uuid',
        'id?': 'string.uuid',
        text: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'source_queue_id?': 'string.uuid',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': 'string',
        'last_updated_by?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTopics: t.procedure
    .input(type({ project_id: 'string.uuid' }))
    .output(ProjectTopicsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesThreadsIdComments: t.procedure
    .input(
      type({
        id: 'string.uuid',
        text: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'source_queue_id?': 'string.uuid',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': 'string',
        'last_updated_by?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesIdComments: t.procedure
    .input(
      type({
        id: 'string.uuid',
        text: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'source_queue_id?': 'string.uuid',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': 'string',
        'last_updated_by?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateTracesIdFeedbackScores: t.procedure
    .input(
      type({
        id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'category_name?': 'string',
        value: 'number >= -1000000000 & number <= 1000000000',
        'reason?': 'string',
        source: "'ui' | 'sdk' | 'online_scoring'",
        'source_queue_id?': 'string.uuid',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': 'string',
        'last_updated_by?': 'string',
        'value_by_author?': type({ '[string]': ValueEntrySchema }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesBatch: t.procedure.input(TraceBatchWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateTracesBatch: t.procedure.input(TraceBatchUpdateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateTracesThreadsBatch: t.procedure.input(TraceThreadBatchUpdateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PrivateTracesThreadsClose: t.procedure
    .input(TraceThreadBatchIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTraces: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'project_name?': 'string',
        'project_id?': 'string.uuid',
        'filters?': 'string',
        'truncate?': type('boolean').describe(
          'Truncate input, output and metadata to slim payloads',
        ),
        'strip_attachments?': type('boolean').describe(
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
    )
    .output(TracePagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTraces: t.procedure.input(TraceWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateTracesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'strip_attachments?': type('boolean').describe(
          'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
        ),
      }),
    )
    .output(TracePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateTracesId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateTracesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'project_name?': type('string')
          .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('If null and project_id not specified, Default Project is assumed'),
        'project_id?': type('string.uuid').describe(
          'If null and project_name not specified, Default Project is assumed',
        ),
        'name?': 'string',
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'input?': JsonListStringSchema,
        'output?': JsonListStringSchema,
        'metadata?': JsonListStringSchema,
        'tags?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('Tags'),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Tags'),
        'tags_to_add?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('Tags to add'),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Tags to add'),
        'tags_to_remove?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('Tags to remove'),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Tags to remove'),
        'error_info?': ErrorInfoSchema,
        'thread_id?': 'string',
        'ttft?': 'number',
        'source?': "'sdk' | 'experiment' | 'playground' | 'optimization' | 'evaluator'",
        'environment?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesThreadsCommentsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateTracesThreadsFeedbackScoresDelete: t.procedure
    .input(DeleteThreadFeedbackScoresSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesCommentsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateTracesIdFeedbackScoresDelete: t.procedure
    .input(
      type({
        id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'author?': 'string',
        'source_queue_id?': 'string.uuid',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesThreadsDelete: t.procedure.input(DeleteTraceThreadsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateTracesDelete: t.procedure.input(BatchDeleteByProjectSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateTracesFeedbackScoresNames: t.procedure
    .input(type({ 'project_id?': 'string.uuid' }))
    .output(FeedbackScoreNamesPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesThreadsFeedbackScoresNames: t.procedure
    .input(type({ 'project_id?': 'string.uuid' }))
    .output(FeedbackScoreNamesPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesStats: t.procedure
    .input(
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
    )
    .output(ProjectStatsPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesThreadsThreadIdCommentsCommentId: t.procedure
    .input(type({ commentId: 'string.uuid', threadId: 'string.uuid' }))
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesThreadsStats: t.procedure
    .input(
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
    )
    .output(ProjectStatsPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesTraceIdCommentsCommentId: t.procedure
    .input(type({ commentId: 'string.uuid', traceId: 'string.uuid' }))
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesThreadsRetrieve: t.procedure
    .input(TraceThreadIdentifierSchema)
    .output(TraceThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesThreads: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'project_name?': 'string',
        'project_id?': 'string.uuid',
        'truncate?': type('boolean').describe(
          'Truncate input, output and metadata to slim payloads',
        ),
        'strip_attachments?': type('boolean').describe(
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
    )
    .output(TraceThreadPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateTracesThreadsOpen: t.procedure.input(TraceThreadIdentifierSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PrivateTracesThreadsFeedbackScores: t.procedure
    .input(FeedbackScoreBatchThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateTracesFeedbackScores: t.procedure.input(FeedbackScoreBatchSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateTracesThreadsSearch: t.procedure
    .input(TraceThreadSearchStreamRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesSearch: t.procedure
    .input(TraceSearchStreamRequestPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesExists: t.procedure
    .input(
      type({
        'project_id?': 'string.uuid',
        'project_name?': 'string',
        'source?': type('string').describe(
          "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
        ),
        'thread_only?': type('boolean').describe(
          'When true, only considers traces that belong to a thread (thread_id is set) — used by the Threads empty state.',
        ),
      }),
    )
    .output(ExistenceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateTracesThreadsThreadModelId: t.procedure
    .input(
      type({
        threadModelId: 'string.uuid',
        'tags?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'tags_to_add?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'tags_to_remove?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 50'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateTracesThreadsCommentsCommentId: t.procedure
    .input(
      type({
        commentId: 'string.uuid',
        'id?': 'string.uuid',
        text: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'source_queue_id?': 'string.uuid',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': 'string',
        'last_updated_by?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateTracesCommentsCommentId: t.procedure
    .input(
      type({
        commentId: 'string.uuid',
        'id?': 'string.uuid',
        text: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'source_queue_id?': 'string.uuid',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': 'string',
        'last_updated_by?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateViews: t.procedure
    .input(ViewCreateSchema)
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateViewsIdVersions: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ViewVersionPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateViewsIdVersions: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'summary?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('What changed, one line'),
        'author?': type("'user' | 'ollie' | 'agent'").describe(
          'Who produced the version: user (default), ollie or agent. Informational only',
        ),
        type: type("'html'").describe('View type'),
        engine_version: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        ).describe('HTML contract version the view was written against'),
        'libraries?': type(
          type(
            type('string')
              .and(/^[a-z][a-z0-9-]*$/)
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Libraries the host loads before the view runs; none when omitted'),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Libraries the host loads before the view runs; none when omitted'),
        inputs: type({ '[string]': ViewInputSchema }).describe(
          'Input name to data source, one or several; the view receives one data object with a key per input',
        ),
        html: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 1000000 || ctx.mustBe('at most 1000000 characters'),
          )
          .describe('The view: HTML, CSS and script rendered in a sandboxed iframe'),
      }),
    )
    .output(ViewVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateViewsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateViewsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateViewsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': type('string')
          .and(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Omit to keep the description; an empty or blank string clears it'),
      }),
    )
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateViewsIdVersionsVersion: t.procedure
    .input(
      type({
        id: 'string.uuid',
        version:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(ViewVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateViewsIdVersionsVersion: t.procedure
    .input(
      type({
        id: 'string.uuid',
        version:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateViewsIdCurrent: t.procedure
    .input(
      type({
        id: 'string.uuid',
        version: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        ).describe('An existing version number of the view, starting at 1'),
      }),
    )
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateWelcomeWizard: t.procedure.output(WelcomeWizardTrackingSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateWelcomeWizard: t.procedure.input(WelcomeWizardSubmissionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateWorkspacePermissions: t.procedure.output(WorkspaceUserPermissionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateWorkspacesCostsSummaries: t.procedure
    .input(WorkspaceMetricsSummaryRequestSchema)
    .output(ResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateWorkspacesConfigurations: t.procedure
    .output(WorkspaceConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateWorkspacesConfigurations: t.procedure
    .input(WorkspaceConfigurationSchema)
    .output(WorkspaceConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateWorkspacesConfigurations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateWorkspacesCosts: t.procedure
    .input(WorkspaceMetricsSummaryRequestSchema)
    .output(WorkspaceMetricResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateWorkspacesMetrics: t.procedure
    .input(WorkspaceMetricsSummaryRequestSchema)
    .output(WorkspaceMetricResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateWorkspacesMetricsSpans: t.procedure
    .input(WorkspaceSpanMetricRequestSchema)
    .output(WorkspaceMetricResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateWorkspacesTokenUsageNames: t.procedure
    .input(WorkspaceTokenUsageNamesRequestSchema)
    .output(TokenUsageNamesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateWorkspacesMetricsSummaries: t.procedure
    .input(WorkspaceMetricsSummaryRequestSchema)
    .output(WorkspaceMetricsSummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionRedirectDatasets: t.procedure
    .input(type({ dataset_id: 'string.uuid', 'workspace_name?': 'string', path: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionRedirectExperiments: t.procedure
    .input(
      type({
        dataset_id: 'string.uuid',
        experiment_id: 'string.uuid',
        'workspace_name?': 'string',
        path: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionRedirectOptimizations: t.procedure
    .input(
      type({
        dataset_id: 'string.uuid',
        optimization_id: 'string.uuid',
        'workspace_name?': 'string',
        path: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionRedirectProjects: t.procedure
    .input(type({ trace_id: 'string.uuid', 'workspace_name?': 'string', path: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
