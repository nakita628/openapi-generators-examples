import { Elysia, t } from 'elysia'
import {
  ActivateRequestSchema,
  AgentSchema,
  AgentBlueprintHistorySchema,
  AgentBlueprintPublicSchema,
  AgentBlueprintWriteSchema,
  AgentConfigCreateWriteSchema,
  AgentConfigEnvSchema,
  AgentConfigEnvSetByNameSchema,
  AgentConfigEnvUpdateSchema,
  AgentConfigRemoveValuesSchema,
  AgentConfigValueHistorySchema,
  AgentConfigValuePublicSchema,
  AgentConfigValueWriteSchema,
  AgentInsightsGuidanceUpdateSchema,
  AgentInsightsIssueSchema,
  AgentInsightsIssueDetailSchema,
  AgentInsightsIssuePageSchema,
  AgentInsightsIssueUpdateSchema,
  AgentInsightsIssueWithDetailsSchema,
  AgentInsightsJobSchema,
  AgentInsightsJobUpdateSchema,
  AgentInsightsReportSchema,
  AggregationDataSchema,
  AlertPagePublicSchema,
  AlertTriggerConfigPublicSchema,
  AlertTriggerConfigWriteSchema,
  AlertTriggerPublicSchema,
  AlertTriggerWriteSchema,
  AlertPublicSchema,
  AlertWriteSchema,
  AnalyticsQueryRequestSchema,
  AnalyticsQueryResponseSchema,
  AnnotationQueueAnnotatorViewSchema,
  AnnotationQueueAnnotatorViewPublicSchema,
  AnnotationQueueAnnotatorViewWriteSchema,
  AnnotationQueueAutomationSchema,
  AnnotationQueueAutomationPublicSchema,
  AnnotationQueueAutomationWriteSchema,
  AnnotationQueueBatchWriteSchema,
  AnnotationQueueItemIdsSchema,
  AnnotationQueueItemIdsPublicSchema,
  AnnotationQueueItemPublicSchema,
  AnnotationQueueItemsPublicSchema,
  AnnotationQueuePagePublicSchema,
  AnnotationQueueReferenceSchema,
  AnnotationQueueReferencePublicSchema,
  AnnotationQueueReviewerPublicSchema,
  AnnotationQueueUpdateSchema,
  AnnotationQueuePublicSchema,
  AnnotationQueueWriteSchema,
  AssertionResultSchema,
  AssertionResultBatchSchema,
  AssertionResultBatchItemSchema,
  AssertionResultCompareSchema,
  AssertionScoreAveragePublicSchema,
  AssistantMessageSchema,
  AttachmentSchema,
  AttachmentPageSchema,
  AttemptSchema,
  AuthDetailsHolderSchema,
  AutomationFilterSchema,
  AutomationFilterPublicSchema,
  AutomationFilterWriteSchema,
  AutomationRuleEvaluatorObjectObjectPublicSchema,
  AutomationRuleEvaluatorPagePublicSchema,
  AutomationRuleEvaluatorUpdateSchema,
  AutomationRuleEvaluatorPublicSchema,
  AutomationRuleEvaluatorWriteSchema,
  BatchDeleteSchema,
  BatchDeleteByProjectSchema,
  BiInformationSchema,
  BiInformationResponseSchema,
  BlueprintPageHistorySchema,
  BreakdownConfigSchema,
  BreakdownConfigPublicSchema,
  BridgeCommandSchema,
  BridgeCommandBatchResponseSchema,
  BridgeCommandItemSchema,
  BridgeCommandNextRequestSchema,
  BridgeCommandResultRequestSchema,
  BridgeCommandSubmitRequestSchema,
  BridgeCommandSubmitResponseSchema,
  ChatCompletionChoiceSchema,
  ChatCompletionRequestSchema,
  ChatCompletionResponseSchema,
  CheckPublicSchema,
  ColumnSchema,
  ColumnCompareSchema,
  ColumnPublicSchema,
  CommentSchema,
  CommentCompareSchema,
  CommentPublicSchema,
  CompleteMultipartUploadRequestSchema,
  CompletionTokensDetailsSchema,
  CreateDatasetItemsFromSpansRequestSchema,
  CreateDatasetItemsFromTracesRequestSchema,
  CreateLocalRunnerJobRequestSchema,
  CreatePromptVersionDetailSchema,
  CreateSessionRequestSchema,
  CreateSessionResponseSchema,
  CredentialSchema,
  CredentialPublicSchema,
  CredentialWriteSchema,
  DashboardPagePublicSchema,
  DashboardSavedQuerySchema,
  DashboardUpdatePublicSchema,
  DashboardWidgetQueryRequestSchema,
  DashboardPublicSchema,
  DashboardWriteSchema,
  DataPointNumberPublicSchema,
  DatasetExpansionResponseSchema,
  DatasetExpansionWriteSchema,
  DatasetExperimentItemStreamRequestSchema,
  DatasetExportJobPublicSchema,
  DatasetIdentifierSchema,
  DatasetIdentifierPublicSchema,
  DatasetItemSchema,
  DatasetItemBatchUpdateSchema,
  DatasetItemBatchWriteSchema,
  DatasetItemChangesPublicSchema,
  DatasetItemFilterSchema,
  DatasetItemPageCompareSchema,
  DatasetItemPagePublicSchema,
  DatasetItemStreamRequestSchema,
  DatasetItemUpdateSchema,
  DatasetItemCompareSchema,
  DatasetItemPublicSchema,
  DatasetItemWriteSchema,
  DatasetItemsDeleteSchema,
  DatasetPagePublicSchema,
  DatasetUpdateSchema,
  DatasetVersionDiffSchema,
  DatasetVersionDiffStatsSchema,
  DatasetVersionPagePublicSchema,
  DatasetVersionRestorePublicSchema,
  DatasetVersionRetrieveRequestPublicSchema,
  DatasetVersionSummaryPublicSchema,
  DatasetVersionTagSchema,
  DatasetVersionUpdatePublicSchema,
  DatasetVersionPublicSchema,
  DatasetPublicSchema,
  DatasetWriteSchema,
  DayCountSchema,
  DeleteFeedbackScoreSchema,
  DeleteIdsHolderSchema,
  DeleteThreadFeedbackScoresSchema,
  DeleteTraceThreadsSchema,
  DeltaSchema,
  EffortParamSchema,
  EnvironmentPagePublicSchema,
  EnvironmentUpdateSchema,
  EnvironmentPublicSchema,
  EnvironmentWriteSchema,
  ErrorCountWithDeviationSchema,
  ErrorCountWithDeviationDetailedSchema,
  ErrorInfoSchema,
  ErrorInfoExperimentItemBulkWriteViewSchema,
  ErrorInfoPublicSchema,
  ErrorInfoWriteSchema,
  ErrorMessageSchema,
  ErrorMessageDetailSchema,
  ErrorMessageDetailedSchema,
  ErrorMessageHistorySchema,
  ErrorMessagePublicSchema,
  ErrorMessageWriteSchema,
  EvaluatorItemSchema,
  EvaluatorItemCompareSchema,
  EvaluatorItemPublicSchema,
  EvaluatorItemWriteSchema,
  ExecutionPolicySchema,
  ExecutionPolicyCompareSchema,
  ExecutionPolicyPublicSchema,
  ExecutionPolicyWriteSchema,
  ExistenceResponseSchema,
  ExperimentBatchUpdateSchema,
  ExperimentExecutionRequestSchema,
  ExperimentExecutionResponseSchema,
  ExperimentGroupAggregationsResponseSchema,
  ExperimentGroupResponseSchema,
  ExperimentInfoSchema,
  ExperimentItemSchema,
  ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema,
  ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema,
  ExperimentItemReferencePublicSchema,
  ExperimentItemStreamRequestSchema,
  ExperimentItemCompareSchema,
  ExperimentItemPublicSchema,
  ExperimentItemsBatchSchema,
  ExperimentItemsDeleteSchema,
  ExperimentPagePublicSchema,
  ExperimentRunSummarySchema,
  ExperimentRunSummaryCompareSchema,
  ExperimentRunSummaryPublicSchema,
  ExperimentScoreSchema,
  ExperimentScorePublicSchema,
  ExperimentScoreWriteSchema,
  ExperimentStreamRequestPublicSchema,
  ExperimentUpdateSchema,
  ExperimentPublicSchema,
  ExperimentWriteSchema,
  FeedbackDefinitionPagePublicSchema,
  FeedbackObjectPublicSchema,
  FeedbackScoreSchema,
  FeedbackScoreAverageSchema,
  FeedbackScoreAverageDetailedSchema,
  FeedbackScoreAveragePublicSchema,
  FeedbackScoreBatchSchema,
  FeedbackScoreBatchItemSchema,
  FeedbackScoreBatchItemThreadSchema,
  FeedbackScoreBatchThreadSchema,
  FeedbackScoreNamesSchema,
  FeedbackScoreNamesPublicSchema,
  FeedbackScoreCompareSchema,
  FeedbackScoreExperimentItemBulkWriteViewSchema,
  FeedbackScorePublicSchema,
  FeedbackCreateSchema,
  FeedbackPublicSchema,
  FeedbackUpdateSchema,
  FlagParamSchema,
  FunctionSchema,
  FunctionCallSchema,
  GenerateReportResponseSchema,
  GroupContentSchema,
  GroupContentWithAggregationsSchema,
  GroupDetailSchema,
  GroupDetailsSchema,
  GuardrailBatchWriteSchema,
  GuardrailModelSchema,
  GuardrailModelConfigSchema,
  GuardrailModelPageSchema,
  GuardrailModelUpdateSchema,
  GuardrailPolicyPagePublicSchema,
  GuardrailPolicyRulePublicSchema,
  GuardrailPolicyRuleWriteSchema,
  GuardrailPolicyPublicSchema,
  GuardrailPolicyWriteSchema,
  GuardrailTrainingRunSchema,
  GuardrailTrainingRunPageSchema,
  GuardrailWriteSchema,
  GuardrailsValidationRequestSchema,
  GuardrailsValidationResponseSchema,
  GuardrailsValidationPublicSchema,
  IdsHolderSchema,
  ItemLockInfoSchema,
  JsonListStringSchema,
  JsonListStringCompareSchema,
  JsonListStringExperimentItemBulkWriteViewSchema,
  JsonListStringPublicSchema,
  JsonListStringWriteSchema,
  JsonNodeSchema,
  JsonNodeCompareSchema,
  JsonNodeDetailSchema,
  JsonNodePublicSchema,
  JsonNodeWriteSchema,
  JsonSchemaSchema,
  KpiCardRequestSchema,
  KpiCardResponseSchema,
  KpiMetricSchema,
  LocalRunnerSchema,
  LocalRunnerHeartbeatRequestSchema,
  LocalRunnerHeartbeatResponseSchema,
  LocalRunnerJobSchema,
  LocalRunnerJobMetadataSchema,
  LocalRunnerJobPageSchema,
  LocalRunnerJobResultRequestSchema,
  LocalRunnerLogEntrySchema,
  LocalRunnerPageSchema,
  LockResponseSchema,
  LocksResponseSchema,
  LogItemSchema,
  LogPageSchema,
  LogProbSchema,
  LogProbsSchema,
  ManualEvaluationRequestSchema,
  ManualEvaluationResponseSchema,
  MessageSchema,
  ModelParamsSchema,
  MultipartUploadPartSchema,
  NumberParamSchema,
  OllamaConnectionTestResponseSchema,
  OllamaInstanceBaseUrlRequestSchema,
  OllamaModelSchema,
  OllieReportSchema,
  OllieReportPageSchema,
  OnlineScoringStatusSchema,
  OnlineScoringStatusListSchema,
  OpenRouterRegionResponseSchema,
  OptimizationPagePublicSchema,
  OptimizationStudioConfigPublicSchema,
  OptimizationStudioConfigWriteSchema,
  OptimizationStudioLogSchema,
  OptimizationUpdateSchema,
  OptimizationPublicSchema,
  OptimizationWriteSchema,
  OtherStatsSchema,
  PageColumnsSchema,
  ParamSchema,
  PercentageValuesSchema,
  PercentageValuesDetailedSchema,
  PercentageValuesPublicSchema,
  PermissionSchema,
  ProjectMetricRequestPublicSchema,
  ProjectMetricResponsePublicSchema,
  ProjectPagePublicSchema,
  ProjectReferencePublicSchema,
  ProjectRetrieveDetailedSchema,
  ProjectStatItemObjectPublicSchema,
  ProjectStatsSummarySchema,
  ProjectStatsSummaryItemSchema,
  ProjectStatsPublicSchema,
  ProjectTopicsSchema,
  ProjectUpdateSchema,
  ProjectDetailedSchema,
  ProjectPublicSchema,
  ProjectWriteSchema,
  PromptCacheOptionsSchema,
  PromptPagePublicSchema,
  PromptTokensDetailsSchema,
  PromptVariantSchema,
  PromptVersionBatchUpdateSchema,
  PromptVersionCommitsRequestPublicSchema,
  PromptVersionEnvironmentUpdateSchema,
  PromptVersionIdsRequestDetailSchema,
  PromptVersionLinkSchema,
  PromptVersionLinkPublicSchema,
  PromptVersionLinkWriteSchema,
  PromptVersionPagePublicSchema,
  PromptVersionRetrieveDetailSchema,
  PromptVersionUpdateSchema,
  PromptVersionDetailSchema,
  PromptVersionPublicSchema,
  PromptDetailSchema,
  PromptPublicSchema,
  PromptUpdatableSchema,
  PromptWriteSchema,
  ProviderApiKeyPagePublicSchema,
  ProviderApiKeyUpdateSchema,
  ProviderApiKeyPublicSchema,
  ProviderApiKeyWriteSchema,
  ProviderAuthCheckSchema,
  ProviderAuthConfigSchema,
  ProviderAuthConfigPublicSchema,
  ProviderAuthConfigWriteSchema,
  RecentActivityItemPublicSchema,
  RecentActivityPagePublicSchema,
  ReportCompleteRequestSchema,
  ReportFailureSchema,
  ReportFailurePageSchema,
  ReportPreferenceSchema,
  ReportedIssueSchema,
  RequestSchema,
  ResponseSchema,
  ResponseFormatSchema,
  ResultSchema,
  ResultsNumberPublicSchema,
  RetentionRulePagePublicSchema,
  RetentionRulePublicSchema,
  RetentionRuleWriteSchema,
  ScopedAnalyticsQueryRequestSchema,
  ScoreNameSchema,
  ScoreNamePublicSchema,
  ServiceTogglesConfigSchema,
  SpanBatchUpdateSchema,
  SpanBatchWriteSchema,
  SpanEnrichmentOptionsSchema,
  SpanFilterSchema,
  SpanFilterPublicSchema,
  SpanPagePublicSchema,
  SpanSearchStreamRequestPublicSchema,
  SpanUpdateSchema,
  SpanExperimentItemBulkWriteViewSchema,
  SpanPublicSchema,
  SpanWriteSchema,
  SpansCountResponseSchema,
  StartMultipartUploadRequestSchema,
  StartMultipartUploadResponseSchema,
  StreamOptionsSchema,
  StudioEvaluationPublicSchema,
  StudioEvaluationWriteSchema,
  StudioLlmModelPublicSchema,
  StudioLlmModelWriteSchema,
  StudioMessagePublicSchema,
  StudioMessageWriteSchema,
  StudioMetricPublicSchema,
  StudioMetricWriteSchema,
  StudioOptimizerPublicSchema,
  StudioOptimizerWriteSchema,
  StudioPromptPublicSchema,
  StudioPromptWriteSchema,
  TokenUsageNamesSchema,
  ToolSchema,
  ToolCallSchema,
  ToolsParamSchema,
  TopicStatsSchema,
  TraceBatchUpdateSchema,
  TraceBatchWriteSchema,
  TraceCountResponseSchema,
  TraceEnrichmentOptionsSchema,
  TraceFilterPublicSchema,
  TracePagePublicSchema,
  TraceSearchStreamRequestPublicSchema,
  TraceThreadSchema,
  TraceThreadBatchIdentifierSchema,
  TraceThreadBatchUpdateSchema,
  TraceThreadFilterSchema,
  TraceThreadFilterPublicSchema,
  TraceThreadIdentifierSchema,
  TraceThreadPageSchema,
  TraceThreadSearchStreamRequestSchema,
  TraceThreadUpdateSchema,
  TraceUpdateSchema,
  TraceExperimentItemBulkWriteViewSchema,
  TracePublicSchema,
  TraceWriteSchema,
  UnavailableDecisionModelSchema,
  UsageSchema,
  UsageByWorkspaceProjectUserResponseSchema,
  UsageProjectsRequestSchema,
  UsageProjectsResponseSchema,
  ValidationDescriptorSchema,
  ValidationResultSchema,
  ValueEntrySchema,
  ValueEntryCompareSchema,
  ValueEntryExperimentItemBulkWriteViewSchema,
  ValueEntryPublicSchema,
  ViewSchema,
  ViewCreateSchema,
  ViewCurrentVersionSchema,
  ViewInputSchema,
  ViewUpdateSchema,
  ViewVersionSchema,
  ViewVersionCreateSchema,
  ViewVersionPageSchema,
  ViewVersionSummarySchema,
  WebhookExamplesSchema,
  WebhookTestResultSchema,
  WebhookPublicSchema,
  WebhookWriteSchema,
  WelcomeWizardSubmissionSchema,
  WelcomeWizardTrackingSchema,
  WorkspaceConfigurationSchema,
  WorkspaceMetricResponseSchema,
  WorkspaceMetricsSummaryRequestSchema,
  WorkspaceMetricsSummaryResponseSchema,
  WorkspaceNameHolderSchema,
  WorkspaceProjectNameSchema,
  WorkspaceProjectUserCountSchema,
  WorkspaceSpanMetricRequestSchema,
  WorkspaceSpansCountSchema,
  WorkspaceTokenUsageNamesRequestSchema,
  WorkspaceTraceCountSchema,
  WorkspaceUserPermissionsSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ActivateRequest: ActivateRequestSchema,
    Agent: AgentSchema,
    AgentBlueprintHistory: AgentBlueprintHistorySchema,
    AgentBlueprintPublic: AgentBlueprintPublicSchema,
    AgentBlueprintWrite: AgentBlueprintWriteSchema,
    AgentConfigCreateWrite: AgentConfigCreateWriteSchema,
    AgentConfigEnv: AgentConfigEnvSchema,
    AgentConfigEnvSetByName: AgentConfigEnvSetByNameSchema,
    AgentConfigEnvUpdate: AgentConfigEnvUpdateSchema,
    AgentConfigRemoveValues: AgentConfigRemoveValuesSchema,
    AgentConfigValueHistory: AgentConfigValueHistorySchema,
    AgentConfigValuePublic: AgentConfigValuePublicSchema,
    AgentConfigValueWrite: AgentConfigValueWriteSchema,
    AgentInsightsGuidanceUpdate: AgentInsightsGuidanceUpdateSchema,
    AgentInsightsIssue: AgentInsightsIssueSchema,
    AgentInsightsIssueDetail: AgentInsightsIssueDetailSchema,
    AgentInsightsIssuePage: AgentInsightsIssuePageSchema,
    AgentInsightsIssueUpdate: AgentInsightsIssueUpdateSchema,
    AgentInsightsIssueWithDetails: AgentInsightsIssueWithDetailsSchema,
    AgentInsightsJob: AgentInsightsJobSchema,
    AgentInsightsJobUpdate: AgentInsightsJobUpdateSchema,
    AgentInsightsReport: AgentInsightsReportSchema,
    AggregationData: AggregationDataSchema,
    AlertPagePublic: AlertPagePublicSchema,
    AlertTriggerConfigPublic: AlertTriggerConfigPublicSchema,
    AlertTriggerConfigWrite: AlertTriggerConfigWriteSchema,
    AlertTriggerPublic: AlertTriggerPublicSchema,
    AlertTriggerWrite: AlertTriggerWriteSchema,
    AlertPublic: AlertPublicSchema,
    AlertWrite: AlertWriteSchema,
    AnalyticsQueryRequest: AnalyticsQueryRequestSchema,
    AnalyticsQueryResponse: AnalyticsQueryResponseSchema,
    AnnotationQueueAnnotatorView: AnnotationQueueAnnotatorViewSchema,
    AnnotationQueueAnnotatorViewPublic: AnnotationQueueAnnotatorViewPublicSchema,
    AnnotationQueueAnnotatorViewWrite: AnnotationQueueAnnotatorViewWriteSchema,
    AnnotationQueueAutomation: AnnotationQueueAutomationSchema,
    AnnotationQueueAutomationPublic: AnnotationQueueAutomationPublicSchema,
    AnnotationQueueAutomationWrite: AnnotationQueueAutomationWriteSchema,
    AnnotationQueueBatchWrite: AnnotationQueueBatchWriteSchema,
    AnnotationQueueItemIds: AnnotationQueueItemIdsSchema,
    AnnotationQueueItemIdsPublic: AnnotationQueueItemIdsPublicSchema,
    AnnotationQueueItemPublic: AnnotationQueueItemPublicSchema,
    AnnotationQueueItemsPublic: AnnotationQueueItemsPublicSchema,
    AnnotationQueuePagePublic: AnnotationQueuePagePublicSchema,
    AnnotationQueueReference: AnnotationQueueReferenceSchema,
    AnnotationQueueReferencePublic: AnnotationQueueReferencePublicSchema,
    AnnotationQueueReviewerPublic: AnnotationQueueReviewerPublicSchema,
    AnnotationQueueUpdate: AnnotationQueueUpdateSchema,
    AnnotationQueuePublic: AnnotationQueuePublicSchema,
    AnnotationQueueWrite: AnnotationQueueWriteSchema,
    AssertionResult: AssertionResultSchema,
    AssertionResultBatch: AssertionResultBatchSchema,
    AssertionResultBatchItem: AssertionResultBatchItemSchema,
    AssertionResultCompare: AssertionResultCompareSchema,
    AssertionScoreAveragePublic: AssertionScoreAveragePublicSchema,
    AssistantMessage: AssistantMessageSchema,
    Attachment: AttachmentSchema,
    AttachmentPage: AttachmentPageSchema,
    Attempt: AttemptSchema,
    AuthDetailsHolder: AuthDetailsHolderSchema,
    AutomationFilter: AutomationFilterSchema,
    AutomationFilterPublic: AutomationFilterPublicSchema,
    AutomationFilterWrite: AutomationFilterWriteSchema,
    AutomationRuleEvaluatorObjectObjectPublic: AutomationRuleEvaluatorObjectObjectPublicSchema,
    AutomationRuleEvaluatorPagePublic: AutomationRuleEvaluatorPagePublicSchema,
    AutomationRuleEvaluatorUpdate: AutomationRuleEvaluatorUpdateSchema,
    AutomationRuleEvaluatorPublic: AutomationRuleEvaluatorPublicSchema,
    AutomationRuleEvaluatorWrite: AutomationRuleEvaluatorWriteSchema,
    BatchDelete: BatchDeleteSchema,
    BatchDeleteByProject: BatchDeleteByProjectSchema,
    BiInformation: BiInformationSchema,
    BiInformationResponse: BiInformationResponseSchema,
    BlueprintPageHistory: BlueprintPageHistorySchema,
    BreakdownConfig: BreakdownConfigSchema,
    BreakdownConfigPublic: BreakdownConfigPublicSchema,
    BridgeCommand: BridgeCommandSchema,
    BridgeCommandBatchResponse: BridgeCommandBatchResponseSchema,
    BridgeCommandItem: BridgeCommandItemSchema,
    BridgeCommandNextRequest: BridgeCommandNextRequestSchema,
    BridgeCommandResultRequest: BridgeCommandResultRequestSchema,
    BridgeCommandSubmitRequest: BridgeCommandSubmitRequestSchema,
    BridgeCommandSubmitResponse: BridgeCommandSubmitResponseSchema,
    ChatCompletionChoice: ChatCompletionChoiceSchema,
    ChatCompletionRequest: ChatCompletionRequestSchema,
    ChatCompletionResponse: ChatCompletionResponseSchema,
    CheckPublic: CheckPublicSchema,
    Column: ColumnSchema,
    ColumnCompare: ColumnCompareSchema,
    ColumnPublic: ColumnPublicSchema,
    Comment: CommentSchema,
    CommentCompare: CommentCompareSchema,
    CommentPublic: CommentPublicSchema,
    CompleteMultipartUploadRequest: CompleteMultipartUploadRequestSchema,
    CompletionTokensDetails: CompletionTokensDetailsSchema,
    CreateDatasetItemsFromSpansRequest: CreateDatasetItemsFromSpansRequestSchema,
    CreateDatasetItemsFromTracesRequest: CreateDatasetItemsFromTracesRequestSchema,
    CreateLocalRunnerJobRequest: CreateLocalRunnerJobRequestSchema,
    CreatePromptVersionDetail: CreatePromptVersionDetailSchema,
    CreateSessionRequest: CreateSessionRequestSchema,
    CreateSessionResponse: CreateSessionResponseSchema,
    Credential: CredentialSchema,
    CredentialPublic: CredentialPublicSchema,
    CredentialWrite: CredentialWriteSchema,
    DashboardPagePublic: DashboardPagePublicSchema,
    DashboardSavedQuery: DashboardSavedQuerySchema,
    DashboardUpdatePublic: DashboardUpdatePublicSchema,
    DashboardWidgetQueryRequest: DashboardWidgetQueryRequestSchema,
    DashboardPublic: DashboardPublicSchema,
    DashboardWrite: DashboardWriteSchema,
    DataPointNumberPublic: DataPointNumberPublicSchema,
    DatasetExpansionResponse: DatasetExpansionResponseSchema,
    DatasetExpansionWrite: DatasetExpansionWriteSchema,
    DatasetExperimentItemStreamRequest: DatasetExperimentItemStreamRequestSchema,
    DatasetExportJobPublic: DatasetExportJobPublicSchema,
    DatasetIdentifier: DatasetIdentifierSchema,
    DatasetIdentifierPublic: DatasetIdentifierPublicSchema,
    DatasetItem: DatasetItemSchema,
    DatasetItemBatchUpdate: DatasetItemBatchUpdateSchema,
    DatasetItemBatchWrite: DatasetItemBatchWriteSchema,
    DatasetItemChangesPublic: DatasetItemChangesPublicSchema,
    DatasetItemFilter: DatasetItemFilterSchema,
    DatasetItemPageCompare: DatasetItemPageCompareSchema,
    DatasetItemPagePublic: DatasetItemPagePublicSchema,
    DatasetItemStreamRequest: DatasetItemStreamRequestSchema,
    DatasetItemUpdate: DatasetItemUpdateSchema,
    DatasetItemCompare: DatasetItemCompareSchema,
    DatasetItemPublic: DatasetItemPublicSchema,
    DatasetItemWrite: DatasetItemWriteSchema,
    DatasetItemsDelete: DatasetItemsDeleteSchema,
    DatasetPagePublic: DatasetPagePublicSchema,
    DatasetUpdate: DatasetUpdateSchema,
    DatasetVersionDiff: DatasetVersionDiffSchema,
    DatasetVersionDiffStats: DatasetVersionDiffStatsSchema,
    DatasetVersionPagePublic: DatasetVersionPagePublicSchema,
    DatasetVersionRestorePublic: DatasetVersionRestorePublicSchema,
    DatasetVersionRetrieveRequestPublic: DatasetVersionRetrieveRequestPublicSchema,
    DatasetVersionSummaryPublic: DatasetVersionSummaryPublicSchema,
    DatasetVersionTag: DatasetVersionTagSchema,
    DatasetVersionUpdatePublic: DatasetVersionUpdatePublicSchema,
    DatasetVersionPublic: DatasetVersionPublicSchema,
    DatasetPublic: DatasetPublicSchema,
    DatasetWrite: DatasetWriteSchema,
    DayCount: DayCountSchema,
    DeleteFeedbackScore: DeleteFeedbackScoreSchema,
    DeleteIdsHolder: DeleteIdsHolderSchema,
    DeleteThreadFeedbackScores: DeleteThreadFeedbackScoresSchema,
    DeleteTraceThreads: DeleteTraceThreadsSchema,
    Delta: DeltaSchema,
    EffortParam: EffortParamSchema,
    EnvironmentPagePublic: EnvironmentPagePublicSchema,
    EnvironmentUpdate: EnvironmentUpdateSchema,
    EnvironmentPublic: EnvironmentPublicSchema,
    EnvironmentWrite: EnvironmentWriteSchema,
    ErrorCountWithDeviation: ErrorCountWithDeviationSchema,
    ErrorCountWithDeviationDetailed: ErrorCountWithDeviationDetailedSchema,
    ErrorInfo: ErrorInfoSchema,
    ErrorInfoExperimentItemBulkWriteView: ErrorInfoExperimentItemBulkWriteViewSchema,
    ErrorInfoPublic: ErrorInfoPublicSchema,
    ErrorInfoWrite: ErrorInfoWriteSchema,
    ErrorMessage: ErrorMessageSchema,
    ErrorMessageDetail: ErrorMessageDetailSchema,
    ErrorMessageDetailed: ErrorMessageDetailedSchema,
    ErrorMessageHistory: ErrorMessageHistorySchema,
    ErrorMessagePublic: ErrorMessagePublicSchema,
    ErrorMessageWrite: ErrorMessageWriteSchema,
    EvaluatorItem: EvaluatorItemSchema,
    EvaluatorItemCompare: EvaluatorItemCompareSchema,
    EvaluatorItemPublic: EvaluatorItemPublicSchema,
    EvaluatorItemWrite: EvaluatorItemWriteSchema,
    ExecutionPolicy: ExecutionPolicySchema,
    ExecutionPolicyCompare: ExecutionPolicyCompareSchema,
    ExecutionPolicyPublic: ExecutionPolicyPublicSchema,
    ExecutionPolicyWrite: ExecutionPolicyWriteSchema,
    ExistenceResponse: ExistenceResponseSchema,
    ExperimentBatchUpdate: ExperimentBatchUpdateSchema,
    ExperimentExecutionRequest: ExperimentExecutionRequestSchema,
    ExperimentExecutionResponse: ExperimentExecutionResponseSchema,
    ExperimentGroupAggregationsResponse: ExperimentGroupAggregationsResponseSchema,
    ExperimentGroupResponse: ExperimentGroupResponseSchema,
    ExperimentInfo: ExperimentInfoSchema,
    ExperimentItem: ExperimentItemSchema,
    ExperimentItemBulkRecordExperimentItemBulkWriteView:
      ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema,
    ExperimentItemBulkUploadExperimentItemBulkWriteView:
      ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema,
    ExperimentItemReferencePublic: ExperimentItemReferencePublicSchema,
    ExperimentItemStreamRequest: ExperimentItemStreamRequestSchema,
    ExperimentItemCompare: ExperimentItemCompareSchema,
    ExperimentItemPublic: ExperimentItemPublicSchema,
    ExperimentItemsBatch: ExperimentItemsBatchSchema,
    ExperimentItemsDelete: ExperimentItemsDeleteSchema,
    ExperimentPagePublic: ExperimentPagePublicSchema,
    ExperimentRunSummary: ExperimentRunSummarySchema,
    ExperimentRunSummaryCompare: ExperimentRunSummaryCompareSchema,
    ExperimentRunSummaryPublic: ExperimentRunSummaryPublicSchema,
    ExperimentScore: ExperimentScoreSchema,
    ExperimentScorePublic: ExperimentScorePublicSchema,
    ExperimentScoreWrite: ExperimentScoreWriteSchema,
    ExperimentStreamRequestPublic: ExperimentStreamRequestPublicSchema,
    ExperimentUpdate: ExperimentUpdateSchema,
    ExperimentPublic: ExperimentPublicSchema,
    ExperimentWrite: ExperimentWriteSchema,
    FeedbackDefinitionPagePublic: FeedbackDefinitionPagePublicSchema,
    FeedbackObjectPublic: FeedbackObjectPublicSchema,
    FeedbackScore: FeedbackScoreSchema,
    FeedbackScoreAverage: FeedbackScoreAverageSchema,
    FeedbackScoreAverageDetailed: FeedbackScoreAverageDetailedSchema,
    FeedbackScoreAveragePublic: FeedbackScoreAveragePublicSchema,
    FeedbackScoreBatch: FeedbackScoreBatchSchema,
    FeedbackScoreBatchItem: FeedbackScoreBatchItemSchema,
    FeedbackScoreBatchItemThread: FeedbackScoreBatchItemThreadSchema,
    FeedbackScoreBatchThread: FeedbackScoreBatchThreadSchema,
    FeedbackScoreNames: FeedbackScoreNamesSchema,
    FeedbackScoreNamesPublic: FeedbackScoreNamesPublicSchema,
    FeedbackScoreCompare: FeedbackScoreCompareSchema,
    FeedbackScoreExperimentItemBulkWriteView: FeedbackScoreExperimentItemBulkWriteViewSchema,
    FeedbackScorePublic: FeedbackScorePublicSchema,
    FeedbackCreate: FeedbackCreateSchema,
    FeedbackPublic: FeedbackPublicSchema,
    FeedbackUpdate: FeedbackUpdateSchema,
    FlagParam: FlagParamSchema,
    Function: FunctionSchema,
    FunctionCall: FunctionCallSchema,
    GenerateReportResponse: GenerateReportResponseSchema,
    GroupContent: GroupContentSchema,
    GroupContentWithAggregations: GroupContentWithAggregationsSchema,
    GroupDetail: GroupDetailSchema,
    GroupDetails: GroupDetailsSchema,
    GuardrailBatchWrite: GuardrailBatchWriteSchema,
    GuardrailModel: GuardrailModelSchema,
    GuardrailModelConfig: GuardrailModelConfigSchema,
    GuardrailModelPage: GuardrailModelPageSchema,
    GuardrailModelUpdate: GuardrailModelUpdateSchema,
    GuardrailPolicyPagePublic: GuardrailPolicyPagePublicSchema,
    GuardrailPolicyRulePublic: GuardrailPolicyRulePublicSchema,
    GuardrailPolicyRuleWrite: GuardrailPolicyRuleWriteSchema,
    GuardrailPolicyPublic: GuardrailPolicyPublicSchema,
    GuardrailPolicyWrite: GuardrailPolicyWriteSchema,
    GuardrailTrainingRun: GuardrailTrainingRunSchema,
    GuardrailTrainingRunPage: GuardrailTrainingRunPageSchema,
    GuardrailWrite: GuardrailWriteSchema,
    GuardrailsValidationRequest: GuardrailsValidationRequestSchema,
    GuardrailsValidationResponse: GuardrailsValidationResponseSchema,
    GuardrailsValidationPublic: GuardrailsValidationPublicSchema,
    IdsHolder: IdsHolderSchema,
    ItemLockInfo: ItemLockInfoSchema,
    JsonListString: JsonListStringSchema,
    JsonListStringCompare: JsonListStringCompareSchema,
    JsonListStringExperimentItemBulkWriteView: JsonListStringExperimentItemBulkWriteViewSchema,
    JsonListStringPublic: JsonListStringPublicSchema,
    JsonListStringWrite: JsonListStringWriteSchema,
    JsonNode: JsonNodeSchema,
    JsonNodeCompare: JsonNodeCompareSchema,
    JsonNodeDetail: JsonNodeDetailSchema,
    JsonNodePublic: JsonNodePublicSchema,
    JsonNodeWrite: JsonNodeWriteSchema,
    JsonSchema: JsonSchemaSchema,
    KpiCardRequest: KpiCardRequestSchema,
    KpiCardResponse: KpiCardResponseSchema,
    KpiMetric: KpiMetricSchema,
    LocalRunner: LocalRunnerSchema,
    LocalRunnerHeartbeatRequest: LocalRunnerHeartbeatRequestSchema,
    LocalRunnerHeartbeatResponse: LocalRunnerHeartbeatResponseSchema,
    LocalRunnerJob: LocalRunnerJobSchema,
    LocalRunnerJobMetadata: LocalRunnerJobMetadataSchema,
    LocalRunnerJobPage: LocalRunnerJobPageSchema,
    LocalRunnerJobResultRequest: LocalRunnerJobResultRequestSchema,
    LocalRunnerLogEntry: LocalRunnerLogEntrySchema,
    LocalRunnerPage: LocalRunnerPageSchema,
    LockResponse: LockResponseSchema,
    LocksResponse: LocksResponseSchema,
    LogItem: LogItemSchema,
    LogPage: LogPageSchema,
    LogProb: LogProbSchema,
    LogProbs: LogProbsSchema,
    ManualEvaluationRequest: ManualEvaluationRequestSchema,
    ManualEvaluationResponse: ManualEvaluationResponseSchema,
    Message: MessageSchema,
    ModelParams: ModelParamsSchema,
    MultipartUploadPart: MultipartUploadPartSchema,
    NumberParam: NumberParamSchema,
    OllamaConnectionTestResponse: OllamaConnectionTestResponseSchema,
    OllamaInstanceBaseUrlRequest: OllamaInstanceBaseUrlRequestSchema,
    OllamaModel: OllamaModelSchema,
    OllieReport: OllieReportSchema,
    OllieReportPage: OllieReportPageSchema,
    OnlineScoringStatus: OnlineScoringStatusSchema,
    OnlineScoringStatusList: OnlineScoringStatusListSchema,
    OpenRouterRegionResponse: OpenRouterRegionResponseSchema,
    OptimizationPagePublic: OptimizationPagePublicSchema,
    OptimizationStudioConfigPublic: OptimizationStudioConfigPublicSchema,
    OptimizationStudioConfigWrite: OptimizationStudioConfigWriteSchema,
    OptimizationStudioLog: OptimizationStudioLogSchema,
    OptimizationUpdate: OptimizationUpdateSchema,
    OptimizationPublic: OptimizationPublicSchema,
    OptimizationWrite: OptimizationWriteSchema,
    OtherStats: OtherStatsSchema,
    PageColumns: PageColumnsSchema,
    Param: ParamSchema,
    PercentageValues: PercentageValuesSchema,
    PercentageValuesDetailed: PercentageValuesDetailedSchema,
    PercentageValuesPublic: PercentageValuesPublicSchema,
    Permission: PermissionSchema,
    ProjectMetricRequestPublic: ProjectMetricRequestPublicSchema,
    ProjectMetricResponsePublic: ProjectMetricResponsePublicSchema,
    ProjectPagePublic: ProjectPagePublicSchema,
    ProjectReferencePublic: ProjectReferencePublicSchema,
    ProjectRetrieveDetailed: ProjectRetrieveDetailedSchema,
    ProjectStatItemObjectPublic: ProjectStatItemObjectPublicSchema,
    ProjectStatsSummary: ProjectStatsSummarySchema,
    ProjectStatsSummaryItem: ProjectStatsSummaryItemSchema,
    ProjectStatsPublic: ProjectStatsPublicSchema,
    ProjectTopics: ProjectTopicsSchema,
    ProjectUpdate: ProjectUpdateSchema,
    ProjectDetailed: ProjectDetailedSchema,
    ProjectPublic: ProjectPublicSchema,
    ProjectWrite: ProjectWriteSchema,
    PromptCacheOptions: PromptCacheOptionsSchema,
    PromptPagePublic: PromptPagePublicSchema,
    PromptTokensDetails: PromptTokensDetailsSchema,
    PromptVariant: PromptVariantSchema,
    PromptVersionBatchUpdate: PromptVersionBatchUpdateSchema,
    PromptVersionCommitsRequestPublic: PromptVersionCommitsRequestPublicSchema,
    PromptVersionEnvironmentUpdate: PromptVersionEnvironmentUpdateSchema,
    PromptVersionIdsRequestDetail: PromptVersionIdsRequestDetailSchema,
    PromptVersionLink: PromptVersionLinkSchema,
    PromptVersionLinkPublic: PromptVersionLinkPublicSchema,
    PromptVersionLinkWrite: PromptVersionLinkWriteSchema,
    PromptVersionPagePublic: PromptVersionPagePublicSchema,
    PromptVersionRetrieveDetail: PromptVersionRetrieveDetailSchema,
    PromptVersionUpdate: PromptVersionUpdateSchema,
    PromptVersionDetail: PromptVersionDetailSchema,
    PromptVersionPublic: PromptVersionPublicSchema,
    PromptDetail: PromptDetailSchema,
    PromptPublic: PromptPublicSchema,
    PromptUpdatable: PromptUpdatableSchema,
    PromptWrite: PromptWriteSchema,
    ProviderApiKeyPagePublic: ProviderApiKeyPagePublicSchema,
    ProviderApiKeyUpdate: ProviderApiKeyUpdateSchema,
    ProviderApiKeyPublic: ProviderApiKeyPublicSchema,
    ProviderApiKeyWrite: ProviderApiKeyWriteSchema,
    ProviderAuthCheck: ProviderAuthCheckSchema,
    ProviderAuthConfig: ProviderAuthConfigSchema,
    ProviderAuthConfigPublic: ProviderAuthConfigPublicSchema,
    ProviderAuthConfigWrite: ProviderAuthConfigWriteSchema,
    RecentActivityItemPublic: RecentActivityItemPublicSchema,
    RecentActivityPagePublic: RecentActivityPagePublicSchema,
    ReportCompleteRequest: ReportCompleteRequestSchema,
    ReportFailure: ReportFailureSchema,
    ReportFailurePage: ReportFailurePageSchema,
    ReportPreference: ReportPreferenceSchema,
    ReportedIssue: ReportedIssueSchema,
    Request: RequestSchema,
    Response: ResponseSchema,
    ResponseFormat: ResponseFormatSchema,
    Result: ResultSchema,
    ResultsNumberPublic: ResultsNumberPublicSchema,
    RetentionRulePagePublic: RetentionRulePagePublicSchema,
    RetentionRulePublic: RetentionRulePublicSchema,
    RetentionRuleWrite: RetentionRuleWriteSchema,
    ScopedAnalyticsQueryRequest: ScopedAnalyticsQueryRequestSchema,
    ScoreName: ScoreNameSchema,
    ScoreNamePublic: ScoreNamePublicSchema,
    ServiceTogglesConfig: ServiceTogglesConfigSchema,
    SpanBatchUpdate: SpanBatchUpdateSchema,
    SpanBatchWrite: SpanBatchWriteSchema,
    SpanEnrichmentOptions: SpanEnrichmentOptionsSchema,
    SpanFilter: SpanFilterSchema,
    SpanFilterPublic: SpanFilterPublicSchema,
    SpanPagePublic: SpanPagePublicSchema,
    SpanSearchStreamRequestPublic: SpanSearchStreamRequestPublicSchema,
    SpanUpdate: SpanUpdateSchema,
    SpanExperimentItemBulkWriteView: SpanExperimentItemBulkWriteViewSchema,
    SpanPublic: SpanPublicSchema,
    SpanWrite: SpanWriteSchema,
    SpansCountResponse: SpansCountResponseSchema,
    StartMultipartUploadRequest: StartMultipartUploadRequestSchema,
    StartMultipartUploadResponse: StartMultipartUploadResponseSchema,
    StreamOptions: StreamOptionsSchema,
    StudioEvaluationPublic: StudioEvaluationPublicSchema,
    StudioEvaluationWrite: StudioEvaluationWriteSchema,
    StudioLlmModelPublic: StudioLlmModelPublicSchema,
    StudioLlmModelWrite: StudioLlmModelWriteSchema,
    StudioMessagePublic: StudioMessagePublicSchema,
    StudioMessageWrite: StudioMessageWriteSchema,
    StudioMetricPublic: StudioMetricPublicSchema,
    StudioMetricWrite: StudioMetricWriteSchema,
    StudioOptimizerPublic: StudioOptimizerPublicSchema,
    StudioOptimizerWrite: StudioOptimizerWriteSchema,
    StudioPromptPublic: StudioPromptPublicSchema,
    StudioPromptWrite: StudioPromptWriteSchema,
    TokenUsageNames: TokenUsageNamesSchema,
    Tool: ToolSchema,
    ToolCall: ToolCallSchema,
    ToolsParam: ToolsParamSchema,
    TopicStats: TopicStatsSchema,
    TraceBatchUpdate: TraceBatchUpdateSchema,
    TraceBatchWrite: TraceBatchWriteSchema,
    TraceCountResponse: TraceCountResponseSchema,
    TraceEnrichmentOptions: TraceEnrichmentOptionsSchema,
    TraceFilterPublic: TraceFilterPublicSchema,
    TracePagePublic: TracePagePublicSchema,
    TraceSearchStreamRequestPublic: TraceSearchStreamRequestPublicSchema,
    TraceThread: TraceThreadSchema,
    TraceThreadBatchIdentifier: TraceThreadBatchIdentifierSchema,
    TraceThreadBatchUpdate: TraceThreadBatchUpdateSchema,
    TraceThreadFilter: TraceThreadFilterSchema,
    TraceThreadFilterPublic: TraceThreadFilterPublicSchema,
    TraceThreadIdentifier: TraceThreadIdentifierSchema,
    TraceThreadPage: TraceThreadPageSchema,
    TraceThreadSearchStreamRequest: TraceThreadSearchStreamRequestSchema,
    TraceThreadUpdate: TraceThreadUpdateSchema,
    TraceUpdate: TraceUpdateSchema,
    TraceExperimentItemBulkWriteView: TraceExperimentItemBulkWriteViewSchema,
    TracePublic: TracePublicSchema,
    TraceWrite: TraceWriteSchema,
    UnavailableDecisionModel: UnavailableDecisionModelSchema,
    Usage: UsageSchema,
    UsageByWorkspaceProjectUserResponse: UsageByWorkspaceProjectUserResponseSchema,
    UsageProjectsRequest: UsageProjectsRequestSchema,
    UsageProjectsResponse: UsageProjectsResponseSchema,
    ValidationDescriptor: ValidationDescriptorSchema,
    ValidationResult: ValidationResultSchema,
    ValueEntry: ValueEntrySchema,
    ValueEntryCompare: ValueEntryCompareSchema,
    ValueEntryExperimentItemBulkWriteView: ValueEntryExperimentItemBulkWriteViewSchema,
    ValueEntryPublic: ValueEntryPublicSchema,
    View: ViewSchema,
    ViewCreate: ViewCreateSchema,
    ViewCurrentVersion: ViewCurrentVersionSchema,
    ViewInput: ViewInputSchema,
    ViewUpdate: ViewUpdateSchema,
    ViewVersion: ViewVersionSchema,
    ViewVersionCreate: ViewVersionCreateSchema,
    ViewVersionPage: ViewVersionPageSchema,
    ViewVersionSummary: ViewVersionSummarySchema,
    WebhookExamples: WebhookExamplesSchema,
    WebhookTestResult: WebhookTestResultSchema,
    WebhookPublic: WebhookPublicSchema,
    WebhookWrite: WebhookWriteSchema,
    WelcomeWizardSubmission: WelcomeWizardSubmissionSchema,
    WelcomeWizardTracking: WelcomeWizardTrackingSchema,
    WorkspaceConfiguration: WorkspaceConfigurationSchema,
    WorkspaceMetricResponse: WorkspaceMetricResponseSchema,
    WorkspaceMetricsSummaryRequest: WorkspaceMetricsSummaryRequestSchema,
    WorkspaceMetricsSummaryResponse: WorkspaceMetricsSummaryResponseSchema,
    WorkspaceNameHolder: WorkspaceNameHolderSchema,
    WorkspaceProjectName: WorkspaceProjectNameSchema,
    WorkspaceProjectUserCount: WorkspaceProjectUserCountSchema,
    WorkspaceSpanMetricRequest: WorkspaceSpanMetricRequestSchema,
    WorkspaceSpansCount: WorkspaceSpansCountSchema,
    WorkspaceTokenUsageNamesRequest: WorkspaceTokenUsageNamesRequestSchema,
    WorkspaceTraceCount: WorkspaceTraceCountSchema,
    WorkspaceUserPermissions: WorkspaceUserPermissionsSchema,
  })
  .post('/v1/internal/agent-insights/enrollment', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Request',
    response: { 200: 'Response' },
    detail: {
      tags: ['Agent Insights enrollment'],
      summary: 'Enrol projects in the auto-first-run rollout',
      description:
        'Enrols the given projects, creating their job row if needed, or clears their enrolment. Idempotent.',
      operationId: 'enrolProjectsInAutoFirstRun',
    },
  })
  .post('/v1/internal/analytics-queries/projects/:projectId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.executeAnalyticsQueryParams,
    body: 'AnalyticsQueryRequest',
    response: {
      200: 'AnalyticsQueryResponse',
      400: 'ErrorMessage',
      422: 'ErrorMessage',
      501: t.Void(),
    },
    detail: {
      tags: ['System analytics queries'],
      summary: 'Execute Agent Insights free-form SQL',
      description:
        "Runs Ollie-generated read-only SQL bounded to the caller's workspace and the requested project. Returns 501 when the Agent Insights toggle is off.",
      operationId: 'executeAnalyticsQuery',
    },
  })
  .post('/v1/internal/analytics-queries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScopedAnalyticsQueryRequest',
    response: {
      200: 'AnalyticsQueryResponse',
      400: 'ErrorMessage',
      422: 'ErrorMessage',
      501: t.Void(),
    },
    detail: {
      tags: ['System analytics queries'],
      summary: 'Execute free-form analytics SQL',
      description:
        "Runs read-only SQL bounded to the caller's workspace. Supply project_id to restrict traces, spans, feedback scores and trace threads to one project, or omit it to cover the whole workspace. Experiments, experiment items and dataset items always cover the whole workspace.",
      operationId: 'executeScopedAnalyticsQuery',
    },
  })
  .post('/v1/internal/dashboard-saved-queries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DashboardSavedQuery',
    response: { 201: 'DashboardSavedQuery', 422: 'ErrorMessage', 501: t.Void() },
    detail: {
      tags: ['Dashboard saved queries'],
      summary: 'Save a chart query',
      description:
        'Saves the query of an Ollie chart so a dashboard widget can reference it by id.',
      operationId: 'createDashboardSavedQuery',
    },
  })
  .get('/v1/internal/dashboard-saved-queries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDashboardSavedQueryParams,
    response: { 200: 'DashboardSavedQuery', 404: t.Void(), 501: t.Void() },
    detail: {
      tags: ['Dashboard saved queries'],
      summary: 'Get a chart query',
      description: 'Gets a dashboard saved query by id.',
      operationId: 'getDashboardSavedQuery',
    },
  })
  .post('/v1/internal/topics/projects/:projectId/reset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.resetProjectTopicsParams,
    query: V1Model.resetProjectTopicsQuery,
    response: { 204: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Topics'],
      summary: "Forget a project's topic list",
      description:
        "Deletes the project's topics and clears the list on its topic_projects row, in one transaction, so its next discovery run, planned or by hand, builds a new list. The row's run and vectors backfill state stay. The workspace is opted in to topics at stage build or later, and the project has a topic_projects row and no run in flight.",
      operationId: 'resetProjectTopics',
    },
  })
  .post('/v1/internal/topics/reset', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.resetWorkspaceTopicsQuery,
    response: { 200: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Topics'],
      summary: "Forget a workspace's topic lists",
      description:
        'Resets, as the project reset does, every project of the workspace that has a saved list, topics.storage.deleteBatchSize projects per transaction. A project with a run in flight keeps its list and is listed in the answer. The workspace is opted in to topics at stage build or later.',
      operationId: 'resetWorkspaceTopics',
    },
  })
  .post('/v1/internal/topics/projects/:projectId/run', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.runProjectTopicsParams,
    query: V1Model.runProjectTopicsQuery,
    response: { 202: t.Void(), 400: t.Void(), 409: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Topics'],
      summary: "Run a project's topics now",
      description:
        "Queues the project's discovery run and returns its run id; any pod runs it. The run's outcome is on the project's topic_projects row while it is the project's latest run, and in the run's logs. The window ends at the start of the night date (UTC; default today, at most tomorrow, at least the vectors backfill window ago). The workspace is opted in to topics at stage build or later, the window holds topics.run.minVectors vectors of the project, and the project has no list and no run in flight. The project's vectors backfill must have drained: ignore_backfill=true builds it from the vectors it has so far. A failed discovery run's retry wait and topics.runs.maxInFlight do not apply.",
      operationId: 'runProjectTopics',
    },
  })
  .post('/v1/internal/topics/projects/:projectId/night', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.runProjectTopicsNightParams,
    query: V1Model.runProjectTopicsNightQuery,
    response: { 202: t.Void(), 400: t.Void(), 409: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Topics'],
      summary: "Run a project's nightly update now",
      description:
        "Queues the project's nightly update for the night date (UTC; default today, at most tomorrow, at least the vectors backfill window ago) and returns its run id; any pod runs it. Its window ends at the night's start. The run's outcome is on the project's topic_projects row while it is the project's latest run, and in the run's logs. The workspace is opted in to topics at stage nightly or later, the project has a list whose window ends before the night, its window holds topics.run.minVectors vectors, and it has no run in flight. topics.runs.maxInFlight and the night's budget do not apply, and the project's night fields are not written.",
      operationId: 'runProjectTopicsNight',
    },
  })
  .post('/v1/internal/usage/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UsageProjectsRequest',
    response: { 200: 'UsageProjectsResponse', 422: 'ErrorMessage' },
    detail: {
      tags: ['System usage'],
      summary: 'Find projects across workspaces by ids or name',
      description:
        'Find projects across the given workspaces, optionally narrowed by project ids or a case-insensitive name substring. Unknown or deleted projects are omitted.',
      operationId: 'findUsageProjects',
    },
  })
  .get('/v1/internal/usage/bi-datasets', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BiInformationResponse' },
    detail: {
      tags: ['System usage'],
      summary: 'Get datasets information for BI events',
      description: 'Get datasets information for BI events per user per workspace',
      operationId: 'getDatasetBiInfo',
    },
  })
  .get('/v1/internal/usage/bi-experiments', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BiInformationResponse' },
    detail: {
      tags: ['System usage'],
      summary: 'Get experiments information for BI events',
      description: 'Get experiments information for BI events per user per workspace',
      operationId: 'getExperimentBiInfo',
    },
  })
  .get('/v1/internal/usage/bi-spans', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BiInformationResponse' },
    detail: {
      tags: ['System usage'],
      summary: 'Get spans information for BI events',
      description: 'Get spans information for BI events per user per workspace',
      operationId: 'getSpansBiInfo',
    },
  })
  .get('/v1/internal/usage/workspace-span-counts-breakdown', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UsageByWorkspaceProjectUserResponse' },
    detail: {
      tags: ['System usage'],
      summary: 'Get spans count on previous day grouped by workspace, project and user',
      description: 'Get spans count on previous day grouped by workspace, project and user',
      operationId: 'getSpansCountBreakdownForWorkspaces',
    },
  })
  .get('/v1/internal/usage/workspace-span-counts', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SpansCountResponse' },
    detail: {
      tags: ['System usage'],
      summary: 'Get spans count on previous day for all available workspaces',
      description: 'Get spans count on previous day for all available workspaces',
      operationId: 'getSpansCountForWorkspaces',
    },
  })
  .get('/v1/internal/usage/bi-traces', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BiInformationResponse' },
    detail: {
      tags: ['System usage'],
      summary: 'Get traces information for BI events',
      description: 'Get traces information for BI events per user per workspace',
      operationId: 'getTracesBiInfo',
    },
  })
  .get('/v1/internal/usage/workspace-trace-counts', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TraceCountResponse' },
    detail: {
      tags: ['System usage'],
      summary: 'Get traces count on previous day for all available workspaces',
      description: 'Get traces count on previous day for all available workspaces',
      operationId: 'getTracesCountForWorkspaces',
    },
  })
  .post('/v1/private/agent-configs/blueprints', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AgentConfigCreateWrite',
    response: {
      201: t.Void(),
      400: 'ErrorMessageWrite',
      401: 'ErrorMessageWrite',
      409: 'ErrorMessageWrite',
    },
    detail: {
      tags: ['Agent Configs'],
      summary: 'Create optimizer config with initial blueprint',
      description:
        'Creates a new optimizer config with initial blueprint. Fails if the project already has a config.',
      operationId: 'createAgentConfig',
    },
  })
  .patch('/v1/private/agent-configs/blueprints', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AgentConfigCreateWrite',
    response: { 201: t.Void(), 401: 'ErrorMessageWrite', 404: 'ErrorMessageWrite' },
    detail: {
      tags: ['Agent Configs'],
      summary: 'Add blueprint to existing config',
      description:
        'Adds a new blueprint to an existing optimizer config. Fails if the project has no config yet.',
      operationId: 'updateAgentConfig',
    },
  })
  .post(
    '/v1/private/agent-configs/blueprints/projects/:project_id/masks/:mask_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.createBlueprintFromMaskParams,
      response: { 201: t.Void(), 401: 'ErrorMessageWrite', 404: 'ErrorMessageWrite' },
      detail: {
        tags: ['Agent Configs'],
        summary: 'Create blueprint from mask',
        description:
          "Creates a new blueprint by applying a mask's changes on top of the latest blueprint for the project.",
        operationId: 'createBlueprintFromMask',
      },
    },
  )
  .post('/v1/private/agent-configs/blueprints/environments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AgentConfigEnvUpdate',
    response: { 204: t.Void(), 401: 'ErrorMessage', 404: 'ErrorMessage' },
    detail: {
      tags: ['Agent Configs'],
      summary: 'Create or update environments',
      description: 'Creates or updates environment-to-blueprint mappings',
      operationId: 'createOrUpdateEnvs',
    },
  })
  .get(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getBlueprintByEnvParams,
      query: V1Model.getBlueprintByEnvQuery,
      response: {
        200: 'AgentBlueprintPublic',
        401: 'ErrorMessagePublic',
        404: 'ErrorMessagePublic',
      },
      detail: {
        tags: ['Agent Configs'],
        summary: 'Retrieve blueprint by environment',
        description: 'Retrieves the blueprint associated with a specific environment',
        operationId: 'getBlueprintByEnv',
      },
    },
  )
  .put(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.setEnvByBlueprintNameParams,
      body: 'AgentConfigEnvSetByName',
      response: { 204: t.Void(), 401: 'ErrorMessage', 404: 'ErrorMessage' },
      detail: {
        tags: ['Agent Configs'],
        summary: 'Set environment by blueprint name',
        description: 'Sets an environment to point to a blueprint identified by name',
        operationId: 'setEnvByBlueprintName',
      },
    },
  )
  .delete(
    '/v1/private/agent-configs/blueprints/environments/:env_name/projects/:project_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.deleteEnvParams,
      response: { 204: t.Void(), 401: 'ErrorMessage' },
      detail: {
        tags: ['Agent Configs'],
        summary: 'Delete environment',
        description: 'Soft-deletes an environment by setting its ended_at timestamp',
        operationId: 'deleteEnv',
      },
    },
  )
  .get('/v1/private/agent-configs/blueprints/:blueprint_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getBlueprintByIdParams,
    query: V1Model.getBlueprintByIdQuery,
    response: { 200: 'AgentBlueprintPublic', 401: 'ErrorMessagePublic', 404: 'ErrorMessagePublic' },
    detail: {
      tags: ['Agent Configs'],
      summary: 'Retrieve blueprint by ID',
      description: 'Retrieves a specific blueprint by its ID',
      operationId: 'getBlueprintById',
    },
  })
  .get(
    '/v1/private/agent-configs/blueprints/projects/:project_id/names/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getBlueprintByNameParams,
      query: V1Model.getBlueprintByNameQuery,
      response: {
        200: 'AgentBlueprintPublic',
        401: 'ErrorMessagePublic',
        404: 'ErrorMessagePublic',
      },
      detail: {
        tags: ['Agent Configs'],
        summary: 'Retrieve blueprint by name',
        description: 'Retrieves a specific blueprint by its name within a project',
        operationId: 'getBlueprintByName',
      },
    },
  )
  .get(
    '/v1/private/agent-configs/blueprints/history/projects/:project_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getBlueprintHistoryParams,
      query: V1Model.getBlueprintHistoryQuery,
      response: {
        200: 'BlueprintPageHistory',
        401: 'ErrorMessageHistory',
        404: 'ErrorMessageHistory',
      },
      detail: {
        tags: ['Agent Configs'],
        summary: 'Get blueprint history',
        description: 'Retrieves paginated blueprint history for a project',
        operationId: 'getBlueprintHistory',
      },
    },
  )
  .get('/v1/private/agent-configs/blueprints/:blueprint_id/deltas', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDeltaByIdParams,
    response: { 200: 'AgentBlueprintPublic', 401: 'ErrorMessagePublic', 404: 'ErrorMessagePublic' },
    detail: {
      tags: ['Agent Configs'],
      summary: 'Retrieve delta by blueprint ID',
      description: 'Retrieves only the changes (delta) introduced in a specific blueprint',
      operationId: 'getDeltaById',
    },
  })
  .get(
    '/v1/private/agent-configs/blueprints/latest/projects/:project_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getLatestBlueprintParams,
      query: V1Model.getLatestBlueprintQuery,
      response: {
        200: 'AgentBlueprintPublic',
        401: 'ErrorMessagePublic',
        404: 'ErrorMessagePublic',
      },
      detail: {
        tags: ['Agent Configs'],
        summary: 'Retrieve latest blueprint',
        description: 'Retrieves the latest blueprint for a project',
        operationId: 'getLatestBlueprint',
      },
    },
  )
  .post('/v1/private/agent-configs/blueprints/remove-keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AgentConfigRemoveValues',
    response: { 201: t.Void(), 204: t.Void(), 401: 'ErrorMessage' },
    detail: {
      tags: ['Agent Configs'],
      summary: 'Remove configuration parameters',
      description:
        'Removes configuration parameters by creating a new blueprint that closes the specified keys. Returns 204 if no changes were needed (idempotent).',
      operationId: 'removeConfigKeys',
    },
  })
  .get('/v1/private/agent-insights/jobs/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAgentInsightsJobParams,
    response: { 200: 'AgentInsightsJob', 404: t.Void() },
    detail: {
      tags: ['Agent Insights Jobs'],
      summary: 'Get Agent Insights job',
      description:
        'Returns the Agent Insights job for the (workspace, project), or 404 if none exists.',
      operationId: 'getAgentInsightsJob',
    },
  })
  .post('/v1/private/agent-insights/jobs/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.createAgentInsightsJobParams,
    response: { 201: 'AgentInsightsJob', 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Agent Insights Jobs'],
      summary: 'Create Agent Insights job',
      description:
        'Creates the Agent Insights job for a project, disabled: the daily schedule stays off until the job is enabled with PATCH. 409 if one already exists.',
      operationId: 'createAgentInsightsJob',
    },
  })
  .patch('/v1/private/agent-insights/jobs/:projectId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateAgentInsightsJobParams,
    body: 'AgentInsightsJobUpdate',
    response: { 200: 'AgentInsightsJob', 404: t.Void() },
    detail: {
      tags: ['Agent Insights Jobs'],
      summary: 'Update Agent Insights job',
      description:
        'Partially updates the Agent Insights job for a project (e.g. status; never deletes). Returns the updated job, or 404 if none exists.',
      operationId: 'updateAgentInsightsJob',
    },
  })
  .post('/v1/private/agent-insights/jobs/:projectId/trigger', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.triggerAgentInsightsJobParams,
    response: { 202: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Agent Insights Jobs'],
      summary: 'Trigger Agent Insights job',
      description:
        'Triggers an immediate report run for an existing job (over the last 24h). Fire-and-forget; returns 202. 404 if none exists.',
      operationId: 'triggerAgentInsightsJob',
    },
  })
  .put('/v1/private/agent-insights/jobs/:projectId/guidance', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateAgentInsightsGuidanceParams,
    body: 'AgentInsightsGuidanceUpdate',
    response: {
      200: 'AgentInsightsJob',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
    },
    detail: {
      tags: ['Agent Insights Jobs'],
      summary: 'Update Agent Insights project guidance',
      description:
        'Saves the project guidance sent to every Agent Insights run, creating the job (disabled) if the project has none. Empty or whitespace-only clears it. The guidance version is bumped only when the text changes. 404 while guidance is not enabled.',
      operationId: 'updateAgentInsightsGuidance',
    },
  })
  .get('/v1/private/agent-insights/issues', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findAgentInsightsIssuesQuery,
    response: { 200: 'AgentInsightsIssuePage', 400: 'ErrorMessage', 401: 'ErrorMessage' },
    detail: {
      tags: ['Agent Insights'],
      summary: 'Find agent insights issues',
      description:
        'Returns a paginated list of issues that have at least one detail row within the requested time window, with metrics aggregated over the window',
      operationId: 'findAgentInsightsIssues',
    },
  })
  .post('/v1/private/agent-insights/issues', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AgentInsightsReport',
    response: { 204: t.Void(), 400: 'ErrorMessage', 401: 'ErrorMessage', 404: 'ErrorMessage' },
    detail: {
      tags: ['Agent Insights'],
      summary: 'Store agent insights report results',
      description:
        'Upserts the detected issues and their per-day metrics for the given report day in a single transaction. Issue status is never modified by this endpoint.',
      operationId: 'reportAgentInsightsIssues',
    },
  })
  .get('/v1/private/agent-insights/issues/:issue_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAgentInsightsIssueByIdParams,
    query: V1Model.getAgentInsightsIssueByIdQuery,
    response: {
      200: 'AgentInsightsIssueWithDetails',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      404: 'ErrorMessage',
    },
    detail: {
      tags: ['Agent Insights'],
      summary: 'Get agent insights issue by id',
      description:
        'Returns the issue together with its per-day breakdown within the requested time window',
      operationId: 'getAgentInsightsIssueById',
    },
  })
  .patch('/v1/private/agent-insights/issues/:issue_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateAgentInsightsIssueParams,
    body: 'AgentInsightsIssueUpdate',
    response: {
      204: t.Void(),
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
    },
    detail: {
      tags: ['Agent Insights'],
      summary: 'Update agent insights issue status',
      description:
        'Moves an issue through its lifecycle: open, resolved or closed. close_note is kept only with closed; any other status clears it',
      operationId: 'updateAgentInsightsIssue',
    },
  })
  .get('/v1/private/alerts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findAlertsQuery,
    response: { 200: 'AlertPagePublic' },
    detail: {
      tags: ['Alerts'],
      summary: 'Find alerts',
      description: 'Find alerts',
      operationId: 'findAlerts',
    },
  })
  .post('/v1/private/alerts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AlertWrite',
    response: { 201: t.Void(), 400: 'ErrorMessage', 409: 'ErrorMessage', 422: 'ErrorMessage' },
    detail: {
      tags: ['Alerts'],
      summary: 'Create alert',
      description: 'Create alert',
      operationId: 'createAlert',
    },
  })
  .post('/v1/private/alerts/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDelete',
    response: { 204: t.Void(), 400: 'ErrorMessage' },
    detail: {
      tags: ['Alerts'],
      summary: 'Delete alert batch',
      description: 'Delete multiple alerts by their IDs',
      operationId: 'deleteAlertBatch',
    },
  })
  .get('/v1/private/alerts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAlertByIdParams,
    response: { 200: 'AlertPublic', 404: 'ErrorMessagePublic' },
    detail: {
      tags: ['Alerts'],
      summary: 'Get Alert by id',
      description: 'Get Alert by id',
      operationId: 'getAlertById',
    },
  })
  .put('/v1/private/alerts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateAlertParams,
    body: 'AlertWrite',
    response: { 204: t.Void(), 400: 'ErrorMessage', 409: 'ErrorMessage', 422: 'ErrorMessage' },
    detail: {
      tags: ['Alerts'],
      summary: 'Update alert',
      description: 'Update alert',
      operationId: 'updateAlert',
    },
  })
  .get('/v1/private/alerts/webhooks/examples', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getWebhookExamplesQuery,
    response: { 200: 'WebhookExamples' },
    detail: {
      tags: ['Alerts'],
      summary: 'Get webhook payload examples',
      description:
        'Get webhook payload examples for all alert event types, optionally filtered by alert type',
      operationId: 'getWebhookExamples',
    },
  })
  .post('/v1/private/alerts/webhooks/tests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AlertWrite',
    response: { 200: 'WebhookTestResult', 422: 'ErrorMessage' },
    detail: {
      tags: ['Alerts'],
      summary: 'Test alert webhook',
      description: 'Test alert webhook',
      operationId: 'testWebhook',
    },
  })
  .post('/v1/private/analytics-queries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScopedAnalyticsQueryRequest',
    response: {
      200: 'AnalyticsQueryResponse',
      400: 'ErrorMessage',
      422: 'ErrorMessage',
      429: 'ErrorMessage',
      501: t.Void(),
    },
    detail: {
      tags: ['Analytics queries'],
      summary: 'Run free-form analytics SQL',
      description:
        "Runs read-only SQL bounded to the caller's workspace. Supply project_id to restrict traces, spans, feedback scores and trace threads to one project, or omit it to cover the whole workspace. Experiments, experiment items and dataset items always cover the whole workspace. Returns 501 when Custom Charts or its public endpoints are not enabled.",
      operationId: 'runAnalyticsQuery',
    },
  })
  .post('/v1/private/annotation-queues/:queueId/items/add', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addItemsToAnnotationQueueParams,
    body: 'AnnotationQueueItemIds',
    response: { 204: t.Void(), 404: 'ErrorMessage' },
    detail: {
      tags: ['Annotation Queues'],
      summary: 'Add items to annotation queue',
      description: 'Add traces or threads to annotation queue',
      operationId: 'addItemsToAnnotationQueue',
    },
  })
  .get('/v1/private/annotation-queues', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findAnnotationQueuesQuery,
    response: { 200: 'AnnotationQueuePagePublic' },
    detail: {
      tags: ['Annotation Queues'],
      summary: 'Find annotation queues',
      description: 'Find annotation queues with filtering and sorting',
      operationId: 'findAnnotationQueues',
    },
  })
  .post('/v1/private/annotation-queues', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnnotationQueueWrite',
    response: { 201: t.Void(), 400: 'ErrorMessage', 422: 'ErrorMessage' },
    detail: {
      tags: ['Annotation Queues'],
      summary: 'Create annotation queue',
      description: 'Create annotation queue for human annotation workflows',
      operationId: 'createAnnotationQueue',
    },
  })
  .post('/v1/private/annotation-queues/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnnotationQueueBatchWrite',
    response: { 204: t.Void(), 400: 'ErrorMessage', 409: 'ErrorMessage', 422: 'ErrorMessage' },
    detail: {
      tags: ['Annotation Queues'],
      summary: 'Create annotation queue batch',
      description: 'Create multiple annotation queues for human annotation workflows',
      operationId: 'createAnnotationQueueBatch',
    },
  })
  .post('/v1/private/annotation-queues/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDelete',
    response: { 204: t.Void(), 400: 'ErrorMessage' },
    detail: {
      tags: ['Annotation Queues'],
      summary: 'Delete annotation queue batch',
      description: 'Delete multiple annotation queues by their IDs',
      operationId: 'deleteAnnotationQueueBatch',
    },
  })
  .get('/v1/private/annotation-queues/:queueId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAnnotationQueueByIdParams,
    response: { 200: 'AnnotationQueuePublic', 404: 'ErrorMessagePublic' },
    detail: {
      tags: ['Annotation Queues'],
      summary: 'Get annotation queue by id',
      description: 'Get annotation queue by id',
      operationId: 'getAnnotationQueueById',
    },
  })
  .patch('/v1/private/annotation-queues/:queueId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateAnnotationQueueParams,
    body: 'AnnotationQueueUpdate',
    response: { 204: t.Void(), 400: 'ErrorMessage' },
    detail: {
      tags: ['Annotation Queues'],
      summary: 'Update annotation queue',
      description: 'Update annotation queue by id',
      operationId: 'updateAnnotationQueue',
    },
  })
  .get('/v1/private/annotation-queues/:queueId/locks', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAnnotationQueueLocksParams,
    response: { 200: 'LocksResponse' },
    detail: {
      tags: ['Annotation Queues'],
      summary: 'Get all active locks for an annotation queue',
      description: 'Returns lock status for all actively locked items in the queue',
      operationId: 'getAnnotationQueueLocks',
    },
  })
  .put('/v1/private/annotation-queues/:queueId/items/:itemId/lock', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.lockAnnotationQueueItemParams,
    response: { 200: 'LockResponse' },
    detail: {
      tags: ['Annotation Queues'],
      summary: 'Create or extend annotation queue item lock',
      description:
        'Claim an annotation queue item for the current user, or extend an existing lock',
      operationId: 'lockAnnotationQueueItem',
    },
  })
  .post('/v1/private/annotation-queues/:queueId/items/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.removeItemsFromAnnotationQueueParams,
    body: 'AnnotationQueueItemIds',
    response: { 204: t.Void(), 404: 'ErrorMessage' },
    detail: {
      tags: ['Annotation Queues'],
      summary: 'Remove items from annotation queue',
      description: 'Remove items from annotation queue',
      operationId: 'removeItemsFromAnnotationQueue',
    },
  })
  .post('/v1/private/annotation-queues/:queueId/items/search', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.searchAnnotationQueueItemsParams,
    body: 'AnnotationQueueItemIdsPublic',
    response: { 200: 'AnnotationQueueItemsPublic', 404: 'ErrorMessagePublic' },
    detail: {
      tags: ['Annotation Queues'],
      summary: 'Search annotation queue items',
      description:
        'Returns queue membership metadata — how each item got into the queue — for the given item ids. A lookup rather than a listing: the caller renders the items table from the traces or threads API with its own sort and filters, so it asks for exactly the ids it is displaying. Ids that are not in the queue are omitted.',
      operationId: 'searchAnnotationQueueItems',
    },
  })
  .put('/v1/private/assertion-results', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssertionResultBatch',
    response: { 204: t.Void() },
    detail: {
      tags: ['Assertion Results'],
      summary: 'Batch ingestion of assertion results',
      description: 'Batch ingestion of assertion results for traces or spans',
      operationId: 'storeAssertionsBatch',
    },
  })
  .get('/v1/private/attachment/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.attachmentListQuery,
    response: { 200: 'AttachmentPage', 401: 'ErrorMessage', 403: 'ErrorMessage' },
    detail: {
      tags: ['Attachments'],
      summary: 'Attachments list for entity',
      description: 'Attachments list for entity',
      operationId: 'attachmentList',
    },
  })
  .post('/v1/private/attachment/upload-complete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompleteMultipartUploadRequest',
    response: { 204: t.Void(), 401: 'ErrorMessage', 403: 'ErrorMessage' },
    detail: {
      tags: ['Attachments'],
      summary: 'Complete multipart attachment upload',
      description: 'Complete multipart attachment upload',
      operationId: 'completeMultiPartUpload',
    },
  })
  .post('/v1/private/attachment/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompleteMultipartUploadRequest',
    response: { 204: t.Void(), 401: 'ErrorMessage', 403: 'ErrorMessage' },
    detail: {
      tags: ['Attachments'],
      summary: 'Delete attachments',
      description: 'Delete attachments',
      operationId: 'deleteAttachments',
    },
  })
  .get('/v1/private/attachment/download', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.downloadAttachmentQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Attachments'],
      summary: 'Download attachment from MinIO',
      description: 'Download attachment from MinIO',
      operationId: 'downloadAttachment',
    },
  })
  .post('/v1/private/attachment/upload-start', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StartMultipartUploadRequest',
    response: { 200: 'StartMultipartUploadResponse', 401: 'ErrorMessage', 403: 'ErrorMessage' },
    detail: {
      tags: ['Attachments'],
      summary: 'Start multipart attachment upload',
      description: 'Start multipart attachment upload',
      operationId: 'startMultiPartUpload',
    },
  })
  .put('/v1/private/attachment/upload', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.uploadAttachmentQuery,
    response: { 204: t.Void(), 401: 'ErrorMessage', 403: 'ErrorMessage' },
    detail: {
      tags: ['Attachments'],
      summary: 'Upload attachment to MinIO',
      description: 'Upload attachment to MinIO',
      operationId: 'uploadAttachment',
    },
  })
  .post('/v1/private/auth', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthDetailsHolder',
    response: { 204: t.Void(), 401: 'ErrorMessage', 403: 'ErrorMessage' },
    detail: {
      tags: ['Check'],
      summary: 'Check user access to workspace',
      description: 'Check user access to workspace',
      operationId: 'checkAccess',
    },
  })
  .get('/v1/private/auth/workspace', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WorkspaceNameHolder', 401: 'ErrorMessage', 403: 'ErrorMessage' },
    detail: {
      tags: ['Check'],
      summary: "User's default workspace name",
      description: "User's default workspace name",
      operationId: 'getWorkspaceName',
    },
  })
  .get('/v1/private/automations/evaluators', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findEvaluatorsQuery,
    response: { 200: 'AutomationRuleEvaluatorPagePublic' },
    detail: {
      tags: ['Automation rule evaluators'],
      summary: 'Find project Evaluators',
      description: 'Find project Evaluators',
      operationId: 'findEvaluators',
    },
  })
  .post('/v1/private/automations/evaluators', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AutomationRuleEvaluatorWrite',
    response: { 201: t.Void() },
    detail: {
      tags: ['Automation rule evaluators'],
      summary: 'Create automation rule evaluator',
      description: 'Create automation rule evaluator',
      operationId: 'createAutomationRuleEvaluator',
    },
  })
  .post('/v1/private/automations/evaluators/delete', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.deleteAutomationRuleEvaluatorBatchQuery,
    body: 'BatchDelete',
    response: { 204: t.Void() },
    detail: {
      tags: ['Automation rule evaluators'],
      summary: 'Delete automation rule evaluators',
      description: 'Delete automation rule evaluators batch',
      operationId: 'deleteAutomationRuleEvaluatorBatch',
    },
  })
  .get('/v1/private/automations/evaluators/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEvaluatorByIdParams,
    query: V1Model.getEvaluatorByIdQuery,
    response: { 200: 'AutomationRuleEvaluatorPublic' },
    detail: {
      tags: ['Automation rule evaluators'],
      summary: 'Get automation rule evaluator by id',
      description: 'Get automation rule by id',
      operationId: 'getEvaluatorById',
    },
  })
  .patch('/v1/private/automations/evaluators/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateAutomationRuleEvaluatorParams,
    body: 'AutomationRuleEvaluatorUpdate',
    response: { 204: t.Void(), 409: 'ErrorMessage' },
    detail: {
      tags: ['Automation rule evaluators'],
      summary: 'Update Automation Rule Evaluator by id',
      description: 'Update Automation Rule Evaluator by id',
      operationId: 'updateAutomationRuleEvaluator',
    },
  })
  .get('/v1/private/automations/evaluators/:id/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEvaluatorLogsByIdParams,
    query: V1Model.getEvaluatorLogsByIdQuery,
    response: { 200: 'LogPage' },
    detail: {
      tags: ['Automation rule evaluators'],
      summary: 'Get automation rule evaluator logs by id',
      description: 'Get automation rule evaluator logs by id',
      operationId: 'getEvaluatorLogsById',
    },
  })
  .get('/v1/private/automations/evaluators/traces/:trace_id/scoring-statuses', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOnlineScoringStatusesParams,
    response: { 200: 'OnlineScoringStatusList' },
    detail: {
      tags: ['Automation rule evaluators'],
      summary: 'Get why rules have not scored a trace',
      description:
        'Get, per rule, why an experiment trace has no score from it yet: retrying, failed or skipped. A rule with no entry has scored the trace or not reported on it',
      operationId: 'getOnlineScoringStatuses',
    },
  })
  .post('/v1/private/chat/completions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChatCompletionRequest',
    response: { 200: 'ChatCompletionResponse' },
    detail: {
      tags: ['Chat Completions'],
      summary: 'Create chat completions',
      description: 'Create chat completions',
      operationId: 'createChatCompletions',
    },
  })
  .get('/v1/private/dashboards', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findDashboardsQuery,
    response: { 200: 'DashboardPagePublic' },
    detail: {
      tags: ['Dashboards'],
      summary: 'Find dashboards',
      description: 'Find dashboards in a workspace',
      operationId: 'findDashboards',
    },
  })
  .post('/v1/private/dashboards', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DashboardWrite',
    response: { 201: 'DashboardPublic' },
    detail: {
      tags: ['Dashboards'],
      summary: 'Create dashboard',
      description: 'Create a new dashboard in a workspace',
      operationId: 'createDashboard',
    },
  })
  .get('/v1/private/dashboards/:dashboardId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDashboardByIdParams,
    response: { 200: 'DashboardPublic', 404: t.Void() },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get dashboard by id',
      description: 'Get dashboard by id',
      operationId: 'getDashboardById',
    },
  })
  .delete('/v1/private/dashboards/:dashboardId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDashboardParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Dashboards'],
      summary: 'Delete dashboard',
      description: 'Delete dashboard by id',
      operationId: 'deleteDashboard',
    },
  })
  .patch('/v1/private/dashboards/:dashboardId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateDashboardParams,
    body: 'DashboardUpdatePublic',
    response: { 200: 'DashboardPublic', 404: t.Void() },
    detail: {
      tags: ['Dashboards'],
      summary: 'Update dashboard',
      description:
        'Update dashboard by id. Partial updates are supported - only provided fields will be updated.',
      operationId: 'updateDashboard',
    },
  })
  .post('/v1/private/dashboards/delete-batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDelete',
    response: { 204: t.Void() },
    detail: {
      tags: ['Dashboards'],
      summary: 'Delete dashboards',
      description: 'Delete dashboards batch',
      operationId: 'deleteDashboardsBatch',
    },
  })
  .post('/v1/private/dashboards/:dashboardId/widgets/:widgetId/query', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.runDashboardWidgetQueryParams,
    body: 'DashboardWidgetQueryRequest',
    response: {
      200: 'AnalyticsQueryResponse',
      400: 'ErrorMessage',
      404: t.Void(),
      422: 'ErrorMessage',
      429: 'ErrorMessage',
      501: t.Void(),
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Run a saved widget query',
      description:
        'Runs the query saved on an Ollie chart widget of this dashboard, or the query of the given input of the view version a view widget pins, over the given date range and returns its rows. The query is read from the saved widget; the request carries no SQL. Returns 501 when Ollie or Custom Charts is not enabled for the workspace.',
      operationId: 'runDashboardWidgetQuery',
    },
  })
  .post('/v1/private/datasets/:dataset_id/items/changes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.applyDatasetItemChangesParams,
    query: V1Model.applyDatasetItemChangesQuery,
    body: 'DatasetItemChangesPublic',
    response: {
      201: 'DatasetVersionPublic',
      400: 'ErrorMessagePublic',
      404: 'ErrorMessagePublic',
      409: 'ErrorMessagePublic',
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Apply changes to dataset items',
      description:
        "Apply delta changes (add, edit, delete) to a dataset version with conflict detection.\n\nThis endpoint:\n- Creates a new version with the applied changes\n- Validates that baseVersion matches the latest version (unless override=true)\n- Returns 409 Conflict if baseVersion is stale and override is not set\n\nUse `override=true` query parameter to force version creation even with stale baseVersion.\n\nSet 'copy_from_dataset_id' and 'copy_from_version_id' together on the request body to read\ncarry-forward rows from the supplied (dataset, version) pair instead of the destination's\nprior version. When the fields are null, carry-forward rows are read from the destination's\nprior version.\n",
      operationId: 'applyDatasetItemChanges',
    },
  })
  .patch('/v1/private/datasets/items/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatasetItemBatchUpdate',
    response: { 204: t.Void(), 400: 'ErrorMessage' },
    detail: {
      tags: ['Datasets'],
      summary: 'Batch update dataset items',
      description: 'Update multiple dataset items',
      operationId: 'batchUpdateDatasetItems',
    },
  })
  .get('/v1/private/datasets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findDatasetsQuery,
    response: { 200: 'DatasetPagePublic' },
    detail: {
      tags: ['Datasets'],
      summary: 'Find datasets',
      description: 'Find datasets',
      operationId: 'findDatasets',
    },
  })
  .post('/v1/private/datasets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatasetWrite',
    response: { 201: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Create dataset',
      description: 'Create dataset',
      operationId: 'createDataset',
    },
  })
  .put('/v1/private/datasets/items', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatasetItemBatchWrite',
    response: { 204: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Create/update dataset items',
      description:
        "Create/update dataset items based on dataset item id.\nEach item's 'id' field is the stable identifier and upsert key.\nProvide it to update an existing item, or omit it to create a new one.\n\nSet 'copy_from_dataset_id' and 'copy_from_version_id' together to read carry-forward rows\nfrom the supplied (dataset, version) pair instead of the destination's prior version. When\nthe fields are null, carry-forward rows are read from the destination's prior version.",
      operationId: 'createOrUpdateDatasetItems',
    },
  })
  .post('/v1/private/datasets/items/from-csv', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createDatasetItemsFromCsvBody,
    response: { 202: t.Void(), 400: 'ErrorMessage' },
    detail: {
      tags: ['Datasets'],
      summary: 'Create dataset items from CSV file',
      description:
        'Create dataset items from uploaded CSV file. CSV should have headers in the first row. Processing happens asynchronously in batches.',
      operationId: 'createDatasetItemsFromCsv',
    },
  })
  .post('/v1/private/datasets/items/from-json', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createDatasetItemsFromJsonBody,
    response: { 202: t.Void(), 400: 'ErrorMessage' },
    detail: {
      tags: ['Datasets'],
      summary: 'Create dataset items from JSON file',
      description:
        "Create dataset items from an uploaded JSON or JSONL file. JSON files must contain a top-level array of objects.\nJSONL files contain one JSON object per non-blank line; multi-line JSON objects are not supported.\nReserved keys (id, source, description, tags, evaluators, execution_policy) are extracted into the\ncorresponding DatasetItem fields; all remaining keys form the item's data map and preserve their JSON types.\nTo link dataset items to specific traces or spans use the dedicated /items/from-traces or /items/from-spans endpoints.\nProcessing happens asynchronously in batches. With dataset versioning enabled, a supplied id acts as an upsert key.",
      operationId: 'createDatasetItemsFromJson',
    },
  })
  .post('/v1/private/datasets/:dataset_id/items/from-spans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createDatasetItemsFromSpansParams,
    body: 'CreateDatasetItemsFromSpansRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Create dataset items from spans',
      description: 'Create dataset items from spans with enriched metadata',
      operationId: 'createDatasetItemsFromSpans',
    },
  })
  .post('/v1/private/datasets/:dataset_id/items/from-traces', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createDatasetItemsFromTracesParams,
    body: 'CreateDatasetItemsFromTracesRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Create dataset items from traces',
      description: 'Create dataset items from traces with enriched metadata',
      operationId: 'createDatasetItemsFromTraces',
    },
  })
  .get('/v1/private/datasets/:dataset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDatasetByIdParams,
    response: { 200: 'DatasetPublic' },
    detail: {
      tags: ['Datasets'],
      summary: 'Get dataset by id',
      description: 'Get dataset by id',
      operationId: 'getDatasetById',
    },
  })
  .put('/v1/private/datasets/:dataset_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateDatasetParams,
    body: 'DatasetUpdate',
    response: { 204: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Update dataset by id',
      description: 'Update dataset by id',
      operationId: 'updateDataset',
    },
  })
  .delete('/v1/private/datasets/:dataset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDatasetParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Delete dataset by id',
      description: 'Delete dataset by id',
      operationId: 'deleteDataset',
    },
  })
  .post('/v1/private/datasets/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatasetIdentifier',
    response: { 204: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Delete dataset by name',
      description: 'Delete dataset by name',
      operationId: 'deleteDatasetByName',
    },
  })
  .post('/v1/private/datasets/items/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatasetItemsDelete',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Delete dataset items',
      description:
        "Delete dataset items using one of two modes:\n1. **Delete by IDs**: Provide 'item_ids' to delete specific items by their IDs\n2. **Delete by filters**: Provide 'dataset_id' with optional 'filters' to delete items matching criteria\n\nWhen using filters, an empty 'filters' array will delete all items in the specified dataset.\n",
      operationId: 'deleteDatasetItems',
    },
  })
  .post('/v1/private/datasets/delete-batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDelete',
    response: { 204: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Delete datasets',
      description: 'Delete datasets batch',
      operationId: 'deleteDatasetsBatch',
    },
  })
  .get('/v1/private/datasets/export-jobs/:jobId/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.downloadDatasetExportParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Download dataset export file',
      description:
        'Downloads the exported CSV file for a completed export job. This endpoint proxies the file download to avoid exposing internal storage URLs.',
      operationId: 'downloadDatasetExport',
    },
  })
  .post('/v1/private/datasets/:dataset_id/expansions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.expandDatasetParams,
    body: 'DatasetExpansionWrite',
    response: { 200: 'DatasetExpansionResponse' },
    detail: {
      tags: ['Datasets'],
      summary: 'Expand dataset with synthetic samples',
      description: 'Generate synthetic dataset samples using LLM based on existing data patterns',
      operationId: 'expandDataset',
    },
  })
  .get('/v1/private/datasets/:dataset_id/items/experiments/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.findDatasetItemsWithExperimentItemsParams,
    query: V1Model.findDatasetItemsWithExperimentItemsQuery,
    response: { 200: 'DatasetItemPageCompare' },
    detail: {
      tags: ['Datasets'],
      summary: 'Find dataset items with experiment items',
      description: 'Find dataset items with experiment items',
      operationId: 'findDatasetItemsWithExperimentItems',
    },
  })
  .post('/v1/private/datasets/retrieve', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatasetIdentifierPublic',
    response: { 200: 'DatasetPublic' },
    detail: {
      tags: ['Datasets'],
      summary: 'Get dataset by name',
      description: 'Get dataset by name',
      operationId: 'getDatasetByIdentifier',
    },
  })
  .get(
    '/v1/private/datasets/:dataset_id/items/experiments/items/stats',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getDatasetExperimentItemsStatsParams,
      query: V1Model.getDatasetExperimentItemsStatsQuery,
      response: { 200: 'ProjectStatsPublic' },
      detail: {
        tags: ['Datasets'],
        summary: 'Get experiment items stats for dataset',
        description: 'Get experiment items stats for dataset',
        operationId: 'getDatasetExperimentItemsStats',
      },
    },
  )
  .get('/v1/private/datasets/export-jobs/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDatasetExportJobParams,
    response: { 200: 'DatasetExportJobPublic', 404: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Get dataset export job status',
      description: 'Retrieves the current status of a dataset export job',
      operationId: 'getDatasetExportJob',
    },
  })
  .get('/v1/private/datasets/export-jobs', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getDatasetExportJobsResponse200 },
    detail: {
      tags: ['Datasets'],
      summary: 'Get all dataset export jobs',
      description:
        'Retrieves all export jobs for the workspace. This is used to restore the export panel state after page refresh.',
      operationId: 'getDatasetExportJobs',
    },
  })
  .get('/v1/private/datasets/items/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDatasetItemByIdParams,
    response: { 200: 'DatasetItemPublic' },
    detail: {
      tags: ['Datasets'],
      summary: 'Get dataset item by id',
      description: 'Get dataset item by id',
      operationId: 'getDatasetItemById',
    },
  })
  .patch('/v1/private/datasets/items/:itemId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchDatasetItemParams,
    body: 'DatasetItemWrite',
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Partially update dataset item by id',
      description: 'Partially update dataset item by id. Only provided fields will be updated.',
      operationId: 'patchDatasetItem',
    },
  })
  .get('/v1/private/datasets/:dataset_id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDatasetItemsParams,
    query: V1Model.getDatasetItemsQuery,
    response: { 200: 'DatasetItemPagePublic' },
    detail: {
      tags: ['Datasets'],
      summary: 'Get dataset items',
      description: 'Get dataset items',
      operationId: 'getDatasetItems',
    },
  })
  .get(
    '/v1/private/datasets/:dataset_id/items/experiments/items/output/columns',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getDatasetItemsOutputColumnsParams,
      query: V1Model.getDatasetItemsOutputColumnsQuery,
      response: { 200: 'PageColumns' },
      detail: {
        tags: ['Datasets'],
        summary: 'Get dataset items output columns',
        description: 'Get dataset items output columns',
        operationId: 'getDatasetItemsOutputColumns',
      },
    },
  )
  .put('/v1/private/datasets/export-jobs/:jobId/mark-viewed', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.markDatasetExportJobViewedParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Mark dataset export job as viewed',
      description:
        "Marks a dataset export job as viewed by setting the viewed_at timestamp. This is used to track that a user has seen a failed job's error message. This operation is idempotent.",
      operationId: 'markDatasetExportJobViewed',
    },
  })
  .post('/v1/private/datasets/:dataset_id/export', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.startDatasetExportParams,
    response: { 200: 'DatasetExportJobPublic', 202: 'DatasetExportJobPublic' },
    detail: {
      tags: ['Datasets'],
      summary: 'Start dataset CSV export',
      description:
        'Initiates an asynchronous CSV export job for the dataset. Returns immediately with job details for polling.',
      operationId: 'startDatasetExport',
    },
  })
  .post('/v1/private/datasets/items/experiments/items/stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatasetExperimentItemStreamRequest',
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: "Stream a dataset's experiment items",
      description:
        'Stream the experiment items of every regular experiment on a dataset, one experiment item per line.\nOptimizer trial, mini-batch and mutation experiments are excluded.\n\nRows are ordered by experiment, then dataset item. To read the next page, send the id of the last row\nreceived as last_retrieved_id; a page with fewer rows than the limit is the last one. Optionally also\nsend its experiment_id as last_retrieved_experiment_id: it is only used if that row was deleted, to\nresume from the start of its experiment instead of from the start of the stream.',
      operationId: 'streamDatasetExperimentItems',
    },
  })
  .post('/v1/private/datasets/items/stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatasetItemStreamRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Stream dataset items',
      description: 'Stream dataset items',
      operationId: 'streamDatasetItems',
    },
  })
  .get('/v1/private/datasets/:dataset_id/versions/diff', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.compareDatasetVersionsParams,
    response: { 200: 'DatasetVersionDiff', 404: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Compare latest version with draft',
      description:
        'Compare the latest committed dataset version with the current draft state. This endpoint provides insights into changes made since the last version was committed. The comparison calculates additions, modifications, deletions, and unchanged items between the latest version snapshot and current draft.',
      operationId: 'compareDatasetVersions',
    },
  })
  .post(
    '/v1/private/datasets/:dataset_id/versions/hash/:versionHash/tags',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.createVersionTagParams,
      body: 'DatasetVersionTag',
      response: { 204: t.Void(), 400: 'ErrorMessage', 404: 'ErrorMessage', 409: 'ErrorMessage' },
      detail: {
        tags: ['Datasets'],
        summary: 'Create version tag',
        description:
          "Add a tag to a specific dataset version for easy reference (e.g., 'baseline', 'v1.0', 'production')",
        operationId: 'createVersionTag',
      },
    },
  )
  .delete('/v1/private/datasets/:dataset_id/versions/:versionHash/tags/:tag', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteVersionTagParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Datasets'],
      summary: 'Delete version tag',
      description:
        'Remove a tag from a dataset version. The version itself is not deleted, only the tag reference.',
      operationId: 'deleteVersionTag',
    },
  })
  .get('/v1/private/datasets/:dataset_id/versions/hash/:versionHash', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDatasetVersionByHashParams,
    response: { 200: 'DatasetVersionPublic', 404: 'ErrorMessagePublic' },
    detail: {
      tags: ['Datasets'],
      summary: 'Get dataset version by hash',
      description: 'Get a specific version by its version hash',
      operationId: 'getDatasetVersionByHash',
    },
  })
  .patch('/v1/private/datasets/:dataset_id/versions/hash/:versionHash', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateDatasetVersionParams,
    body: 'DatasetVersionUpdatePublic',
    response: {
      200: 'DatasetVersionPublic',
      400: 'ErrorMessagePublic',
      404: 'ErrorMessagePublic',
      409: 'ErrorMessagePublic',
    },
    detail: {
      tags: ['Datasets'],
      summary: 'Update dataset version',
      description: "Update a dataset version's change_description and/or add new tags",
      operationId: 'updateDatasetVersion',
    },
  })
  .get('/v1/private/datasets/:dataset_id/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listDatasetVersionsParams,
    query: V1Model.listDatasetVersionsQuery,
    response: { 200: 'DatasetVersionPagePublic', 400: 'ErrorMessagePublic' },
    detail: {
      tags: ['Datasets'],
      summary: 'List dataset versions',
      description:
        'Get paginated list of versions for a dataset, ordered by creation time (newest first)',
      operationId: 'listDatasetVersions',
    },
  })
  .post('/v1/private/datasets/:dataset_id/versions/restore', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.restoreDatasetVersionParams,
    body: 'DatasetVersionRestorePublic',
    response: { 200: 'DatasetVersionPublic', 404: 'ErrorMessagePublic', 409: 'ErrorMessagePublic' },
    detail: {
      tags: ['Datasets'],
      summary: 'Restore dataset to a previous version',
      description:
        'Restores the dataset to a previous version state by creating a new version with items copied from the specified version. If the version is already the latest, returns it as-is (no-op).',
      operationId: 'restoreDatasetVersion',
    },
  })
  .post('/v1/private/datasets/:dataset_id/versions/retrieve', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.retrieveDatasetVersionParams,
    body: 'DatasetVersionRetrieveRequestPublic',
    response: { 200: 'DatasetVersionPublic', 400: 'ErrorMessagePublic', 404: 'ErrorMessagePublic' },
    detail: {
      tags: ['Datasets'],
      summary: 'Retrieve dataset version by name',
      description:
        "Get a specific version by its version name (e.g., 'v1', 'v373'). This is more efficient than paginating through all versions for large datasets.",
      operationId: 'retrieveDatasetVersion',
    },
  })
  .get('/v1/private/environments', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EnvironmentPagePublic' },
    detail: {
      tags: ['Environments'],
      summary: 'Find environments',
      description:
        'Find environments for the workspace. Capped at the workspace limit (default 100).',
      operationId: 'findEnvironments',
    },
  })
  .post('/v1/private/environments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EnvironmentWrite',
    response: { 201: t.Void(), 409: 'ErrorMessage' },
    detail: {
      tags: ['Environments'],
      summary: 'Create environment',
      description: 'Create environment',
      operationId: 'createEnvironment',
    },
  })
  .post('/v1/private/environments/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDelete',
    response: { 204: t.Void() },
    detail: {
      tags: ['Environments'],
      summary: 'Delete environments',
      description: 'Delete environments batch. Idempotent — missing ids are silently ignored.',
      operationId: 'deleteEnvironmentsBatch',
    },
  })
  .get('/v1/private/environments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEnvironmentByIdParams,
    response: { 200: 'EnvironmentPublic', 404: 'ErrorMessagePublic' },
    detail: {
      tags: ['Environments'],
      summary: 'Get environment by id',
      description: 'Get environment by id',
      operationId: 'getEnvironmentById',
    },
  })
  .patch('/v1/private/environments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateEnvironmentParams,
    body: 'EnvironmentUpdate',
    response: { 204: t.Void(), 404: 'ErrorMessage', 409: 'ErrorMessage' },
    detail: {
      tags: ['Environments'],
      summary: 'Update environment by id',
      description: 'Update environment by id',
      operationId: 'updateEnvironment',
    },
  })
  .patch('/v1/private/experiments/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExperimentBatchUpdate',
    response: { 204: t.Void(), 400: 'ErrorMessage' },
    detail: {
      tags: ['Experiments'],
      summary: 'Batch update experiments',
      description: 'Update multiple experiments',
      operationId: 'batchUpdateExperiments',
    },
  })
  .put('/v1/private/experiments/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdsHolder',
    response: { 204: t.Void(), 403: 'ErrorMessage', 429: 'ErrorMessage' },
    detail: {
      tags: ['Experiments'],
      summary: 'Cancel running experiments',
      description:
        'Stops the given experiments: queued items are skipped and the experiments are marked cancelled',
      operationId: 'cancelExperiments',
    },
  })
  .get('/v1/private/experiments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findExperimentsQuery,
    response: { 200: 'ExperimentPagePublic', 400: 'ErrorMessagePublic' },
    detail: {
      tags: ['Experiments'],
      summary: 'Find experiments',
      description: 'Find experiments',
      operationId: 'findExperiments',
    },
  })
  .post('/v1/private/experiments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExperimentWrite',
    response: { 201: t.Void() },
    detail: {
      tags: ['Experiments'],
      summary: 'Create experiment',
      description: 'Create experiment',
      operationId: 'createExperiment',
    },
  })
  .post('/v1/private/experiments/items', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExperimentItemsBatch',
    response: { 204: t.Void() },
    detail: {
      tags: ['Experiments'],
      summary: 'Create experiment items',
      description: 'Create experiment items',
      operationId: 'createExperimentItems',
    },
  })
  .post('/v1/private/experiments/items/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExperimentItemsDelete',
    response: { 204: t.Void() },
    detail: {
      tags: ['Experiments'],
      summary: 'Delete experiment items',
      description: 'Delete experiment items',
      operationId: 'deleteExperimentItems',
    },
  })
  .post('/v1/private/experiments/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteIdsHolder',
    response: { 204: t.Void() },
    detail: {
      tags: ['Experiments'],
      summary: 'Delete experiments by id',
      description: 'Delete experiments by id',
      operationId: 'deleteExperimentsById',
    },
  })
  .post('/v1/private/experiments/execute', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExperimentExecutionRequest',
    response: {
      202: 'ExperimentExecutionResponse',
      400: 'ErrorMessage',
      403: 'ErrorMessage',
      429: 'ErrorMessage',
    },
    detail: {
      tags: ['Experiments'],
      summary: 'Create and execute experiment',
      description:
        'Creates experiments for each prompt variant and asynchronously processes all dataset items',
      operationId: 'executeExperiment',
    },
  })
  .put('/v1/private/experiments/items/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExperimentItemBulkUploadExperimentItemBulkWriteView',
    response: { 204: t.Void(), 400: 'ErrorMessage', 409: 'ErrorMessage', 422: 'ErrorMessage' },
    detail: {
      tags: ['Experiments'],
      summary: 'Record experiment items in bulk',
      description:
        'Record experiment items in bulk with traces, spans, and feedback scores. Maximum request size is 4MB.',
      operationId: 'experimentItemsBulk',
    },
  })
  .get('/v1/private/experiments/feedback-scores/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findFeedbackScoreNamesQuery,
    response: { 200: 'FeedbackScoreNamesPublic' },
    detail: {
      tags: ['Experiments'],
      summary: 'Find Feedback Score names',
      description: 'Find Feedback Score names',
      operationId: 'findFeedbackScoreNames',
    },
  })
  .get('/v1/private/experiments/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findExperimentGroupsQuery,
    response: { 200: 'ExperimentGroupResponse', 400: 'ErrorMessage' },
    detail: {
      tags: ['Experiments'],
      summary: 'Find experiment groups',
      description: 'Find experiments grouped by specified fields',
      operationId: 'findExperimentGroups',
    },
  })
  .get('/v1/private/experiments/groups/aggregations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findExperimentGroupsAggregationsQuery,
    response: { 200: 'ExperimentGroupAggregationsResponse', 400: 'ErrorMessage' },
    detail: {
      tags: ['Experiments'],
      summary: 'Find experiment groups with aggregations',
      description: 'Find experiments grouped by specified fields with aggregation metrics',
      operationId: 'findExperimentGroupsAggregations',
    },
  })
  .post('/v1/private/experiments/finish', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteIdsHolder',
    response: { 204: t.Void(), 400: 'ErrorMessage' },
    detail: {
      tags: ['Experiments'],
      summary: 'Finish experiments',
      description: 'Finish experiments and trigger alert events',
      operationId: 'finishExperiments',
    },
  })
  .get('/v1/private/experiments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getExperimentByIdParams,
    response: { 200: 'ExperimentPublic', 404: 'ErrorMessagePublic' },
    detail: {
      tags: ['Experiments'],
      summary: 'Get experiment by id',
      description: 'Get experiment by id',
      operationId: 'getExperimentById',
    },
  })
  .patch('/v1/private/experiments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateExperimentParams,
    body: 'ExperimentUpdate',
    response: { 204: t.Void(), 400: 'ErrorMessage', 404: 'ErrorMessage' },
    detail: {
      tags: ['Experiments'],
      summary: 'Update experiment by id',
      description: 'Update experiment by id',
      operationId: 'updateExperiment',
    },
  })
  .get('/v1/private/experiments/items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getExperimentItemByIdParams,
    response: { 200: 'ExperimentItemPublic', 404: 'ErrorMessagePublic' },
    detail: {
      tags: ['Experiments'],
      summary: 'Get experiment item by id',
      description: 'Get experiment item by id',
      operationId: 'getExperimentItemById',
    },
  })
  .post('/v1/private/experiments/items/stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExperimentItemStreamRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Experiments'],
      summary: 'Stream experiment items',
      description: 'Stream experiment items',
      operationId: 'streamExperimentItems',
    },
  })
  .post('/v1/private/experiments/stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExperimentStreamRequestPublic',
    response: { 200: t.Void() },
    detail: {
      tags: ['Experiments'],
      summary: 'Stream experiments',
      description: 'Stream experiments',
      operationId: 'streamExperiments',
    },
  })
  .get('/v1/private/feedback-definitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findFeedbackDefinitionsQuery,
    response: { 200: 'FeedbackDefinitionPagePublic' },
    detail: {
      tags: ['Feedback-definitions'],
      summary: 'Find Feedback definitions',
      description: 'Find Feedback definitions',
      operationId: 'findFeedbackDefinitions',
    },
  })
  .post('/v1/private/feedback-definitions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FeedbackCreate',
    response: { 201: t.Void() },
    detail: {
      tags: ['Feedback-definitions'],
      summary: 'Create feedback definition',
      description: 'Get feedback definition',
      operationId: 'createFeedbackDefinition',
    },
  })
  .get('/v1/private/feedback-definitions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFeedbackDefinitionByIdParams,
    response: { 200: 'FeedbackPublic' },
    detail: {
      tags: ['Feedback-definitions'],
      summary: 'Get feedback definition by id',
      description: 'Get feedback definition by id',
      operationId: 'getFeedbackDefinitionById',
    },
  })
  .put('/v1/private/feedback-definitions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateFeedbackDefinitionParams,
    body: 'FeedbackUpdate',
    response: { 204: t.Void() },
    detail: {
      tags: ['Feedback-definitions'],
      summary: 'Update feedback definition by id',
      description: 'Update feedback definition by id',
      operationId: 'updateFeedbackDefinition',
    },
  })
  .delete('/v1/private/feedback-definitions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteFeedbackDefinitionByIdParams,
    response: { 204: t.Void(), 409: 'ErrorMessage' },
    detail: {
      tags: ['Feedback-definitions'],
      summary: 'Delete feedback definition by id',
      description: 'Delete feedback definition by id',
      operationId: 'deleteFeedbackDefinitionById',
    },
  })
  .post('/v1/private/feedback-definitions/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDelete',
    response: { 204: t.Void(), 409: 'ErrorMessage' },
    detail: {
      tags: ['Feedback-definitions'],
      summary: 'Delete feedback definitions',
      description: 'Delete feedback definitions batch',
      operationId: 'deleteFeedbackDefinitionsBatch',
    },
  })
  .post('/v1/private/guardrails/models/:id/runs/:runId/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancelGuardrailTrainingRunParams,
    response: {
      204: t.Void(),
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      503: 'ErrorMessage',
    },
    detail: {
      tags: ['Guardrail models'],
      summary: 'Cancel guardrail model training run',
      description:
        'Cancel a training run that is queued or running. Cancelling a cancelled run again changes nothing and answers 204 too',
      operationId: 'cancelGuardrailTrainingRun',
    },
  })
  .get('/v1/private/guardrails/models', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findGuardrailModelsQuery,
    response: { 200: 'GuardrailModelPage', 403: 'ErrorMessage', 503: 'ErrorMessage' },
    detail: {
      tags: ['Guardrail models'],
      summary: 'Find guardrail models',
      description:
        "Find the workspace's guardrail models, each with its serving run and its latest run",
      operationId: 'findGuardrailModels',
    },
  })
  .post('/v1/private/guardrails/models', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createGuardrailModelBody,
    response: {
      201: t.Void(),
      400: 'ErrorMessage',
      403: 'ErrorMessage',
      409: 'ErrorMessage',
      429: 'ErrorMessage',
      503: 'ErrorMessage',
    },
    detail: {
      tags: ['Guardrail models'],
      summary: 'Create guardrail model',
      description:
        'Create a guardrail model from its config and start its first training run from a labelled JSONL file; a rule can use the model once a training run completes',
      operationId: 'createGuardrailModel',
    },
  })
  .get('/v1/private/guardrails/models/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getGuardrailModelByIdParams,
    response: {
      200: 'GuardrailModel',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      503: 'ErrorMessage',
    },
    detail: {
      tags: ['Guardrail models'],
      summary: 'Get guardrail model by id',
      description: 'Get a guardrail model with its serving run and its latest run',
      operationId: 'getGuardrailModelById',
    },
  })
  .delete('/v1/private/guardrails/models/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteGuardrailModelParams,
    response: { 204: t.Void(), 403: 'ErrorMessage', 409: 'ErrorMessage', 503: 'ErrorMessage' },
    detail: {
      tags: ['Guardrail models'],
      summary: 'Delete guardrail model',
      description: 'Delete a guardrail model and its runs',
      operationId: 'deleteGuardrailModel',
    },
  })
  .patch('/v1/private/guardrails/models/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateGuardrailModelParams,
    body: 'GuardrailModelUpdate',
    response: {
      204: t.Void(),
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
      503: 'ErrorMessage',
    },
    detail: {
      tags: ['Guardrail models'],
      summary: 'Update guardrail model',
      description:
        "Update a guardrail model's description, its config or both; what is absent stays as it is, a blank description removes it, and the name never changes. A new config applies from the next check, with no retrain",
      operationId: 'updateGuardrailModel',
    },
  })
  .get('/v1/private/guardrails/models/:id/runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.findGuardrailTrainingRunsParams,
    query: V1Model.findGuardrailTrainingRunsQuery,
    response: {
      200: 'GuardrailTrainingRunPage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      503: 'ErrorMessage',
    },
    detail: {
      tags: ['Guardrail models'],
      summary: 'Find guardrail model training runs',
      description: "Find a guardrail model's training runs, newest first",
      operationId: 'findGuardrailTrainingRuns',
    },
  })
  .post('/v1/private/guardrails/models/:id/runs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.retrainGuardrailModelParams,
    body: V1Model.retrainGuardrailModelBody,
    response: {
      201: t.Void(),
      400: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      429: 'ErrorMessage',
      503: 'ErrorMessage',
    },
    detail: {
      tags: ['Guardrail models'],
      summary: 'Retrain guardrail model',
      description:
        'Start a new training of the model from a labelled JSONL file; the serving run keeps serving until the new one completes',
      operationId: 'retrainGuardrailModel',
    },
  })
  .get('/v1/private/guardrails/models/:id/runs/:runId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getGuardrailTrainingRunByIdParams,
    response: {
      200: 'GuardrailTrainingRun',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      503: 'ErrorMessage',
    },
    detail: {
      tags: ['Guardrail models'],
      summary: 'Get guardrail model training run by id',
      description: 'Get one training run of a guardrail model',
      operationId: 'getGuardrailTrainingRunById',
    },
  })
  .get('/v1/private/guardrails/policies', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findGuardrailPoliciesQuery,
    response: {
      200: 'GuardrailPolicyPagePublic',
      400: 'ErrorMessagePublic',
      403: 'ErrorMessagePublic',
      503: 'ErrorMessagePublic',
    },
    detail: {
      tags: ['Guardrail policies'],
      summary: 'Find guardrail policies',
      description: 'Find guardrail policies in a workspace',
      operationId: 'findGuardrailPolicies',
    },
  })
  .post('/v1/private/guardrails/policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GuardrailPolicyWrite',
    response: {
      201: t.Void(),
      400: 'ErrorMessage',
      403: 'ErrorMessage',
      409: 'ErrorMessage',
      422: 'ErrorMessage',
      429: 'ErrorMessage',
      503: 'ErrorMessage',
    },
    detail: {
      tags: ['Guardrail policies'],
      summary: 'Create guardrail policy',
      description: 'Create a guardrail policy with its rules in a workspace',
      operationId: 'createGuardrailPolicy',
    },
  })
  .get('/v1/private/guardrails/policies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getGuardrailPolicyByIdParams,
    response: {
      200: 'GuardrailPolicyPublic',
      403: 'ErrorMessagePublic',
      404: 'ErrorMessagePublic',
      503: 'ErrorMessagePublic',
    },
    detail: {
      tags: ['Guardrail policies'],
      summary: 'Get guardrail policy by id',
      description: 'Get guardrail policy by id',
      operationId: 'getGuardrailPolicyById',
    },
  })
  .put('/v1/private/guardrails/policies/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateGuardrailPolicyParams,
    body: 'GuardrailPolicyWrite',
    response: {
      204: t.Void(),
      400: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      422: 'ErrorMessage',
      429: 'ErrorMessage',
      503: 'ErrorMessage',
    },
    detail: {
      tags: ['Guardrail policies'],
      summary: 'Update guardrail policy',
      description:
        'Replace a guardrail policy, rules included: a rule left out of the request is removed',
      operationId: 'updateGuardrailPolicy',
    },
  })
  .delete('/v1/private/guardrails/policies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteGuardrailPolicyParams,
    response: { 204: t.Void(), 403: 'ErrorMessage', 503: 'ErrorMessage' },
    detail: {
      tags: ['Guardrail policies'],
      summary: 'Delete guardrail policy',
      description: 'Delete a guardrail policy and its rules',
      operationId: 'deleteGuardrailPolicy',
    },
  })
  .post('/v1/private/guardrails', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GuardrailBatchWrite',
    response: { 204: t.Void() },
    detail: {
      tags: ['Guardrails'],
      summary: 'Create guardrails for traces in a batch',
      description: 'Batch guardrails for traces',
      operationId: 'createGuardrails',
    },
  })
  .post('/v1/private/guardrails/validations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GuardrailsValidationRequest',
    response: {
      200: 'GuardrailsValidationResponse',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      422: 'ErrorMessage',
      429: 'ErrorMessage',
      503: 'ErrorMessage',
    },
    detail: {
      tags: ['Guardrails'],
      summary: 'Run guardrail checks on a text',
      description:
        'Runs the requested checks on the text through the Opik inference decision service and returns a verdict per check. Writes nothing: the SDK reports the results to the guardrails batch endpoint, as before.',
      operationId: 'validateGuardrails',
    },
  })
  .get('/v1/private/insights-views', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findInsightsViewsQuery,
    response: { 200: 'DashboardPagePublic' },
    detail: {
      tags: ['Insights Views'],
      summary: 'Find insights views',
      description: 'Find insights views in a workspace',
      operationId: 'findInsightsViews',
    },
  })
  .post('/v1/private/insights-views', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DashboardWrite',
    response: { 201: 'DashboardPublic' },
    detail: {
      tags: ['Insights Views'],
      summary: 'Create insights view',
      description: 'Create a new insights view in a workspace',
      operationId: 'createInsightsView',
    },
  })
  .get('/v1/private/insights-views/:insightsViewId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getInsightsViewByIdParams,
    response: { 200: 'DashboardPublic', 404: t.Void() },
    detail: {
      tags: ['Insights Views'],
      summary: 'Get insights view by id',
      description: 'Get insights view by id',
      operationId: 'getInsightsViewById',
    },
  })
  .delete('/v1/private/insights-views/:insightsViewId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteInsightsViewParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Insights Views'],
      summary: 'Delete insights view',
      description: 'Delete insights view by id',
      operationId: 'deleteInsightsView',
    },
  })
  .patch('/v1/private/insights-views/:insightsViewId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateInsightsViewParams,
    body: 'DashboardUpdatePublic',
    response: { 200: 'DashboardPublic', 404: t.Void() },
    detail: {
      tags: ['Insights Views'],
      summary: 'Update insights view',
      description:
        'Update insights view by id. Partial updates are supported - only provided fields will be updated.',
      operationId: 'updateInsightsView',
    },
  })
  .post('/v1/private/insights-views/delete-batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDelete',
    response: { 204: t.Void() },
    detail: {
      tags: ['Insights Views'],
      summary: 'Delete insights views',
      description: 'Delete insights views batch',
      operationId: 'deleteInsightsViewsBatch',
    },
  })
  .post(
    '/v1/private/insights-views/:insightsViewId/widgets/:widgetId/query',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.runInsightsViewWidgetQueryParams,
      body: 'DashboardWidgetQueryRequest',
      response: {
        200: 'AnalyticsQueryResponse',
        400: 'ErrorMessage',
        404: t.Void(),
        422: 'ErrorMessage',
        429: 'ErrorMessage',
        501: t.Void(),
      },
      detail: {
        tags: ['Insights Views'],
        summary: 'Run a saved widget query',
        description:
          'Runs the query saved on an Ollie chart widget of this insights view, or the query of the given input of the view version a view widget pins, over the given date range and returns its rows. The query is read from the saved widget; the request carries no SQL. Returns 501 when Ollie or Custom Charts is not enabled for the workspace.',
        operationId: 'runInsightsViewWidgetQuery',
      },
    },
  )
  .get('/v1/private/llm/models', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getLlmModelsResponse200 },
    detail: {
      tags: ['LLM Models'],
      summary: 'Get LLM models',
      description: 'Get the list of supported LLM models grouped by provider',
      operationId: 'getLlmModels',
    },
  })
  .get('/v1/private/llm/models/profiles', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getLlmModelProfilesResponse200 },
    detail: {
      tags: ['LLM Models'],
      summary: 'Get LLM model profiles',
      description: "Get the params each provider's unlisted models take, keyed by provider",
      operationId: 'getLlmModelProfiles',
    },
  })
  .post('/v1/private/llm-provider-key/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDelete',
    response: { 204: t.Void() },
    detail: {
      tags: ['LlmProviderKey'],
      summary: "Delete LLM Provider's ApiKeys",
      description: "Delete LLM Provider's ApiKeys batch",
      operationId: 'deleteLlmProviderApiKeysBatch',
    },
  })
  .get('/v1/private/llm-provider-key', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ProviderApiKeyPagePublic' },
    detail: {
      tags: ['LlmProviderKey'],
      summary: "Find LLM Provider's ApiKeys",
      description: "Find LLM Provider's ApiKeys",
      operationId: 'findLlmProviderKeys',
    },
  })
  .post('/v1/private/llm-provider-key', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProviderApiKeyWrite',
    response: { 201: t.Void(), 401: 'ErrorMessage', 403: 'ErrorMessage' },
    detail: {
      tags: ['LlmProviderKey'],
      summary: "Store LLM Provider's ApiKey",
      description: "Store LLM Provider's ApiKey",
      operationId: 'storeLlmProviderApiKey',
    },
  })
  .get('/v1/private/llm-provider-key/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getLlmProviderApiKeyByIdParams,
    response: { 200: 'ProviderApiKeyPublic', 404: 'ErrorMessagePublic' },
    detail: {
      tags: ['LlmProviderKey'],
      summary: "Get LLM Provider's ApiKey by id",
      description: "Get LLM Provider's ApiKey by id",
      operationId: 'getLlmProviderApiKeyById',
    },
  })
  .patch('/v1/private/llm-provider-key/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateLlmProviderApiKeyParams,
    body: 'ProviderApiKeyUpdate',
    response: { 204: t.Void(), 401: 'ErrorMessage', 403: 'ErrorMessage', 404: 'ErrorMessage' },
    detail: {
      tags: ['LlmProviderKey'],
      summary: "Update LLM Provider's ApiKey",
      description:
        "Update LLM Provider's ApiKey. api_key and auth_config are mutually exclusive: setting a valid auth_config on a provider that holds a static api_key clears the stored key; send auth_config as an empty object to clear the recipe and switch back to a static key",
      operationId: 'updateLlmProviderApiKey',
    },
  })
  .get('/v1/private/llm-provider-key/openrouter/region', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OpenRouterRegionResponse' },
    detail: {
      tags: ['LlmProviderKey'],
      summary: "Get the workspace's OpenRouter region",
      description:
        "Get the OpenRouter region the workspace's OpenRouter requests go to, from its OpenRouter provider's base_url or the server's default OpenRouter URL",
      operationId: 'getOpenRouterRegion',
    },
  })
  .post('/v1/private/llm-provider-key/auth-config/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProviderAuthCheck',
    response: {
      200: 'Result',
      400: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
    },
    detail: {
      tags: ['LlmProviderKey'],
      summary: "Test a provider's dynamic token auth",
      description:
        'Runs the token fetch once, backend-side, and reports the token lifetime. The token itself is never returned. Send provider_id to test the stored config, auth_config to test submitted values, or both to resolve secret sentinels against the stored config.',
      operationId: 'testLlmProviderAuthConfig',
    },
  })
  .get('/v1/private/local-runners/jobs/:jobId/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getJobLogsParams,
    query: V1Model.getJobLogsQuery,
    response: { 200: V1Model.getJobLogsResponse200, 404: 'ErrorMessage' },
    detail: {
      tags: ['Runners'],
      summary: 'Get local runner job logs',
      description: 'Get log entries for a local runner job',
      operationId: 'getJobLogs',
    },
  })
  .post('/v1/private/local-runners/jobs/:jobId/logs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appendJobLogsParams,
    body: V1Model.appendJobLogsBody,
    response: { 204: t.Void(), 400: 'ErrorMessage', 404: 'ErrorMessage' },
    detail: {
      tags: ['Runners'],
      summary: 'Append local runner job logs',
      description: 'Append log entries for a running local runner job',
      operationId: 'appendJobLogs',
    },
  })
  .post('/v1/private/local-runners/jobs/:jobId/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancelJobParams,
    response: { 204: t.Void(), 404: 'ErrorMessage' },
    detail: {
      tags: ['Runners'],
      summary: 'Cancel local runner job',
      description: 'Cancel a pending or running local runner job',
      operationId: 'cancelJob',
    },
  })
  .post('/v1/private/local-runners/:runnerId/bridge/commands', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createBridgeCommandParams,
    body: 'BridgeCommandSubmitRequest',
    response: {
      201: 'BridgeCommandSubmitResponse',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      429: 'ErrorMessage',
    },
    detail: {
      tags: ['Runners'],
      summary: 'Submit bridge command',
      description: 'Submit a bridge command for execution by the local daemon',
      operationId: 'createBridgeCommand',
    },
  })
  .post('/v1/private/local-runners/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateLocalRunnerJobRequest',
    response: { 201: t.Void(), 404: 'ErrorMessage', 409: 'ErrorMessage' },
    detail: {
      tags: ['Runners'],
      summary: 'Create local runner job',
      description: 'Create a local runner job and enqueue it for execution',
      operationId: 'createJob',
    },
  })
  .get('/v1/private/local-runners/:runnerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRunnerParams,
    response: { 200: 'LocalRunner', 404: 'ErrorMessage' },
    detail: {
      tags: ['Runners'],
      summary: 'Get local runner',
      description: 'Get a single local runner with its registered agents',
      operationId: 'getRunner',
    },
  })
  .delete('/v1/private/local-runners/:runnerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.disconnectRunnerParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Runners'],
      summary: 'Disconnect local runner',
      description:
        'Disconnect a local runner, terminating its connection and failing any pending jobs',
      operationId: 'disconnectRunner',
    },
  })
  .get(
    '/v1/private/local-runners/:runnerId/bridge/commands/:commandId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getBridgeCommandParams,
      query: V1Model.getBridgeCommandQuery,
      response: { 200: 'BridgeCommand', 404: 'ErrorMessage' },
      detail: {
        tags: ['Runners'],
        summary: 'Get bridge command',
        description: 'Get bridge command status, optionally long-polling for completion',
        operationId: 'getBridgeCommand',
      },
    },
  )
  .get('/v1/private/local-runners/jobs/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getJobParams,
    response: { 200: 'LocalRunnerJob', 404: 'ErrorMessage' },
    detail: {
      tags: ['Runners'],
      summary: 'Get local runner job',
      description: "Get a single local runner job's status and results",
      operationId: 'getJob',
    },
  })
  .post('/v1/private/local-runners/:runnerId/heartbeats', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.heartbeatParams,
    body: 'LocalRunnerHeartbeatRequest',
    response: { 200: 'LocalRunnerHeartbeatResponse', 404: 'ErrorMessage', 410: 'ErrorMessage' },
    detail: {
      tags: ['Runners'],
      summary: 'Local runner heartbeat',
      description: 'Refresh local runner heartbeat',
      operationId: 'heartbeat',
    },
  })
  .get('/v1/private/local-runners/:runnerId/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listJobsParams,
    query: V1Model.listJobsQuery,
    response: { 200: 'LocalRunnerJobPage', 404: 'ErrorMessage' },
    detail: {
      tags: ['Runners'],
      summary: 'List local runner jobs',
      description: 'List jobs for a local runner',
      operationId: 'listJobs',
    },
  })
  .get('/v1/private/local-runners', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listRunnersQuery,
    response: { 200: 'LocalRunnerPage', 404: 'ErrorMessage' },
    detail: {
      tags: ['Runners'],
      summary: 'List local runners',
      description: 'List local runners owned by the current user in the workspace',
      operationId: 'listRunners',
    },
  })
  .post('/v1/private/local-runners/:runnerId/bridge/commands/next', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.nextBridgeCommandsParams,
    body: 'BridgeCommandNextRequest',
    response: { 200: 'BridgeCommandBatchResponse', 404: 'ErrorMessage' },
    detail: {
      tags: ['Runners'],
      summary: 'Poll next bridge commands',
      description: 'Long-poll for pending bridge commands (batch)',
      operationId: 'nextBridgeCommands',
    },
  })
  .post('/v1/private/local-runners/:runnerId/jobs/next', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.nextJobParams,
    response: { 200: V1Model.nextJobResponse200, 404: 'ErrorMessage' },
    detail: {
      tags: ['Runners'],
      summary: 'Next local runner job',
      description: 'Long-poll for the next pending local runner job',
      operationId: 'nextJob',
    },
  })
  .patch('/v1/private/local-runners/:runnerId/checklist', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchChecklistParams,
    body: V1Model.patchChecklistBody,
    response: { 204: t.Void(), 404: 'ErrorMessage' },
    detail: {
      tags: ['Runners'],
      summary: 'Patch runner checklist',
      description: "Partial update of the runner's checklist (deep merge)",
      operationId: 'patchChecklist',
    },
  })
  .put('/v1/private/local-runners/:runnerId/agents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.registerAgentsParams,
    body: V1Model.registerAgentsBody,
    response: { 204: t.Void(), 400: 'ErrorMessage', 404: 'ErrorMessage' },
    detail: {
      tags: ['Runners'],
      summary: 'Register local runner agents',
      description: "Register or update the local runner's agent list",
      operationId: 'registerAgents',
    },
  })
  .post(
    '/v1/private/local-runners/:runnerId/bridge/commands/:commandId/results',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.reportBridgeResultParams,
      body: 'BridgeCommandResultRequest',
      response: { 204: t.Void(), 404: 'ErrorMessage', 409: 'ErrorMessage' },
      detail: {
        tags: ['Runners'],
        summary: 'Report bridge command result',
        description: 'Report bridge command completion or failure',
        operationId: 'reportBridgeResult',
      },
    },
  )
  .post('/v1/private/local-runners/jobs/:jobId/results', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.reportJobResultParams,
    body: 'LocalRunnerJobResultRequest',
    response: { 204: t.Void(), 400: 'ErrorMessage', 404: 'ErrorMessage' },
    detail: {
      tags: ['Runners'],
      summary: 'Report local runner job result',
      description: 'Report local runner job completion or failure',
      operationId: 'reportJobResult',
    },
  })
  .post('/v1/private/manual-evaluation/spans', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ManualEvaluationRequest',
    response: { 202: 'ManualEvaluationResponse', 400: 'ErrorMessage', 404: 'ErrorMessage' },
    detail: {
      tags: ['Manual Evaluation'],
      summary: 'Manually evaluate spans',
      description:
        'Manually trigger evaluation rules on selected spans. Bypasses sampling and enqueues all specified spans for evaluation.',
      operationId: 'evaluateSpans',
    },
  })
  .post('/v1/private/manual-evaluation/threads', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ManualEvaluationRequest',
    response: { 202: 'ManualEvaluationResponse', 400: 'ErrorMessage', 404: 'ErrorMessage' },
    detail: {
      tags: ['Manual Evaluation'],
      summary: 'Manually evaluate threads',
      description:
        'Manually trigger evaluation rules on selected threads. Bypasses sampling and enqueues all specified threads for evaluation.',
      operationId: 'evaluateThreads',
    },
  })
  .post('/v1/private/manual-evaluation/traces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ManualEvaluationRequest',
    response: { 202: 'ManualEvaluationResponse', 400: 'ErrorMessage', 404: 'ErrorMessage' },
    detail: {
      tags: ['Manual Evaluation'],
      summary: 'Manually evaluate traces',
      description:
        'Manually trigger evaluation rules on selected traces. Bypasses sampling and enqueues all specified traces for evaluation.',
      operationId: 'evaluateTraces',
    },
  })
  .post('/v1/private/ollama/models', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OllamaInstanceBaseUrlRequest',
    response: {
      200: V1Model.listModelsResponse200,
      422: 'ErrorMessage',
      500: t.Void(),
      503: 'ErrorMessage',
    },
    detail: {
      tags: ['Ollama'],
      summary: 'List available Ollama models',
      description:
        'Fetches the list of models available from the Ollama instance. URL may be provided with or without /v1 suffix (e.g., http://localhost:11434 or http://localhost:11434/v1). The /v1 suffix will be automatically removed for model discovery. For actual LLM inference, use the URL with /v1 suffix for OpenAI-compatible endpoints.',
      operationId: 'listModels',
    },
  })
  .post('/v1/private/ollama/test-connection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OllamaInstanceBaseUrlRequest',
    response: {
      200: 'OllamaConnectionTestResponse',
      422: 'ErrorMessage',
      502: 'OllamaConnectionTestResponse',
      503: 'ErrorMessage',
    },
    detail: {
      tags: ['Ollama'],
      summary: 'Test connection to Ollama instance',
      description:
        'Validates that the provided Ollama URL is reachable. URL may be provided with or without /v1 suffix (e.g., http://localhost:11434 or http://localhost:11434/v1). The /v1 suffix will be automatically removed for connection testing. For inference, use the URL with /v1 suffix.',
      operationId: 'testConnection',
    },
  })
  .get('/v1/private/ollie/state', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Ollie State'],
      summary: 'Download ollie state',
      description: 'Download stored ollie state file',
      operationId: 'downloadOllieState',
    },
  })
  .put('/v1/private/ollie/state', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.replaceOllieStateHeaders,
    response: { 204: t.Void(), 400: 'ErrorMessage', 401: 'ErrorMessage', 429: 'ErrorMessage' },
    detail: {
      tags: ['Ollie State'],
      summary: 'Replace ollie state',
      description: 'Upload gzip-compressed SQLite DB file, replacing any existing state',
      operationId: 'replaceOllieState',
    },
  })
  .delete('/v1/private/ollie/state', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: 'ErrorMessage' },
    detail: {
      tags: ['Ollie State'],
      summary: 'Delete ollie state',
      description: 'Clear stored ollie state',
      operationId: 'deleteOllieState',
    },
  })
  .post('/v1/private/otel/v1/traces', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: { tags: ['OpenTelemetry Ingestion'], operationId: 'receiveProtobufTraces' },
  })
  .get('/v1/private/optimizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findOptimizationsQuery,
    response: { 200: 'OptimizationPagePublic', 400: 'ErrorMessagePublic' },
    detail: {
      tags: ['Optimizations'],
      summary: 'Find optimizations',
      description: 'Find optimizations',
      operationId: 'findOptimizations',
    },
  })
  .put('/v1/private/optimizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OptimizationWrite',
    response: { 201: t.Void() },
    detail: {
      tags: ['Optimizations'],
      summary: 'Upsert optimization',
      description: 'Upsert optimization',
      operationId: 'upsertOptimization',
    },
  })
  .post('/v1/private/optimizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OptimizationWrite',
    response: { 201: t.Void() },
    detail: {
      tags: ['Optimizations'],
      summary: 'Create optimization',
      description: 'Create optimization',
      operationId: 'createOptimization',
    },
  })
  .post('/v1/private/optimizations/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteIdsHolder',
    response: { 204: t.Void() },
    detail: {
      tags: ['Optimizations'],
      summary: 'Delete optimizations by id',
      description: 'Delete optimizations by id',
      operationId: 'deleteOptimizationsById',
    },
  })
  .get('/v1/private/optimizations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOptimizationByIdParams,
    response: { 200: 'OptimizationPublic', 404: 'ErrorMessagePublic' },
    detail: {
      tags: ['Optimizations'],
      summary: 'Get optimization by id',
      description: 'Get optimization by id',
      operationId: 'getOptimizationById',
    },
  })
  .put('/v1/private/optimizations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateOptimizationsByIdParams,
    body: 'OptimizationUpdate',
    response: { 204: t.Void() },
    detail: {
      tags: ['Optimizations'],
      summary: 'Update optimization by id',
      description: 'Update optimization by id',
      operationId: 'updateOptimizationsById',
    },
  })
  .get('/v1/private/optimizations/studio/:id/logs', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getStudioOptimizationLogsParams,
    response: { 200: 'OptimizationStudioLog', 404: 'ErrorMessage' },
    detail: {
      tags: ['Optimizations'],
      summary: 'Get Studio optimization logs',
      description: 'Get presigned S3 URL for downloading optimization logs',
      operationId: 'getStudioOptimizationLogs',
    },
  })
  .post('/v1/private/pairing/sessions/:sessionId/activate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.activatePairingSessionParams,
    body: 'ActivateRequest',
    response: {
      201: t.Void(),
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      422: 'ErrorMessage',
      429: 'ErrorMessage',
    },
    detail: {
      tags: ['Pairing'],
      summary: 'Activate a pairing session',
      description: 'Verify the activation HMAC and flip the runner row to CONNECTED',
      operationId: 'activatePairingSession',
    },
  })
  .post('/v1/private/pairing/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSessionRequest',
    response: {
      201: 'CreateSessionResponse',
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
      429: 'ErrorMessage',
    },
    detail: {
      tags: ['Pairing'],
      summary: 'Create a pairing session',
      description:
        'Register a short-lived pairing session that a local daemon will later activate via HMAC',
      operationId: 'createPairingSession',
    },
  })
  .get('/v1/private/projects/:projectId/alerts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.findAlertsByProjectParams,
    query: V1Model.findAlertsByProjectQuery,
    response: { 200: 'AlertPagePublic', 400: 'ErrorMessagePublic' },
    detail: {
      tags: ['Projects'],
      summary: 'Find alerts by project',
      description: 'Find alerts scoped to a project',
      operationId: 'findAlertsByProject',
    },
  })
  .get('/v1/private/projects/:projectId/dashboards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.findDashboardsByProjectParams,
    query: V1Model.findDashboardsByProjectQuery,
    response: { 200: 'DashboardPagePublic' },
    detail: {
      tags: ['Projects'],
      summary: 'Find dashboards by project',
      description: 'Find dashboards scoped to a project',
      operationId: 'findDashboardsByProject',
    },
  })
  .get('/v1/private/projects/:projectId/datasets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.findDatasetsByProjectParams,
    query: V1Model.findDatasetsByProjectQuery,
    response: { 200: 'DatasetPagePublic' },
    detail: {
      tags: ['Projects'],
      summary: 'Find datasets by project',
      description: 'Find datasets scoped to a project',
      operationId: 'findDatasetsByProject',
    },
  })
  .get('/v1/private/projects/:projectId/experiments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.findExperimentsByProjectParams,
    query: V1Model.findExperimentsByProjectQuery,
    response: { 200: 'ExperimentPagePublic', 400: 'ErrorMessagePublic' },
    detail: {
      tags: ['Projects'],
      summary: 'Find experiments by project',
      description: 'Find experiments scoped to a project',
      operationId: 'findExperimentsByProject',
    },
  })
  .get('/v1/private/projects/:projectId/optimizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.findOptimizationsByProjectParams,
    query: V1Model.findOptimizationsByProjectQuery,
    response: { 200: 'OptimizationPagePublic', 400: 'ErrorMessagePublic' },
    detail: {
      tags: ['Projects'],
      summary: 'Find optimizations by project',
      description: 'Find optimizations scoped to a project',
      operationId: 'findOptimizationsByProject',
    },
  })
  .get('/v1/private/projects/:projectId/prompts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPromptsByProjectParams,
    query: V1Model.getPromptsByProjectQuery,
    response: { 200: 'PromptPagePublic' },
    detail: {
      tags: ['Projects'],
      summary: 'Get prompts by project',
      description: 'Get prompts scoped to a project',
      operationId: 'getPromptsByProject',
    },
  })
  .get('/v1/private/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findProjectsQuery,
    response: { 200: 'ProjectPagePublic' },
    detail: {
      tags: ['Projects'],
      summary: 'Find projects',
      description: 'Find projects',
      operationId: 'findProjects',
    },
  })
  .post('/v1/private/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProjectWrite',
    response: { 201: t.Void(), 400: 'ErrorMessage', 422: 'ErrorMessage' },
    detail: {
      tags: ['Projects'],
      summary: 'Create project',
      description: 'Create project',
      operationId: 'createProject',
    },
  })
  .get('/v1/private/projects/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectByIdParams,
    response: { 200: 'ProjectPublic' },
    detail: {
      tags: ['Projects'],
      summary: 'Get project by id',
      description: 'Get project by id',
      operationId: 'getProjectById',
    },
  })
  .delete('/v1/private/projects/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteProjectByIdParams,
    response: { 204: t.Void(), 409: 'ErrorMessage' },
    detail: {
      tags: ['Projects'],
      summary: 'Delete project by id',
      description: 'Delete project by id',
      operationId: 'deleteProjectById',
    },
  })
  .patch('/v1/private/projects/:projectId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateProjectParams,
    body: 'ProjectUpdate',
    response: { 204: t.Void(), 400: 'ErrorMessage', 422: 'ErrorMessage' },
    detail: {
      tags: ['Projects'],
      summary: 'Update project by id',
      description: 'Update project by id',
      operationId: 'updateProject',
    },
  })
  .post('/v1/private/projects/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDelete',
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Delete projects',
      description: 'Delete projects batch',
      operationId: 'deleteProjectsBatch',
    },
  })
  .get('/v1/private/projects/feedback-scores/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findFeedbackScoreNamesByProjectIdsQuery,
    response: { 200: 'FeedbackScoreNames' },
    detail: {
      tags: ['Projects'],
      summary: 'Find Feedback Score names By Project Ids',
      description: 'Find Feedback Score names By Project Ids',
      operationId: 'findFeedbackScoreNamesByProjectIds',
    },
  })
  .get('/v1/private/projects/:projectId/token-usage/names', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.findTokenUsageNamesParams,
    response: { 200: 'TokenUsageNames' },
    detail: {
      tags: ['Projects'],
      summary: 'Find Token Usage names',
      description: 'Find Token Usage names',
      operationId: 'findTokenUsageNames',
    },
  })
  .post('/v1/private/projects/:projectId/kpi-cards', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectKpiCardsParams,
    body: 'KpiCardRequest',
    response: { 200: 'KpiCardResponse', 400: 'ErrorMessage' },
    detail: {
      tags: ['Projects'],
      summary: 'Get Project KPI Cards',
      description: 'Gets KPI card metrics for a project',
      operationId: 'getProjectKpiCards',
    },
  })
  .post('/v1/private/projects/:projectId/metrics', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectMetricsParams,
    body: 'ProjectMetricRequestPublic',
    response: {
      200: 'ProjectMetricResponsePublic',
      400: 'ErrorMessagePublic',
      404: 'ErrorMessagePublic',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get Project Metrics',
      description: 'Gets specified metrics for a project',
      operationId: 'getProjectMetrics',
    },
  })
  .get('/v1/private/projects/stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getProjectStatsQuery,
    response: { 200: 'ProjectStatsSummary' },
    detail: {
      tags: ['Projects'],
      summary: 'Get Project Stats',
      description: 'Get Project Stats',
      operationId: 'getProjectStats',
    },
  })
  .post('/v1/private/projects/retrieve', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProjectRetrieveDetailed',
    response: {
      200: 'ProjectDetailed',
      400: 'ErrorMessageDetailed',
      404: 'ErrorMessageDetailed',
      422: 'ErrorMessageDetailed',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Retrieve project',
      description: 'Retrieve project',
      operationId: 'retrieveProject',
    },
  })
  .get('/v1/private/prompts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getPromptsQuery,
    response: { 200: 'PromptPagePublic' },
    detail: {
      tags: ['Prompts'],
      summary: 'Get prompts',
      description: 'Get prompts',
      operationId: 'getPrompts',
    },
  })
  .post('/v1/private/prompts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PromptWrite',
    response: { 201: t.Void(), 400: 'ErrorMessage', 409: 'ErrorMessage', 422: 'ErrorMessage' },
    detail: {
      tags: ['Prompts'],
      summary: 'Create prompt',
      description: 'Create prompt',
      operationId: 'createPrompt',
    },
  })
  .post('/v1/private/prompts/versions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePromptVersionDetail',
    response: {
      200: 'PromptVersionDetail',
      400: 'ErrorMessageDetail',
      409: 'ErrorMessageDetail',
      422: 'ErrorMessageDetail',
    },
    detail: {
      tags: ['Prompts'],
      summary: 'Create prompt version',
      description: 'Create prompt version',
      operationId: 'createPromptVersion',
    },
  })
  .patch('/v1/private/prompts/versions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PromptVersionBatchUpdate',
    response: { 204: t.Void(), 400: 'ErrorMessage' },
    detail: {
      tags: ['Prompts'],
      summary: 'Update prompt versions',
      description:
        'Update one or more prompt versions.\n\nNote: Prompt versions are immutable by design.\nOnly organizational properties, such as tags etc., can be updated.\nCore properties like template and metadata cannot be modified after creation.\n\nPATCH semantics:\n- non-empty values update the field\n- null values preserve existing field values (no change)\n- empty values explicitly clear the field\n',
      operationId: 'updatePromptVersions',
    },
  })
  .get('/v1/private/prompts/:promptId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPromptByIdParams,
    query: V1Model.getPromptByIdQuery,
    response: { 200: 'PromptDetail', 400: 'ErrorMessageDetail', 404: 'ErrorMessageDetail' },
    detail: {
      tags: ['Prompts'],
      summary: 'Get prompt by id',
      description:
        'Get prompt by id; when mask_id or environment is provided, requestedVersion is populated with the resolved version. mask_id and environment are mutually exclusive.',
      operationId: 'getPromptById',
    },
  })
  .put('/v1/private/prompts/:promptId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updatePromptParams,
    body: 'PromptUpdatable',
    response: {
      204: t.Void(),
      400: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      422: 'ErrorMessage',
    },
    detail: {
      tags: ['Prompts'],
      summary: 'Update prompt',
      description: 'Update prompt',
      operationId: 'updatePrompt',
    },
  })
  .delete('/v1/private/prompts/:promptId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deletePromptParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Prompts'],
      summary: 'Delete prompt',
      description: 'Delete prompt',
      operationId: 'deletePrompt',
    },
  })
  .post('/v1/private/prompts/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDelete',
    response: { 204: t.Void() },
    detail: {
      tags: ['Prompts'],
      summary: 'Delete prompts',
      description: 'Delete prompts batch',
      operationId: 'deletePromptsBatch',
    },
  })
  .get('/v1/private/prompts/by-commit/:commit', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPromptByCommitParams,
    response: {
      200: 'PromptDetail',
      400: 'ErrorMessageDetail',
      404: 'ErrorMessageDetail',
      409: 'ErrorMessageDetail',
    },
    detail: {
      tags: ['Prompts'],
      summary: 'Get prompt by commit',
      description: 'Get prompt by commit',
      operationId: 'getPromptByCommit',
    },
  })
  .get('/v1/private/prompts/versions/:versionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPromptVersionByIdParams,
    response: { 200: 'PromptVersionDetail', 404: 'ErrorMessageDetail' },
    detail: {
      tags: ['Prompts'],
      summary: 'Get prompt version by id',
      description: 'Get prompt version by id',
      operationId: 'getPromptVersionById',
    },
  })
  .get('/v1/private/prompts/:promptId/versions/by-number/:versionNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPromptVersionByNumberParams,
    response: { 200: 'PromptVersionDetail', 400: 'ErrorMessageDetail', 404: 'ErrorMessageDetail' },
    detail: {
      tags: ['Prompts'],
      summary: 'Get prompt version by sequential number',
      description: 'Get a prompt version by its sequential v<N> number for the given prompt.',
      operationId: 'getPromptVersionByNumber',
    },
  })
  .get('/v1/private/prompts/:promptId/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPromptVersionsParams,
    query: V1Model.getPromptVersionsQuery,
    response: { 200: 'PromptVersionPagePublic' },
    detail: {
      tags: ['Prompts'],
      summary: 'Get prompt versions',
      description: 'Get prompt versions',
      operationId: 'getPromptVersions',
    },
  })
  .post('/v1/private/prompts/retrieve-by-commits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PromptVersionCommitsRequestPublic',
    response: { 200: V1Model.getPromptsByCommitsResponse200 },
    detail: {
      tags: ['Prompts'],
      summary: 'Get prompts by commits',
      description: 'Get prompts by prompt version commits',
      operationId: 'getPromptsByCommits',
    },
  })
  .post('/v1/private/prompts/:promptId/versions/:versionId/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.restorePromptVersionParams,
    response: { 200: 'PromptVersionDetail', 400: 'ErrorMessageDetail', 404: 'ErrorMessageDetail' },
    detail: {
      tags: ['Prompts'],
      summary: 'Restore prompt version',
      description:
        'Restore a prompt version by creating a new version with the content from the specified version',
      operationId: 'restorePromptVersion',
    },
  })
  .post('/v1/private/prompts/versions/retrieve', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PromptVersionRetrieveDetail',
    response: {
      200: 'PromptVersionDetail',
      400: 'ErrorMessageDetail',
      404: 'ErrorMessageDetail',
      422: 'ErrorMessageDetail',
    },
    detail: {
      tags: ['Prompts'],
      summary: 'Retrieve prompt version',
      description:
        'Retrieve prompt version. When project_name is supplied the lookup is scoped to that project: a prompt belonging to a different project is never matched, and an unknown project name returns 404. Legacy prompts with no project are still resolved as a deprecated fallback, signalled by the X-Opik-Deprecation response header.',
      operationId: 'retrievePromptVersion',
    },
  })
  .post('/v1/private/prompts/versions/retrieve-by-ids', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PromptVersionIdsRequestDetail',
    response: { 200: V1Model.retrievePromptVersionsByIdsResponse200, 400: 'ErrorMessageDetail' },
    detail: {
      tags: ['Prompts'],
      summary: 'Retrieve prompt versions by ids',
      description:
        'Retrieve a batch of prompt versions by their ids. Typically used by the UI to resolve mask overlays.',
      operationId: 'retrievePromptVersionsByIds',
    },
  })
  .patch('/v1/private/prompts/versions/:versionId/environments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.setPromptVersionEnvironmentParams,
    body: 'PromptVersionEnvironmentUpdate',
    response: { 204: t.Void(), 400: 'ErrorMessage', 404: 'ErrorMessage' },
    detail: {
      tags: ['Prompts'],
      summary: 'Set prompt version environment',
      description:
        'Set or clear the environment owned by a prompt version.\nSetting a non-null environment moves ownership atomically: any previous owner of that\nenvironment for the same prompt has its environment cleared in the same transaction.\nSetting null clears the environment from the version.\nThe environment must already exist in the workspace registry; unknown names return 404.\n',
      operationId: 'setPromptVersionEnvironment',
    },
  })
  .get('/v1/private/projects/:projectId/activities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRecentActivityParams,
    query: V1Model.getRecentActivityQuery,
    response: {
      200: 'RecentActivityPagePublic',
      400: 'ErrorMessagePublic',
      500: 'ErrorMessagePublic',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get recent activity for a project',
      description:
        'Returns the most recent activity items across all entity types for a project, sorted by date descending.',
      operationId: 'getRecentActivity',
    },
  })
  .get('/v1/private/report-failures', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findReportFailuresQuery,
    response: { 200: 'ReportFailurePage', 401: 'ErrorMessage' },
    detail: {
      tags: ['Report Failures'],
      summary: 'List failures for a project',
      description: 'Returns failures for the given project id and type, most recent first.',
      operationId: 'findReportFailures',
    },
  })
  .post('/v1/private/report-failures', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportFailure',
    response: { 201: t.Void(), 400: 'ErrorMessage', 401: 'ErrorMessage' },
    detail: {
      tags: ['Report Failures'],
      summary: 'Record a report/job failure',
      description:
        'Appends a failure row keyed by (project_id, type). Append-only — never overwrites earlier failures.',
      operationId: 'createReportFailure',
    },
  })
  .post('/v1/private/projects/:projectId/reports/:reportId/complete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.completeReportParams,
    body: 'ReportCompleteRequest',
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Complete report generation',
      description: 'Callback from Ollie to update report status and content after generation.',
      operationId: 'completeReport',
    },
  })
  .post('/v1/private/projects/:projectId/reports/generate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.generateReportParams,
    response: { 202: 'GenerateReportResponse', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Trigger report generation',
      description:
        'Creates a pending report and triggers asynchronous generation via the orchestrator.',
      operationId: 'generateReport',
    },
  })
  .get('/v1/private/projects/:projectId/reports/preferences', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getReportPreferenceParams,
    response: { 200: 'ReportPreference' },
    detail: {
      tags: ['Reports'],
      summary: 'Get report preferences',
      description: 'Returns report preferences for a project, or null if none have been set.',
      operationId: 'getReportPreference',
    },
  })
  .put('/v1/private/projects/:projectId/reports/preferences', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateReportPreferenceParams,
    body: 'ReportPreference',
    response: { 200: 'ReportPreference' },
    detail: {
      tags: ['Reports'],
      summary: 'Update report preferences',
      description: 'Enable or disable daily report generation for a project.',
      operationId: 'updateReportPreference',
    },
  })
  .get('/v1/private/projects/:projectId/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getReportsParams,
    query: V1Model.getReportsQuery,
    response: { 200: 'OllieReportPage' },
    detail: {
      tags: ['Reports'],
      summary: 'Get reports for a project',
      description: 'Returns a paginated list of reports, newest first.',
      operationId: 'getReports',
    },
  })
  .get('/v1/private/retention/rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findRetentionRulesQuery,
    response: { 200: 'RetentionRulePagePublic' },
    detail: {
      tags: ['Retention Rules'],
      summary: 'Find retention rules',
      description: "List retention rules for the caller's workspace. Defaults to active only.",
      operationId: 'findRetentionRules',
    },
  })
  .post('/v1/private/retention/rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RetentionRuleWrite',
    response: { 201: 'RetentionRulePublic' },
    detail: {
      tags: ['Retention Rules'],
      summary: 'Create retention rule',
      description:
        'Create a new retention rule. Auto-deactivates any existing active rule for the same scope.',
      operationId: 'createRetentionRule',
    },
  })
  .get('/v1/private/retention/rules/:ruleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRetentionRuleByIdParams,
    response: { 200: 'RetentionRulePublic', 404: t.Void() },
    detail: {
      tags: ['Retention Rules'],
      summary: 'Get retention rule by id',
      description: 'Get a specific retention rule by id',
      operationId: 'getRetentionRuleById',
    },
  })
  .delete('/v1/private/retention/rules/:ruleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deactivateRetentionRuleParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Retention Rules'],
      summary: 'Deactivate retention rule',
      description:
        'Soft-deactivate a retention rule (sets enabled=false). Rules are never hard-deleted for audit trail.',
      operationId: 'deactivateRetentionRule',
    },
  })
  .get('/v1/private/toggles', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServiceTogglesConfig' },
    detail: {
      tags: ['Service Toggles'],
      summary: 'Get Service Toggles',
      description: 'Get Service Toggles',
      operationId: 'getServiceToggles',
    },
  })
  .post('/v1/private/spans/:spanId/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addSpanCommentParams,
    body: 'Comment',
    response: { 201: t.Void() },
    detail: {
      tags: ['Spans'],
      summary: 'Add span comment',
      description: 'Add span comment',
      operationId: 'addSpanComment',
    },
  })
  .put('/v1/private/spans/:spanId/feedback-scores', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addSpanFeedbackScoreParams,
    body: 'FeedbackScore',
    response: { 204: t.Void() },
    detail: {
      tags: ['Spans'],
      summary: 'Add span feedback score',
      description: 'Add span feedback score',
      operationId: 'addSpanFeedbackScore',
    },
  })
  .post('/v1/private/spans/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SpanBatchWrite',
    response: { 204: t.Void() },
    detail: {
      tags: ['Spans'],
      summary: 'Create spans',
      description: 'Create spans',
      operationId: 'createSpans',
    },
  })
  .patch('/v1/private/spans/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SpanBatchUpdate',
    response: { 204: t.Void(), 400: 'ErrorMessage' },
    detail: {
      tags: ['Spans'],
      summary: 'Batch update spans',
      description: 'Update multiple spans',
      operationId: 'batchUpdateSpans',
    },
  })
  .get('/v1/private/spans', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getSpansByProjectQuery,
    response: { 200: 'SpanPagePublic' },
    detail: {
      tags: ['Spans'],
      summary: 'Get spans by project_name or project_id and optionally by trace_id and/or type',
      description: 'Get spans by project_name or project_id and optionally by trace_id and/or type',
      operationId: 'getSpansByProject',
    },
  })
  .post('/v1/private/spans', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SpanWrite',
    response: { 201: t.Void(), 409: 'ErrorMessage' },
    detail: {
      tags: ['Spans'],
      summary: 'Create span',
      description: 'Create span',
      operationId: 'createSpan',
    },
  })
  .get('/v1/private/spans/:spanId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSpanByIdParams,
    query: V1Model.getSpanByIdQuery,
    response: { 200: 'SpanPublic', 404: 'SpanPublic' },
    detail: {
      tags: ['Spans'],
      summary: 'Get span by id',
      description: 'Get span by id',
      operationId: 'getSpanById',
    },
  })
  .delete('/v1/private/spans/:spanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSpanByIdParams,
    response: { 204: t.Void(), 501: t.Void() },
    detail: {
      tags: ['Spans'],
      summary: 'Delete span by id',
      description: 'Delete span by id',
      operationId: 'deleteSpanById',
    },
  })
  .patch('/v1/private/spans/:spanId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateSpanParams,
    body: 'SpanUpdate',
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Spans'],
      summary: 'Update span by id',
      description: 'Update span by id',
      operationId: 'updateSpan',
    },
  })
  .post('/v1/private/spans/comments/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDelete',
    response: { 204: t.Void() },
    detail: {
      tags: ['Spans'],
      summary: 'Delete span comments',
      description: 'Delete span comments',
      operationId: 'deleteSpanComments',
    },
  })
  .post('/v1/private/spans/:spanId/feedback-scores/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSpanFeedbackScoreParams,
    body: 'DeleteFeedbackScore',
    response: { 204: t.Void() },
    detail: {
      tags: ['Spans'],
      summary: 'Delete span feedback score',
      description: 'Delete span feedback score',
      operationId: 'deleteSpanFeedbackScore',
    },
  })
  .get('/v1/private/spans/feedback-scores/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findFeedbackScoreNames_1Query,
    response: { 200: 'FeedbackScoreNamesPublic' },
    detail: {
      tags: ['Spans'],
      summary: 'Find Feedback Score names',
      description: 'Find Feedback Score names',
      operationId: 'findFeedbackScoreNames_1',
    },
  })
  .get('/v1/private/spans/:spanId/comments/:commentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSpanCommentParams,
    response: { 200: 'Comment', 404: 'ErrorMessage' },
    detail: {
      tags: ['Spans'],
      summary: 'Get span comment',
      description: 'Get span comment',
      operationId: 'getSpanComment',
    },
  })
  .get('/v1/private/spans/stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getSpanStatsQuery,
    response: { 200: 'ProjectStatsPublic' },
    detail: {
      tags: ['Spans'],
      summary: 'Get span stats',
      description: 'Get span stats',
      operationId: 'getSpanStats',
    },
  })
  .put('/v1/private/spans/feedback-scores', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FeedbackScoreBatch',
    response: { 204: t.Void() },
    detail: {
      tags: ['Spans'],
      summary: 'Batch feedback scoring for spans',
      description: 'Batch feedback scoring for spans',
      operationId: 'scoreBatchOfSpans',
    },
  })
  .post('/v1/private/spans/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SpanSearchStreamRequestPublic',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Spans'],
      summary: 'Search spans',
      description: 'Search spans',
      operationId: 'searchSpans',
    },
  })
  .get('/v1/private/spans/exists', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.spansExistQuery,
    response: { 200: 'ExistenceResponse' },
    detail: {
      tags: ['Spans'],
      summary: 'Check whether a project has spans',
      description:
        'Returns whether the project has at least one span matching the given scope. Cheap existence probe (LIMIT 1) used to drive empty-state decisions without scanning or aggregating the whole project.',
      operationId: 'spansExist',
    },
  })
  .patch('/v1/private/spans/comments/:commentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateSpanCommentParams,
    body: 'Comment',
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Spans'],
      summary: 'Update span comment by id',
      description: 'Update span comment by id',
      operationId: 'updateSpanComment',
    },
  })
  .get('/v1/private/topics', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getProjectTopicsQuery,
    response: {
      200: 'ProjectTopics',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: 'ErrorMessage',
      501: t.Void(),
      503: 'ErrorMessage',
    },
    detail: {
      tags: ['Topics'],
      summary: "Get a project's topics",
      description:
        "The project's topics over the window, the last topics.run.windowDays UTC days (default 30), today included: per topic its count, share, rank and a daily series, plus Other's daily series. Counts can be up to 5 minutes old. status is disabled when the workspace is not opted in to topics, collecting while the project has no topics yet, too_large when a ClickHouse read hit a rows, bytes or memory guard (a retry answers the same, so do not retry), and ready otherwise. Fields of other states are omitted.",
      operationId: 'getProjectTopics',
    },
  })
  .post('/v1/private/traces/threads/:threadModelId/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addThreadCommentParams,
    body: 'Comment',
    response: { 201: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Add thread comment',
      description: 'Add thread comment',
      operationId: 'addThreadComment',
    },
  })
  .post('/v1/private/traces/:traceId/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addTraceCommentParams,
    body: 'Comment',
    response: { 201: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Add trace comment',
      description: 'Add trace comment',
      operationId: 'addTraceComment',
    },
  })
  .put('/v1/private/traces/:traceId/feedback-scores', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addTraceFeedbackScoreParams,
    body: 'FeedbackScore',
    response: { 204: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Add trace feedback score',
      description: 'Add trace feedback score',
      operationId: 'addTraceFeedbackScore',
    },
  })
  .post('/v1/private/traces/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TraceBatchWrite',
    response: { 204: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Create traces',
      description: 'Create traces',
      operationId: 'createTraces',
    },
  })
  .patch('/v1/private/traces/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TraceBatchUpdate',
    response: { 204: t.Void(), 400: 'ErrorMessage' },
    detail: {
      tags: ['Traces'],
      summary: 'Batch update traces',
      description: 'Update multiple traces',
      operationId: 'batchUpdateTraces',
    },
  })
  .patch('/v1/private/traces/threads/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TraceThreadBatchUpdate',
    response: { 204: t.Void(), 400: 'ErrorMessage' },
    detail: {
      tags: ['Traces'],
      summary: 'Batch update threads',
      description: 'Update multiple threads',
      operationId: 'batchUpdateThreads',
    },
  })
  .put('/v1/private/traces/threads/close', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TraceThreadBatchIdentifier',
    response: { 204: t.Void(), 404: 'ErrorMessage' },
    detail: {
      tags: ['Traces'],
      summary: 'Close trace thread(s)',
      description:
        'Close one or multiple trace threads. Supports both single thread_id and multiple thread_ids for batch operations.',
      operationId: 'closeTraceThread',
    },
  })
  .get('/v1/private/traces', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getTracesByProjectQuery,
    response: { 200: 'TracePagePublic' },
    detail: {
      tags: ['Traces'],
      summary: 'Get traces by project_name or project_id',
      description: 'Get traces by project_name or project_id',
      operationId: 'getTracesByProject',
    },
  })
  .post('/v1/private/traces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TraceWrite',
    response: { 201: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Create trace',
      description: 'Get trace',
      operationId: 'createTrace',
    },
  })
  .get('/v1/private/traces/:traceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTraceByIdParams,
    query: V1Model.getTraceByIdQuery,
    response: { 200: 'TracePublic' },
    detail: {
      tags: ['Traces'],
      summary: 'Get trace by id',
      description: 'Get trace by id',
      operationId: 'getTraceById',
    },
  })
  .delete('/v1/private/traces/:traceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTraceByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Delete trace by id',
      description: 'Delete trace by id',
      operationId: 'deleteTraceById',
    },
  })
  .patch('/v1/private/traces/:traceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateTraceParams,
    body: 'TraceUpdate',
    response: { 204: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Update trace by id',
      description: 'Update trace by id',
      operationId: 'updateTrace',
    },
  })
  .post('/v1/private/traces/threads/comments/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDelete',
    response: { 204: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Delete thread comments',
      description: 'Delete thread comments',
      operationId: 'deleteThreadComments',
    },
  })
  .post('/v1/private/traces/threads/feedback-scores/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteThreadFeedbackScores',
    response: { 204: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Delete thread feedback scores',
      description: 'Delete thread feedback scores',
      operationId: 'deleteThreadFeedbackScores',
    },
  })
  .post('/v1/private/traces/comments/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDelete',
    response: { 204: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Delete trace comments',
      description: 'Delete trace comments',
      operationId: 'deleteTraceComments',
    },
  })
  .post('/v1/private/traces/:traceId/feedback-scores/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTraceFeedbackScoreParams,
    body: 'DeleteFeedbackScore',
    response: { 204: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Delete trace feedback score',
      description: 'Delete trace feedback score',
      operationId: 'deleteTraceFeedbackScore',
    },
  })
  .post('/v1/private/traces/threads/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteTraceThreads',
    response: { 204: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Delete trace threads',
      description: 'Delete trace threads',
      operationId: 'deleteTraceThreads',
    },
  })
  .post('/v1/private/traces/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDeleteByProject',
    response: { 204: t.Void(), 422: 'ErrorMessage' },
    detail: {
      tags: ['Traces'],
      summary: 'Delete traces',
      description: 'Delete traces',
      operationId: 'deleteTraces',
    },
  })
  .get('/v1/private/traces/feedback-scores/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findFeedbackScoreNames_2Query,
    response: { 200: 'FeedbackScoreNamesPublic' },
    detail: {
      tags: ['Traces'],
      summary: 'Find Feedback Score names',
      description: 'Find Feedback Score names',
      operationId: 'findFeedbackScoreNames_2',
    },
  })
  .get('/v1/private/traces/threads/feedback-scores/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.findTraceThreadsFeedbackScoreNamesQuery,
    response: { 200: 'FeedbackScoreNamesPublic' },
    detail: {
      tags: ['Traces'],
      summary: 'Find Trace Threads Feedback Score names',
      description: 'Find Trace Threads Feedback Score names',
      operationId: 'findTraceThreadsFeedbackScoreNames',
    },
  })
  .get('/v1/private/traces/stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getTraceStatsQuery,
    response: { 200: 'ProjectStatsPublic' },
    detail: {
      tags: ['Traces'],
      summary: 'Get trace stats',
      description: 'Get trace stats',
      operationId: 'getTraceStats',
    },
  })
  .get('/v1/private/traces/threads/:threadModelId/comments/:commentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getThreadCommentParams,
    response: { 200: 'Comment', 404: 'ErrorMessage' },
    detail: {
      tags: ['Traces'],
      summary: 'Get thread comment',
      description: 'Get thread comment',
      operationId: 'getThreadComment',
    },
  })
  .get('/v1/private/traces/threads/stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getTraceThreadStatsQuery,
    response: { 200: 'ProjectStatsPublic' },
    detail: {
      tags: ['Traces'],
      summary: 'Get trace thread stats',
      description: 'Get trace thread stats',
      operationId: 'getTraceThreadStats',
    },
  })
  .get('/v1/private/traces/:traceId/comments/:commentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTraceCommentParams,
    response: { 200: 'Comment', 404: 'ErrorMessage' },
    detail: {
      tags: ['Traces'],
      summary: 'Get trace comment',
      description: 'Get trace comment',
      operationId: 'getTraceComment',
    },
  })
  .post('/v1/private/traces/threads/retrieve', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TraceThreadIdentifier',
    response: { 200: 'TraceThread', 404: 'ErrorMessage' },
    detail: {
      tags: ['Traces'],
      summary: 'Get trace thread',
      description: 'Get trace thread',
      operationId: 'getTraceThread',
    },
  })
  .get('/v1/private/traces/threads', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getTraceThreadsQuery,
    response: { 200: 'TraceThreadPage' },
    detail: {
      tags: ['Traces'],
      summary: 'Get trace threads',
      description: 'Get trace threads',
      operationId: 'getTraceThreads',
    },
  })
  .put('/v1/private/traces/threads/open', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TraceThreadIdentifier',
    response: { 204: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Open trace thread',
      description: 'Open trace thread',
      operationId: 'openTraceThread',
    },
  })
  .put('/v1/private/traces/threads/feedback-scores', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FeedbackScoreBatchThread',
    response: { 204: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Batch feedback scoring for threads',
      description: 'Batch feedback scoring for threads',
      operationId: 'scoreBatchOfThreads',
    },
  })
  .put('/v1/private/traces/feedback-scores', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FeedbackScoreBatch',
    response: { 204: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Batch feedback scoring for traces',
      description: 'Batch feedback scoring for traces',
      operationId: 'scoreBatchOfTraces',
    },
  })
  .post('/v1/private/traces/threads/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TraceThreadSearchStreamRequest',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Search trace threads',
      description: 'Search trace threads',
      operationId: 'searchTraceThreads',
    },
  })
  .post('/v1/private/traces/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TraceSearchStreamRequestPublic',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Search traces',
      description: 'Search traces',
      operationId: 'searchTraces',
    },
  })
  .get('/v1/private/traces/exists', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.tracesExistQuery,
    response: { 200: 'ExistenceResponse' },
    detail: {
      tags: ['Traces'],
      summary: 'Check whether a project has traces',
      description:
        'Returns whether the project has at least one trace matching the given scope. Cheap existence probe (LIMIT 1) used to drive empty-state decisions without scanning or aggregating the whole project.',
      operationId: 'tracesExist',
    },
  })
  .patch('/v1/private/traces/threads/:threadModelId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateThreadParams,
    body: 'TraceThreadUpdate',
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Update thread',
      description: 'Update thread',
      operationId: 'updateThread',
    },
  })
  .patch('/v1/private/traces/threads/comments/:commentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateThreadCommentParams,
    body: 'Comment',
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Update thread comment by id',
      description: 'Update thread comment by id',
      operationId: 'updateThreadComment',
    },
  })
  .patch('/v1/private/traces/comments/:commentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateTraceCommentParams,
    body: 'Comment',
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Traces'],
      summary: 'Update trace comment by id',
      description: 'Update trace comment by id',
      operationId: 'updateTraceComment',
    },
  })
  .post('/v1/private/views', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ViewCreate',
    response: { 201: 'View', 422: 'ErrorMessage' },
    detail: {
      tags: ['Views'],
      summary: 'Create view',
      description: 'Create a view with its first version',
      operationId: 'createView',
    },
  })
  .get('/v1/private/views/:id/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getViewVersionsParams,
    query: V1Model.getViewVersionsQuery,
    response: { 200: 'ViewVersionPage', 404: t.Void() },
    detail: {
      tags: ['Views'],
      summary: 'Get view versions',
      description: 'List the versions of a view, newest first',
      operationId: 'getViewVersions',
    },
  })
  .post('/v1/private/views/:id/versions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createViewVersionParams,
    body: 'ViewVersionCreate',
    response: { 201: 'ViewVersion', 404: t.Void(), 422: 'ErrorMessage' },
    detail: {
      tags: ['Views'],
      summary: 'Create view version',
      description: 'Add a version to a view and make it current',
      operationId: 'createViewVersion',
    },
  })
  .get('/v1/private/views/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getViewByIdParams,
    response: { 200: 'View', 404: t.Void() },
    detail: {
      tags: ['Views'],
      summary: 'Get view by id',
      description: 'Get a view with its current version',
      operationId: 'getViewById',
    },
  })
  .delete('/v1/private/views/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteViewParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Views'],
      summary: 'Delete view',
      description: 'Soft delete a view.',
      operationId: 'deleteView',
    },
  })
  .patch('/v1/private/views/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateViewParams,
    body: 'ViewUpdate',
    response: { 200: 'View', 404: t.Void() },
    detail: {
      tags: ['Views'],
      summary: 'Update view',
      description: 'Update the name and description of a view',
      operationId: 'updateView',
    },
  })
  .get('/v1/private/views/:id/versions/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getViewVersionParams,
    response: { 200: 'ViewVersion', 404: t.Void() },
    detail: {
      tags: ['Views'],
      summary: 'Get view version',
      description: 'Get one version of a view',
      operationId: 'getViewVersion',
    },
  })
  .delete('/v1/private/views/:id/versions/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteViewVersionParams,
    response: { 204: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Views'],
      summary: 'Delete view version',
      description:
        'Delete one version of a view. Refused for the current version, and so for the only version; version numbers are never reused.',
      operationId: 'deleteViewVersion',
    },
  })
  .put('/v1/private/views/:id/current', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.setViewCurrentVersionParams,
    body: 'ViewCurrentVersion',
    response: { 200: 'View', 404: t.Void() },
    detail: {
      tags: ['Views'],
      summary: 'Select view version',
      description:
        'Make an existing version the one that renders. Also used for rollback; writes no version.',
      operationId: 'setViewCurrentVersion',
    },
  })
  .get('/v1/private/welcome-wizard', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WelcomeWizardTracking' },
    detail: {
      tags: ['Welcome Wizard'],
      summary: 'Get welcome wizard tracking status',
      description: 'Get welcome wizard tracking status for the current workspace',
      operationId: 'getWelcomeWizardStatus',
    },
  })
  .post('/v1/private/welcome-wizard', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WelcomeWizardSubmission',
    response: { 204: t.Void() },
    detail: {
      tags: ['Welcome Wizard'],
      summary: 'Submit welcome wizard',
      description: 'Submit welcome wizard with user information',
      operationId: 'submitWelcomeWizard',
    },
  })
  .get('/v1/private/workspace-permissions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WorkspaceUserPermissions', 400: 'ErrorMessage', 401: 'ErrorMessage' },
    detail: {
      tags: ['Workspace permissions'],
      summary: 'Get workspace permissions for the authenticated user',
      description: 'Get workspace permissions for the authenticated user',
      operationId: 'getWorkspaceUserPermissions',
    },
  })
  .post('/v1/private/workspaces/costs/summaries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceMetricsSummaryRequest',
    response: { 200: 'Result', 400: 'ErrorMessage' },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get costs summary',
      description: 'Get costs summary',
      operationId: 'costsSummary',
    },
  })
  .get('/v1/private/workspaces/configurations', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WorkspaceConfiguration', 404: 'ErrorMessage' },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get workspace configuration',
      description: 'Get workspace configuration',
      operationId: 'getWorkspaceConfiguration',
    },
  })
  .put('/v1/private/workspaces/configurations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceConfiguration',
    response: { 200: 'WorkspaceConfiguration', 400: 'ErrorMessage', 422: 'ErrorMessage' },
    detail: {
      tags: ['Workspaces'],
      summary: 'Upsert workspace configuration',
      description: 'Upsert workspace configuration',
      operationId: 'upsertWorkspaceConfiguration',
    },
  })
  .delete('/v1/private/workspaces/configurations', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 404: 'ErrorMessage' },
    detail: {
      tags: ['Workspaces'],
      summary: 'Delete workspace configuration',
      description: 'Delete workspace configuration',
      operationId: 'deleteWorkspaceConfiguration',
    },
  })
  .post('/v1/private/workspaces/costs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceMetricsSummaryRequest',
    response: { 200: 'WorkspaceMetricResponse', 400: 'ErrorMessage' },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get cost daily data',
      description: 'Get cost daily data',
      operationId: 'getCost',
    },
  })
  .post('/v1/private/workspaces/metrics', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceMetricsSummaryRequest',
    response: { 200: 'WorkspaceMetricResponse', 400: 'ErrorMessage' },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get metric daily data',
      description: 'Get metric daily data',
      operationId: 'getMetric',
    },
  })
  .post('/v1/private/workspaces/metrics/spans', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceSpanMetricRequest',
    response: { 200: 'WorkspaceMetricResponse', 400: 'ErrorMessage' },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get workspace span metric',
      description:
        'Gets a span metric time series aggregated across the workspace. When project_ids is empty, all projects in the workspace are included; otherwise only the given projects.',
      operationId: 'getWorkspaceSpanMetric',
    },
  })
  .post('/v1/private/workspaces/token-usage/names', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceTokenUsageNamesRequest',
    response: { 200: 'TokenUsageNames', 400: 'ErrorMessage' },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get workspace token usage names',
      description:
        'Gets the distinct span token usage key names aggregated across the workspace. When project_ids is empty, all projects in the workspace are included; otherwise only the given projects.',
      operationId: 'getWorkspaceTokenUsageNames',
    },
  })
  .post('/v1/private/workspaces/metrics/summaries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceMetricsSummaryRequest',
    response: { 200: 'WorkspaceMetricsSummaryResponse', 400: 'ErrorMessage' },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get metrics summary',
      description: 'Get metrics summary',
      operationId: 'metricsSummary',
    },
  })
  .get('/v1/session/redirect/datasets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.datasetsRedirectQuery,
    response: { 303: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Redirect'],
      summary: 'Create dataset redirect url',
      description: 'Create dataset redirect url',
      operationId: 'datasetsRedirect',
    },
  })
  .get('/v1/session/redirect/experiments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.experimentsRedirectQuery,
    response: { 303: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Redirect'],
      summary: 'Create experiment redirect url',
      description: 'Create experiment redirect url',
      operationId: 'experimentsRedirect',
    },
  })
  .get('/v1/session/redirect/optimizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.optimizationsRedirectQuery,
    response: { 303: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Redirect'],
      summary: 'Create optimization redirect url',
      description: 'Create optimization redirect url',
      operationId: 'optimizationsRedirect',
    },
  })
  .get('/v1/session/redirect/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.projectsRedirectQuery,
    response: { 303: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Redirect'],
      summary: 'Create project redirect url',
      description: 'Create project redirect url',
      operationId: 'projectsRedirect',
    },
  })
