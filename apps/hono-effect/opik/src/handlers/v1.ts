import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  .post(
    '/v1/internal/agent-insights/enrollment',
    sValidator('json', Schema.toStandardSchemaV1(RequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/analytics-queries/projects/:projectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/analytics-queries',
    sValidator('json', Schema.toStandardSchemaV1(ScopedAnalyticsQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/dashboard-saved-queries',
    sValidator('json', Schema.toStandardSchemaV1(DashboardSavedQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/internal/dashboard-saved-queries/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/internal/topics/projects/:projectId/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(UsageProjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/internal/usage/bi-datasets', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/bi-experiments', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/bi-spans', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/workspace-span-counts-breakdown', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/workspace-span-counts', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/bi-traces', (c) => { throw new Error('Not implemented') })
  .get('/v1/internal/usage/workspace-trace-counts', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/agent-configs/blueprints',
    sValidator('json', Schema.toStandardSchemaV1(AgentConfigCreateWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/agent-configs/blueprints',
    sValidator('json', Schema.toStandardSchemaV1(AgentConfigCreateWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-configs/blueprints/projects/:project_id/masks/:mask_id',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(AgentConfigEnvUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          env_name: Schema.String,
          project_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          env_name: Schema.String,
          project_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgentConfigEnvSetByNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ blueprint_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/projects/:project_id/names/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, project_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/history/projects/:project_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ blueprint_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-configs/blueprints/latest/projects/:project_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-configs/blueprints/remove-keys',
    sValidator('json', Schema.toStandardSchemaV1(AgentConfigRemoveValuesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-insights/jobs/:projectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-insights/jobs/:projectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/agent-insights/jobs/:projectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgentInsightsJobUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/agent-insights/jobs/:projectId/trigger',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/agent-insights/jobs/:projectId/guidance',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgentInsightsGuidanceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-insights/issues',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(AgentInsightsReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/agent-insights/issues/:issue_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issue_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issue_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgentInsightsIssueUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/alerts',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(AlertWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/alerts/delete',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/alerts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/alerts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AlertWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/alerts/webhooks/examples',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(AlertWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/analytics-queries',
    sValidator('json', Schema.toStandardSchemaV1(ScopedAnalyticsQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/:id/items/add',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnnotationQueueItemIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/annotation-queues',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(AnnotationQueueWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/batch',
    sValidator('json', Schema.toStandardSchemaV1(AnnotationQueueBatchWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/delete',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/annotation-queues/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/annotation-queues/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnnotationQueueUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/annotation-queues/:queueId/locks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/annotation-queues/:queueId/items/:itemId/lock',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnnotationQueueItemIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/annotation-queues/:id/items/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnnotationQueueItemIdsPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/assertion-results',
    sValidator('json', Schema.toStandardSchemaV1(AssertionResultBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/attachment/list',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(CompleteMultipartUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/attachment/delete',
    sValidator('json', Schema.toStandardSchemaV1(CompleteMultipartUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/attachment/download',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(StartMultipartUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/attachment/upload',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(AuthDetailsHolderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/auth/workspace', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/automations/evaluators',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(AutomationRuleEvaluatorWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/automations/evaluators/delete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/automations/evaluators/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AutomationRuleEvaluatorUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/automations/evaluators/:id/logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ trace_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/chat/completions',
    sValidator('json', Schema.toStandardSchemaV1(ChatCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/dashboards',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(DashboardWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/dashboards/:dashboardId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/dashboards/:dashboardId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/dashboards/:dashboardId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DashboardUpdatePublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/dashboards/delete-batch',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/dashboards/:dashboardId/widgets/:widgetId/query',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.String.check(Schema.isUUID()),
          widgetId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DashboardWidgetQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/items/changes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(DatasetItemChangesPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/datasets/items/batch',
    sValidator('json', Schema.toStandardSchemaV1(DatasetItemBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(DatasetWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/datasets/items',
    sValidator('json', Schema.toStandardSchemaV1(DatasetItemBatchWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/from-csv',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataset_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateDatasetItemsFromSpansRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:dataset_id/items/from-traces',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataset_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateDatasetItemsFromTracesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/datasets/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DatasetUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/datasets/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/delete',
    sValidator('json', Schema.toStandardSchemaV1(DatasetIdentifierSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/delete',
    sValidator('json', Schema.toStandardSchemaV1(DatasetItemsDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/delete-batch',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/export-jobs/:jobId/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/expansions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DatasetExpansionWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(DatasetIdentifierPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items/experiments/items/stats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/datasets/export-jobs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/datasets/items/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/datasets/items/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DatasetItemWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/items',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ experiment_ids: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/datasets/export-jobs/:jobId/mark-viewed',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/experiments/items/stream',
    sValidator('json', Schema.toStandardSchemaV1(DatasetExperimentItemStreamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/items/stream',
    sValidator('json', Schema.toStandardSchemaV1(DatasetItemStreamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/versions/diff',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/versions/hash/:versionHash/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ versionHash: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DatasetVersionTagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/datasets/:id/versions/:versionHash/tags/:tag',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ versionHash: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/datasets/:id/versions/hash/:versionHash',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ versionHash: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DatasetVersionUpdatePublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/datasets/:id/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DatasetVersionRestorePublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/datasets/:id/versions/retrieve',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DatasetVersionRetrieveRequestPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/environments', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/environments',
    sValidator('json', Schema.toStandardSchemaV1(EnvironmentWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/environments/delete',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/environments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/environments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvironmentUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/experiments/batch',
    sValidator('json', Schema.toStandardSchemaV1(ExperimentBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/experiments/cancel',
    sValidator('json', Schema.toStandardSchemaV1(IdsHolderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(ExperimentWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/items',
    sValidator('json', Schema.toStandardSchemaV1(ExperimentItemsBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/items/delete',
    sValidator('json', Schema.toStandardSchemaV1(ExperimentItemsDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/delete',
    sValidator('json', Schema.toStandardSchemaV1(DeleteIdsHolderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/execute',
    sValidator('json', Schema.toStandardSchemaV1(ExperimentExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/experiments/items/bulk',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/feedback-scores/names',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(DeleteIdsHolderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/experiments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExperimentUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/experiments/items/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/items/stream',
    sValidator('json', Schema.toStandardSchemaV1(ExperimentItemStreamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/experiments/stream',
    sValidator('json', Schema.toStandardSchemaV1(ExperimentStreamRequestPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/feedback-definitions',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(FeedbackCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/feedback-definitions/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/feedback-definitions/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FeedbackUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/feedback-definitions/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/feedback-definitions/delete',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/models/:id/runs/:runId/cancel',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/guardrails/models/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/guardrails/models/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GuardrailModelUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/models/:id/runs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(GuardrailPolicyWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/guardrails/policies/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/guardrails/policies/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GuardrailPolicyWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/guardrails/policies/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails',
    sValidator('json', Schema.toStandardSchemaV1(GuardrailBatchWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/guardrails/validations',
    sValidator('json', Schema.toStandardSchemaV1(GuardrailsValidationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/insights-views',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(DashboardWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/insights-views/:insightsViewId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ insightsViewId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/insights-views/:insightsViewId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ insightsViewId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/insights-views/:insightsViewId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ insightsViewId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DashboardUpdatePublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/insights-views/delete-batch',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/insights-views/:insightsViewId/widgets/:widgetId/query',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          insightsViewId: Schema.String.check(Schema.isUUID()),
          widgetId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DashboardWidgetQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/llm/models', (c) => { throw new Error('Not implemented') })
  .get('/v1/private/llm/models/profiles', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/llm-provider-key/delete',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/llm-provider-key', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/llm-provider-key',
    sValidator('json', Schema.toStandardSchemaV1(ProviderApiKeyWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/llm-provider-key/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/llm-provider-key/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProviderApiKeyUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/llm-provider-key/openrouter/region', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/llm-provider-key/auth-config/test',
    sValidator('json', Schema.toStandardSchemaV1(ProviderAuthCheckSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/jobs/:jobId/logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(LocalRunnerLogEntrySchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BridgeCommandSubmitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs',
    sValidator('json', Schema.toStandardSchemaV1(CreateLocalRunnerJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/:runnerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/local-runners/:runnerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/:runnerId/bridge/commands/:commandId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runnerId: Schema.String.check(Schema.isUUID()),
          commandId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/heartbeats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LocalRunnerHeartbeatRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/local-runners/:runnerId/jobs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BridgeCommandNextRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/jobs/next',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/local-runners/:runnerId/checklist',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/local-runners/:runnerId/agents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands/:commandId/results',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runnerId: Schema.String.check(Schema.isUUID()),
          commandId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BridgeCommandResultRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/local-runners/jobs/:jobId/results',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LocalRunnerJobResultRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/manual-evaluation/spans',
    sValidator('json', Schema.toStandardSchemaV1(ManualEvaluationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/manual-evaluation/threads',
    sValidator('json', Schema.toStandardSchemaV1(ManualEvaluationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/manual-evaluation/traces',
    sValidator('json', Schema.toStandardSchemaV1(ManualEvaluationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/ollama/models',
    sValidator('json', Schema.toStandardSchemaV1(OllamaInstanceBaseUrlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/ollama/test-connection',
    sValidator('json', Schema.toStandardSchemaV1(OllamaInstanceBaseUrlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/ollie/state', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/private/ollie/state',
    sValidator(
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
  .delete('/v1/private/ollie/state', (c) => { throw new Error('Not implemented') })
  .post('/v1/private/otel/v1/traces', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/private/optimizations',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(OptimizationWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/optimizations',
    sValidator('json', Schema.toStandardSchemaV1(OptimizationWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/optimizations/delete',
    sValidator('json', Schema.toStandardSchemaV1(DeleteIdsHolderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/optimizations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/optimizations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OptimizationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/optimizations/studio/:id/logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/pairing/sessions/:sessionId/activate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ActivateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/pairing/sessions',
    sValidator('json', Schema.toStandardSchemaV1(CreateSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/alerts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(ProjectWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/projects/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/projects/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/delete',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/feedback-scores/names',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ project_ids: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:id/token-usage/names',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:id/kpi-cards',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KpiCardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:id/metrics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectMetricRequestPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/stats',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(ProjectRetrieveDetailedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(PromptWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/versions',
    sValidator('json', Schema.toStandardSchemaV1(CreatePromptVersionDetailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/prompts/versions',
    sValidator('json', Schema.toStandardSchemaV1(PromptVersionBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PromptUpdatableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/prompts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/delete',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/by-commit/:commit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ commit: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{8}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/versions/:versionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/prompts/:promptId/versions/by-number/:versionNumber',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(PromptVersionCommitsRequestPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/:promptId/versions/:versionId/restore',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(PromptVersionRetrieveDetailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/prompts/versions/retrieve-by-ids',
    sValidator('json', Schema.toStandardSchemaV1(PromptVersionIdsRequestDetailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/prompts/versions/:versionId/environments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PromptVersionEnvironmentUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/activities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(ReportFailureSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:projectId/reports/:reportId/complete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          reportId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReportCompleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/projects/:projectId/reports/generate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/reports/preferences',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/projects/:projectId/reports/preferences',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReportPreferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/projects/:projectId/reports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(RetentionRuleWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/retention/rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/retention/rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/toggles', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/spans/:id/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/spans/:id/feedback-scores',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FeedbackScoreSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/spans/batch',
    sValidator('json', Schema.toStandardSchemaV1(SpanBatchWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/spans/batch',
    sValidator('json', Schema.toStandardSchemaV1(SpanBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(SpanWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/spans/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SpanUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/spans/comments/delete',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/spans/:id/feedback-scores/delete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeleteFeedbackScoreSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/feedback-scores/names',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(FeedbackScoreBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/spans/search',
    sValidator('json', Schema.toStandardSchemaV1(SpanSearchStreamRequestPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/spans/exists',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/topics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/:id/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/:id/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/:id/feedback-scores',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FeedbackScoreSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/batch',
    sValidator('json', Schema.toStandardSchemaV1(TraceBatchWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/batch',
    sValidator('json', Schema.toStandardSchemaV1(TraceBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/threads/batch',
    sValidator('json', Schema.toStandardSchemaV1(TraceThreadBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/threads/close',
    sValidator('json', Schema.toStandardSchemaV1(TraceThreadBatchIdentifierSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(TraceWriteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TraceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/comments/delete',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/feedback-scores/delete',
    sValidator('json', Schema.toStandardSchemaV1(DeleteThreadFeedbackScoresSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/comments/delete',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/:id/feedback-scores/delete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeleteFeedbackScoreSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/delete',
    sValidator('json', Schema.toStandardSchemaV1(DeleteTraceThreadsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/delete',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteByProjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/feedback-scores/names',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads/feedback-scores/names',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/stats',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(TraceThreadIdentifierSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/threads',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(TraceThreadIdentifierSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/threads/feedback-scores',
    sValidator('json', Schema.toStandardSchemaV1(FeedbackScoreBatchThreadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/private/traces/feedback-scores',
    sValidator('json', Schema.toStandardSchemaV1(FeedbackScoreBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/threads/search',
    sValidator('json', Schema.toStandardSchemaV1(TraceThreadSearchStreamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/traces/search',
    sValidator('json', Schema.toStandardSchemaV1(TraceSearchStreamRequestPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/traces/exists',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ threadModelId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TraceThreadUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/threads/comments/:commentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/traces/comments/:commentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/views',
    sValidator('json', Schema.toStandardSchemaV1(ViewCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/views/:id/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ViewVersionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/views/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/private/views/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/private/views/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ViewUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/private/views/:id/versions/:version',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ViewCurrentVersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/welcome-wizard', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/welcome-wizard',
    sValidator('json', Schema.toStandardSchemaV1(WelcomeWizardSubmissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/workspace-permissions', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/workspaces/costs/summaries',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/private/workspaces/configurations', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/private/workspaces/configurations',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/private/workspaces/configurations', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/private/workspaces/costs',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/metrics',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/metrics/spans',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceSpanMetricRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/token-usage/names',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceTokenUsageNamesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/private/workspaces/metrics/summaries',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/session/redirect/datasets',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
