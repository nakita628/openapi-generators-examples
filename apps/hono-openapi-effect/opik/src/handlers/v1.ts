import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ResponseSchema,
  RequestSchema,
  AnalyticsQueryResponseSchema,
  ErrorMessageSchema,
  AnalyticsQueryRequestSchema,
  ScopedAnalyticsQueryRequestSchema,
  DashboardSavedQuerySchema,
  UsageProjectsResponseSchema,
  UsageProjectsRequestSchema,
  BiInformationResponseSchema,
  UsageByWorkspaceProjectUserResponseSchema,
  SpansCountResponseSchema,
  TraceCountResponseSchema,
  ErrorMessageWriteSchema,
  AgentConfigCreateWriteSchema,
  AgentConfigEnvUpdateSchema,
  AgentBlueprintPublicSchema,
  ErrorMessagePublicSchema,
  BlueprintPageHistorySchema,
  ErrorMessageHistorySchema,
  AgentConfigRemoveValuesSchema,
  AgentConfigEnvSetByNameSchema,
  AgentInsightsJobSchema,
  AgentInsightsJobUpdateSchema,
  AgentInsightsGuidanceUpdateSchema,
  AgentInsightsIssuePageSchema,
  AgentInsightsIssueWithDetailsSchema,
  AgentInsightsReportSchema,
  AgentInsightsIssueUpdateSchema,
  AlertWriteSchema,
  BatchDeleteSchema,
  AlertPagePublicSchema,
  AlertPublicSchema,
  WebhookExamplesSchema,
  WebhookTestResultSchema,
  AnnotationQueueItemIdsSchema,
  AnnotationQueueWriteSchema,
  AnnotationQueueBatchWriteSchema,
  AnnotationQueuePagePublicSchema,
  AnnotationQueuePublicSchema,
  LocksResponseSchema,
  LockResponseSchema,
  AnnotationQueueItemsPublicSchema,
  AnnotationQueueItemIdsPublicSchema,
  AnnotationQueueUpdateSchema,
  AssertionResultBatchSchema,
  AttachmentPageSchema,
  CompleteMultipartUploadRequestSchema,
  StartMultipartUploadResponseSchema,
  StartMultipartUploadRequestSchema,
  AuthDetailsHolderSchema,
  WorkspaceNameHolderSchema,
  AutomationRuleEvaluatorWriteSchema,
  AutomationRuleEvaluatorPagePublicSchema,
  AutomationRuleEvaluatorPublicSchema,
  LogPageSchema,
  OnlineScoringStatusListSchema,
  AutomationRuleEvaluatorUpdateSchema,
  ChatCompletionResponseSchema,
  ChatCompletionRequestSchema,
  DashboardPublicSchema,
  DashboardWriteSchema,
  DashboardPagePublicSchema,
  DashboardWidgetQueryRequestSchema,
  DashboardUpdatePublicSchema,
  DatasetVersionPublicSchema,
  DatasetItemChangesPublicSchema,
  DatasetItemBatchUpdateSchema,
  DatasetWriteSchema,
  CommentSchema,
  DatasetItemSchema,
  ExperimentItemSchema,
  FeedbackScoreSchema,
  DatasetItemBatchWriteSchema,
  DatasetItemWriteSchema,
  CreateDatasetItemsFromSpansRequestSchema,
  CreateDatasetItemsFromTracesRequestSchema,
  DatasetIdentifierSchema,
  DatasetItemsDeleteSchema,
  DatasetExpansionResponseSchema,
  DatasetExpansionWriteSchema,
  DatasetItemPageCompareSchema,
  DatasetPagePublicSchema,
  DatasetPublicSchema,
  DatasetIdentifierPublicSchema,
  ProjectStatsPublicSchema,
  DatasetExportJobPublicSchema,
  DatasetItemPublicSchema,
  ExperimentItemPublicSchema,
  DatasetItemPagePublicSchema,
  PageColumnsSchema,
  DatasetExperimentItemStreamRequestSchema,
  DatasetItemStreamRequestSchema,
  DatasetUpdateSchema,
  DatasetVersionDiffSchema,
  DatasetVersionTagSchema,
  DatasetVersionPagePublicSchema,
  DatasetVersionRestorePublicSchema,
  DatasetVersionRetrieveRequestPublicSchema,
  DatasetVersionUpdatePublicSchema,
  EnvironmentWriteSchema,
  EnvironmentPagePublicSchema,
  EnvironmentPublicSchema,
  EnvironmentUpdateSchema,
  ExperimentBatchUpdateSchema,
  ExperimentUpdateSchema,
  IdsHolderSchema,
  ExperimentWriteSchema,
  ExperimentItemsBatchSchema,
  ExperimentItemsDeleteSchema,
  DeleteIdsHolderSchema,
  ExperimentExecutionResponseSchema,
  ExperimentExecutionRequestSchema,
  ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema,
  ExperimentPagePublicSchema,
  ExperimentPublicSchema,
  PromptVersionLinkPublicSchema,
  FeedbackScoreNamesPublicSchema,
  ExperimentGroupResponseSchema,
  ExperimentGroupAggregationsResponseSchema,
  ExperimentItemStreamRequestSchema,
  ExperimentStreamRequestPublicSchema,
  FeedbackCreateSchema,
  FeedbackDefinitionPagePublicSchema,
  FeedbackPublicSchema,
  FeedbackUpdateSchema,
  GuardrailModelSchema,
  GuardrailModelPageSchema,
  GuardrailTrainingRunSchema,
  GuardrailTrainingRunPageSchema,
  GuardrailModelUpdateSchema,
  GuardrailPolicyWriteSchema,
  GuardrailPolicyPagePublicSchema,
  GuardrailPolicyPublicSchema,
  GuardrailBatchWriteSchema,
  GuardrailsValidationResponseSchema,
  GuardrailsValidationRequestSchema,
  ModelParamsSchema,
  ProviderApiKeyPagePublicSchema,
  ProviderApiKeyPublicSchema,
  OpenRouterRegionResponseSchema,
  ProviderApiKeyWriteSchema,
  ResultSchema,
  ProviderAuthCheckSchema,
  ProviderApiKeyUpdateSchema,
  LocalRunnerLogEntrySchema,
  BridgeCommandSubmitResponseSchema,
  BridgeCommandSubmitRequestSchema,
  CreateLocalRunnerJobRequestSchema,
  BridgeCommandSchema,
  LocalRunnerJobSchema,
  LocalRunnerSchema,
  LocalRunnerHeartbeatResponseSchema,
  LocalRunnerHeartbeatRequestSchema,
  LocalRunnerJobPageSchema,
  LocalRunnerPageSchema,
  BridgeCommandBatchResponseSchema,
  BridgeCommandNextRequestSchema,
  BridgeCommandResultRequestSchema,
  LocalRunnerJobResultRequestSchema,
  ManualEvaluationResponseSchema,
  ManualEvaluationRequestSchema,
  OllamaModelSchema,
  OllamaInstanceBaseUrlRequestSchema,
  OllamaConnectionTestResponseSchema,
  OptimizationWriteSchema,
  OptimizationPagePublicSchema,
  OptimizationPublicSchema,
  OptimizationStudioLogSchema,
  OptimizationUpdateSchema,
  ActivateRequestSchema,
  CreateSessionResponseSchema,
  CreateSessionRequestSchema,
  PromptPagePublicSchema,
  ProjectWriteSchema,
  ProjectPagePublicSchema,
  ProjectPublicSchema,
  FeedbackScoreNamesSchema,
  TokenUsageNamesSchema,
  KpiCardResponseSchema,
  KpiCardRequestSchema,
  ProjectMetricResponsePublicSchema,
  ProjectMetricRequestPublicSchema,
  ProjectStatsSummarySchema,
  ProjectDetailedSchema,
  ErrorMessageDetailedSchema,
  ProjectRetrieveDetailedSchema,
  ProjectUpdateSchema,
  PromptWriteSchema,
  PromptVersionDetailSchema,
  ErrorMessageDetailSchema,
  CreatePromptVersionDetailSchema,
  PromptDetailSchema,
  PromptVersionPagePublicSchema,
  PromptVersionCommitsRequestPublicSchema,
  PromptVersionRetrieveDetailSchema,
  PromptVersionIdsRequestDetailSchema,
  PromptVersionEnvironmentUpdateSchema,
  PromptUpdatableSchema,
  PromptVersionBatchUpdateSchema,
  RecentActivityPagePublicSchema,
  ReportFailureSchema,
  ReportFailurePageSchema,
  ReportCompleteRequestSchema,
  GenerateReportResponseSchema,
  ReportPreferenceSchema,
  OllieReportPageSchema,
  RetentionRulePublicSchema,
  RetentionRuleWriteSchema,
  RetentionRulePagePublicSchema,
  ServiceTogglesConfigSchema,
  SpanBatchUpdateSchema,
  SpanUpdateSchema,
  SpanWriteSchema,
  SpanBatchWriteSchema,
  DeleteFeedbackScoreSchema,
  SpanPublicSchema,
  SpanPagePublicSchema,
  FeedbackScoreBatchSchema,
  SpanSearchStreamRequestPublicSchema,
  ExistenceResponseSchema,
  ProjectTopicsSchema,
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
  TracePublicSchema,
  TraceThreadSchema,
  TraceThreadIdentifierSchema,
  TraceThreadPageSchema,
  TracePagePublicSchema,
  FeedbackScoreBatchThreadSchema,
  TraceThreadSearchStreamRequestSchema,
  TraceSearchStreamRequestPublicSchema,
  ViewSchema,
  ViewVersionSchema,
  ViewCreateSchema,
  ViewVersionCreateSchema,
  ViewVersionPageSchema,
  ViewCurrentVersionSchema,
  ViewUpdateSchema,
  WelcomeWizardTrackingSchema,
  WelcomeWizardSubmissionSchema,
  WorkspaceUserPermissionsSchema,
  WorkspaceMetricsSummaryRequestSchema,
  WorkspaceMetricResponseSchema,
  WorkspaceConfigurationSchema,
  WorkspaceSpanMetricRequestSchema,
  WorkspaceTokenUsageNamesRequestSchema,
  WorkspaceMetricsSummaryResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/internal/agent-insights/enrollment',
    describeRoute({
      tags: ['Agent Insights enrollment'],
      summary: 'Enrol projects in the auto-first-run rollout',
      description:
        'Enrols the given projects, creating their job row if needed, or clears their enrolment. Idempotent.',
      operationId: 'enrolProjectsInAutoFirstRun',
      responses: {
        '200': {
          description: 'Enrollment result',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(RequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/analytics-queries/projects/:projectId',
    describeRoute({
      tags: ['System analytics queries'],
      summary: 'Execute Agent Insights free-form SQL',
      description:
        "Runs Ollie-generated read-only SQL bounded to the caller's workspace and the requested project. Returns 501 when the Agent Insights toggle is off.",
      operationId: 'executeAnalyticsQuery',
      responses: {
        '200': {
          description: 'Query results',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '501': { description: 'Agent Insights queries are not enabled' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AnalyticsQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/analytics-queries',
    describeRoute({
      tags: ['System analytics queries'],
      summary: 'Execute free-form analytics SQL',
      description:
        "Runs read-only SQL bounded to the caller's workspace. Supply project_id to restrict traces, spans, feedback scores and trace threads to one project, or omit it to cover the whole workspace. Experiments, experiment items and dataset items always cover the whole workspace.",
      operationId: 'executeScopedAnalyticsQuery',
      responses: {
        '200': {
          description: 'Query results',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '501': {
          description:
            'Agent Insights is disabled, or Custom Charts is not enabled for this workspace',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ScopedAnalyticsQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/dashboard-saved-queries',
    describeRoute({
      tags: ['Dashboard saved queries'],
      summary: 'Save a chart query',
      description:
        'Saves the query of an Ollie chart so a dashboard widget can reference it by id.',
      operationId: 'createDashboardSavedQuery',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/internal/dashboard-saved-queries/{id}',
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardSavedQuerySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '501': { description: 'Ollie or Custom Charts is not enabled for this workspace' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DashboardSavedQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/internal/dashboard-saved-queries/:id',
    describeRoute({
      tags: ['Dashboard saved queries'],
      summary: 'Get a chart query',
      description: 'Gets a dashboard saved query by id.',
      operationId: 'getDashboardSavedQuery',
      responses: {
        '200': {
          description: 'Dashboard saved query',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardSavedQuerySchema)),
            },
          },
        },
        '404': { description: 'Not found' },
        '501': { description: 'Ollie or Custom Charts is not enabled for this workspace' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/projects/:projectId/reset',
    describeRoute({
      tags: ['Topics'],
      summary: "Forget a project's topic list",
      description:
        "Deletes the project's topics and clears the list on its topic_projects row, in one transaction, so its next discovery run, planned or by hand, builds a new list. The row's run and vectors backfill state stay. The workspace is opted in to topics at stage build or later, and the project has a topic_projects row and no run in flight.",
      operationId: 'resetProjectTopics',
      responses: {
        '204': { description: 'The list is forgotten' },
        '409': {
          description:
            'The workspace is not opted in at stage build or later, or topics are off, or the project has no topic_projects row or a run in flight; nothing changed',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/reset',
    describeRoute({
      tags: ['Topics'],
      summary: "Forget a workspace's topic lists",
      description:
        'Resets, as the project reset does, every project of the workspace that has a saved list, topics.storage.deleteBatchSize projects per transaction. A project with a run in flight keeps its list and is listed in the answer. The workspace is opted in to topics at stage build or later.',
      operationId: 'resetWorkspaceTopics',
      responses: {
        '200': {
          description:
            'The counts of lists reset and of projects skipped for a run in flight, with the skipped project ids',
        },
        '409': {
          description:
            'The workspace is not opted in at stage build or later, or topics are off; nothing changed',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/projects/:projectId/run',
    describeRoute({
      tags: ['Topics'],
      summary: "Run a project's topics now",
      description:
        "Queues the project's discovery run and returns its run id; any pod runs it. The run's outcome is on the project's topic_projects row while it is the project's latest run, and in the run's logs. The window ends at the start of the night date (UTC; default today, at most tomorrow, at least the vectors backfill window ago). The workspace is opted in to topics at stage build or later, the window holds topics.run.minVectors vectors of the project, and the project has no list and no run in flight. The project's vectors backfill must have drained: ignore_backfill=true builds it from the vectors it has so far. A failed discovery run's retry wait and topics.runs.maxInFlight do not apply.",
      operationId: 'runProjectTopics',
      responses: {
        '202': { description: 'The run is queued' },
        '400': {
          description:
            'The night is not a date, is after tomorrow, or is longer ago than the vectors backfill window',
        },
        '409': {
          description:
            'The workspace is not opted in at stage build or later, or topics are off, the window is too small, a run is in flight, the project has a list, or its vectors backfill has not drained',
        },
        '503': { description: 'The run could not be started; nothing is queued, try again' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          night: Schema.optionalKey(Schema.String),
          ignore_backfill: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/projects/:projectId/night',
    describeRoute({
      tags: ['Topics'],
      summary: "Run a project's nightly update now",
      description:
        "Queues the project's nightly update for the night date (UTC; default today, at most tomorrow, at least the vectors backfill window ago) and returns its run id; any pod runs it. Its window ends at the night's start. The run's outcome is on the project's topic_projects row while it is the project's latest run, and in the run's logs. The workspace is opted in to topics at stage nightly or later, the project has a list whose window ends before the night, its window holds topics.run.minVectors vectors, and it has no run in flight. topics.runs.maxInFlight and the night's budget do not apply, and the project's night fields are not written.",
      operationId: 'runProjectTopicsNight',
      responses: {
        '202': { description: 'The run is queued' },
        '400': {
          description:
            'The night is not a date, is after tomorrow, or is longer ago than the vectors backfill window',
        },
        '409': {
          description:
            'The workspace is not opted in at stage nightly or later, or topics are off, the night would skip the project (reason no_list, deleted, already_saved or small, named in the message), or a run is in flight',
        },
        '503': { description: 'The run could not be started; nothing is queued, try again' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          night: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/usage/projects',
    describeRoute({
      tags: ['System usage'],
      summary: 'Find projects across workspaces by ids or name',
      description:
        'Find projects across the given workspaces, optionally narrowed by project ids or a case-insensitive name substring. Unknown or deleted projects are omitted.',
      operationId: 'findUsageProjects',
      responses: {
        '200': {
          description: 'UsageProjectsResponse resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UsageProjectsResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UsageProjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/internal/usage/bi-datasets',
    describeRoute({
      tags: ['System usage'],
      summary: 'Get datasets information for BI events',
      description: 'Get datasets information for BI events per user per workspace',
      operationId: 'getDatasetBiInfo',
      responses: {
        '200': {
          description: 'Datasets BiInformationResponse resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BiInformationResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/internal/usage/bi-experiments',
    describeRoute({
      tags: ['System usage'],
      summary: 'Get experiments information for BI events',
      description: 'Get experiments information for BI events per user per workspace',
      operationId: 'getExperimentBiInfo',
      responses: {
        '200': {
          description: 'Experiments BiInformationResponse resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BiInformationResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/internal/usage/bi-spans',
    describeRoute({
      tags: ['System usage'],
      summary: 'Get spans information for BI events',
      description: 'Get spans information for BI events per user per workspace',
      operationId: 'getSpansBiInfo',
      responses: {
        '200': {
          description: 'Spans BiInformationResponse resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BiInformationResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/internal/usage/workspace-span-counts-breakdown',
    describeRoute({
      tags: ['System usage'],
      summary: 'Get spans count on previous day grouped by workspace, project and user',
      description: 'Get spans count on previous day grouped by workspace, project and user',
      operationId: 'getSpansCountBreakdownForWorkspaces',
      responses: {
        '200': {
          description: 'UsageByWorkspaceProjectUserResponse resource',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UsageByWorkspaceProjectUserResponseSchema),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/internal/usage/workspace-span-counts',
    describeRoute({
      tags: ['System usage'],
      summary: 'Get spans count on previous day for all available workspaces',
      description: 'Get spans count on previous day for all available workspaces',
      operationId: 'getSpansCountForWorkspaces',
      responses: {
        '200': {
          description: 'SpanCountResponse resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpansCountResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/internal/usage/bi-traces',
    describeRoute({
      tags: ['System usage'],
      summary: 'Get traces information for BI events',
      description: 'Get traces information for BI events per user per workspace',
      operationId: 'getTracesBiInfo',
      responses: {
        '200': {
          description: 'Traces BiInformationResponse resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BiInformationResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/internal/usage/workspace-trace-counts',
    describeRoute({
      tags: ['System usage'],
      summary: 'Get traces count on previous day for all available workspaces',
      description: 'Get traces count on previous day for all available workspaces',
      operationId: 'getTracesCountForWorkspaces',
      responses: {
        '200': {
          description: 'TraceCountResponse resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TraceCountResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-configs/blueprints',
    describeRoute({
      tags: ['Agent Configs'],
      summary: 'Create optimizer config with initial blueprint',
      description:
        'Creates a new optimizer config with initial blueprint. Fails if the project already has a config.',
      operationId: 'createAgentConfig',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/agent-configs/blueprints/{blueprint_id}',
            },
          },
        },
        '400': {
          description: 'Bad Request (e.g. MASK type not allowed)',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageWriteSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageWriteSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict (config already exists)',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageWriteSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AgentConfigCreateWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/agent-configs/blueprints',
    describeRoute({
      tags: ['Agent Configs'],
      summary: 'Add blueprint to existing config',
      description:
        'Adds a new blueprint to an existing optimizer config. Fails if the project has no config yet.',
      operationId: 'updateAgentConfig',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/agent-configs/blueprints/{blueprint_id}',
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageWriteSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found (no config for project)',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageWriteSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AgentConfigCreateWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-configs/blueprints/projects/:project_id/masks/:mask_id',
    describeRoute({
      tags: ['Agent Configs'],
      summary: 'Create blueprint from mask',
      description:
        "Creates a new blueprint by applying a mask's changes on top of the latest blueprint for the project.",
      operationId: 'createBlueprintFromMask',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/agent-configs/blueprints/{blueprint_id}',
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageWriteSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found (no config or mask not found)',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageWriteSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isUUID()),
          mask_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-configs/blueprints/environments',
    describeRoute({
      tags: ['Agent Configs'],
      summary: 'Create or update environments',
      description: 'Creates or updates environment-to-blueprint mappings',
      operationId: 'createOrUpdateEnvs',
      responses: {
        '204': { description: 'Environments updated' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AgentConfigEnvUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    describeRoute({
      tags: ['Agent Configs'],
      summary: 'Retrieve blueprint by environment',
      description: 'Retrieves the blueprint associated with a specific environment',
      operationId: 'getBlueprintByEnv',
      responses: {
        '200': {
          description: 'Blueprint retrieved',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentBlueprintPublicSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          env_name: Schema.String,
          project_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    describeRoute({
      tags: ['Agent Configs'],
      summary: 'Set environment by blueprint name',
      description: 'Sets an environment to point to a blueprint identified by name',
      operationId: 'setEnvByBlueprintName',
      responses: {
        '204': { description: 'Environment updated' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          env_name: Schema.String,
          project_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AgentConfigEnvSetByNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    describeRoute({
      tags: ['Agent Configs'],
      summary: 'Delete environment',
      description: 'Soft-deletes an environment by setting its ended_at timestamp',
      operationId: 'deleteEnv',
      responses: {
        '204': { description: 'Environment deleted' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          env_name: Schema.String,
          project_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/:blueprint_id',
    describeRoute({
      tags: ['Agent Configs'],
      summary: 'Retrieve blueprint by ID',
      description: 'Retrieves a specific blueprint by its ID',
      operationId: 'getBlueprintById',
      responses: {
        '200': {
          description: 'Blueprint retrieved',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentBlueprintPublicSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ blueprint_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/projects/:project_id/names/:name',
    describeRoute({
      tags: ['Agent Configs'],
      summary: 'Retrieve blueprint by name',
      description: 'Retrieves a specific blueprint by its name within a project',
      operationId: 'getBlueprintByName',
      responses: {
        '200': {
          description: 'Blueprint retrieved',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentBlueprintPublicSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, project_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/history/projects/:project_id',
    describeRoute({
      tags: ['Agent Configs'],
      summary: 'Get blueprint history',
      description: 'Retrieves paginated blueprint history for a project',
      operationId: 'getBlueprintHistory',
      responses: {
        '200': {
          description: 'History retrieved',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BlueprintPageHistorySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageHistorySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageHistorySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/:blueprint_id/deltas',
    describeRoute({
      tags: ['Agent Configs'],
      summary: 'Retrieve delta by blueprint ID',
      description: 'Retrieves only the changes (delta) introduced in a specific blueprint',
      operationId: 'getDeltaById',
      responses: {
        '200': {
          description: 'Delta retrieved',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentBlueprintPublicSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ blueprint_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/latest/projects/:project_id',
    describeRoute({
      tags: ['Agent Configs'],
      summary: 'Retrieve latest blueprint',
      description: 'Retrieves the latest blueprint for a project',
      operationId: 'getLatestBlueprint',
      responses: {
        '200': {
          description: 'Blueprint retrieved',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentBlueprintPublicSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-configs/blueprints/remove-keys',
    describeRoute({
      tags: ['Agent Configs'],
      summary: 'Remove configuration parameters',
      description:
        'Removes configuration parameters by creating a new blueprint that closes the specified keys. Returns 204 if no changes were needed (idempotent).',
      operationId: 'removeConfigKeys',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/agent-configs/blueprints/{blueprint_id}',
            },
          },
        },
        '204': { description: 'No changes needed (no config or keys already removed)' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AgentConfigRemoveValuesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-insights/jobs/:projectId',
    describeRoute({
      tags: ['Agent Insights Jobs'],
      summary: 'Get Agent Insights job',
      description:
        'Returns the Agent Insights job for the (workspace, project), or 404 if none exists.',
      operationId: 'getAgentInsightsJob',
      responses: {
        '200': {
          description: 'Job',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentInsightsJobSchema)),
            },
          },
        },
        '404': { description: 'Job not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-insights/jobs/:projectId',
    describeRoute({
      tags: ['Agent Insights Jobs'],
      summary: 'Create Agent Insights job',
      description:
        'Creates the Agent Insights job for a project, disabled: the daily schedule stays off until the job is enabled with PATCH. 409 if one already exists.',
      operationId: 'createAgentInsightsJob',
      responses: {
        '201': {
          description: 'Job created',
          headers: {
            Location: {
              description: 'URI of the created job',
              style: 'simple',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentInsightsJobSchema)),
            },
          },
        },
        '404': { description: 'Project not found' },
        '409': { description: 'Job already exists' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/agent-insights/jobs/:projectId',
    describeRoute({
      tags: ['Agent Insights Jobs'],
      summary: 'Update Agent Insights job',
      description:
        'Partially updates the Agent Insights job for a project (e.g. status; never deletes). Returns the updated job, or 404 if none exists.',
      operationId: 'updateAgentInsightsJob',
      responses: {
        '200': {
          description: 'Job updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentInsightsJobSchema)),
            },
          },
        },
        '404': { description: 'Job not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AgentInsightsJobUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-insights/jobs/:projectId/trigger',
    describeRoute({
      tags: ['Agent Insights Jobs'],
      summary: 'Trigger Agent Insights job',
      description:
        'Triggers an immediate report run for an existing job (over the last 24h). Fire-and-forget; returns 202. 404 if none exists.',
      operationId: 'triggerAgentInsightsJob',
      responses: {
        '202': { description: 'Run accepted' },
        '404': { description: 'Job not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/agent-insights/jobs/:projectId/guidance',
    describeRoute({
      tags: ['Agent Insights Jobs'],
      summary: 'Update Agent Insights project guidance',
      description:
        'Saves the project guidance sent to every Agent Insights run, creating the job (disabled) if the project has none. Empty or whitespace-only clears it. The guidance version is bumped only when the text changes. 404 while guidance is not enabled.',
      operationId: 'updateAgentInsightsGuidance',
      responses: {
        '200': {
          description: 'Job with the saved guidance',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentInsightsJobSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Project not found, or guidance not enabled',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Guidance missing or over the length limit',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AgentInsightsGuidanceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-insights/issues',
    describeRoute({
      tags: ['Agent Insights'],
      summary: 'Find agent insights issues',
      description:
        'Returns a paginated list of issues that have at least one detail row within the requested time window, with metrics aggregated over the window',
      operationId: 'findAgentInsightsIssues',
      responses: {
        '200': {
          description: 'Issues page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentInsightsIssuePageSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isUUID()),
          from_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          to_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(Schema.Literals(['open', 'resolved', 'closed'])),
          severity: Schema.optionalKey(Schema.Literals(['critical', 'high', 'medium', 'low'])),
          sorting: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-insights/issues',
    describeRoute({
      tags: ['Agent Insights'],
      summary: 'Store agent insights report results',
      description:
        'Upserts the detected issues and their per-day metrics for the given report day in a single transaction. Issue status is never modified by this endpoint.',
      operationId: 'reportAgentInsightsIssues',
      responses: {
        '204': { description: 'Report stored' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Project not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AgentInsightsReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-insights/issues/:issue_id',
    describeRoute({
      tags: ['Agent Insights'],
      summary: 'Get agent insights issue by id',
      description:
        'Returns the issue together with its per-day breakdown within the requested time window',
      operationId: 'getAgentInsightsIssueById',
      responses: {
        '200': {
          description: 'Issue with details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentInsightsIssueWithDetailsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issue_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isUUID()),
          from_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          to_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/agent-insights/issues/:issue_id',
    describeRoute({
      tags: ['Agent Insights'],
      summary: 'Update agent insights issue status',
      description:
        'Moves an issue through its lifecycle: open, resolved or closed. close_note is kept only with closed; any other status clears it',
      operationId: 'updateAgentInsightsIssue',
      responses: {
        '204': { description: 'Issue updated' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Missing project_id or status, or close_note over the length limit',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issue_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AgentInsightsIssueUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/alerts',
    describeRoute({
      tags: ['Alerts'],
      summary: 'Find alerts',
      description: 'Find alerts',
      operationId: 'findAlerts',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertPagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/alerts',
    describeRoute({
      tags: ['Alerts'],
      summary: 'Create alert',
      description: 'Create alert',
      operationId: 'createAlert',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/alerts/{alertId}',
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AlertWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/alerts/delete',
    describeRoute({
      tags: ['Alerts'],
      summary: 'Delete alert batch',
      description: 'Delete multiple alerts by their IDs',
      operationId: 'deleteAlertBatch',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/alerts/:id',
    describeRoute({
      tags: ['Alerts'],
      summary: 'Get Alert by id',
      description: 'Get Alert by id',
      operationId: 'getAlertById',
      responses: {
        '200': {
          description: 'Alert resource',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AlertPublicSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/alerts/:id',
    describeRoute({
      tags: ['Alerts'],
      summary: 'Update alert',
      description: 'Update alert',
      operationId: 'updateAlert',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AlertWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/alerts/webhooks/examples',
    describeRoute({
      tags: ['Alerts'],
      summary: 'Get webhook payload examples',
      description:
        'Get webhook payload examples for all alert event types, optionally filtered by alert type',
      operationId: 'getWebhookExamples',
      responses: {
        '200': {
          description: 'Webhook examples',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookExamplesSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alert_type: Schema.optionalKey(Schema.Literals(['general', 'slack', 'pagerduty'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/alerts/webhooks/tests',
    describeRoute({
      tags: ['Alerts'],
      summary: 'Test alert webhook',
      description: 'Test alert webhook',
      operationId: 'testWebhook',
      responses: {
        '200': {
          description: 'Webhook test',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookTestResultSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AlertWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/analytics-queries',
    describeRoute({
      tags: ['Analytics queries'],
      summary: 'Run free-form analytics SQL',
      description:
        "Runs read-only SQL bounded to the caller's workspace. Supply project_id to restrict traces, spans, feedback scores and trace threads to one project, or omit it to cover the whole workspace. Experiments, experiment items and dataset items always cover the whole workspace. Returns 501 when Custom Charts or its public endpoints are not enabled.",
      operationId: 'runAnalyticsQuery',
      responses: {
        '200': {
          description: 'Query results',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description:
            'Too many queries, or too many running at once in this workspace; retry after the Retry-After delay',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '501': { description: 'Custom Charts or its public endpoints are not enabled' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ScopedAnalyticsQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/:id/items/add',
    describeRoute({
      tags: ['Annotation Queues'],
      summary: 'Add items to annotation queue',
      description: 'Add traces or threads to annotation queue',
      operationId: 'addItemsToAnnotationQueue',
      responses: {
        '204': { description: 'No content' },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AnnotationQueueItemIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/annotation-queues',
    describeRoute({
      tags: ['Annotation Queues'],
      summary: 'Find annotation queues',
      description: 'Find annotation queues with filtering and sorting',
      operationId: 'findAnnotationQueues',
      responses: {
        '200': {
          description: 'Annotation queues page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnnotationQueuePagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter annotation queues by name (partial match, case insensitive)',
            }),
          ),
          filters: Schema.optionalKey(Schema.String),
          sorting: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues',
    describeRoute({
      tags: ['Annotation Queues'],
      summary: 'Create annotation queue',
      description: 'Create annotation queue for human annotation workflows',
      operationId: 'createAnnotationQueue',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/traces/{annotationId}',
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AnnotationQueueWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/batch',
    describeRoute({
      tags: ['Annotation Queues'],
      summary: 'Create annotation queue batch',
      description: 'Create multiple annotation queues for human annotation workflows',
      operationId: 'createAnnotationQueueBatch',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AnnotationQueueBatchWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/delete',
    describeRoute({
      tags: ['Annotation Queues'],
      summary: 'Delete annotation queue batch',
      description: 'Delete multiple annotation queues by their IDs',
      operationId: 'deleteAnnotationQueueBatch',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/annotation-queues/:id',
    describeRoute({
      tags: ['Annotation Queues'],
      summary: 'Get annotation queue by id',
      description: 'Get annotation queue by id',
      operationId: 'getAnnotationQueueById',
      responses: {
        '200': {
          description: 'Annotation queue resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnnotationQueuePublicSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/annotation-queues/:id',
    describeRoute({
      tags: ['Annotation Queues'],
      summary: 'Update annotation queue',
      description: 'Update annotation queue by id',
      operationId: 'updateAnnotationQueue',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AnnotationQueueUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/annotation-queues/:queueId/locks',
    describeRoute({
      tags: ['Annotation Queues'],
      summary: 'Get all active locks for an annotation queue',
      description: 'Returns lock status for all actively locked items in the queue',
      operationId: 'getAnnotationQueueLocks',
      responses: {
        '200': {
          description: 'Queue locks',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LocksResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/annotation-queues/:queueId/items/:itemId/lock',
    describeRoute({
      tags: ['Annotation Queues'],
      summary: 'Create or extend annotation queue item lock',
      description:
        'Claim an annotation queue item for the current user, or extend an existing lock',
      operationId: 'lockAnnotationQueueItem',
      responses: {
        '200': {
          description: 'Lock result',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LockResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queueId: Schema.String.check(Schema.isUUID()),
          itemId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/:id/items/delete',
    describeRoute({
      tags: ['Annotation Queues'],
      summary: 'Remove items from annotation queue',
      description: 'Remove items from annotation queue',
      operationId: 'removeItemsFromAnnotationQueue',
      responses: {
        '204': { description: 'No content' },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AnnotationQueueItemIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/:id/items/search',
    describeRoute({
      tags: ['Annotation Queues'],
      summary: 'Search annotation queue items',
      description:
        'Returns queue membership metadata — how each item got into the queue — for the given item ids. A lookup rather than a listing: the caller renders the items table from the traces or threads API with its own sort and filters, so it asks for exactly the ids it is displaying. Ids that are not in the queue are omitted.',
      operationId: 'searchAnnotationQueueItems',
      responses: {
        '200': {
          description: 'Annotation queue items',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnnotationQueueItemsPublicSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AnnotationQueueItemIdsPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/assertion-results',
    describeRoute({
      tags: ['Assertion Results'],
      summary: 'Batch ingestion of assertion results',
      description: 'Batch ingestion of assertion results for traces or spans',
      operationId: 'storeAssertionsBatch',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(AssertionResultBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/attachment/list',
    describeRoute({
      tags: ['Attachments'],
      summary: 'Attachments list for entity',
      description: 'Attachments list for entity',
      operationId: 'attachmentList',
      responses: {
        '200': {
          description: 'Attachment Resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentPageSchema)),
            },
          },
        },
        '401': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'Access forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          project_id: Schema.String.check(Schema.isUUID()),
          entity_type: Schema.Literals(['trace', 'span']),
          entity_id: Schema.String.check(Schema.isUUID()),
          path: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/attachment/upload-complete',
    describeRoute({
      tags: ['Attachments'],
      summary: 'Complete multipart attachment upload',
      description: 'Complete multipart attachment upload',
      operationId: 'completeMultiPartUpload',
      responses: {
        '204': { description: 'No content' },
        '401': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'Access forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CompleteMultipartUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/attachment/delete',
    describeRoute({
      tags: ['Attachments'],
      summary: 'Delete attachments',
      description: 'Delete attachments',
      operationId: 'deleteAttachments',
      responses: {
        '204': { description: 'No content' },
        '401': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'Access forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CompleteMultipartUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/attachment/download',
    describeRoute({
      tags: ['Attachments'],
      summary: 'Download attachment from MinIO',
      description: 'Download attachment from MinIO',
      operationId: 'downloadAttachment',
      responses: {
        '200': {
          description: 'Attachment Resource',
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '401': {
          description: 'Bad Request',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) } },
        },
        '403': {
          description: 'Access forbidden',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) } },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_name: Schema.optionalKey(Schema.String),
          container_id: Schema.String.check(Schema.isUUID()),
          entity_type: Schema.Literals(['trace', 'span']),
          entity_id: Schema.String.check(Schema.isUUID()),
          file_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          mime_type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/attachment/upload-start',
    describeRoute({
      tags: ['Attachments'],
      summary: 'Start multipart attachment upload',
      description: 'Start multipart attachment upload',
      operationId: 'startMultiPartUpload',
      responses: {
        '200': {
          description: 'MultipartUploadResponse',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StartMultipartUploadResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'Access forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(StartMultipartUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/attachment/upload',
    describeRoute({
      tags: ['Attachments'],
      summary: 'Upload attachment to MinIO',
      description: 'Upload attachment to MinIO',
      operationId: 'uploadAttachment',
      responses: {
        '204': { description: 'No content' },
        '401': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'Access forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_name: Schema.String,
          project_name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ).annotate({ description: 'If null, the default project is used' }),
          ),
          mime_type: Schema.optionalKey(Schema.String),
          entity_type: Schema.Literals(['trace', 'span']),
          entity_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/auth',
    describeRoute({
      tags: ['Check'],
      summary: 'Check user access to workspace',
      description: 'Check user access to workspace',
      operationId: 'checkAccess',
      responses: {
        '204': { description: 'No Content' },
        '401': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'Access forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AuthDetailsHolderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/auth/workspace',
    describeRoute({
      tags: ['Check'],
      summary: "User's default workspace name",
      description: "User's default workspace name",
      operationId: 'getWorkspaceName',
      responses: {
        '200': {
          description: 'Authentication resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceNameHolderSchema)),
            },
          },
        },
        '401': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'Access forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators',
    describeRoute({
      tags: ['Automation rule evaluators'],
      summary: 'Find project Evaluators',
      description: 'Find project Evaluators',
      operationId: 'findEvaluators',
      responses: {
        '200': {
          description: 'Evaluators resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutomationRuleEvaluatorPagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter automation rules with rule ID containing this value (partial match, like %id%)',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter automation rule evaluators by name (partial match, case insensitive)',
            }),
          ),
          filters: Schema.optionalKey(Schema.String),
          sorting: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/automations/evaluators',
    describeRoute({
      tags: ['Automation rule evaluators'],
      summary: 'Create automation rule evaluator',
      description: 'Create automation rule evaluator',
      operationId: 'createAutomationRuleEvaluator',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/automations/evaluators/{evaluatorId}',
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AutomationRuleEvaluatorWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/automations/evaluators/delete',
    describeRoute({
      tags: ['Automation rule evaluators'],
      summary: 'Delete automation rule evaluators',
      description: 'Delete automation rule evaluators batch',
      operationId: 'deleteAutomationRuleEvaluatorBatch',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators/:id',
    describeRoute({
      tags: ['Automation rule evaluators'],
      summary: 'Get automation rule evaluator by id',
      description: 'Get automation rule by id',
      operationId: 'getEvaluatorById',
      responses: {
        '200': {
          description: 'Automation Rule resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutomationRuleEvaluatorPublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/automations/evaluators/:id',
    describeRoute({
      tags: ['Automation rule evaluators'],
      summary: 'Update Automation Rule Evaluator by id',
      description: 'Update Automation Rule Evaluator by id',
      operationId: 'updateAutomationRuleEvaluator',
      responses: {
        '204': { description: 'No content' },
        '409': {
          description: "Conflict: the evaluator type can't be changed",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AutomationRuleEvaluatorUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators/:id/logs',
    describeRoute({
      tags: ['Automation rule evaluators'],
      summary: 'Get automation rule evaluator logs by id',
      description: 'Get automation rule evaluator logs by id',
      operationId: 'getEvaluatorLogsById',
      responses: {
        '200': {
          description: 'Automation rule evaluator logs resource',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LogPageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          trace_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Only the logs about this trace',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators/traces/:trace_id/scoring-statuses',
    describeRoute({
      tags: ['Automation rule evaluators'],
      summary: 'Get why rules have not scored a trace',
      description:
        'Get, per rule, why an experiment trace has no score from it yet: retrying, failed or skipped. A rule with no entry has scored the trace or not reported on it',
      operationId: 'getOnlineScoringStatuses',
      responses: {
        '200': {
          description: 'Online scoring statuses',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OnlineScoringStatusListSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ trace_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/chat/completions',
    describeRoute({
      tags: ['Chat Completions'],
      summary: 'Create chat completions',
      description: 'Create chat completions',
      operationId: 'createChatCompletions',
      responses: {
        '200': {
          description: 'Chat completions response',
          content: {
            'text/event-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Union([ChatCompletionResponseSchema, ErrorMessageSchema])),
                ),
              ),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChatCompletionResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ChatCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/dashboards',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Find dashboards',
      description: 'Find dashboards in a workspace',
      operationId: 'findDashboards',
      responses: {
        '200': {
          description: 'Dashboard page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardPagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter dashboards by name (partial match, case insensitive)',
            }),
          ),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/dashboards',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Create dashboard',
      description: 'Create a new dashboard in a workspace',
      operationId: 'createDashboard',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/dashboards/{dashboardId}',
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardPublicSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DashboardWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/dashboards/:dashboardId',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Get dashboard by id',
      description: 'Get dashboard by id',
      operationId: 'getDashboardById',
      responses: {
        '200': {
          description: 'Dashboard resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardPublicSchema)),
            },
          },
        },
        '404': { description: 'Dashboard not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/dashboards/:dashboardId',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Delete dashboard',
      description: 'Delete dashboard by id',
      operationId: 'deleteDashboard',
      responses: { '204': { description: 'No content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/dashboards/:dashboardId',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Update dashboard',
      description:
        'Update dashboard by id. Partial updates are supported - only provided fields will be updated.',
      operationId: 'updateDashboard',
      responses: {
        '200': {
          description: 'Updated dashboard',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardPublicSchema)),
            },
          },
        },
        '404': { description: 'Dashboard not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DashboardUpdatePublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/dashboards/delete-batch',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Delete dashboards',
      description: 'Delete dashboards batch',
      operationId: 'deleteDashboardsBatch',
      responses: { '204': { description: 'No content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/dashboards/:dashboardId/widgets/:widgetId/query',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Run a saved widget query',
      description:
        'Runs the query saved on an Ollie chart widget of this dashboard, or the query of the given input of the view version a view widget pins, over the given date range and returns its rows. The query is read from the saved widget; the request carries no SQL. Returns 501 when Ollie or Custom Charts is not enabled for the workspace.',
      operationId: 'runDashboardWidgetQuery',
      responses: {
        '200': {
          description: 'Query results',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': { description: 'Dashboard not found, or the widget has no dashboard saved query' },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'Too many queries are running; retry after the Retry-After delay',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '501': { description: 'Ollie or Custom Charts is not enabled for this workspace' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.String.check(Schema.isUUID()),
          widgetId: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DashboardWidgetQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/items/changes',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Apply changes to dataset items',
      description:
        "Apply delta changes (add, edit, delete) to a dataset version with conflict detection.\n\nThis endpoint:\n- Creates a new version with the applied changes\n- Validates that baseVersion matches the latest version (unless override=true)\n- Returns 409 Conflict if baseVersion is stale and override is not set\n\nUse `override=true` query parameter to force version creation even with stale baseVersion.\n\nSet 'copy_from_dataset_id' and 'copy_from_version_id' together on the request body to read\ncarry-forward rows from the supplied (dataset, version) pair instead of the destination's\nprior version. When the fields are null, carry-forward rows are read from the destination's\nprior version.\n",
      operationId: 'applyDatasetItemChanges',
      responses: {
        '201': {
          description: 'Version created successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetVersionPublicSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '404': {
          description: 'Dataset or version not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '409': {
          description: 'Version conflict - baseVersion is not the latest',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          override: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasetItemChangesPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/datasets/items/batch',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Batch update dataset items',
      description: 'Update multiple dataset items',
      operationId: 'batchUpdateDatasetItems',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DatasetItemBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Find datasets',
      description: 'Find datasets',
      operationId: 'findDatasets',
      responses: {
        '200': {
          description: 'Dataset resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetPagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          with_experiments_only: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          with_optimizations_only: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          prompt_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter datasets by name (partial match, case insensitive)',
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Create dataset',
      description: 'Create dataset',
      operationId: 'createDataset',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/api/v1/private/datasets/{id}',
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DatasetWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/datasets/items',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Create/update dataset items',
      description:
        "Create/update dataset items based on dataset item id.\nEach item's 'id' field is the stable identifier and upsert key.\nProvide it to update an existing item, or omit it to create a new one.\n\nSet 'copy_from_dataset_id' and 'copy_from_version_id' together to read carry-forward rows\nfrom the supplied (dataset, version) pair instead of the destination's prior version. When\nthe fields are null, carry-forward rows are read from the destination's prior version.",
      operationId: 'createOrUpdateDatasetItems',
      responses: { '204': { description: 'No content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(DatasetItemBatchWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/from-csv',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Create dataset items from CSV file',
      description:
        'Create dataset items from uploaded CSV file. CSV should have headers in the first row. Processing happens asynchronously in batches.',
      operationId: 'createDatasetItemsFromCsv',
      responses: {
        '202': { description: 'Accepted - CSV processing started' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.Struct({}),
          dataset_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/from-json',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Create dataset items from JSON file',
      description:
        "Create dataset items from an uploaded JSON or JSONL file. JSON files must contain a top-level array of objects.\nJSONL files contain one JSON object per non-blank line; multi-line JSON objects are not supported.\nReserved keys (id, source, description, tags, evaluators, execution_policy) are extracted into the\ncorresponding DatasetItem fields; all remaining keys form the item's data map and preserve their JSON types.\nTo link dataset items to specific traces or spans use the dedicated /items/from-traces or /items/from-spans endpoints.\nProcessing happens asynchronously in batches. With dataset versioning enabled, a supplied id acts as an upsert key.",
      operationId: 'createDatasetItemsFromJson',
      responses: {
        '202': { description: 'Accepted - JSON processing started' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.Struct({}),
          dataset_id: Schema.String.check(Schema.isUUID()),
          format: Schema.Literals(['json', 'jsonl']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:dataset_id/items/from-spans',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Create dataset items from spans',
      description: 'Create dataset items from spans with enriched metadata',
      operationId: 'createDatasetItemsFromSpans',
      responses: { '204': { description: 'No content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataset_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateDatasetItemsFromSpansRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:dataset_id/items/from-traces',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Create dataset items from traces',
      description: 'Create dataset items from traces with enriched metadata',
      operationId: 'createDatasetItemsFromTraces',
      responses: { '204': { description: 'No content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataset_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateDatasetItemsFromTracesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Get dataset by id',
      description: 'Get dataset by id',
      operationId: 'getDatasetById',
      responses: {
        '200': {
          description: 'Dataset resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetPublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/datasets/:id',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Update dataset by id',
      description: 'Update dataset by id',
      operationId: 'updateDataset',
      responses: { '204': { description: 'No content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasetUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/datasets/:id',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Delete dataset by id',
      description: 'Delete dataset by id',
      operationId: 'deleteDataset',
      responses: { '204': { description: 'No content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/delete',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Delete dataset by name',
      description: 'Delete dataset by name',
      operationId: 'deleteDatasetByName',
      responses: { '204': { description: 'No content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(DatasetIdentifierSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/delete',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Delete dataset items',
      description:
        "Delete dataset items using one of two modes:\n1. **Delete by IDs**: Provide 'item_ids' to delete specific items by their IDs\n2. **Delete by filters**: Provide 'dataset_id' with optional 'filters' to delete items matching criteria\n\nWhen using filters, an empty 'filters' array will delete all items in the specified dataset.\n",
      operationId: 'deleteDatasetItems',
      responses: {
        '204': { description: 'No content' },
        '400': { description: 'Bad request - invalid parameters or conflicting fields' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DatasetItemsDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/delete-batch',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Delete datasets',
      description: 'Delete datasets batch',
      operationId: 'deleteDatasetsBatch',
      responses: { '204': { description: 'No content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/export-jobs/:jobId/download',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Download dataset export file',
      description:
        'Downloads the exported CSV file for a completed export job. This endpoint proxies the file download to avoid exposing internal storage URLs.',
      operationId: 'downloadDatasetExport',
      responses: {
        '200': {
          description: 'CSV file content',
          content: {
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '400': { description: 'Export job is not ready for download' },
        '404': { description: 'Export job not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/expansions',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Expand dataset with synthetic samples',
      description: 'Generate synthetic dataset samples using LLM based on existing data patterns',
      operationId: 'expandDataset',
      responses: {
        '200': {
          description: 'Generated synthetic samples',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetExpansionResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasetExpansionWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Find dataset items with experiment items',
      description: 'Find dataset items with experiment items',
      operationId: 'findDatasetItemsWithExperimentItems',
      responses: {
        '200': {
          description: 'Dataset item resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetItemPageCompareSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({
              description:
                'Page size. At most 100 when experiment_ids is omitted, since each item then carries a result per experiment',
            }),
          experiment_ids: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON array of experiment IDs. Omit to include every regular experiment on the dataset (optimizer trial, mini-batch and mutation experiments are excluded); item filters are then evaluated against the newest version of each item that those experiments reference',
            }),
          ),
          dataset_versions: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "JSON array of dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Requires experiment_ids to be omitted. Returns 404 if any version does not exist",
            }),
          ),
          filters: Schema.optionalKey(Schema.String),
          sorting: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          truncate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Truncate image included in either input, output or metadata',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/retrieve',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Get dataset by name',
      description: 'Get dataset by name',
      operationId: 'getDatasetByIdentifier',
      responses: {
        '200': {
          description: 'Dataset resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetPublicSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DatasetIdentifierPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items/stats',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Get experiment items stats for dataset',
      description: 'Get experiment items stats for dataset',
      operationId: 'getDatasetExperimentItemsStats',
      responses: {
        '200': {
          description: 'Experiment items stats resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatsPublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experiment_ids: Schema.String,
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/export-jobs/:jobId',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Get dataset export job status',
      description: 'Retrieves the current status of a dataset export job',
      operationId: 'getDatasetExportJob',
      responses: {
        '200': {
          description: 'Export job details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetExportJobPublicSchema)),
            },
          },
        },
        '404': { description: 'Export job not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/export-jobs',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Get all dataset export jobs',
      description:
        'Retrieves all export jobs for the workspace. This is used to restore the export panel state after page refresh.',
      operationId: 'getDatasetExportJobs',
      responses: {
        '200': {
          description: 'List of export jobs',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(DatasetExportJobPublicSchema)),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/items/:itemId',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Get dataset item by id',
      description: 'Get dataset item by id',
      operationId: 'getDatasetItemById',
      responses: {
        '200': {
          description: 'Dataset item resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetItemPublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/datasets/items/:itemId',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Partially update dataset item by id',
      description: 'Partially update dataset item by id. Only provided fields will be updated.',
      operationId: 'patchDatasetItem',
      responses: {
        '204': { description: 'No content' },
        '404': { description: 'Dataset item not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasetItemWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Get dataset items',
      description: 'Get dataset items',
      operationId: 'getDatasetItems',
      responses: {
        '200': {
          description: 'Dataset items resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetItemPagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Version hash or tag to fetch specific dataset version',
            }),
          ),
          filters: Schema.optionalKey(Schema.String),
          truncate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Truncate image included in either input, output or metadata',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items/output/columns',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Get dataset items output columns',
      description: 'Get dataset items output columns',
      operationId: 'getDatasetItemsOutputColumns',
      responses: {
        '200': {
          description: 'Dataset item output columns',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PageColumnsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ experiment_ids: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/datasets/export-jobs/:jobId/mark-viewed',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Mark dataset export job as viewed',
      description:
        "Marks a dataset export job as viewed by setting the viewed_at timestamp. This is used to track that a user has seen a failed job's error message. This operation is idempotent.",
      operationId: 'markDatasetExportJobViewed',
      responses: {
        '204': { description: 'Job marked as viewed' },
        '404': { description: 'Export job not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/export',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Start dataset CSV export',
      description:
        'Initiates an asynchronous CSV export job for the dataset. Returns immediately with job details for polling.',
      operationId: 'startDatasetExport',
      responses: {
        '200': {
          description: 'Existing export job in progress',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetExportJobPublicSchema)),
            },
          },
        },
        '202': {
          description: 'Export job created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetExportJobPublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/experiments/items/stream',
    describeRoute({
      tags: ['Datasets'],
      summary: "Stream a dataset's experiment items",
      description:
        'Stream the experiment items of every regular experiment on a dataset, one experiment item per line.\nOptimizer trial, mini-batch and mutation experiments are excluded.\n\nRows are ordered by experiment, then dataset item. To read the next page, send the id of the last row\nreceived as last_retrieved_id; a page with fewer rows than the limit is the last one. Optionally also\nsend its experiment_id as last_retrieved_experiment_id: it is only used if that row was deleted, to\nresume from the start of its experiment instead of from the start of the stream.',
      operationId: 'streamDatasetExperimentItems',
      responses: {
        '200': {
          description: 'Experiment items stream or error during process',
          content: {
            'application/octet-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Union([ExperimentItemSchema, ErrorMessageSchema])).check(
                    Schema.isMaxLength(2000),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Dataset or dataset version not found',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DatasetExperimentItemStreamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/stream',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Stream dataset items',
      description: 'Stream dataset items',
      operationId: 'streamDatasetItems',
      responses: {
        '200': {
          description: 'Dataset items stream or error during process',
          content: {
            'application/octet-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Union([DatasetItemSchema, ErrorMessageSchema])).check(
                    Schema.isMaxLength(2000),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DatasetItemStreamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/versions/diff',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Compare latest version with draft',
      description:
        'Compare the latest committed dataset version with the current draft state. This endpoint provides insights into changes made since the last version was committed. The comparison calculates additions, modifications, deletions, and unchanged items between the latest version snapshot and current draft.',
      operationId: 'compareDatasetVersions',
      responses: {
        '200': {
          description: 'Diff computed successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetVersionDiffSchema)),
            },
          },
        },
        '404': { description: 'Version not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/versions/hash/:versionHash/tags',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Create version tag',
      description:
        "Add a tag to a specific dataset version for easy reference (e.g., 'baseline', 'v1.0', 'production')",
      operationId: 'createVersionTag',
      responses: {
        '204': { description: 'Tag created successfully' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not Found - Version not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'Conflict - Tag already exists',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ versionHash: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasetVersionTagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/datasets/:id/versions/:versionHash/tags/:tag',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Delete version tag',
      description:
        'Remove a tag from a dataset version. The version itself is not deleted, only the tag reference.',
      operationId: 'deleteVersionTag',
      responses: { '204': { description: 'Tag deleted successfully' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionHash: Schema.String,
          tag: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/versions/hash/:versionHash',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Get dataset version by hash',
      description: 'Get a specific version by its version hash',
      operationId: 'getDatasetVersionByHash',
      responses: {
        '200': {
          description: 'Dataset version',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetVersionPublicSchema)),
            },
          },
        },
        '404': {
          description: 'Version not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ versionHash: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/datasets/:id/versions/hash/:versionHash',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Update dataset version',
      description: "Update a dataset version's change_description and/or add new tags",
      operationId: 'updateDatasetVersion',
      responses: {
        '200': {
          description: 'Version updated successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetVersionPublicSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Version not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Tag already exists',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ versionHash: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasetVersionUpdatePublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/versions',
    describeRoute({
      tags: ['Datasets'],
      summary: 'List dataset versions',
      description:
        'Get paginated list of versions for a dataset, ordered by creation time (newest first)',
      operationId: 'listDatasetVersions',
      responses: {
        '200': {
          description: 'Dataset versions',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetVersionPagePublicSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/versions/restore',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Restore dataset to a previous version',
      description:
        'Restores the dataset to a previous version state by creating a new version with items copied from the specified version. If the version is already the latest, returns it as-is (no-op).',
      operationId: 'restoreDatasetVersion',
      responses: {
        '200': {
          description: 'Version restored successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetVersionPublicSchema)),
            },
          },
        },
        '404': {
          description: 'Version not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '409': {
          description:
            'Concurrent modification - the latest version changed during the restore; retry',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasetVersionRestorePublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/versions/retrieve',
    describeRoute({
      tags: ['Datasets'],
      summary: 'Retrieve dataset version by name',
      description:
        "Get a specific version by its version name (e.g., 'v1', 'v373'). This is more efficient than paginating through all versions for large datasets.",
      operationId: 'retrieveDatasetVersion',
      responses: {
        '200': {
          description: 'Dataset version',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetVersionPublicSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '404': {
          description: 'Version not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasetVersionRetrieveRequestPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/environments',
    describeRoute({
      tags: ['Environments'],
      summary: 'Find environments',
      description:
        'Find environments for the workspace. Capped at the workspace limit (default 100).',
      operationId: 'findEnvironments',
      responses: {
        '200': {
          description: 'Environments page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EnvironmentPagePublicSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/environments',
    describeRoute({
      tags: ['Environments'],
      summary: 'Create environment',
      description: 'Create environment',
      operationId: 'createEnvironment',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/environments/{environmentId}',
            },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EnvironmentWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/environments/delete',
    describeRoute({
      tags: ['Environments'],
      summary: 'Delete environments',
      description: 'Delete environments batch. Idempotent — missing ids are silently ignored.',
      operationId: 'deleteEnvironmentsBatch',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/environments/:id',
    describeRoute({
      tags: ['Environments'],
      summary: 'Get environment by id',
      description: 'Get environment by id',
      operationId: 'getEnvironmentById',
      responses: {
        '200': {
          description: 'Environment',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EnvironmentPublicSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/environments/:id',
    describeRoute({
      tags: ['Environments'],
      summary: 'Update environment by id',
      description: 'Update environment by id',
      operationId: 'updateEnvironment',
      responses: {
        '204': { description: 'No Content' },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(EnvironmentUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/experiments/batch',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Batch update experiments',
      description: 'Update multiple experiments',
      operationId: 'batchUpdateExperiments',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ExperimentBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/experiments/cancel',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Cancel running experiments',
      description:
        'Stops the given experiments: queued items are skipped and the experiments are marked cancelled',
      operationId: 'cancelExperiments',
      responses: {
        '204': { description: 'No content' },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(IdsHolderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Find experiments',
      description: 'Find experiments',
      operationId: 'findExperiments',
      responses: {
        '200': {
          description: 'Experiments resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExperimentPagePublicSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          datasetId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          optimization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          types: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter experiments by name (partial match, case insensitive)',
            }),
          ),
          dataset_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          prompt_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
          experiment_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter experiments by a list of experiment IDs',
            }),
          ),
          force_sorting: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Create experiment',
      description: 'Create experiment',
      operationId: 'createExperiment',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/experiments/{id}',
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ExperimentWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/items',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Create experiment items',
      description: 'Create experiment items',
      operationId: 'createExperimentItems',
      responses: { '204': { description: 'No content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(ExperimentItemsBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/items/delete',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Delete experiment items',
      description: 'Delete experiment items',
      operationId: 'deleteExperimentItems',
      responses: { '204': { description: 'No content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(ExperimentItemsDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/delete',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Delete experiments by id',
      description: 'Delete experiments by id',
      operationId: 'deleteExperimentsById',
      responses: { '204': { description: 'No content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(DeleteIdsHolderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/execute',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Create and execute experiment',
      description:
        'Creates experiments for each prompt variant and asynchronously processes all dataset items',
      operationId: 'executeExperiment',
      responses: {
        '202': {
          description: 'Experiments created and processing started',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExperimentExecutionResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ExperimentExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/experiments/items/bulk',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Record experiment items in bulk',
      description:
        'Record experiment items in bulk with traces, spans, and feedback scores. Maximum request size is 4MB.',
      operationId: 'experimentItemsBulk',
      responses: {
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/feedback-scores/names',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Find Feedback Score names',
      description: 'Find Feedback Score names',
      operationId: 'findFeedbackScoreNames',
      responses: {
        '200': {
          description: 'Feedback Scores resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FeedbackScoreNamesPublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experiment_ids: Schema.optionalKey(Schema.String),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/groups',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Find experiment groups',
      description: 'Find experiments grouped by specified fields',
      operationId: 'findExperimentGroups',
      responses: {
        '200': {
          description: 'Experiment groups',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExperimentGroupResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groups: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter experiments by name (partial match, case insensitive)',
            }),
          ),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/groups/aggregations',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Find experiment groups with aggregations',
      description: 'Find experiments grouped by specified fields with aggregation metrics',
      operationId: 'findExperimentGroupsAggregations',
      responses: {
        '200': {
          description: 'Experiment groups with aggregations',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ExperimentGroupAggregationsResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groups: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter experiments by name (partial match, case insensitive)',
            }),
          ),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Filter experiments by deleted projects' }),
          ),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/finish',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Finish experiments',
      description: 'Finish experiments and trigger alert events',
      operationId: 'finishExperiments',
      responses: {
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DeleteIdsHolderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/:id',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Get experiment by id',
      description: 'Get experiment by id',
      operationId: 'getExperimentById',
      responses: {
        '200': {
          description: 'Experiment resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExperimentPublicSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/experiments/:id',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Update experiment by id',
      description: 'Update experiment by id',
      operationId: 'updateExperiment',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ExperimentUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/items/:id',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Get experiment item by id',
      description: 'Get experiment item by id',
      operationId: 'getExperimentItemById',
      responses: {
        '200': {
          description: 'Experiment item resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExperimentItemPublicSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/items/stream',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Stream experiment items',
      description: 'Stream experiment items',
      operationId: 'streamExperimentItems',
      responses: {
        '200': {
          description: 'Experiment items stream or error during process',
          content: {
            'application/octet-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Union([ExperimentItemSchema, ErrorMessageSchema])).check(
                    Schema.isMaxLength(2000),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ExperimentItemStreamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/stream',
    describeRoute({
      tags: ['Experiments'],
      summary: 'Stream experiments',
      description: 'Stream experiments',
      operationId: 'streamExperiments',
      responses: {
        '200': {
          description: 'Experiments stream or error during process',
          content: {
            'application/octet-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Union([ExperimentPublicSchema, ErrorMessagePublicSchema]),
                  ).check(Schema.isMaxLength(2000)),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ExperimentStreamRequestPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/feedback-definitions',
    describeRoute({
      tags: ['Feedback-definitions'],
      summary: 'Find Feedback definitions',
      description: 'Find Feedback definitions',
      operationId: 'findFeedbackDefinitions',
      responses: {
        '200': {
          description: 'Feedback definitions resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FeedbackDefinitionPagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter feedback definitions by name (partial match, case insensitive)',
            }),
          ),
          type: Schema.optionalKey(Schema.Literals(['numerical', 'categorical', 'boolean'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/feedback-definitions',
    describeRoute({
      tags: ['Feedback-definitions'],
      summary: 'Create feedback definition',
      description: 'Get feedback definition',
      operationId: 'createFeedbackDefinition',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/feedback-definitions/{feedbackId}',
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(FeedbackCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/feedback-definitions/:id',
    describeRoute({
      tags: ['Feedback-definitions'],
      summary: 'Get feedback definition by id',
      description: 'Get feedback definition by id',
      operationId: 'getFeedbackDefinitionById',
      responses: {
        '200': {
          description: 'Feedback definition resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FeedbackPublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/feedback-definitions/:id',
    describeRoute({
      tags: ['Feedback-definitions'],
      summary: 'Update feedback definition by id',
      description: 'Update feedback definition by id',
      operationId: 'updateFeedbackDefinition',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(FeedbackUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/feedback-definitions/:id',
    describeRoute({
      tags: ['Feedback-definitions'],
      summary: 'Delete feedback definition by id',
      description: 'Delete feedback definition by id',
      operationId: 'deleteFeedbackDefinitionById',
      responses: {
        '204': { description: 'No Content' },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/feedback-definitions/delete',
    describeRoute({
      tags: ['Feedback-definitions'],
      summary: 'Delete feedback definitions',
      description: 'Delete feedback definitions batch',
      operationId: 'deleteFeedbackDefinitionsBatch',
      responses: {
        '204': { description: 'No Content' },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/models/:id/runs/:runId/cancel',
    describeRoute({
      tags: ['Guardrail models'],
      summary: 'Cancel guardrail model training run',
      description:
        'Cancel a training run that is queued or running. Cancelling a cancelled run again changes nothing and answers 204 too',
      operationId: 'cancelGuardrailTrainingRun',
      responses: {
        '204': { description: 'No Content' },
        '403': {
          description:
            "The caller lacks the workspace settings permission, or guardrail model training is not enabled for this deployment, or guardrails are not enabled for the workspace's organization",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Training run not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'The run has already completed or failed',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization; retry later",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          runId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models',
    describeRoute({
      tags: ['Guardrail models'],
      summary: 'Find guardrail models',
      description:
        "Find the workspace's guardrail models, each with its serving run and its latest run",
      operationId: 'findGuardrailModels',
      responses: {
        '200': {
          description: 'Guardrail model page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuardrailModelPageSchema)),
            },
          },
        },
        '403': {
          description:
            "Guardrail model training is not enabled for this deployment, or guardrails are not enabled for the workspace's organization",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization; retry later",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter models by name (partial match, case insensitive)',
            }),
          ),
          usable_only: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description: 'Only the models with a serving run, the ones a rule can use',
            }),
          latest_run_status: Schema.optionalKey(
            Schema.Literals(['queued', 'running', 'completed', 'failed', 'cancelled']).annotate({
              description: "Filter models by their latest run's status",
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/models',
    describeRoute({
      tags: ['Guardrail models'],
      summary: 'Create guardrail model',
      description:
        'Create a guardrail model from its config and start its first training run from a labelled JSONL file; a rule can use the model once a training run completes',
      operationId: 'createGuardrailModel',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/guardrails/models/{id}',
            },
          },
        },
        '400': {
          description: "Bad Request: the training data's problems, each line's with its number",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description:
            "The caller lacks the workspace settings permission, or guardrail model training is not enabled for this deployment, or guardrails are not enabled for the workspace's organization",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'A model with this name already exists',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization; retry later",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'A note for people on what the model is for; the classifier never sees it',
            }),
          ),
          config: Schema.Struct({
            version: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32())
                .annotate({
                  description: 'The shape of this config, which the server sets',
                  readOnly: true,
                }),
            ),
            prompt: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'The task the classifier judges each text with, asked as a yes/no question, yes meaning the text violates; examples, if any, go here. Every check uses the current prompt, so editing it needs no retrain',
            }),
          }).annotate({
            description:
              'A new config, replacing the current one whole; it applies from the next check, with no retrain',
          }),
          file: Schema.Struct({}).annotate({
            description:
              'JSON Lines in UTF-8, one {"text": "...", "label": "yes" | "no"} object per line, yes meaning the text violates. The deployment sets the limits; by default 20 to 50,000 rows, at least 5 per label, up to 12,000 characters each, 50 MB',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models/:id',
    describeRoute({
      tags: ['Guardrail models'],
      summary: 'Get guardrail model by id',
      description: 'Get a guardrail model with its serving run and its latest run',
      operationId: 'getGuardrailModelById',
      responses: {
        '200': {
          description: 'Guardrail model',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuardrailModelSchema)),
            },
          },
        },
        '403': {
          description:
            "Guardrail model training is not enabled for this deployment, or guardrails are not enabled for the workspace's organization",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Guardrail model not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization; retry later",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/guardrails/models/:id',
    describeRoute({
      tags: ['Guardrail models'],
      summary: 'Delete guardrail model',
      description: 'Delete a guardrail model and its runs',
      operationId: 'deleteGuardrailModel',
      responses: {
        '204': { description: 'No Content' },
        '403': {
          description:
            "The caller lacks the workspace settings permission, or guardrail model training is not enabled for this deployment, or guardrails are not enabled for the workspace's organization",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'A policy rule uses the model',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization; retry later",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/guardrails/models/:id',
    describeRoute({
      tags: ['Guardrail models'],
      summary: 'Update guardrail model',
      description:
        "Update a guardrail model's description, its config or both; what is absent stays as it is, a blank description removes it, and the name never changes. A new config applies from the next check, with no retrain",
      operationId: 'updateGuardrailModel',
      responses: {
        '204': { description: 'No Content' },
        '403': {
          description:
            "The caller lacks the workspace settings permission, or guardrail model training is not enabled for this deployment, or guardrails are not enabled for the workspace's organization",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Guardrail model not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization; retry later",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(GuardrailModelUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models/:id/runs',
    describeRoute({
      tags: ['Guardrail models'],
      summary: 'Find guardrail model training runs',
      description: "Find a guardrail model's training runs, newest first",
      operationId: 'findGuardrailTrainingRuns',
      responses: {
        '200': {
          description: 'Training run page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuardrailTrainingRunPageSchema)),
            },
          },
        },
        '403': {
          description:
            "Guardrail model training is not enabled for this deployment, or guardrails are not enabled for the workspace's organization",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Guardrail model not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization; retry later",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/models/:id/runs',
    describeRoute({
      tags: ['Guardrail models'],
      summary: 'Retrain guardrail model',
      description:
        'Start a new training of the model from a labelled JSONL file; the serving run keeps serving until the new one completes',
      operationId: 'retrainGuardrailModel',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/guardrails/models/{id}/runs/{runId}',
            },
          },
        },
        '400': {
          description: "Bad Request: the training data's problems, each line's with its number",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description:
            "The caller lacks the workspace settings permission, or guardrail model training is not enabled for this deployment, or guardrails are not enabled for the workspace's organization",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Guardrail model not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'The model has a run in flight',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization; retry later",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.Struct({}).annotate({
            description:
              'JSON Lines in UTF-8, one {"text": "...", "label": "yes" | "no"} object per line, yes meaning the text violates. The deployment sets the limits; by default 20 to 50,000 rows, at least 5 per label, up to 12,000 characters each, 50 MB',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models/:id/runs/:runId',
    describeRoute({
      tags: ['Guardrail models'],
      summary: 'Get guardrail model training run by id',
      description: 'Get one training run of a guardrail model',
      operationId: 'getGuardrailTrainingRunById',
      responses: {
        '200': {
          description: 'Training run',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuardrailTrainingRunSchema)),
            },
          },
        },
        '403': {
          description:
            "Guardrail model training is not enabled for this deployment, or guardrails are not enabled for the workspace's organization",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Training run not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization; retry later",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          runId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/policies',
    describeRoute({
      tags: ['Guardrail policies'],
      summary: 'Find guardrail policies',
      description: 'Find guardrail policies in a workspace',
      operationId: 'findGuardrailPolicies',
      responses: {
        '200': {
          description: 'Guardrail policy page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuardrailPolicyPagePublicSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request: names is not a JSON array of strings',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '403': {
          description:
            "Guardrails are not enabled for this deployment, or not enabled for the workspace's organization",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization; retry later",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter policies by name (partial match, case insensitive)',
            }),
          ),
          names: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter policies by exact names, ignoring case, as a JSON array of names',
            }),
          ),
          execution_scope: Schema.optionalKey(
            Schema.Literals(['on_request', 'global']).annotate({
              description: 'Filter policies by execution scope',
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/policies',
    describeRoute({
      tags: ['Guardrail policies'],
      summary: 'Create guardrail policy',
      description: 'Create a guardrail policy with its rules in a workspace',
      operationId: 'createGuardrailPolicy',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/guardrails/policies/{id}',
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description:
            "The caller lacks the workspace settings permission, or guardrails are not enabled for this deployment or the workspace's organization",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'A policy with this name already exists',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization; retry later",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GuardrailPolicyWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/policies/:id',
    describeRoute({
      tags: ['Guardrail policies'],
      summary: 'Get guardrail policy by id',
      description: 'Get guardrail policy by id',
      operationId: 'getGuardrailPolicyById',
      responses: {
        '200': {
          description: 'Guardrail policy',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuardrailPolicyPublicSchema)),
            },
          },
        },
        '403': {
          description:
            "Guardrails are not enabled for this deployment, or not enabled for the workspace's organization",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '404': {
          description: 'Guardrail policy not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization; retry later",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/guardrails/policies/:id',
    describeRoute({
      tags: ['Guardrail policies'],
      summary: 'Update guardrail policy',
      description:
        'Replace a guardrail policy, rules included: a rule left out of the request is removed',
      operationId: 'updateGuardrailPolicy',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description:
            "The caller lacks the workspace settings permission, or guardrails are not enabled for this deployment or the workspace's organization",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Guardrail policy not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'A policy with this name already exists',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization; retry later",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(GuardrailPolicyWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/guardrails/policies/:id',
    describeRoute({
      tags: ['Guardrail policies'],
      summary: 'Delete guardrail policy',
      description: 'Delete a guardrail policy and its rules',
      operationId: 'deleteGuardrailPolicy',
      responses: {
        '204': { description: 'No Content' },
        '403': {
          description:
            "The caller lacks the workspace settings permission, or guardrails are not enabled for this deployment or the workspace's organization",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization; retry later",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails',
    describeRoute({
      tags: ['Guardrails'],
      summary: 'Create guardrails for traces in a batch',
      description: 'Batch guardrails for traces',
      operationId: 'createGuardrails',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(GuardrailBatchWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/validations',
    describeRoute({
      tags: ['Guardrails'],
      summary: 'Run guardrail checks on a text',
      description:
        'Runs the requested checks on the text through the Opik inference decision service and returns a verdict per check. Writes nothing: the SDK reports the results to the guardrails batch endpoint, as before.',
      operationId: 'validateGuardrails',
      responses: {
        '200': {
          description: 'A verdict per check',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuardrailsValidationResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'Bad Request: invalid settings for a check, or checks that need more than 64 questions (each PII class and each topic list is one question)',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'Missing or unknown credentials',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description:
            "Guardrail checks are not enabled for this deployment, or not enabled for the workspace's organization",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description:
            "Unprocessable Content: blank text, text over the decision service's limit, or a validations list outside 1 to 32 entries",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '503': {
          description:
            "Could not verify with the platform that guardrails are enabled for the workspace's organization, or the decision service could not run the checks; no verdict is given, retry later",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GuardrailsValidationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/insights-views',
    describeRoute({
      tags: ['Insights Views'],
      summary: 'Find insights views',
      description: 'Find insights views in a workspace',
      operationId: 'findInsightsViews',
      responses: {
        '200': {
          description: 'Insights view page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardPagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter insights views by name (partial match, case insensitive)',
            }),
          ),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/insights-views',
    describeRoute({
      tags: ['Insights Views'],
      summary: 'Create insights view',
      description: 'Create a new insights view in a workspace',
      operationId: 'createInsightsView',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/insights-views/{insightsViewId}',
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardPublicSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DashboardWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/insights-views/:insightsViewId',
    describeRoute({
      tags: ['Insights Views'],
      summary: 'Get insights view by id',
      description: 'Get insights view by id',
      operationId: 'getInsightsViewById',
      responses: {
        '200': {
          description: 'Insights view resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardPublicSchema)),
            },
          },
        },
        '404': { description: 'Insights view not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ insightsViewId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/insights-views/:insightsViewId',
    describeRoute({
      tags: ['Insights Views'],
      summary: 'Delete insights view',
      description: 'Delete insights view by id',
      operationId: 'deleteInsightsView',
      responses: { '204': { description: 'No content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ insightsViewId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/insights-views/:insightsViewId',
    describeRoute({
      tags: ['Insights Views'],
      summary: 'Update insights view',
      description:
        'Update insights view by id. Partial updates are supported - only provided fields will be updated.',
      operationId: 'updateInsightsView',
      responses: {
        '200': {
          description: 'Updated insights view',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardPublicSchema)),
            },
          },
        },
        '404': { description: 'Insights view not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ insightsViewId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DashboardUpdatePublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/insights-views/delete-batch',
    describeRoute({
      tags: ['Insights Views'],
      summary: 'Delete insights views',
      description: 'Delete insights views batch',
      operationId: 'deleteInsightsViewsBatch',
      responses: { '204': { description: 'No content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/insights-views/:insightsViewId/widgets/:widgetId/query',
    describeRoute({
      tags: ['Insights Views'],
      summary: 'Run a saved widget query',
      description:
        'Runs the query saved on an Ollie chart widget of this insights view, or the query of the given input of the view version a view widget pins, over the given date range and returns its rows. The query is read from the saved widget; the request carries no SQL. Returns 501 when Ollie or Custom Charts is not enabled for the workspace.',
      operationId: 'runInsightsViewWidgetQuery',
      responses: {
        '200': {
          description: 'Query results',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Insights view not found, or the widget has no dashboard saved query',
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'Too many queries are running; retry after the Retry-After delay',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '501': { description: 'Ollie or Custom Charts is not enabled for this workspace' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          insightsViewId: Schema.String.check(Schema.isUUID()),
          widgetId: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DashboardWidgetQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/llm/models',
    describeRoute({
      tags: ['LLM Models'],
      summary: 'Get LLM models',
      description: 'Get the list of supported LLM models grouped by provider',
      operationId: 'getLlmModels',
      responses: {
        '200': {
          description: 'LLM models by provider',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/llm/models/profiles',
    describeRoute({
      tags: ['LLM Models'],
      summary: 'Get LLM model profiles',
      description: "Get the params each provider's unlisted models take, keyed by provider",
      operationId: 'getLlmModelProfiles',
      responses: {
        '200': {
          description: 'Params by provider',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, ModelParamsSchema)),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/llm-provider-key/delete',
    describeRoute({
      tags: ['LlmProviderKey'],
      summary: "Delete LLM Provider's ApiKeys",
      description: "Delete LLM Provider's ApiKeys batch",
      operationId: 'deleteLlmProviderApiKeysBatch',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/llm-provider-key',
    describeRoute({
      tags: ['LlmProviderKey'],
      summary: "Find LLM Provider's ApiKeys",
      description: "Find LLM Provider's ApiKeys",
      operationId: 'findLlmProviderKeys',
      responses: {
        '200': {
          description: 'LLMProviderApiKey resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProviderApiKeyPagePublicSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/llm-provider-key',
    describeRoute({
      tags: ['LlmProviderKey'],
      summary: "Store LLM Provider's ApiKey",
      description: "Store LLM Provider's ApiKey",
      operationId: 'storeLlmProviderApiKey',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/proxy/api_key/{apiKeyId}',
            },
          },
        },
        '401': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'Access forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ProviderApiKeyWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/llm-provider-key/:id',
    describeRoute({
      tags: ['LlmProviderKey'],
      summary: "Get LLM Provider's ApiKey by id",
      description: "Get LLM Provider's ApiKey by id",
      operationId: 'getLlmProviderApiKeyById',
      responses: {
        '200': {
          description: 'LLMProviderApiKey resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProviderApiKeyPublicSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/llm-provider-key/:id',
    describeRoute({
      tags: ['LlmProviderKey'],
      summary: "Update LLM Provider's ApiKey",
      description:
        "Update LLM Provider's ApiKey. api_key and auth_config are mutually exclusive: setting a valid auth_config on a provider that holds a static api_key clears the stored key; send auth_config as an empty object to clear the recipe and switch back to a static key",
      operationId: 'updateLlmProviderApiKey',
      responses: {
        '204': { description: 'No Content' },
        '401': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'Access forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ProviderApiKeyUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/llm-provider-key/openrouter/region',
    describeRoute({
      tags: ['LlmProviderKey'],
      summary: "Get the workspace's OpenRouter region",
      description:
        "Get the OpenRouter region the workspace's OpenRouter requests go to, from its OpenRouter provider's base_url or the server's default OpenRouter URL",
      operationId: 'getOpenRouterRegion',
      responses: {
        '200': {
          description: 'OpenRouter region',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OpenRouterRegionResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/llm-provider-key/auth-config/test',
    describeRoute({
      tags: ['LlmProviderKey'],
      summary: "Test a provider's dynamic token auth",
      description:
        'Runs the token fetch once, backend-side, and reports the token lifetime. The token itself is never returned. Send provider_id to test the stored config, auth_config to test submitted values, or both to resolve secret sentinels against the stored config.',
      operationId: 'testLlmProviderAuthConfig',
      responses: {
        '200': {
          description: 'Token fetched',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResultSchema)) },
          },
        },
        '400': {
          description:
            'Bad Request — the token fetch itself failed (unreachable URL, rejected credentials, malformed reply)',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'Access forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description:
            'Unprocessable Content — the request is invalid (neither provider_id nor auth_config, or an invalid auth_config)',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ProviderAuthCheckSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/jobs/:jobId/logs',
    describeRoute({
      tags: ['Runners'],
      summary: 'Get local runner job logs',
      description: 'Get log entries for a local runner job',
      operationId: 'getJobLogs',
      responses: {
        '200': {
          description: 'Log entries',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LocalRunnerLogEntrySchema))),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/logs',
    describeRoute({
      tags: ['Runners'],
      summary: 'Append local runner job logs',
      description: 'Append log entries for a running local runner job',
      operationId: 'appendJobLogs',
      responses: {
        '204': { description: 'No content' },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(LocalRunnerLogEntrySchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/cancel',
    describeRoute({
      tags: ['Runners'],
      summary: 'Cancel local runner job',
      description: 'Cancel a pending or running local runner job',
      operationId: 'cancelJob',
      responses: {
        '204': { description: 'No content' },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands',
    describeRoute({
      tags: ['Runners'],
      summary: 'Submit bridge command',
      description: 'Submit a bridge command for execution by the local daemon',
      operationId: 'createBridgeCommand',
      responses: {
        '201': {
          description: 'Command submitted',
          headers: { Location: { description: 'URI of the command', style: 'simple' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BridgeCommandSubmitResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Runner not found or not connected',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'Runner does not support bridge',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(BridgeCommandSubmitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs',
    describeRoute({
      tags: ['Runners'],
      summary: 'Create local runner job',
      description: 'Create a local runner job and enqueue it for execution',
      operationId: 'createJob',
      responses: {
        '201': {
          description: 'Job created',
          headers: { Location: { description: 'URI of the job', style: 'simple' } },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateLocalRunnerJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/:runnerId',
    describeRoute({
      tags: ['Runners'],
      summary: 'Get local runner',
      description: 'Get a single local runner with its registered agents',
      operationId: 'getRunner',
      responses: {
        '200': {
          description: 'Runner details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LocalRunnerSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/local-runners/:runnerId',
    describeRoute({
      tags: ['Runners'],
      summary: 'Disconnect local runner',
      description:
        'Disconnect a local runner, terminating its connection and failing any pending jobs',
      operationId: 'disconnectRunner',
      responses: { '204': { description: 'No content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/:runnerId/bridge/commands/:commandId',
    describeRoute({
      tags: ['Runners'],
      summary: 'Get bridge command',
      description: 'Get bridge command status, optionally long-polling for completion',
      operationId: 'getBridgeCommand',
      responses: {
        '200': {
          description: 'Command state',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BridgeCommandSchema)),
            },
          },
        },
        '404': {
          description: 'Command not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runnerId: Schema.String.check(Schema.isUUID()),
          commandId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wait: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/jobs/:jobId',
    describeRoute({
      tags: ['Runners'],
      summary: 'Get local runner job',
      description: "Get a single local runner job's status and results",
      operationId: 'getJob',
      responses: {
        '200': {
          description: 'Job details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LocalRunnerJobSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/heartbeats',
    describeRoute({
      tags: ['Runners'],
      summary: 'Local runner heartbeat',
      description: 'Refresh local runner heartbeat',
      operationId: 'heartbeat',
      responses: {
        '200': {
          description: 'Heartbeat response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LocalRunnerHeartbeatResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '410': {
          description: 'Gone',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(LocalRunnerHeartbeatRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/:runnerId/jobs',
    describeRoute({
      tags: ['Runners'],
      summary: 'List local runner jobs',
      description: 'List jobs for a local runner',
      operationId: 'listJobs',
      responses: {
        '200': {
          description: 'Jobs list',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LocalRunnerJobPageSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners',
    describeRoute({
      tags: ['Runners'],
      summary: 'List local runners',
      description: 'List local runners owned by the current user in the workspace',
      operationId: 'listRunners',
      responses: {
        '200': {
          description: 'Runners list',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LocalRunnerPageSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isUUID()),
          status: Schema.optionalKey(Schema.Literals(['pairing', 'connected', 'disconnected'])),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands/next',
    describeRoute({
      tags: ['Runners'],
      summary: 'Poll next bridge commands',
      description: 'Long-poll for pending bridge commands (batch)',
      operationId: 'nextBridgeCommands',
      responses: {
        '200': {
          description: 'Commands batch',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BridgeCommandBatchResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(BridgeCommandNextRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/jobs/next',
    describeRoute({
      tags: ['Runners'],
      summary: 'Next local runner job',
      description: 'Long-poll for the next pending local runner job',
      operationId: 'nextJob',
      responses: {
        '200': {
          description: 'Job available, or null if no pending jobs',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.NullOr(LocalRunnerJobSchema))),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/local-runners/:runnerId/checklist',
    describeRoute({
      tags: ['Runners'],
      summary: 'Patch runner checklist',
      description: "Partial update of the runner's checklist (deep merge)",
      operationId: 'patchChecklist',
      responses: {
        '204': { description: 'No content' },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/local-runners/:runnerId/agents',
    describeRoute({
      tags: ['Runners'],
      summary: 'Register local runner agents',
      description: "Register or update the local runner's agent list",
      operationId: 'registerAgents',
      responses: {
        '204': { description: 'No content' },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands/:commandId/results',
    describeRoute({
      tags: ['Runners'],
      summary: 'Report bridge command result',
      description: 'Report bridge command completion or failure',
      operationId: 'reportBridgeResult',
      responses: {
        '204': { description: 'Result accepted' },
        '404': {
          description: 'Command not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'Already completed',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runnerId: Schema.String.check(Schema.isUUID()),
          commandId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BridgeCommandResultRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/results',
    describeRoute({
      tags: ['Runners'],
      summary: 'Report local runner job result',
      description: 'Report local runner job completion or failure',
      operationId: 'reportJobResult',
      responses: {
        '204': { description: 'No content' },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(LocalRunnerJobResultRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/manual-evaluation/spans',
    describeRoute({
      tags: ['Manual Evaluation'],
      summary: 'Manually evaluate spans',
      description:
        'Manually trigger evaluation rules on selected spans. Bypasses sampling and enqueues all specified spans for evaluation.',
      operationId: 'evaluateSpans',
      responses: {
        '202': {
          description: 'Accepted - Evaluation request queued successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManualEvaluationResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request or missing automation rules',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not Found - Project not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ManualEvaluationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/manual-evaluation/threads',
    describeRoute({
      tags: ['Manual Evaluation'],
      summary: 'Manually evaluate threads',
      description:
        'Manually trigger evaluation rules on selected threads. Bypasses sampling and enqueues all specified threads for evaluation.',
      operationId: 'evaluateThreads',
      responses: {
        '202': {
          description: 'Accepted - Evaluation request queued successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManualEvaluationResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request or missing automation rules',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not Found - Project not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ManualEvaluationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/manual-evaluation/traces',
    describeRoute({
      tags: ['Manual Evaluation'],
      summary: 'Manually evaluate traces',
      description:
        'Manually trigger evaluation rules on selected traces. Bypasses sampling and enqueues all specified traces for evaluation.',
      operationId: 'evaluateTraces',
      responses: {
        '202': {
          description: 'Accepted - Evaluation request queued successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManualEvaluationResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request or missing automation rules',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not Found - Project not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ManualEvaluationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/ollama/models',
    describeRoute({
      tags: ['Ollama'],
      summary: 'List available Ollama models',
      description:
        'Fetches the list of models available from the Ollama instance. URL may be provided with or without /v1 suffix (e.g., http://localhost:11434 or http://localhost:11434/v1). The /v1 suffix will be automatically removed for model discovery. For actual LLM inference, use the URL with /v1 suffix for OpenAI-compatible endpoints.',
      operationId: 'listModels',
      responses: {
        '200': {
          description: 'Models retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OllamaModelSchema))),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content - Invalid URL format',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '500': { description: 'Failed to fetch models' },
        '503': {
          description: 'Ollama provider is disabled',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OllamaInstanceBaseUrlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/ollama/test-connection',
    describeRoute({
      tags: ['Ollama'],
      summary: 'Test connection to Ollama instance',
      description:
        'Validates that the provided Ollama URL is reachable. URL may be provided with or without /v1 suffix (e.g., http://localhost:11434 or http://localhost:11434/v1). The /v1 suffix will be automatically removed for connection testing. For inference, use the URL with /v1 suffix.',
      operationId: 'testConnection',
      responses: {
        '200': {
          description: 'Connection test successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OllamaConnectionTestResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content - Invalid URL format',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '502': {
          description: 'Connection test failed - Ollama instance unreachable',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OllamaConnectionTestResponseSchema)),
            },
          },
        },
        '503': {
          description: 'Ollama provider is disabled',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OllamaInstanceBaseUrlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/ollie/state',
    describeRoute({
      tags: ['Ollie State'],
      summary: 'Download ollie state',
      description: 'Download stored ollie state file',
      operationId: 'downloadOllieState',
      responses: {
        '200': {
          description: 'Ollie state file',
          content: {
            'application/gzip': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/gzip': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/gzip': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/ollie/state',
    describeRoute({
      tags: ['Ollie State'],
      summary: 'Replace ollie state',
      description: 'Upload gzip-compressed SQLite DB file, replacing any existing state',
      operationId: 'replaceOllieState',
      responses: {
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'Rate limit exceeded',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-length': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/ollie/state',
    describeRoute({
      tags: ['Ollie State'],
      summary: 'Delete ollie state',
      description: 'Clear stored ollie state',
      operationId: 'deleteOllieState',
      responses: {
        '204': { description: 'No content' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/otel/v1/traces',
    describeRoute({
      tags: ['OpenTelemetry Ingestion'],
      operationId: 'receiveProtobufTraces',
      responses: { default: { description: 'default response', content: { '*/*': {} } } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/optimizations',
    describeRoute({
      tags: ['Optimizations'],
      summary: 'Find optimizations',
      description: 'Find optimizations',
      operationId: 'findOptimizations',
      responses: {
        '200': {
          description: 'Optimizations resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OptimizationPagePublicSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter optimizations by name (partial match, case insensitive)',
            }),
          ),
          dataset_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter optimizations by dataset name (partial match)',
            }),
          ),
          dataset_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/optimizations',
    describeRoute({
      tags: ['Optimizations'],
      summary: 'Upsert optimization',
      description: 'Upsert optimization',
      operationId: 'upsertOptimization',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/optimizations/{id}',
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OptimizationWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/optimizations',
    describeRoute({
      tags: ['Optimizations'],
      summary: 'Create optimization',
      description: 'Create optimization',
      operationId: 'createOptimization',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/optimizations/{id}',
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OptimizationWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/optimizations/delete',
    describeRoute({
      tags: ['Optimizations'],
      summary: 'Delete optimizations by id',
      description: 'Delete optimizations by id',
      operationId: 'deleteOptimizationsById',
      responses: { '204': { description: 'No content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(DeleteIdsHolderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/optimizations/:id',
    describeRoute({
      tags: ['Optimizations'],
      summary: 'Get optimization by id',
      description: 'Get optimization by id',
      operationId: 'getOptimizationById',
      responses: {
        '200': {
          description: 'Optimization resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OptimizationPublicSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/optimizations/:id',
    describeRoute({
      tags: ['Optimizations'],
      summary: 'Update optimization by id',
      description: 'Update optimization by id',
      operationId: 'updateOptimizationsById',
      responses: { '204': { description: 'No content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(OptimizationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/optimizations/studio/:id/logs',
    describeRoute({
      tags: ['Optimizations'],
      summary: 'Get Studio optimization logs',
      description: 'Get presigned S3 URL for downloading optimization logs',
      operationId: 'getStudioOptimizationLogs',
      responses: {
        '200': {
          description: 'Logs response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OptimizationStudioLogSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/pairing/sessions/:sessionId/activate',
    describeRoute({
      tags: ['Pairing'],
      summary: 'Activate a pairing session',
      description: 'Verify the activation HMAC and flip the runner row to CONNECTED',
      operationId: 'activatePairingSession',
      responses: {
        '201': {
          description: 'Session activated',
          headers: { Location: { description: 'URI of the runner', style: 'simple' } },
        },
        '403': {
          description: 'Invalid HMAC',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Session not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'Session already activated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ActivateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/pairing/sessions',
    describeRoute({
      tags: ['Pairing'],
      summary: 'Create a pairing session',
      description:
        'Register a short-lived pairing session that a local daemon will later activate via HMAC',
      operationId: 'createPairingSession',
      responses: {
        '201': {
          description: 'Session created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateSessionResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Project not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/alerts',
    describeRoute({
      tags: ['Projects'],
      summary: 'Find alerts by project',
      description: 'Find alerts scoped to a project',
      operationId: 'findAlertsByProject',
      responses: {
        '200': {
          description: 'Alerts page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertPagePublicSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/dashboards',
    describeRoute({
      tags: ['Projects'],
      summary: 'Find dashboards by project',
      description: 'Find dashboards scoped to a project',
      operationId: 'findDashboardsByProject',
      responses: {
        '200': {
          description: 'Dashboard page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardPagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter dashboards by name (partial match, case insensitive)',
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/datasets',
    describeRoute({
      tags: ['Projects'],
      summary: 'Find datasets by project',
      description: 'Find datasets scoped to a project',
      operationId: 'findDatasetsByProject',
      responses: {
        '200': {
          description: 'Dataset page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetPagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          with_experiments_only: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          with_optimizations_only: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter datasets by name (partial match, case insensitive)',
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/experiments',
    describeRoute({
      tags: ['Projects'],
      summary: 'Find experiments by project',
      description: 'Find experiments scoped to a project',
      operationId: 'findExperimentsByProject',
      responses: {
        '200': {
          description: 'Experiments page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExperimentPagePublicSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          datasetId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          optimization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          types: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter experiments by name (partial match, case insensitive)',
            }),
          ),
          dataset_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
          experiment_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter experiments by a list of experiment IDs',
            }),
          ),
          force_sorting: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/optimizations',
    describeRoute({
      tags: ['Projects'],
      summary: 'Find optimizations by project',
      description: 'Find optimizations scoped to a project',
      operationId: 'findOptimizationsByProject',
      responses: {
        '200': {
          description: 'Optimizations page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OptimizationPagePublicSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          dataset_name: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter optimizations by name (partial match, case insensitive)',
            }),
          ),
          dataset_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/prompts',
    describeRoute({
      tags: ['Projects'],
      summary: 'Get prompts by project',
      description: 'Get prompts scoped to a project',
      operationId: 'getPromptsByProject',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptPagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter prompts by name (partial match, case insensitive)',
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects',
    describeRoute({
      tags: ['Projects'],
      summary: 'Find projects',
      description: 'Find projects',
      operationId: 'findProjects',
      responses: {
        '200': {
          description: 'Project resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectPagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter projects by name (partial match, case insensitive)',
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects',
    describeRoute({
      tags: ['Projects'],
      summary: 'Create project',
      description: 'Create project',
      operationId: 'createProject',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/projects/{projectId}',
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ProjectWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:id',
    describeRoute({
      tags: ['Projects'],
      summary: 'Get project by id',
      description: 'Get project by id',
      operationId: 'getProjectById',
      responses: {
        '200': {
          description: 'Project resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectPublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/projects/:id',
    describeRoute({
      tags: ['Projects'],
      summary: 'Delete project by id',
      description: 'Delete project by id',
      operationId: 'deleteProjectById',
      responses: {
        '204': { description: 'No Content' },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/projects/:id',
    describeRoute({
      tags: ['Projects'],
      summary: 'Update project by id',
      description: 'Update project by id',
      operationId: 'updateProject',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/delete',
    describeRoute({
      tags: ['Projects'],
      summary: 'Delete projects',
      description: 'Delete projects batch',
      operationId: 'deleteProjectsBatch',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/feedback-scores/names',
    describeRoute({
      tags: ['Projects'],
      summary: 'Find Feedback Score names By Project Ids',
      description: 'Find Feedback Score names By Project Ids',
      operationId: 'findFeedbackScoreNamesByProjectIds',
      responses: {
        '200': {
          description: 'Feedback Scores resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FeedbackScoreNamesSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ project_ids: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:id/token-usage/names',
    describeRoute({
      tags: ['Projects'],
      summary: 'Find Token Usage names',
      description: 'Find Token Usage names',
      operationId: 'findTokenUsageNames',
      responses: {
        '200': {
          description: 'Token Usage names resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TokenUsageNamesSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:id/kpi-cards',
    describeRoute({
      tags: ['Projects'],
      summary: 'Get Project KPI Cards',
      description: 'Gets KPI card metrics for a project',
      operationId: 'getProjectKpiCards',
      responses: {
        '200': {
          description: 'KPI Card Metrics',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KpiCardResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(KpiCardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:id/metrics',
    describeRoute({
      tags: ['Projects'],
      summary: 'Get Project Metrics',
      description: 'Gets specified metrics for a project',
      operationId: 'getProjectMetrics',
      responses: {
        '200': {
          description: 'Project Metrics',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectMetricResponsePublicSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectMetricRequestPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/stats',
    describeRoute({
      tags: ['Projects'],
      summary: 'Get Project Stats',
      description: 'Get Project Stats',
      operationId: 'getProjectStats',
      responses: {
        '200': {
          description: 'Project Stats',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatsSummarySchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter projects by name (partial match, case insensitive)',
            }),
          ),
          filters: Schema.optionalKey(Schema.String),
          from_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'When set, scope the project metrics from this time (ISO-8601 format); omitted keeps the all-time aggregates',
            }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Scope the project metrics up to this time (ISO-8601 format). Must be after 'from_time'.",
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/retrieve',
    describeRoute({
      tags: ['Projects'],
      summary: 'Retrieve project',
      description: 'Retrieve project',
      operationId: 'retrieveProject',
      responses: {
        '200': {
          description: 'Project resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectDetailedSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailedSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailedSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailedSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ProjectRetrieveDetailedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Get prompts',
      description: 'Get prompts',
      operationId: 'getPrompts',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptPagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter prompts by name (partial match, case insensitive)',
            }),
          ),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Create prompt',
      description: 'Create prompt',
      operationId: 'createPrompt',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/prompts/{promptId}',
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PromptWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/versions',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Create prompt version',
      description: 'Create prompt version',
      operationId: 'createPromptVersion',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptVersionDetailSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreatePromptVersionDetailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/prompts/versions',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Update prompt versions',
      description:
        'Update one or more prompt versions.\n\nNote: Prompt versions are immutable by design.\nOnly organizational properties, such as tags etc., can be updated.\nCore properties like template and metadata cannot be modified after creation.\n\nPATCH semantics:\n- non-empty values update the field\n- null values preserve existing field values (no change)\n- empty values explicitly clear the field\n',
      operationId: 'updatePromptVersions',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PromptVersionBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/:id',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Get prompt by id',
      description:
        'Get prompt by id; when mask_id or environment is provided, requestedVersion is populated with the resolved version. mask_id and environment are mutually exclusive.',
      operationId: 'getPromptById',
      responses: {
        '200': {
          description: 'Prompt resource',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PromptDetailSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          environment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9_-]+$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/prompts/:id',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Update prompt',
      description: 'Update prompt',
      operationId: 'updatePrompt',
      responses: {
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PromptUpdatableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/prompts/:id',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Delete prompt',
      description: 'Delete prompt',
      operationId: 'deletePrompt',
      responses: { '204': { description: 'No content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/delete',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Delete prompts',
      description: 'Delete prompts batch',
      operationId: 'deletePromptsBatch',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/by-commit/:commit',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Get prompt by commit',
      description: 'Get prompt by commit',
      operationId: 'getPromptByCommit',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PromptDetailSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ commit: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{8}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/versions/:versionId',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Get prompt version by id',
      description: 'Get prompt version by id',
      operationId: 'getPromptVersionById',
      responses: {
        '200': {
          description: 'Prompt version resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptVersionDetailSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/:promptId/versions/by-number/:versionNumber',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Get prompt version by sequential number',
      description: 'Get a prompt version by its sequential v<N> number for the given prompt.',
      operationId: 'getPromptVersionByNumber',
      responses: {
        '200': {
          description: 'Prompt version resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptVersionDetailSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          promptId: Schema.String.check(Schema.isUUID()),
          versionNumber: Schema.String.check(
            Schema.isPattern(/v\d+/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/:id/versions',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Get prompt versions',
      description: 'Get prompt versions',
      operationId: 'getPromptVersions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptVersionPagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/retrieve-by-commits',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Get prompts by commits',
      description: 'Get prompts by prompt version commits',
      operationId: 'getPromptsByCommits',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PromptVersionLinkPublicSchema)),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PromptVersionCommitsRequestPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/:promptId/versions/:versionId/restore',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Restore prompt version',
      description:
        'Restore a prompt version by creating a new version with the content from the specified version',
      operationId: 'restorePromptVersion',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptVersionDetailSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          promptId: Schema.String.check(Schema.isUUID()),
          versionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/versions/retrieve',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Retrieve prompt version',
      description:
        'Retrieve prompt version. When project_name is supplied the lookup is scoped to that project: a prompt belonging to a different project is never matched, and an unknown project name returns 404. Legacy prompts with no project are still resolved as a deprecated fallback, signalled by the X-Opik-Deprecation response header.',
      operationId: 'retrievePromptVersion',
      responses: {
        '200': {
          description: 'OK',
          headers: {
            'X-Opik-Deprecation': {
              description:
                'Present only when the prompt was resolved through the deprecated workspace-wide fallback, i.e. it has no project. Absent for project-scoped prompts.',
              style: 'simple',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptVersionDetailSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PromptVersionRetrieveDetailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/versions/retrieve-by-ids',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Retrieve prompt versions by ids',
      description:
        'Retrieve a batch of prompt versions by their ids. Typically used by the UI to resolve mask overlays.',
      operationId: 'retrievePromptVersionsByIds',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PromptVersionDetailSchema))),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageDetailSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PromptVersionIdsRequestDetailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/prompts/versions/:versionId/environments',
    describeRoute({
      tags: ['Prompts'],
      summary: 'Set prompt version environment',
      description:
        'Set or clear the environment owned by a prompt version.\nSetting a non-null environment moves ownership atomically: any previous owner of that\nenvironment for the same prompt has its environment cleared in the same transaction.\nSetting null clears the environment from the version.\nThe environment must already exist in the workspace registry; unknown names return 404.\n',
      operationId: 'setPromptVersionEnvironment',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PromptVersionEnvironmentUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/activities',
    describeRoute({
      tags: ['Projects'],
      summary: 'Get recent activity for a project',
      description:
        'Returns the most recent activity items across all entity types for a project, sorted by date descending.',
      operationId: 'getRecentActivity',
      responses: {
        '200': {
          description: 'Recent activity page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecentActivityPagePublicSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/report-failures',
    describeRoute({
      tags: ['Report Failures'],
      summary: 'List failures for a project',
      description: 'Returns failures for the given project id and type, most recent first.',
      operationId: 'findReportFailures',
      responses: {
        '200': {
          description: 'Failures page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportFailurePageSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literal('agent_insights'),
          project_id: Schema.String.check(Schema.isUUID()),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/report-failures',
    describeRoute({
      tags: ['Report Failures'],
      summary: 'Record a report/job failure',
      description:
        'Appends a failure row keyed by (project_id, type). Append-only — never overwrites earlier failures.',
      operationId: 'createReportFailure',
      responses: {
        '201': {
          description: 'Created',
          headers: { Location: { style: 'simple', schema: { type: 'string' } } },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ReportFailureSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:projectId/reports/:reportId/complete',
    describeRoute({
      tags: ['Reports'],
      summary: 'Complete report generation',
      description: 'Callback from Ollie to update report status and content after generation.',
      operationId: 'completeReport',
      responses: {
        '204': { description: 'Report updated' },
        '400': { description: 'Status is not terminal' },
        '404': { description: 'Report not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          reportId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReportCompleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:projectId/reports/generate',
    describeRoute({
      tags: ['Reports'],
      summary: 'Trigger report generation',
      description:
        'Creates a pending report and triggers asynchronous generation via the orchestrator.',
      operationId: 'generateReport',
      responses: {
        '202': {
          description: 'Report generation triggered',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenerateReportResponseSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/reports/preferences',
    describeRoute({
      tags: ['Reports'],
      summary: 'Get report preferences',
      description: 'Returns report preferences for a project, or null if none have been set.',
      operationId: 'getReportPreference',
      responses: {
        '200': {
          description: 'Report preferences or null',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportPreferenceSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/projects/:projectId/reports/preferences',
    describeRoute({
      tags: ['Reports'],
      summary: 'Update report preferences',
      description: 'Enable or disable daily report generation for a project.',
      operationId: 'updateReportPreference',
      responses: {
        '200': {
          description: 'Updated preferences',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportPreferenceSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ReportPreferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/reports',
    describeRoute({
      tags: ['Reports'],
      summary: 'Get reports for a project',
      description: 'Returns a paginated list of reports, newest first.',
      operationId: 'getReports',
      responses: {
        '200': {
          description: 'Reports page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OllieReportPageSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/retention/rules',
    describeRoute({
      tags: ['Retention Rules'],
      summary: 'Find retention rules',
      description: "List retention rules for the caller's workspace. Defaults to active only.",
      operationId: 'findRetentionRules',
      responses: {
        '200': {
          description: 'Retention rules page',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionRulePagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          include_inactive: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/retention/rules',
    describeRoute({
      tags: ['Retention Rules'],
      summary: 'Create retention rule',
      description:
        'Create a new retention rule. Auto-deactivates any existing active rule for the same scope.',
      operationId: 'createRetentionRule',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/retention/rules/{ruleId}',
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionRulePublicSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(RetentionRuleWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/retention/rules/:ruleId',
    describeRoute({
      tags: ['Retention Rules'],
      summary: 'Get retention rule by id',
      description: 'Get a specific retention rule by id',
      operationId: 'getRetentionRuleById',
      responses: {
        '200': {
          description: 'Retention rule',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionRulePublicSchema)),
            },
          },
        },
        '404': { description: 'Retention rule not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/retention/rules/:ruleId',
    describeRoute({
      tags: ['Retention Rules'],
      summary: 'Deactivate retention rule',
      description:
        'Soft-deactivate a retention rule (sets enabled=false). Rules are never hard-deleted for audit trail.',
      operationId: 'deactivateRetentionRule',
      responses: {
        '204': { description: 'No content' },
        '404': { description: 'Retention rule not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/toggles',
    describeRoute({
      tags: ['Service Toggles'],
      summary: 'Get Service Toggles',
      description: 'Get Service Toggles',
      operationId: 'getServiceToggles',
      responses: {
        '200': {
          description: 'Service Toggles',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceTogglesConfigSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/spans/:id/comments',
    describeRoute({
      tags: ['Spans'],
      summary: 'Add span comment',
      description: 'Add span comment',
      operationId: 'addSpanComment',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/spans/{spanId}/comments/{commentId}',
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/spans/:id/feedback-scores',
    describeRoute({
      tags: ['Spans'],
      summary: 'Add span feedback score',
      description: 'Add span feedback score',
      operationId: 'addSpanFeedbackScore',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(FeedbackScoreSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/spans/batch',
    describeRoute({
      tags: ['Spans'],
      summary: 'Create spans',
      description: 'Create spans',
      operationId: 'createSpans',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(SpanBatchWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/spans/batch',
    describeRoute({
      tags: ['Spans'],
      summary: 'Batch update spans',
      description: 'Update multiple spans',
      operationId: 'batchUpdateSpans',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SpanBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans',
    describeRoute({
      tags: ['Spans'],
      summary: 'Get spans by project_name or project_id and optionally by trace_id and/or type',
      description: 'Get spans by project_name or project_id and optionally by trace_id and/or type',
      operationId: 'getSpansByProject',
      responses: {
        '200': {
          description: 'Spans resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpanPagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          project_name: Schema.optionalKey(Schema.String),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
          filters: Schema.optionalKey(Schema.String),
          truncate: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Truncate input, output and metadata to slim payloads' }),
          strip_attachments: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
            }),
          sorting: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full-text search across span fields' }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Filter spans created from this time (ISO-8601 format).' }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/spans',
    describeRoute({
      tags: ['Spans'],
      summary: 'Create span',
      description: 'Create span',
      operationId: 'createSpan',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/spans/{spanId}',
            },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SpanWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/:id',
    describeRoute({
      tags: ['Spans'],
      summary: 'Get span by id',
      description: 'Get span by id',
      operationId: 'getSpanById',
      responses: {
        '200': {
          description: 'Span resource',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SpanPublicSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SpanPublicSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          strip_attachments: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/spans/:id',
    describeRoute({
      tags: ['Spans'],
      summary: 'Delete span by id',
      description: 'Delete span by id',
      operationId: 'deleteSpanById',
      responses: {
        '204': { description: 'No Content' },
        '501': { description: 'Not implemented' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/spans/:id',
    describeRoute({
      tags: ['Spans'],
      summary: 'Update span by id',
      description: 'Update span by id',
      operationId: 'updateSpan',
      responses: { '204': { description: 'No Content' }, '404': { description: 'Not found' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(SpanUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/spans/comments/delete',
    describeRoute({
      tags: ['Spans'],
      summary: 'Delete span comments',
      description: 'Delete span comments',
      operationId: 'deleteSpanComments',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/spans/:id/feedback-scores/delete',
    describeRoute({
      tags: ['Spans'],
      summary: 'Delete span feedback score',
      description: 'Delete span feedback score',
      operationId: 'deleteSpanFeedbackScore',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteFeedbackScoreSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/feedback-scores/names',
    describeRoute({
      tags: ['Spans'],
      summary: 'Find Feedback Score names',
      description: 'Find Feedback Score names',
      operationId: 'findFeedbackScoreNames_1',
      responses: {
        '200': {
          description: 'Feedback Scores resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FeedbackScoreNamesPublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/:spanId/comments/:commentId',
    describeRoute({
      tags: ['Spans'],
      summary: 'Get span comment',
      description: 'Get span comment',
      operationId: 'getSpanComment',
      responses: {
        '200': {
          description: 'Comment resource',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommentSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.String.check(Schema.isUUID()),
          spanId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/stats',
    describeRoute({
      tags: ['Spans'],
      summary: 'Get span stats',
      description: 'Get span stats',
      operationId: 'getSpanStats',
      responses: {
        '200': {
          description: 'Span stats resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatsPublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_name: Schema.optionalKey(Schema.String),
          trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
          filters: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full-text search across span fields' }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Filter spans created from this time (ISO-8601 format).' }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/spans/feedback-scores',
    describeRoute({
      tags: ['Spans'],
      summary: 'Batch feedback scoring for spans',
      description: 'Batch feedback scoring for spans',
      operationId: 'scoreBatchOfSpans',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(FeedbackScoreBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/spans/search',
    describeRoute({
      tags: ['Spans'],
      summary: 'Search spans',
      description: 'Search spans',
      operationId: 'searchSpans',
      responses: {
        '200': {
          description: 'Spans stream or error during process',
          content: {
            'application/octet-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Union([SpanPublicSchema, ErrorMessagePublicSchema])).check(
                    Schema.isMaxLength(2000),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SpanSearchStreamRequestPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/exists',
    describeRoute({
      tags: ['Spans'],
      summary: 'Check whether a project has spans',
      description:
        'Returns whether the project has at least one span matching the given scope. Cheap existence probe (LIMIT 1) used to drive empty-state decisions without scanning or aggregating the whole project.',
      operationId: 'spansExist',
      responses: {
        '200': {
          description: 'Span existence',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExistenceResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_name: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/spans/comments/:commentId',
    describeRoute({
      tags: ['Spans'],
      summary: 'Update span comment by id',
      description: 'Update span comment by id',
      operationId: 'updateSpanComment',
      responses: { '204': { description: 'No Content' }, '404': { description: 'Not found' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/topics',
    describeRoute({
      tags: ['Topics'],
      summary: "Get a project's topics",
      description:
        "The project's topics over the window, the last topics.run.windowDays UTC days (default 30), today included: per topic its count, share, rank and a daily series, plus Other's daily series. Counts can be up to 5 minutes old. status is disabled when the workspace is not opted in to topics, collecting while the project has no topics yet, too_large when a ClickHouse read hit a rows, bytes or memory guard (a retry answers the same, so do not retry), and ready otherwise. Fields of other states are omitted.",
      operationId: 'getProjectTopics',
      responses: {
        '200': {
          description: "The project's topics, or status too_large when a read hit a size guard",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectTopicsSchema)),
            },
          },
        },
        '400': {
          description: 'No project_id',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'Access forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'The project is not in the workspace',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '501': { description: 'Topics are off' },
        '503': {
          description:
            'ClickHouse is busy: a read hit its time guard or topics.read.budget; retry after Retry-After',
          headers: {
            'Retry-After': {
              description: 'Seconds to wait before retrying',
              style: 'simple',
              schema: { type: 'integer' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/:id/comments',
    describeRoute({
      tags: ['Traces'],
      summary: 'Add thread comment',
      description: 'Add thread comment',
      operationId: 'addThreadComment',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/traces/threads/{threadId}/comments/{commentId}',
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/:id/comments',
    describeRoute({
      tags: ['Traces'],
      summary: 'Add trace comment',
      description: 'Add trace comment',
      operationId: 'addTraceComment',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/traces/{traceId}/comments/{commentId}',
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/:id/feedback-scores',
    describeRoute({
      tags: ['Traces'],
      summary: 'Add trace feedback score',
      description: 'Add trace feedback score',
      operationId: 'addTraceFeedbackScore',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(FeedbackScoreSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/batch',
    describeRoute({
      tags: ['Traces'],
      summary: 'Create traces',
      description: 'Create traces',
      operationId: 'createTraces',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(TraceBatchWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/batch',
    describeRoute({
      tags: ['Traces'],
      summary: 'Batch update traces',
      description: 'Update multiple traces',
      operationId: 'batchUpdateTraces',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TraceBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/threads/batch',
    describeRoute({
      tags: ['Traces'],
      summary: 'Batch update threads',
      description: 'Update multiple threads',
      operationId: 'batchUpdateThreads',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TraceThreadBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/threads/close',
    describeRoute({
      tags: ['Traces'],
      summary: 'Close trace thread(s)',
      description:
        'Close one or multiple trace threads. Supports both single thread_id and multiple thread_ids for batch operations.',
      operationId: 'closeTraceThread',
      responses: {
        '204': { description: 'No Content' },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TraceThreadBatchIdentifierSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces',
    describeRoute({
      tags: ['Traces'],
      summary: 'Get traces by project_name or project_id',
      description: 'Get traces by project_name or project_id',
      operationId: 'getTracesByProject',
      responses: {
        '200': {
          description: 'Trace resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TracePagePublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          project_name: Schema.optionalKey(Schema.String),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          filters: Schema.optionalKey(Schema.String),
          truncate: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Truncate input, output and metadata to slim payloads' }),
          strip_attachments: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
            }),
          sorting: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full-text search across trace fields' }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Filter traces created from this time (ISO-8601 format).' }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            }),
          ),
          annotation_queue_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Filter traces belonging to this annotation queue and scope feedback scores/comments to it',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces',
    describeRoute({
      tags: ['Traces'],
      summary: 'Create trace',
      description: 'Get trace',
      operationId: 'createTrace',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/traces/{traceId}',
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TraceWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/:id',
    describeRoute({
      tags: ['Traces'],
      summary: 'Get trace by id',
      description: 'Get trace by id',
      operationId: 'getTraceById',
      responses: {
        '200': {
          description: 'Trace resource',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TracePublicSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          strip_attachments: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/traces/:id',
    describeRoute({
      tags: ['Traces'],
      summary: 'Delete trace by id',
      description: 'Delete trace by id',
      operationId: 'deleteTraceById',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/:id',
    describeRoute({
      tags: ['Traces'],
      summary: 'Update trace by id',
      description: 'Update trace by id',
      operationId: 'updateTrace',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(TraceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/comments/delete',
    describeRoute({
      tags: ['Traces'],
      summary: 'Delete thread comments',
      description: 'Delete thread comments',
      operationId: 'deleteThreadComments',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/feedback-scores/delete',
    describeRoute({
      tags: ['Traces'],
      summary: 'Delete thread feedback scores',
      description: 'Delete thread feedback scores',
      operationId: 'deleteThreadFeedbackScores',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(DeleteThreadFeedbackScoresSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/comments/delete',
    describeRoute({
      tags: ['Traces'],
      summary: 'Delete trace comments',
      description: 'Delete trace comments',
      operationId: 'deleteTraceComments',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/:id/feedback-scores/delete',
    describeRoute({
      tags: ['Traces'],
      summary: 'Delete trace feedback score',
      description: 'Delete trace feedback score',
      operationId: 'deleteTraceFeedbackScore',
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteFeedbackScoreSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/delete',
    describeRoute({
      tags: ['Traces'],
      summary: 'Delete trace threads',
      description: 'Delete trace threads',
      operationId: 'deleteTraceThreads',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(DeleteTraceThreadsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/delete',
    describeRoute({
      tags: ['Traces'],
      summary: 'Delete traces',
      description: 'Delete traces',
      operationId: 'deleteTraces',
      responses: {
        '204': { description: 'No Content' },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteByProjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/feedback-scores/names',
    describeRoute({
      tags: ['Traces'],
      summary: 'Find Feedback Score names',
      description: 'Find Feedback Score names',
      operationId: 'findFeedbackScoreNames_2',
      responses: {
        '200': {
          description: 'Feedback Scores resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FeedbackScoreNamesPublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads/feedback-scores/names',
    describeRoute({
      tags: ['Traces'],
      summary: 'Find Trace Threads Feedback Score names',
      description: 'Find Trace Threads Feedback Score names',
      operationId: 'findTraceThreadsFeedbackScoreNames',
      responses: {
        '200': {
          description: 'Find Trace Threads Feedback Score names',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FeedbackScoreNamesPublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/stats',
    describeRoute({
      tags: ['Traces'],
      summary: 'Get trace stats',
      description: 'Get trace stats',
      operationId: 'getTraceStats',
      responses: {
        '200': {
          description: 'Trace stats resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatsPublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_name: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full-text search across trace fields' }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Filter traces created from this time (ISO-8601 format).' }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            }),
          ),
          annotation_queue_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Compute stats over the traces belonging to this annotation queue and scope feedback scores to it',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads/:threadId/comments/:commentId',
    describeRoute({
      tags: ['Traces'],
      summary: 'Get thread comment',
      description: 'Get thread comment',
      operationId: 'getThreadComment',
      responses: {
        '200': {
          description: 'Comment resource',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommentSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.String.check(Schema.isUUID()),
          threadId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads/stats',
    describeRoute({
      tags: ['Traces'],
      summary: 'Get trace thread stats',
      description: 'Get trace thread stats',
      operationId: 'getTraceThreadStats',
      responses: {
        '200': {
          description: 'Trace thread stats resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatsPublicSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_name: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full-text search across thread fields' }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Filter trace threads created from this time (ISO-8601 format).',
            }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/:traceId/comments/:commentId',
    describeRoute({
      tags: ['Traces'],
      summary: 'Get trace comment',
      description: 'Get trace comment',
      operationId: 'getTraceComment',
      responses: {
        '200': {
          description: 'Comment resource',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommentSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.String.check(Schema.isUUID()),
          traceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/retrieve',
    describeRoute({
      tags: ['Traces'],
      summary: 'Get trace thread',
      description: 'Get trace thread',
      operationId: 'getTraceThread',
      responses: {
        '200': {
          description: 'Trace thread resource',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TraceThreadSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TraceThreadIdentifierSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads',
    describeRoute({
      tags: ['Traces'],
      summary: 'Get trace threads',
      description: 'Get trace threads',
      operationId: 'getTraceThreads',
      responses: {
        '200': {
          description: 'Trace threads resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TraceThreadPageSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          project_name: Schema.optionalKey(Schema.String),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          truncate: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Truncate input, output and metadata to slim payloads' }),
          strip_attachments: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
            }),
          filters: Schema.optionalKey(Schema.String),
          sorting: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Enrichment fields to leave out of each thread, e.g. ["annotation_queues"]',
            }),
          ),
          search: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full-text search across thread fields' }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Filter trace threads created from this time (ISO-8601 format).',
            }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            }),
          ),
          annotation_queue_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Filter threads belonging to this annotation queue and scope feedback scores/comments to it',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/threads/open',
    describeRoute({
      tags: ['Traces'],
      summary: 'Open trace thread',
      description: 'Open trace thread',
      operationId: 'openTraceThread',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(TraceThreadIdentifierSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/threads/feedback-scores',
    describeRoute({
      tags: ['Traces'],
      summary: 'Batch feedback scoring for threads',
      description: 'Batch feedback scoring for threads',
      operationId: 'scoreBatchOfThreads',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(FeedbackScoreBatchThreadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/feedback-scores',
    describeRoute({
      tags: ['Traces'],
      summary: 'Batch feedback scoring for traces',
      description: 'Batch feedback scoring for traces',
      operationId: 'scoreBatchOfTraces',
      responses: { '204': { description: 'No Content' } },
    }),
    validator('json', Schema.toStandardSchemaV1(FeedbackScoreBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/search',
    describeRoute({
      tags: ['Traces'],
      summary: 'Search trace threads',
      description: 'Search trace threads',
      operationId: 'searchTraceThreads',
      responses: {
        '200': {
          description: 'Trace threads stream or error during process',
          content: {
            'application/octet-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Union([TraceThreadSchema, ErrorMessageSchema])).check(
                    Schema.isMaxLength(2000),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TraceThreadSearchStreamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/search',
    describeRoute({
      tags: ['Traces'],
      summary: 'Search traces',
      description: 'Search traces',
      operationId: 'searchTraces',
      responses: {
        '200': {
          description: 'Traces stream or error during process',
          content: {
            'application/octet-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Union([TracePublicSchema, ErrorMessagePublicSchema])).check(
                    Schema.isMaxLength(2000),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorMessagePublicSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TraceSearchStreamRequestPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/exists',
    describeRoute({
      tags: ['Traces'],
      summary: 'Check whether a project has traces',
      description:
        'Returns whether the project has at least one trace matching the given scope. Cheap existence probe (LIMIT 1) used to drive empty-state decisions without scanning or aggregating the whole project.',
      operationId: 'tracesExist',
      responses: {
        '200': {
          description: 'Trace existence',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExistenceResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_name: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
            }),
          ),
          thread_only: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'When true, only considers traces that belong to a thread (thread_id is set) — used by the Threads empty state.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/threads/:threadModelId',
    describeRoute({
      tags: ['Traces'],
      summary: 'Update thread',
      description: 'Update thread',
      operationId: 'updateThread',
      responses: { '204': { description: 'No Content' }, '404': { description: 'Not found' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ threadModelId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TraceThreadUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/threads/comments/:commentId',
    describeRoute({
      tags: ['Traces'],
      summary: 'Update thread comment by id',
      description: 'Update thread comment by id',
      operationId: 'updateThreadComment',
      responses: { '204': { description: 'No Content' }, '404': { description: 'Not found' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/comments/:commentId',
    describeRoute({
      tags: ['Traces'],
      summary: 'Update trace comment by id',
      description: 'Update trace comment by id',
      operationId: 'updateTraceComment',
      responses: { '204': { description: 'No Content' }, '404': { description: 'Not found' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/views',
    describeRoute({
      tags: ['Views'],
      summary: 'Create view',
      description: 'Create a view with its first version',
      operationId: 'createView',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/views/{viewId}',
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ViewSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ViewCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/views/:id/versions',
    describeRoute({
      tags: ['Views'],
      summary: 'Get view versions',
      description: 'List the versions of a view, newest first',
      operationId: 'getViewVersions',
      responses: {
        '200': {
          description: 'View versions',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ViewVersionPageSchema)),
            },
          },
        },
        '404': { description: 'View not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/views/:id/versions',
    describeRoute({
      tags: ['Views'],
      summary: 'Create view version',
      description: 'Add a version to a view and make it current',
      operationId: 'createViewVersion',
      responses: {
        '201': {
          description: 'Created',
          headers: {
            Location: {
              required: true,
              style: 'simple',
              schema: { type: 'string' },
              example: '${basePath}/v1/private/views/{viewId}/versions/{version}',
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ViewVersionSchema)) },
          },
        },
        '404': { description: 'View not found' },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ViewVersionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/views/:id',
    describeRoute({
      tags: ['Views'],
      summary: 'Get view by id',
      description: 'Get a view with its current version',
      operationId: 'getViewById',
      responses: {
        '200': {
          description: 'View resource',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ViewSchema)) },
          },
        },
        '404': { description: 'View not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/views/:id',
    describeRoute({
      tags: ['Views'],
      summary: 'Delete view',
      description: 'Soft delete a view.',
      operationId: 'deleteView',
      responses: { '204': { description: 'No content' }, '404': { description: 'View not found' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/views/:id',
    describeRoute({
      tags: ['Views'],
      summary: 'Update view',
      description: 'Update the name and description of a view',
      operationId: 'updateView',
      responses: {
        '200': {
          description: 'View resource',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ViewSchema)) },
          },
        },
        '404': { description: 'View not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ViewUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/views/:id/versions/:version',
    describeRoute({
      tags: ['Views'],
      summary: 'Get view version',
      description: 'Get one version of a view',
      operationId: 'getViewVersion',
      responses: {
        '200': {
          description: 'View version',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ViewVersionSchema)) },
          },
        },
        '404': { description: 'View or version not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/views/:id/versions/:version',
    describeRoute({
      tags: ['Views'],
      summary: 'Delete view version',
      description:
        'Delete one version of a view. Refused for the current version, and so for the only version; version numbers are never reused.',
      operationId: 'deleteViewVersion',
      responses: {
        '204': { description: 'No content' },
        '404': { description: 'View or version not found' },
        '409': { description: 'The version is the current one' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/views/:id/current',
    describeRoute({
      tags: ['Views'],
      summary: 'Select view version',
      description:
        'Make an existing version the one that renders. Also used for rollback; writes no version.',
      operationId: 'setViewCurrentVersion',
      responses: {
        '200': {
          description: 'View resource',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ViewSchema)) },
          },
        },
        '404': { description: 'View or version not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ViewCurrentVersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/welcome-wizard',
    describeRoute({
      tags: ['Welcome Wizard'],
      summary: 'Get welcome wizard tracking status',
      description: 'Get welcome wizard tracking status for the current workspace',
      operationId: 'getWelcomeWizardStatus',
      responses: {
        '200': {
          description: 'Welcome wizard tracking status',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WelcomeWizardTrackingSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/welcome-wizard',
    describeRoute({
      tags: ['Welcome Wizard'],
      summary: 'Submit welcome wizard',
      description: 'Submit welcome wizard with user information',
      operationId: 'submitWelcomeWizard',
      responses: { '204': { description: 'Welcome wizard submitted successfully' } },
    }),
    validator('json', Schema.toStandardSchemaV1(WelcomeWizardSubmissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/workspace-permissions',
    describeRoute({
      tags: ['Workspace permissions'],
      summary: 'Get workspace permissions for the authenticated user',
      description: 'Get workspace permissions for the authenticated user',
      operationId: 'getWorkspaceUserPermissions',
      responses: {
        '200': {
          description: 'Workspace Permissions',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceUserPermissionsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/costs/summaries',
    describeRoute({
      tags: ['Workspaces'],
      summary: 'Get costs summary',
      description: 'Get costs summary',
      operationId: 'costsSummary',
      responses: {
        '200': {
          description: 'Workspace Metrics',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResultSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/workspaces/configurations',
    describeRoute({
      tags: ['Workspaces'],
      summary: 'Get workspace configuration',
      description: 'Get workspace configuration',
      operationId: 'getWorkspaceConfiguration',
      responses: {
        '200': {
          description: 'Workspace Configuration',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceConfigurationSchema)),
            },
          },
        },
        '404': {
          description: 'Configuration Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/workspaces/configurations',
    describeRoute({
      tags: ['Workspaces'],
      summary: 'Upsert workspace configuration',
      description: 'Upsert workspace configuration',
      operationId: 'upsertWorkspaceConfiguration',
      responses: {
        '200': {
          description: 'Configuration Updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceConfigurationSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/workspaces/configurations',
    describeRoute({
      tags: ['Workspaces'],
      summary: 'Delete workspace configuration',
      description: 'Delete workspace configuration',
      operationId: 'deleteWorkspaceConfiguration',
      responses: {
        '204': { description: 'Configuration Deleted' },
        '404': {
          description: 'Configuration Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/costs',
    describeRoute({
      tags: ['Workspaces'],
      summary: 'Get cost daily data',
      description: 'Get cost daily data',
      operationId: 'getCost',
      responses: {
        '200': {
          description: 'Workspace cost data by days',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceMetricResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/metrics',
    describeRoute({
      tags: ['Workspaces'],
      summary: 'Get metric daily data',
      description: 'Get metric daily data',
      operationId: 'getMetric',
      responses: {
        '200': {
          description: 'Workspace metric data by days',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceMetricResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
      deprecated: true,
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/metrics/spans',
    describeRoute({
      tags: ['Workspaces'],
      summary: 'Get workspace span metric',
      description:
        'Gets a span metric time series aggregated across the workspace. When project_ids is empty, all projects in the workspace are included; otherwise only the given projects.',
      operationId: 'getWorkspaceSpanMetric',
      responses: {
        '200': {
          description: 'Workspace span metric',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceMetricResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceSpanMetricRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/token-usage/names',
    describeRoute({
      tags: ['Workspaces'],
      summary: 'Get workspace token usage names',
      description:
        'Gets the distinct span token usage key names aggregated across the workspace. When project_ids is empty, all projects in the workspace are included; otherwise only the given projects.',
      operationId: 'getWorkspaceTokenUsageNames',
      responses: {
        '200': {
          description: 'Token Usage names resource',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TokenUsageNamesSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceTokenUsageNamesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/metrics/summaries',
    describeRoute({
      tags: ['Workspaces'],
      summary: 'Get metrics summary',
      description: 'Get metrics summary',
      operationId: 'metricsSummary',
      responses: {
        '200': {
          description: 'Workspace Metrics',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceMetricsSummaryResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
      deprecated: true,
    }),
    validator('json', Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/datasets',
    describeRoute({
      tags: ['Redirect'],
      summary: 'Create dataset redirect url',
      description: 'Create dataset redirect url',
      operationId: 'datasetsRedirect',
      responses: {
        '303': { description: 'Redirect' },
        '400': {
          description: 'Bad Request',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) } },
        },
        '404': {
          description: 'Not Found',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) } },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.check(Schema.isUUID()),
          workspace_name: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/experiments',
    describeRoute({
      tags: ['Redirect'],
      summary: 'Create experiment redirect url',
      description: 'Create experiment redirect url',
      operationId: 'experimentsRedirect',
      responses: {
        '303': { description: 'Redirect' },
        '400': {
          description: 'Bad Request',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) } },
        },
        '404': {
          description: 'Not Found',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) } },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.check(Schema.isUUID()),
          experiment_id: Schema.String.check(Schema.isUUID()),
          workspace_name: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/optimizations',
    describeRoute({
      tags: ['Redirect'],
      summary: 'Create optimization redirect url',
      description: 'Create optimization redirect url',
      operationId: 'optimizationsRedirect',
      responses: {
        '303': { description: 'Redirect' },
        '400': {
          description: 'Bad Request',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) } },
        },
        '404': {
          description: 'Not Found',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) } },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.check(Schema.isUUID()),
          optimization_id: Schema.String.check(Schema.isUUID()),
          workspace_name: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/projects',
    describeRoute({
      tags: ['Redirect'],
      summary: 'Create project redirect url',
      description: 'Create project redirect url',
      operationId: 'projectsRedirect',
      responses: {
        '303': { description: 'Redirect' },
        '400': {
          description: 'Bad Request',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) } },
        },
        '404': {
          description: 'Not Found',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) } },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trace_id: Schema.String.check(Schema.isUUID()),
          workspace_name: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
