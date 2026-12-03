import { Elysia, t } from 'elysia'
import {
  APIKeyActionsSchema,
  APIKeyAuthSchema,
  APIKeyExtendedOUTSchema,
  APIKeyOUTSchema,
  APIKeyProductSchema,
  APIKeysExtendedOUTSchema,
  APIPlanSchema,
  AcceptedDocumentResponseSchema,
  ActionAvailableSchema,
  ActionUnavailableDeleteUnavailableReasonSchema,
  ActionUnavailableRotateUnavailableReasonSchema,
  ActivityTaskCompletedAttributesResponseSchema,
  ActivityTaskCompletedResponseSchema,
  ActivityTaskFailedAttributesSchema,
  ActivityTaskFailedResponseSchema,
  ActivityTaskRetryingAttributesSchema,
  ActivityTaskRetryingResponseSchema,
  ActivityTaskStartedAttributesResponseSchema,
  ActivityTaskStartedResponseSchema,
  ActorTypeSchema,
  AddOrUpdateUsersToWorkspaceOUTSchema,
  AddUsersToWorkspaceOUTSchema,
  AdminApiKeyUsageOutSchema,
  AdminApiKeysUsageOutSchema,
  AdminAssignGroupToWorkspaceInSchema,
  AdminAssignUsersToGroupInSchema,
  AdminCreateAPIKeyINSchema,
  AdminHeldByOutSchema,
  AdminLimitErrorOutSchema,
  AdminLimitInSchema,
  AdminLimitOutSchema,
  AdminLimitUpdateInSchema,
  AdminLimitsOutSchema,
  AdminOrganizationMemberOUTSchema,
  AdminOrganizationMemberUpdateSchema,
  AdminProvisionGroupToWorkspaceInSchema,
  AdminScimSyncActiveRunOUTSchema,
  AdminScimSyncConfigSchema,
  AdminScimSyncRunOUTSchema,
  AdminScimSyncTriggerINSchema,
  AdminScimSyncTriggerOUTSchema,
  AdminUpdateGroupWorkspaceAssignmentInSchema,
  AdminUpdateUserGroupInSchema,
  AdminUpdateUserGroupOrganizationRoleInSchema,
  AdminUsageQueryFilterSchema,
  AdminUserGroupInSchema,
  AdminUserGroupMemberOutSchema,
  AdminUserGroupMembersOutSchema,
  AdminUserGroupOutSchema,
  AdminUserGroupsOutSchema,
  AdminUserOUTSchema,
  AdminUserUsageOutSchema,
  AdminUserWorkspacesOUTSchema,
  AdminUsersUsageOutSchema,
  AdminWorkspaceGroupGrantOUTSchema,
  AdminWorkspaceInSchema,
  AdminWorkspaceMemberINSchema,
  AdminWorkspaceMemberOUTSchema,
  AdminWorkspaceMemberSingleINSchema,
  AdminWorkspaceMemberUpsertINSchema,
  AdminWorkspaceMemberUpsertSingleINSchema,
  AdminWorkspaceUsersOUTSchema,
  AgentSchema,
  AgentAliasResponseSchema,
  AgentConversationSchema,
  AgentHandoffEntrySchema,
  AgentListPageSchema,
  AgentsCompletionRequestSchema,
  AggregationSchema,
  AggregationMetaSchema,
  AggregationRequestSchema,
  AggregationRowSchema,
  AmazonConnectContactSchema,
  AndSchema,
  AnnotationsSchema,
  ApiEndpointSchema,
  ApiObjectTypeSchema,
  ApiZoneSchema,
  AppendConversationRequestSchema,
  AppliedLimitsOutSchema,
  ArchiveModelResponseSchema,
  AssignableServiceAccountRoleSchema,
  AssistantMessageSchema,
  AttributeHashSamplingSchema,
  AudioAgentConfigurationRequestSchema,
  AudioAgentConfigurationResponseConfigSchema,
  AudioAgentCreateRequestSchema,
  AudioAgentListPageSchema,
  AudioAgentResponseSchema,
  AudioAgentSessionListPageSchema,
  AudioAgentSessionSummarySchema,
  AudioAgentUpdateRequestSchema,
  AudioAssistantTranscriptTurnSchema,
  AudioChunkSchema,
  AudioContentSchema,
  AudioInactivityConfigSchema,
  AudioLLMConfigSchema,
  AudioLatencyBreakdownAssistantSchema,
  AudioLatencyBreakdownUserSchema,
  AudioSTTConfigSchema,
  AudioSessionCreateRequestSchema,
  AudioSessionCreateResponseSchema,
  AudioSessionPhoneCallSchema,
  AudioSessionPhoneNumberSchema,
  AudioSessionResponseSchema,
  AudioSessionTurnUpdateSchema,
  AudioSessionUpdateRequestSchema,
  AudioSessionUpdateResponseSchema,
  AudioSpeechCapabilitiesSchema,
  AudioTTSConfigSchema,
  AudioToolCallSchema,
  AudioToolTranscriptTurnSchema,
  AudioToolTranscriptTurnStatusSchema,
  AudioTranscriptionCapabilitiesSchema,
  AudioTurnConfigSchema,
  AudioTurnDetectionConfigSchema,
  AudioUserTranscriptTurnSchema,
  AuditLogEventTypeSchema,
  AuditLogOutSchema,
  AuthDataSchema,
  AuthStatusSchema,
  AuthUrlResponseSchema,
  AuthenticationConfigurationSchema,
  AuthenticationTypeSchema,
  BaseModelCardSchema,
  BaseTaskStatusSchema,
  BaseWorkspaceMemberINSchema,
  BasicModelUsageDataJSONSchema,
  BatchErrorSchema,
  BatchExecutionBodySchema,
  BatchExecutionResponseSchema,
  BatchExecutionResultSchema,
  BatchJobSchema,
  BatchJobStatusSchema,
  BatchRequestSchema,
  BearerAuthMethodSchema,
  BlobResourceContentsSchema,
  BoolArrayFieldDefinitionSchema,
  BoolFieldDefinitionSchema,
  BudgetDetailSchema,
  BuiltInConnectorsSchema,
  CategoricalStatisticsSchema,
  ChatClassificationRequestSchema,
  ChatClassificationRequestInputsSchema,
  ChatCompletionChoiceSchema,
  ChatCompletionRequestSchema,
  ChatCompletionResponseSchema,
  ChatCompletionResponseBaseSchema,
  ChatCompletionResponseChoiceLogprobsSchema,
  ChatCompletionResponseTokenLogprobsSchema,
  ChatCompletionResponseTokenLogprobsTopKSchema,
  ChatModerationRequestSchema,
  ChatPlanSchema,
  ClassificationRequestSchema,
  ClassificationResponseSchema,
  ClassificationStatisticSpecSchema,
  ClassificationTargetResultSchema,
  ClassifierFineTunedModelSchema,
  ClassifierTargetResultSchema,
  ClientCapabilitiesSchema,
  ClientSecretSchema,
  ClientSessionPurposeSchema,
  ClientTasksCapabilitySchema,
  ClientTasksRequestsCapabilitySchema,
  CodeInterpreterToolSchema,
  CodePlanSchema,
  CompletionArgsSchema,
  CompletionArgsStopSchema,
  CompletionFineTunedModelSchema,
  CompletionsCapabilitySchema,
  ConfusionMatrixSchema,
  ConnectionCredentialsInputSchema,
  ConnectionPreferenceSchema,
  ConnectorSchema,
  ConnectorAuthenticationHeaderSchema,
  ConnectorCallToolRequestSchema,
  ConnectorErrorCodeSchema,
  ConnectorErrorResponseSchema,
  ConnectorLocaleSchema,
  ConnectorOpenApiSpecSchema,
  ConnectorSupportedLanguageSchema,
  ConnectorToolSchema,
  ConnectorToolCallMetadataSchema,
  ConnectorToolCallResponseSchema,
  ConnectorToolLocaleSchema,
  ConnectorToolResultMetadataSchema,
  ConnectorsQueryFiltersSchema,
  ConsumerTypeSchema,
  ContentChunkSchema,
  ContentSearchFilterSchema,
  ContentSearchFilterGroupSchema,
  ContentSearchOperatorSchema,
  ConversationAppendRequestSchema,
  ConversationHistorySchema,
  ConversationInputsSchema,
  ConversationMessagesSchema,
  ConversationRequestSchema,
  ConversationRequestBaseSchema,
  ConversationResponseSchema,
  ConversationRestartRequestSchema,
  ConversationRestartStreamRequestSchema,
  ConversationStreamRequestSchema,
  ConversationUsageInfoSchema,
  CountResponseInputTokensRequestSchema,
  CountResponseInputTokensResponseSchema,
  CreateAgentRequestSchema,
  CreateBatchJobRequestSchema,
  CreateConnectorRequestSchema,
  CreateDatasetRecordRequestSchema,
  CreateDatasetRecordsItemSchema,
  CreateDatasetRecordsRequestSchema,
  CreateDatasetRecordsResponseSchema,
  CreateDatasetRequestSchema,
  CreateDeploymentArchiveRequestSchema,
  CreateDeploymentRequestSchema,
  CreateFileResponseSchema,
  CreateHTTPConnectorRequestSchema,
  CreateIngestionPipelineConfigurationRequestSchema,
  CreateLibraryRequestSchema,
  CreateManagedIndexRequestSchema,
  CreatePipelineRequestSchema,
  CreateRealtimeSessionRequestSchema,
  CreateRealtimeSessionResponseSchema,
  CreateResponseRequestSchema,
  CreateResponseResponseSchema,
  CreateScorerRequestSchema,
  CreateServiceAccountRequestSchema,
  CreateTriggerSchema,
  CreateTriggerActionSchema,
  CreateWebhookSchema,
  CredentialsCreateOrUpdateSchema,
  CredentialsResponseSchema,
  CredentialsStatusSchema,
  CredentialsStatusErrorReasonSchema,
  CurrencySchema,
  CustomConnectorSchema,
  CustomEmbeddingModelSchema,
  CustomTaskCanceledAttributesSchema,
  CustomTaskCanceledResponseSchema,
  CustomTaskCompletedAttributesResponseSchema,
  CustomTaskCompletedResponseSchema,
  CustomTaskFailedAttributesSchema,
  CustomTaskFailedResponseSchema,
  CustomTaskInProgressAttributesResponseSchema,
  CustomTaskInProgressResponseSchema,
  CustomTaskStartedAttributesResponseSchema,
  CustomTaskStartedResponseSchema,
  CustomTaskTimedOutAttributesSchema,
  CustomTaskTimedOutResponseSchema,
  DatasetSchema,
  DatasetImportResultSchema,
  DatasetImportTaskSchema,
  DatasetPreviewSchema,
  DatasetQuerySchema,
  DatasetQuerySplitSchema,
  DatasetRecordSchema,
  DatasetRecordPayloadSchema,
  DatasetRecordSourceSchema,
  DeactivateUserOUTSchema,
  DeleteAPIKeyOUTSchema,
  DeleteBatchJobResponseSchema,
  DeleteDatasetRecordsRequestSchema,
  DeleteDocumentsRequestSchema,
  DeleteDocumentsResponseSchema,
  DeleteFileResponseSchema,
  DeleteManagedIndexResponseSchema,
  DeleteModelResponseSchema,
  DeleteOUTSchema,
  DeleteUnavailableReasonSchema,
  DeltaMessageSchema,
  DenseVectorFieldDefinitionSchema,
  DeploymentArchiveResponseSchema,
  DeploymentArchiveUploadResponseSchema,
  DeploymentBuildStateSchema,
  DeploymentDetailResponseSchema,
  DeploymentK8sBackendSpecSchema,
  DeploymentListResponseSchema,
  DeploymentLocationSchema,
  DeploymentLogRecordSchema,
  DeploymentLogSearchResponseSchema,
  DeploymentMistralCloudBackendSpecSchema,
  DeploymentObservedStateSchema,
  DeploymentResourceConfigSchema,
  DeploymentResourceConfigUpdateSchema,
  DeploymentResponseSchema,
  DeploymentSecretBindingSchema,
  DeploymentWorkerListResponseSchema,
  DeploymentWorkerResponseSchema,
  DeploymentWorkerSpecInputSchema,
  DeploymentWorkerSpecResponseSchema,
  DetectionDefinitionV1Schema,
  DetectionPatternSchema,
  DisplayFormatSchema,
  DisplaySpecSchema,
  DistanceMetricSchema,
  DocumentSchema,
  DocumentFieldErrorResponseSchema,
  DocumentLibraryToolSchema,
  DocumentTextContentSchema,
  DocumentURLChunkSchema,
  EditScorerRequestSchema,
  ElicitationCapabilitySchema,
  EmbeddedResourceSchema,
  EmbeddingDtypeSchema,
  EmbeddingInputSchema,
  EmbeddingMismatchResponseSchema,
  EmbeddingRequestSchema,
  EmbeddingResponseSchema,
  EmbeddingResponseDataSchema,
  EncodedPayloadOptionsSchema,
  EncodingFormatSchema,
  EncryptedPatchValueSchema,
  EntityTypeSchema,
  EnumConstraintsSchema,
  EqualSchema,
  EvaluationBooleanResultSpecSchema,
  EvaluationCategoricalResultSpecSchema,
  EvaluationNumericResultSpecSchema,
  EvaluationResultSpecSchema,
  EvaluationRunFilterInputSchema,
  EvaluationRunGenerationV2Schema,
  EvaluationRunOutputRecordV2Schema,
  EvaluationRunRecordFilterInputSchema,
  EvaluationRunRecordV2ResponseSchema,
  EvaluationRunRunScoreV2Schema,
  EvaluationRunScoreV2Schema,
  EvaluationRunV2ResponseSchema,
  EvaluationRunV2WithRefsResponseSchema,
  EvaluationV2Schema,
  EvaluationsV2Schema,
  EvaluatorStatisticsSchema,
  EvaluatorV2Schema,
  EventProgressStatusSchema,
  EventTypeSchema,
  ExecutionConfigSchema,
  ExecutionLogRecordSchema,
  ExecutionLogSearchResponseSchema,
  ExecutionTraceInfoResponseSchema,
  ExportDatasetResponseSchema,
  ExportDefinitionV1Schema,
  ExtendedOAuthServerMetadataSchema,
  FIMCompletionRequestSchema,
  FIMCompletionResponseSchema,
  FTClassifierLossFunctionSchema,
  FTModelCardSchema,
  FailureSchema,
  FeedResultGetLogSchema,
  FeedResultGetPipelineResultSchema,
  FeedResultGetSpanSchema,
  FeedResultGetSpanEvaluationSchema,
  FeedResultGetTraceSchema,
  FieldSortInputSchema,
  FileChunkSchema,
  FilePurposeSchema,
  FileSchemaSchema,
  FileVisibilitySchema,
  FilterCombinatorSchema,
  FineTunedModelCapabilitiesSchema,
  FineTuningDataJSONSchema,
  FloatArrayFieldDefinitionSchema,
  FloatConstraintsSchema,
  FloatFieldDefinitionSchema,
  FormElicitationCapabilitySchema,
  FunctionSchema,
  FunctionCallSchema,
  FunctionCallEntrySchema,
  FunctionCallEntryArgumentsSchema,
  FunctionNameSchema,
  FunctionRequestSchema,
  FunctionResultEntrySchema,
  FunctionToolSchema,
  GeneratedToolFillerSchema,
  GetBudgetResponseSchema,
  GetFileResponseSchema,
  GetLogSchema,
  GetLogFieldOptionsSchema,
  GetLogFieldsSchema,
  GetLogsSchema,
  GetPipelineResultFieldsSchema,
  GetPipelineResultsSchema,
  GetSignedUrlResponseSchema,
  GetSpanSchema,
  GetSpanEvaluationSchema,
  GetSpanEvaluationFieldOptionsSchema,
  GetSpanEvaluationFieldsSchema,
  GetSpanEvaluationsSchema,
  GetSpanFieldOptionsSchema,
  GetSpanFieldsSchema,
  GetSpansSchema,
  GetSubscriptionResponseSchema,
  GetSummaryResponseSummarySchema,
  GetTraceSchema,
  GetTraceFieldOptionsSchema,
  GetTraceFieldsSchema,
  GetTracesSchema,
  GitCommitAuthorSchema,
  GitCommitMetadataSchema,
  GlobalHeaderValueSchema,
  GoalResultSchema,
  GoalResultItemSchema,
  GoalSpecSchema,
  GoalStatusSchema,
  GoalStatusFilterSchema,
  GoalStatusFilterGroupSchema,
  GranularitySchema,
  GrepModeSchema,
  GrepRequestSchema,
  GroupLimitKindSchema,
  GroupWorkspaceAssignmentOutSchema,
  GroupWorkspaceAssignmentsOutSchema,
  GuardrailConfigSchema,
  HTTPConnectorSchema,
  HTTPStatusSchema,
  HTTPValidationErrorSchema,
  HangUpToolSchema,
  IPAPhonemeSchema,
  ImageContentSchema,
  ImageDetailSchema,
  ImageGenerationToolSchema,
  ImageURLSchema,
  ImageURLChunkSchema,
  ImportDatasetFromDatasetRequestSchema,
  ImportDatasetFromFileRequestSchema,
  ImportDatasetFromSpansRequestSchema,
  InSchema,
  IncorrectFieldTypeResponseSchema,
  IngestDocumentsRequestSchema,
  IngestDocumentsResponseSchema,
  IngestionPipelineConfigurationSchema,
  InputEntriesSchema,
  InstructRequestSchema,
  IntArrayFieldDefinitionSchema,
  IntFieldDefinitionSchema,
  JSONPatchSchema,
  JSONPatchAddSchema,
  JSONPatchAppendSchema,
  JSONPatchPayloadResponseSchema,
  JSONPatchPayloadValueResponseSchema,
  JSONPatchRemoveSchema,
  JSONPatchReplaceSchema,
  JSONPayloadResponseSchema,
  JsonFieldDefinitionSchema,
  JsonSchemaSchema,
  JsonValueSchema,
  JudgeDefinitionV1Schema,
  KeywordArrayFieldDefinitionSchema,
  KeywordFieldDefinitionSchema,
  KeywordRetrieverSchema,
  LagoEventTypeSchema,
  LibrariesAPIUsageDataJSONSchema,
  LibrarySchema,
  LimitAnchorSchema,
  LimitErrorCodeSchema,
  LimitPeriodSchema,
  LimitProductSchema,
  LimitScopeSchema,
  LimitsContextSchema,
  LimitsOUTSchema,
  ListAssignableServiceAccountRolesResponseSchema,
  ListBatchJobsResponseSchema,
  ListDatasetImportTasksResponseSchema,
  ListDatasetRecordsResponseSchema,
  ListDatasetsResponseSchema,
  ListDocumentsResponseSchema,
  ListEvaluationRunRecordsResponseSchema,
  ListEvaluationRunsResponseSchema,
  ListFilesResponseSchema,
  ListLibrariesResponseSchema,
  ListManagedIndexesResponseSchema,
  ListOptimizationTrialsResponseSchema,
  ListOptimizationsResponseSchema,
  ListOrganizationsResponseSchema,
  ListScorersResponseSchema,
  ListServiceAccountRolesResponseSchema,
  ListServiceAccountsResponseSchema,
  ListSharingResponseSchema,
  ListWorkflowEventResponseSchema,
  ListWorkspacesResponseSchema,
  LlmJudgeConfigSchema,
  LlmJudgeParamsSchema,
  LlmJudgeReferenceSchema,
  LocationTypeSchema,
  LoggingCapabilitySchema,
  LogicalExpressionSchema,
  LogsRequestSchema,
  LongArrayFieldDefinitionSchema,
  LongFieldDefinitionSchema,
  MCPConnectorSchema,
  MCPPromptSchema,
  MCPResourceSchema,
  MCPServerAuthenticationRequirementSchema,
  MCPServerCardSchema,
  MCPServerCardMetaSchema,
  MCPServerCardToolSchema,
  MCPServerIconSchema,
  MCPServerRemoteSchema,
  MCPServerRemoteHeaderSchema,
  MCPServerRepositorySchema,
  MCPSupportedLanguageSchema,
  MCPToolSchema,
  MCPToolMetaSchema,
  MCPUIToolMetaSchema,
  ManagedDeploymentResponseSchema,
  ManagedIndexConfigSchema,
  ManagedIndexFieldsSchema,
  ManagedIndexResponseSchema,
  ManagedIndexStatusSchema,
  MaxCandidatesTooSmallResponseSchema,
  MemberStatusSchema,
  MemberSubscriptionOUTSchema,
  MemberWorkspaceInfoSchema,
  MessageEntriesSchema,
  MessageInputContentChunksSchema,
  MessageInputEntrySchema,
  MessageOutputContentChunksSchema,
  MessageOutputEntrySchema,
  MessageResponseSchema,
  MetadataDictSchema,
  MetadataFilterSchema,
  MetadataFilterGroupSchema,
  MetricAggregationSchema,
  MetricDefinitionSchema,
  MetricDirectionSpecSchema,
  MissingEmbeddingResponseSchema,
  MissingFieldResponseSchema,
  MissingGoalItemSchema,
  MistralEmbeddingModelSchema,
  MistralPromptModeSchema,
  ModelCapabilitiesSchema,
  ModelConversationSchema,
  ModelListSchema,
  ModerationDefinitionV1Schema,
  ModerationLLMActionSchema,
  ModerationLLMV1CategoryThresholdsSchema,
  ModerationLLMV1ConfigSchema,
  ModerationLLMV2CategoryThresholdsSchema,
  ModerationLLMV2ConfigSchema,
  ModerationObjectSchema,
  ModerationRequestSchema,
  ModerationResponseSchema,
  NamedToolChoiceSchema,
  NavigateRequestSchema,
  NavigationChunkResponseSchema,
  NavigationDirectionSchema,
  NavigationResponseSchema,
  NearestNeighbourRetrieverSchema,
  NetworkEncodedInputSchema,
  NewUsageLimitINSchema,
  NoneAuthMethodSchema,
  NotSchema,
  NumericScoreMetricSchema,
  NumericStatisticsSchema,
  OAuth2AuthMethodSchema,
  OAuth2AuthorizationCodeAuthMethodSchema,
  OAuth2ClientCredentialsAuthMethodSchema,
  OAuth2ClientCredentialsInputSchema,
  OAuth2GrantTypeSchema,
  OAuth2TokenAuthSchema,
  OAuth2TokenEndpointAuthMethodSchema,
  OAuthMetadataSourceSchema,
  OCRAsideTextBlockSchema,
  OCRBlockConfidenceScoresSchema,
  OCRCaptionBlockSchema,
  OCRCodeBlockSchema,
  OCRConfidenceScoreSchema,
  OCREquationBlockSchema,
  OCRFooterBlockSchema,
  OCRHeaderBlockSchema,
  OCRImageBlockSchema,
  OCRImageObjectSchema,
  OCRListBlockSchema,
  OCRPageConfidenceScoresSchema,
  OCRPageDimensionsSchema,
  OCRPageObjectSchema,
  OCRReferencesBlockSchema,
  OCRRequestSchema,
  OCRResponseSchema,
  OCRSignatureBlockSchema,
  OCRTableBlockSchema,
  OCRTableObjectSchema,
  OCRTextBlockSchema,
  OCRTitleBlockSchema,
  OCRUsageInfoSchema,
  OTLPDestinationSchema,
  ObservabilityErrorSchema,
  ObservabilityErrorCodeSchema,
  ObservabilityErrorDetailSchema,
  OpenApiFileSourceSchema,
  OpenApiSpecSourceSchema,
  OpenApiUrlSourceSchema,
  OptimizationSchema,
  OptimizationDetailSchema,
  OptimizationReferenceSchema,
  OptimizationTrialObservationSchema,
  OptimizationTrialWithObservationsSchema,
  OrSchema,
  OrderByClauseSchema,
  OrganizationAdminUsersOUTSchema,
  OrganizationInviteINSchema,
  OrganizationInviteOUTSchema,
  OrganizationInvitesCreateOUTSchema,
  OrganizationMemberCreateSchema,
  OrganizationUserInviteOUTSchema,
  OrganizationUsersCreateOUTSchema,
  OtelEnumFieldDefinitionSchema,
  OtelFieldDefinitionSchema,
  OtelFloatFieldDefinitionSchema,
  PaginatedConnectorsSchema,
  PaginatedResultDatasetImportTaskSchema,
  PaginatedResultDatasetPreviewSchema,
  PaginatedResultDatasetRecordSchema,
  PaginatedResultEvaluationRunRecordV2ResponseSchema,
  PaginatedResultEvaluationRunV2ResponseSchema,
  PaginatedResultEvaluationRunV2WithRefsResponseSchema,
  PaginatedResultEvaluationV2Schema,
  PaginatedResultOptimizationSchema,
  PaginatedResultOptimizationTrialWithObservationsSchema,
  PaginatedResultPipelineSchema,
  PaginatedResultProjectSchema,
  PaginatedResultScorerSummarySchema,
  PaginationInfoSchema,
  PaginationResponseSchema,
  PartialScheduleDefinitionSchema,
  PassStatisticSpecSchema,
  PercentileStatisticSpecSchema,
  PhoneDestinationSchema,
  PipelineSchema,
  PipelineConfigSchema,
  PipelineConfigDefinitionSchema,
  PipelineConfigHeaderSchema,
  PipelineConfigSamplingSchema,
  PipelineConfigScopeSchema,
  PipelineConfigSelectorSchema,
  PipelineKindSchema,
  PipelineResultSchema,
  PipelineResultsRequestSchema,
  PipelinesResponseSchema,
  PlanTypeSchema,
  PredictionSchema,
  PriceDataSchema,
  PrincipalTypeSchema,
  ProbabilisticSamplingSchema,
  ProcessStatusSchema,
  ProcessingStatusSchema,
  ProjectSchema,
  ProjectEvaluationSummarySchema,
  ProjectsSchema,
  PromptArgumentSchema,
  PromptTokensDetailsSchema,
  PromptsCapabilitySchema,
  PublicAuthenticationMethodSchema,
  PublicResourceVisibilitySchema,
  QueryDefinitionSchema,
  QueryInvocationBodySchema,
  QueryWorkflowResponseSchema,
  RRFRetrieverSchema,
  RangeSchema,
  RateLimitsOUTSchema,
  RawAudioSchema,
  ReactivateUserOUTSchema,
  ReadRequestSchema,
  ReasoningEffortSchema,
  RecordSortFieldSchema,
  ReferenceChunkSchema,
  RejectedDocumentResponseSchema,
  RemoveWorkspaceMembersINSchema,
  RemoveWorkspaceMembersOUTSchema,
  RequestedServiceTierSchema,
  ResetInvocationBodySchema,
  ResourceChunkSchema,
  ResourceLinkSchema,
  ResourceLinkChunkSchema,
  ResourceVisibilitySchema,
  ResourcesCapabilitySchema,
  ResponseBaseSchema,
  ResponseFormatSchema,
  ResponseFormatsSchema,
  ResponsesAnnotationContainerFileCitationSchema,
  ResponsesAnnotationFileCitationSchema,
  ResponsesAnnotationFilePathSchema,
  ResponsesAnnotationURLCitationSchema,
  ResponsesCallerDirectSchema,
  ResponsesCallerProgramSchema,
  ResponsesContentSchema,
  ResponsesCustomToolSchema,
  ResponsesEasyInputMessageSchema,
  ResponsesErrorSchema,
  ResponsesFormatJSONObjectSchema,
  ResponsesFormatTextSchema,
  ResponsesFormatTextJSONSchemaConfigSchema,
  ResponsesFunctionCallOutputSchema,
  ResponsesFunctionCallOutputCallerDirectSchema,
  ResponsesFunctionCallOutputCallerProgramSchema,
  ResponsesFunctionToolSchema,
  ResponsesFunctionToolCallSchema,
  ResponsesGrammarSchema,
  ResponsesIncompleteDetailsSchema,
  ResponsesInputFileSchema,
  ResponsesInputFileContentSchema,
  ResponsesInputImageSchema,
  ResponsesInputImageContentSchema,
  ResponsesInputTextSchema,
  ResponsesInputTextContentSchema,
  ResponsesInputTokensDetailsSchema,
  ResponsesMessageSchema,
  ResponsesMisalignmentSchema,
  ResponsesMisalignmentSteerSchema,
  ResponsesNamespaceToolSchema,
  ResponsesOutputMessageSchema,
  ResponsesOutputRefusalSchema,
  ResponsesOutputTextSchema,
  ResponsesOutputTextLogprobSchema,
  ResponsesOutputTextLogprobTopLogprobSchema,
  ResponsesOutputTokensDetailsSchema,
  ResponsesPromptCacheBreakpointSchema,
  ResponsesReasoningItemSchema,
  ResponsesSummarySchema,
  ResponsesSupportedReasoningSchema,
  ResponsesTextSchema,
  ResponsesTextConfigSchema,
  ResponsesToolChoiceFunctionSchema,
  ResponsesToolFunctionSchema,
  ResponsesUsageSchema,
  RestartConversationRequestSchema,
  RoleOutSchema,
  RolesOutSchema,
  RootsCapabilitySchema,
  RotateUnavailableReasonSchema,
  RunEvaluationSummarySchema,
  RunOptimizationRefSchema,
  RunOwnershipFilterSchema,
  RunProjectSummarySchema,
  RunStatisticsResponseSchema,
  SampleTypeSchema,
  SamplingCapabilitySchema,
  SamplingContextCapabilitySchema,
  SamplingToolsCapabilitySchema,
  ScalarMetricSchema,
  ScalarStatisticValueSchema,
  ScheduleCalendarSchema,
  ScheduleDefinitionSchema,
  ScheduleDefinitionOutputSchema,
  ScheduleFutureExecutionSchema,
  ScheduleIntervalSchema,
  ScheduleOverlapPolicySchema,
  SchedulePolicySchema,
  ScheduleRangeSchema,
  ScheduleRecentExecutionSchema,
  ScimSyncGroupActionOutSchema,
  ScimSyncGroupRefOutSchema,
  ScimSyncGroupUpdateActionOutSchema,
  ScimSyncGroupsSummaryOutSchema,
  ScimSyncMembershipActionOutSchema,
  ScimSyncRunStatusSchema,
  ScimSyncSummaryOutSchema,
  ScimSyncUserActionOutSchema,
  ScimSyncUserRefOutSchema,
  ScimSyncUsersSummaryOutSchema,
  ScoreFilterSchema,
  ScoreFilterGroupSchema,
  ScoreMetricSchema,
  ScoreOperatorSchema,
  ScoreSortInputSchema,
  ScorerSchema,
  ScorerKindSchema,
  ScorerSummarySchema,
  ScorerVersionSchema,
  SearchAllEvaluationRunsResponseSchema,
  SearchChunkResponseSchema,
  SearchHitResponseSchema,
  SearchRequestSchema,
  SearchResponseSchema,
  ServerCapabilitiesSchema,
  ServerLocaleSchema,
  ServerTasksCapabilitySchema,
  ServerTasksRequestsCapabilitySchema,
  ServiceAccountSchema,
  ServiceAccountRoleSchema,
  ServiceTierSchema,
  SetServiceAccountRolesRequestSchema,
  ShareEnumSchema,
  SharingSchema,
  SharingDeleteSchema,
  SharingRequestSchema,
  SignalDefinitionSchema,
  SignalInvocationBodySchema,
  SignalWorkflowResponseSchema,
  SimpleNumericStatisticSpecSchema,
  SipDestinationSchema,
  SortDirectionSchema,
  SourceSchema,
  SourceKindSchema,
  SpanDatasetMappingSchema,
  SpanDatasetMappingContractSchema,
  SpanDatasetSourceNamespaceSchema,
  SpanDatasetSourceReferenceSchema,
  SpanEvaluationsRequestSchema,
  SpansRequestSchema,
  SpeechAssistantTurnSchema,
  SpeechOutputFormatSchema,
  SpeechRequestSchema,
  SpeechUserTurnSchema,
  StaticOrganizationRolesSchema,
  StaticToolFillerSchema,
  StaticWorkspaceRolesSchema,
  StreamingDelayRangeSchema,
  SubscriptionStatusSchema,
  SummaryStatusSchema,
  SystemFilterSchema,
  SystemMessageSchema,
  SystemMessageContentChunksSchema,
  SystemNameFilterSchema,
  SystemNameFilterGroupSchema,
  SystemParamFilterSchema,
  SystemParamFilterGroupSchema,
  SystemParamOperatorSchema,
  SystemV2Schema,
  TagFilterSchema,
  TargetTypeSchema,
  TasksCallCapabilitySchema,
  TasksCancelCapabilitySchema,
  TasksCreateElicitationCapabilitySchema,
  TasksCreateMessageCapabilitySchema,
  TasksElicitationCapabilitySchema,
  TasksListCapabilitySchema,
  TasksSamplingCapabilitySchema,
  TasksToolsCapabilitySchema,
  TelemetrySpanReferenceSchema,
  TempoGetTraceResponseSchema,
  TempoTraceAttributeSchema,
  TempoTraceAttributeArrayContainerSchema,
  TempoTraceAttributeArrayElementSchema,
  TempoTraceAttributeArrayValueSchema,
  TempoTraceAttributeBoolValueSchema,
  TempoTraceAttributeDoubleValueSchema,
  TempoTraceAttributeIntValueSchema,
  TempoTraceAttributeStringValueSchema,
  TempoTraceBatchSchema,
  TempoTraceEventSchema,
  TempoTraceResourceSchema,
  TempoTraceScopeSchema,
  TempoTraceScopeKindSchema,
  TempoTraceScopeSpanSchema,
  TempoTraceSpanSchema,
  TextArrayFieldDefinitionSchema,
  TextChunkSchema,
  TextContentSchema,
  TextFieldDefinitionSchema,
  TextResourceContentsSchema,
  ThinkChunkSchema,
  TimeDimensionSchema,
  TimeSeriesMetricSchema,
  TimestampArrayFieldDefinitionSchema,
  TimestampFieldDefinitionSchema,
  TokenLimitsByModelSchema,
  ToolSchema,
  ToolAnnotationsSchema,
  ToolCallSchema,
  ToolCallConfirmationSchema,
  ToolChoiceEnumSchema,
  ToolConfigurationSchema,
  ToolExecutionSchema,
  ToolExecutionConfigurationSchema,
  ToolExecutionEntrySchema,
  ToolExecutionInfoSchema,
  ToolFileChunkSchema,
  ToolMessageSchema,
  ToolPropertiesSchema,
  ToolReferenceChunkSchema,
  ToolTypeSchema,
  ToolTypesSchema,
  ToolsCapabilitySchema,
  TopKTooLargeResponseSchema,
  TracesRequestSchema,
  TranscriptionResponseSchema,
  TranscriptionSegmentChunkSchema,
  TransferCallToolSchema,
  TransferTargetSchema,
  TriggerSchema,
  TriggerActionSchema,
  TriggerActionTypeSchema,
  TriggerEventSchema,
  TriggerEventListSchema,
  TriggerHandlerSchema,
  TriggerStatusValueSchema,
  TriggersOwnerTypeSchema,
  TurbineMetaSchema,
  TurbineToolLocaleSchema,
  TurbineToolMetaSchema,
  UnarchiveModelResponseSchema,
  UnsupportedStatisticsSchema,
  UpdateAgentRequestSchema,
  UpdateDatasetRecordPayloadRequestSchema,
  UpdateDatasetRecordPropertiesRequestSchema,
  UpdateDatasetRequestSchema,
  UpdateDefinitionSchema,
  UpdateDeploymentRequestSchema,
  UpdateDocumentRequestSchema,
  UpdateInvocationBodySchema,
  UpdateLibraryRequestSchema,
  UpdateManagedIndexRequestSchema,
  UpdateModelRequestSchema,
  UpdatePipelineRequestSchema,
  UpdateRunInfoSchema,
  UpdateServiceAccountRequestSchema,
  UpdateSummaryRequestSummarySchema,
  UpdateWorkflowResponseSchema,
  UpdateWorkspaceINSchema,
  UrlElicitationCapabilitySchema,
  UsageInfoSchema,
  UsageLimitsSchema,
  UsageOUTJSONSchema,
  UsageQueryAggregatesOUTSchema,
  UsageQueryINSchema,
  UsageQueryMetadataOUTSchema,
  UsageQueryOUTSchema,
  UsageQueryParamsOUTSchema,
  UsageQueryRowOUTSchema,
  UsageTypeSchema,
  UserIdentitySchema,
  UserIdentityApiKeySchema,
  UserIdentityOrganizationSchema,
  UserIdentityWorkspaceSchema,
  UserMessageSchema,
  UserOrganizationSchema,
  UserRoleSchema,
  UserWorkspaceSchema,
  ValidationErrorSchema,
  VectorDTypeSchema,
  VibeActiveUsersStatSchema,
  VibeCodeUsageDataJSONSchema,
  VibeConsumedTokensStatSchema,
  VibeNextEditActiveUsersStatSchema,
  VibeNextEditModifiedLOCStatSchema,
  VibeNextEditSuggestionStatSchema,
  VibeOrganizationStatsOUTSchema,
  VibeSessionDurationStatSchema,
  VibeSessionStatSchema,
  VibeToolCallsByNameStatSchema,
  VibeToolCallsStatSchema,
  VibeUserPromptsStatSchema,
  VibeWorkByAgentStatSchema,
  VibeWorkByAgentStatsOUTSchema,
  VibeWorkByTimeStatSchema,
  VibeWorkByTimeStatsOUTSchema,
  VibeWorkByUserStatSchema,
  VibeWorkByUserStatsOUTSchema,
  VibeWorkspaceStatsOUTSchema,
  VoiceAgentCustomConnectorSchema,
  VoiceAgentDocumentLibraryToolSchema,
  VoiceAgentFunctionToolSchema,
  VoiceAgentFunctionToolRequestSchema,
  VoiceAgentWebSearchToolSchema,
  VoiceCreateRequestSchema,
  VoiceGenderSchema,
  VoiceKindSchema,
  VoiceListResponseSchema,
  VoiceResponseSchema,
  VoiceUpdateRequestSchema,
  WebSearchPremiumToolSchema,
  WebSearchToolSchema,
  WebhookSchema,
  WebhookProviderSchema,
  WebhookSignatureEncodingSchema,
  WebhookSignatureHashAlgorithmSchema,
  WebhookSigningSecretSchema,
  WhoamiOrganizationSchema,
  WhoamiResponseSchema,
  WhoamiServiceAccountPrincipalSchema,
  WhoamiUserPrincipalSchema,
  WorkflowSchema,
  WorkflowArchiveResponseSchema,
  WorkflowBasicDefinitionSchema,
  WorkflowBulkArchiveRequestSchema,
  WorkflowBulkArchiveResponseSchema,
  WorkflowBulkErrorSchema,
  WorkflowBulkUnarchiveRequestSchema,
  WorkflowBulkUnarchiveResponseSchema,
  WorkflowCodeDefinitionSchema,
  WorkflowExecutionCanceledAttributesSchema,
  WorkflowExecutionCanceledResponseSchema,
  WorkflowExecutionCompletedAttributesResponseSchema,
  WorkflowExecutionCompletedResponseSchema,
  WorkflowExecutionContinuedAsNewAttributesResponseSchema,
  WorkflowExecutionContinuedAsNewResponseSchema,
  WorkflowExecutionFailedAttributesSchema,
  WorkflowExecutionFailedResponseSchema,
  WorkflowExecutionListResponseSchema,
  WorkflowExecutionProgressTraceEventSchema,
  WorkflowExecutionRequestSchema,
  WorkflowExecutionResponseSchema,
  WorkflowExecutionStartedAttributesResponseSchema,
  WorkflowExecutionStartedResponseSchema,
  WorkflowExecutionStatusSchema,
  WorkflowExecutionSyncResponseSchema,
  WorkflowExecutionTraceEventSchema,
  WorkflowExecutionTraceEventsResponseSchema,
  WorkflowExecutionTraceOTelResponseSchema,
  WorkflowExecutionTraceSummaryAttributesValuesSchema,
  WorkflowExecutionTraceSummaryResponseSchema,
  WorkflowExecutionTraceSummarySpanSchema,
  WorkflowExecutionWithoutResultResponseSchema,
  WorkflowGetResponseSchema,
  WorkflowListResponseSchema,
  WorkflowMetadataSchema,
  WorkflowMetricsSchema,
  WorkflowRegistrationSchema,
  WorkflowRegistrationGetResponseSchema,
  WorkflowRegistrationListResponseSchema,
  WorkflowRegistrationWithWorkerStatusSchema,
  WorkflowScheduleListResponseSchema,
  WorkflowSchedulePauseRequestSchema,
  WorkflowScheduleRequestSchema,
  WorkflowScheduleResponseSchema,
  WorkflowScheduleTriggerRequestSchema,
  WorkflowScheduleUpdateRequestSchema,
  WorkflowTagsAddRequestSchema,
  WorkflowTaskFailedAttributesSchema,
  WorkflowTaskFailedResponseSchema,
  WorkflowTaskTimedOutAttributesSchema,
  WorkflowTaskTimedOutResponseSchema,
  WorkflowTypeSchema,
  WorkflowUnarchiveResponseSchema,
  WorkflowUpdateRequestSchema,
  WorkflowUpdateResponseSchema,
  WorkflowWithWorkerStatusSchema,
  WorkflowsWorkerSpecUpdateSchema,
  WorkspaceEnrichedOUTSchema,
  WorkspaceOUTSchema,
  WorkspaceRoleSchema,
  WorkspaceRoleRefSchema,
  WorkspaceSpendLimitOUTSchema,
  WorkspacesOutSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    APIKeyActions: APIKeyActionsSchema,
    APIKeyAuth: APIKeyAuthSchema,
    APIKeyExtendedOUT: APIKeyExtendedOUTSchema,
    APIKeyOUT: APIKeyOUTSchema,
    APIKeyProduct: APIKeyProductSchema,
    APIKeysExtendedOUT: APIKeysExtendedOUTSchema,
    APIPlan: APIPlanSchema,
    AcceptedDocumentResponse: AcceptedDocumentResponseSchema,
    ActionAvailable: ActionAvailableSchema,
    ActionUnavailableDeleteUnavailableReason: ActionUnavailableDeleteUnavailableReasonSchema,
    ActionUnavailableRotateUnavailableReason: ActionUnavailableRotateUnavailableReasonSchema,
    ActivityTaskCompletedAttributesResponse: ActivityTaskCompletedAttributesResponseSchema,
    ActivityTaskCompletedResponse: ActivityTaskCompletedResponseSchema,
    ActivityTaskFailedAttributes: ActivityTaskFailedAttributesSchema,
    ActivityTaskFailedResponse: ActivityTaskFailedResponseSchema,
    ActivityTaskRetryingAttributes: ActivityTaskRetryingAttributesSchema,
    ActivityTaskRetryingResponse: ActivityTaskRetryingResponseSchema,
    ActivityTaskStartedAttributesResponse: ActivityTaskStartedAttributesResponseSchema,
    ActivityTaskStartedResponse: ActivityTaskStartedResponseSchema,
    ActorType: ActorTypeSchema,
    AddOrUpdateUsersToWorkspaceOUT: AddOrUpdateUsersToWorkspaceOUTSchema,
    AddUsersToWorkspaceOUT: AddUsersToWorkspaceOUTSchema,
    AdminApiKeyUsageOut: AdminApiKeyUsageOutSchema,
    AdminApiKeysUsageOut: AdminApiKeysUsageOutSchema,
    AdminAssignGroupToWorkspaceIn: AdminAssignGroupToWorkspaceInSchema,
    AdminAssignUsersToGroupIn: AdminAssignUsersToGroupInSchema,
    AdminCreateAPIKeyIN: AdminCreateAPIKeyINSchema,
    AdminHeldByOut: AdminHeldByOutSchema,
    AdminLimitErrorOut: AdminLimitErrorOutSchema,
    AdminLimitIn: AdminLimitInSchema,
    AdminLimitOut: AdminLimitOutSchema,
    AdminLimitUpdateIn: AdminLimitUpdateInSchema,
    AdminLimitsOut: AdminLimitsOutSchema,
    AdminOrganizationMemberOUT: AdminOrganizationMemberOUTSchema,
    AdminOrganizationMemberUpdate: AdminOrganizationMemberUpdateSchema,
    AdminProvisionGroupToWorkspaceIn: AdminProvisionGroupToWorkspaceInSchema,
    AdminScimSyncActiveRunOUT: AdminScimSyncActiveRunOUTSchema,
    AdminScimSyncConfig: AdminScimSyncConfigSchema,
    AdminScimSyncRunOUT: AdminScimSyncRunOUTSchema,
    AdminScimSyncTriggerIN: AdminScimSyncTriggerINSchema,
    AdminScimSyncTriggerOUT: AdminScimSyncTriggerOUTSchema,
    AdminUpdateGroupWorkspaceAssignmentIn: AdminUpdateGroupWorkspaceAssignmentInSchema,
    AdminUpdateUserGroupIn: AdminUpdateUserGroupInSchema,
    AdminUpdateUserGroupOrganizationRoleIn: AdminUpdateUserGroupOrganizationRoleInSchema,
    AdminUsageQueryFilter: AdminUsageQueryFilterSchema,
    AdminUserGroupIn: AdminUserGroupInSchema,
    AdminUserGroupMemberOut: AdminUserGroupMemberOutSchema,
    AdminUserGroupMembersOut: AdminUserGroupMembersOutSchema,
    AdminUserGroupOut: AdminUserGroupOutSchema,
    AdminUserGroupsOut: AdminUserGroupsOutSchema,
    AdminUserOUT: AdminUserOUTSchema,
    AdminUserUsageOut: AdminUserUsageOutSchema,
    AdminUserWorkspacesOUT: AdminUserWorkspacesOUTSchema,
    AdminUsersUsageOut: AdminUsersUsageOutSchema,
    AdminWorkspaceGroupGrantOUT: AdminWorkspaceGroupGrantOUTSchema,
    AdminWorkspaceIn: AdminWorkspaceInSchema,
    AdminWorkspaceMemberIN: AdminWorkspaceMemberINSchema,
    AdminWorkspaceMemberOUT: AdminWorkspaceMemberOUTSchema,
    AdminWorkspaceMemberSingleIN: AdminWorkspaceMemberSingleINSchema,
    AdminWorkspaceMemberUpsertIN: AdminWorkspaceMemberUpsertINSchema,
    AdminWorkspaceMemberUpsertSingleIN: AdminWorkspaceMemberUpsertSingleINSchema,
    AdminWorkspaceUsersOUT: AdminWorkspaceUsersOUTSchema,
    Agent: AgentSchema,
    AgentAliasResponse: AgentAliasResponseSchema,
    AgentConversation: AgentConversationSchema,
    AgentHandoffEntry: AgentHandoffEntrySchema,
    AgentListPage: AgentListPageSchema,
    AgentsCompletionRequest: AgentsCompletionRequestSchema,
    Aggregation: AggregationSchema,
    AggregationMeta: AggregationMetaSchema,
    AggregationRequest: AggregationRequestSchema,
    AggregationRow: AggregationRowSchema,
    AmazonConnectContact: AmazonConnectContactSchema,
    And: AndSchema,
    Annotations: AnnotationsSchema,
    ApiEndpoint: ApiEndpointSchema,
    ApiObjectType: ApiObjectTypeSchema,
    ApiZone: ApiZoneSchema,
    AppendConversationRequest: AppendConversationRequestSchema,
    AppliedLimitsOut: AppliedLimitsOutSchema,
    ArchiveModelResponse: ArchiveModelResponseSchema,
    AssignableServiceAccountRole: AssignableServiceAccountRoleSchema,
    AssistantMessage: AssistantMessageSchema,
    AttributeHashSampling: AttributeHashSamplingSchema,
    AudioAgentConfigurationRequest: AudioAgentConfigurationRequestSchema,
    AudioAgentConfigurationResponseConfig: AudioAgentConfigurationResponseConfigSchema,
    AudioAgentCreateRequest: AudioAgentCreateRequestSchema,
    AudioAgentListPage: AudioAgentListPageSchema,
    AudioAgentResponse: AudioAgentResponseSchema,
    AudioAgentSessionListPage: AudioAgentSessionListPageSchema,
    AudioAgentSessionSummary: AudioAgentSessionSummarySchema,
    AudioAgentUpdateRequest: AudioAgentUpdateRequestSchema,
    AudioAssistantTranscriptTurn: AudioAssistantTranscriptTurnSchema,
    AudioChunk: AudioChunkSchema,
    AudioContent: AudioContentSchema,
    AudioInactivityConfig: AudioInactivityConfigSchema,
    AudioLLMConfig: AudioLLMConfigSchema,
    AudioLatencyBreakdownAssistant: AudioLatencyBreakdownAssistantSchema,
    AudioLatencyBreakdownUser: AudioLatencyBreakdownUserSchema,
    AudioSTTConfig: AudioSTTConfigSchema,
    AudioSessionCreateRequest: AudioSessionCreateRequestSchema,
    AudioSessionCreateResponse: AudioSessionCreateResponseSchema,
    AudioSessionPhoneCall: AudioSessionPhoneCallSchema,
    AudioSessionPhoneNumber: AudioSessionPhoneNumberSchema,
    AudioSessionResponse: AudioSessionResponseSchema,
    AudioSessionTurnUpdate: AudioSessionTurnUpdateSchema,
    AudioSessionUpdateRequest: AudioSessionUpdateRequestSchema,
    AudioSessionUpdateResponse: AudioSessionUpdateResponseSchema,
    AudioSpeechCapabilities: AudioSpeechCapabilitiesSchema,
    AudioTTSConfig: AudioTTSConfigSchema,
    AudioToolCall: AudioToolCallSchema,
    AudioToolTranscriptTurn: AudioToolTranscriptTurnSchema,
    AudioToolTranscriptTurnStatus: AudioToolTranscriptTurnStatusSchema,
    AudioTranscriptionCapabilities: AudioTranscriptionCapabilitiesSchema,
    AudioTurnConfig: AudioTurnConfigSchema,
    AudioTurnDetectionConfig: AudioTurnDetectionConfigSchema,
    AudioUserTranscriptTurn: AudioUserTranscriptTurnSchema,
    AuditLogEventType: AuditLogEventTypeSchema,
    AuditLogOut: AuditLogOutSchema,
    AuthData: AuthDataSchema,
    AuthStatus: AuthStatusSchema,
    AuthUrlResponse: AuthUrlResponseSchema,
    AuthenticationConfiguration: AuthenticationConfigurationSchema,
    AuthenticationType: AuthenticationTypeSchema,
    BaseModelCard: BaseModelCardSchema,
    BaseTaskStatus: BaseTaskStatusSchema,
    BaseWorkspaceMemberIN: BaseWorkspaceMemberINSchema,
    BasicModelUsageDataJSON: BasicModelUsageDataJSONSchema,
    BatchError: BatchErrorSchema,
    BatchExecutionBody: BatchExecutionBodySchema,
    BatchExecutionResponse: BatchExecutionResponseSchema,
    BatchExecutionResult: BatchExecutionResultSchema,
    BatchJob: BatchJobSchema,
    BatchJobStatus: BatchJobStatusSchema,
    BatchRequest: BatchRequestSchema,
    BearerAuthMethod: BearerAuthMethodSchema,
    BlobResourceContents: BlobResourceContentsSchema,
    BoolArrayFieldDefinition: BoolArrayFieldDefinitionSchema,
    BoolFieldDefinition: BoolFieldDefinitionSchema,
    BudgetDetail: BudgetDetailSchema,
    BuiltInConnectors: BuiltInConnectorsSchema,
    CategoricalStatistics: CategoricalStatisticsSchema,
    ChatClassificationRequest: ChatClassificationRequestSchema,
    ChatClassificationRequestInputs: ChatClassificationRequestInputsSchema,
    ChatCompletionChoice: ChatCompletionChoiceSchema,
    ChatCompletionRequest: ChatCompletionRequestSchema,
    ChatCompletionResponse: ChatCompletionResponseSchema,
    ChatCompletionResponseBase: ChatCompletionResponseBaseSchema,
    ChatCompletionResponseChoiceLogprobs: ChatCompletionResponseChoiceLogprobsSchema,
    ChatCompletionResponseTokenLogprobs: ChatCompletionResponseTokenLogprobsSchema,
    ChatCompletionResponseTokenLogprobsTopK: ChatCompletionResponseTokenLogprobsTopKSchema,
    ChatModerationRequest: ChatModerationRequestSchema,
    ChatPlan: ChatPlanSchema,
    ClassificationRequest: ClassificationRequestSchema,
    ClassificationResponse: ClassificationResponseSchema,
    ClassificationStatisticSpec: ClassificationStatisticSpecSchema,
    ClassificationTargetResult: ClassificationTargetResultSchema,
    ClassifierFineTunedModel: ClassifierFineTunedModelSchema,
    ClassifierTargetResult: ClassifierTargetResultSchema,
    ClientCapabilities: ClientCapabilitiesSchema,
    ClientSecret: ClientSecretSchema,
    ClientSessionPurpose: ClientSessionPurposeSchema,
    ClientTasksCapability: ClientTasksCapabilitySchema,
    ClientTasksRequestsCapability: ClientTasksRequestsCapabilitySchema,
    CodeInterpreterTool: CodeInterpreterToolSchema,
    CodePlan: CodePlanSchema,
    CompletionArgs: CompletionArgsSchema,
    CompletionArgsStop: CompletionArgsStopSchema,
    CompletionFineTunedModel: CompletionFineTunedModelSchema,
    CompletionsCapability: CompletionsCapabilitySchema,
    ConfusionMatrix: ConfusionMatrixSchema,
    ConnectionCredentialsInput: ConnectionCredentialsInputSchema,
    ConnectionPreference: ConnectionPreferenceSchema,
    Connector: ConnectorSchema,
    ConnectorAuthenticationHeader: ConnectorAuthenticationHeaderSchema,
    ConnectorCallToolRequest: ConnectorCallToolRequestSchema,
    ConnectorErrorCode: ConnectorErrorCodeSchema,
    ConnectorErrorResponse: ConnectorErrorResponseSchema,
    ConnectorLocale: ConnectorLocaleSchema,
    ConnectorOpenApiSpec: ConnectorOpenApiSpecSchema,
    ConnectorSupportedLanguage: ConnectorSupportedLanguageSchema,
    ConnectorTool: ConnectorToolSchema,
    ConnectorToolCallMetadata: ConnectorToolCallMetadataSchema,
    ConnectorToolCallResponse: ConnectorToolCallResponseSchema,
    ConnectorToolLocale: ConnectorToolLocaleSchema,
    ConnectorToolResultMetadata: ConnectorToolResultMetadataSchema,
    ConnectorsQueryFilters: ConnectorsQueryFiltersSchema,
    ConsumerType: ConsumerTypeSchema,
    ContentChunk: ContentChunkSchema,
    ContentSearchFilter: ContentSearchFilterSchema,
    ContentSearchFilterGroup: ContentSearchFilterGroupSchema,
    ContentSearchOperator: ContentSearchOperatorSchema,
    ConversationAppendRequest: ConversationAppendRequestSchema,
    ConversationHistory: ConversationHistorySchema,
    ConversationInputs: ConversationInputsSchema,
    ConversationMessages: ConversationMessagesSchema,
    ConversationRequest: ConversationRequestSchema,
    ConversationRequestBase: ConversationRequestBaseSchema,
    ConversationResponse: ConversationResponseSchema,
    ConversationRestartRequest: ConversationRestartRequestSchema,
    ConversationRestartStreamRequest: ConversationRestartStreamRequestSchema,
    ConversationStreamRequest: ConversationStreamRequestSchema,
    ConversationUsageInfo: ConversationUsageInfoSchema,
    CountResponseInputTokensRequest: CountResponseInputTokensRequestSchema,
    CountResponseInputTokensResponse: CountResponseInputTokensResponseSchema,
    CreateAgentRequest: CreateAgentRequestSchema,
    CreateBatchJobRequest: CreateBatchJobRequestSchema,
    CreateConnectorRequest: CreateConnectorRequestSchema,
    CreateDatasetRecordRequest: CreateDatasetRecordRequestSchema,
    CreateDatasetRecordsItem: CreateDatasetRecordsItemSchema,
    CreateDatasetRecordsRequest: CreateDatasetRecordsRequestSchema,
    CreateDatasetRecordsResponse: CreateDatasetRecordsResponseSchema,
    CreateDatasetRequest: CreateDatasetRequestSchema,
    CreateDeploymentArchiveRequest: CreateDeploymentArchiveRequestSchema,
    CreateDeploymentRequest: CreateDeploymentRequestSchema,
    CreateFileResponse: CreateFileResponseSchema,
    CreateHTTPConnectorRequest: CreateHTTPConnectorRequestSchema,
    CreateIngestionPipelineConfigurationRequest: CreateIngestionPipelineConfigurationRequestSchema,
    CreateLibraryRequest: CreateLibraryRequestSchema,
    CreateManagedIndexRequest: CreateManagedIndexRequestSchema,
    CreatePipelineRequest: CreatePipelineRequestSchema,
    CreateRealtimeSessionRequest: CreateRealtimeSessionRequestSchema,
    CreateRealtimeSessionResponse: CreateRealtimeSessionResponseSchema,
    CreateResponseRequest: CreateResponseRequestSchema,
    CreateResponseResponse: CreateResponseResponseSchema,
    CreateScorerRequest: CreateScorerRequestSchema,
    CreateServiceAccountRequest: CreateServiceAccountRequestSchema,
    CreateTrigger: CreateTriggerSchema,
    CreateTriggerAction: CreateTriggerActionSchema,
    CreateWebhook: CreateWebhookSchema,
    CredentialsCreateOrUpdate: CredentialsCreateOrUpdateSchema,
    CredentialsResponse: CredentialsResponseSchema,
    CredentialsStatus: CredentialsStatusSchema,
    CredentialsStatusErrorReason: CredentialsStatusErrorReasonSchema,
    Currency: CurrencySchema,
    CustomConnector: CustomConnectorSchema,
    CustomEmbeddingModel: CustomEmbeddingModelSchema,
    CustomTaskCanceledAttributes: CustomTaskCanceledAttributesSchema,
    CustomTaskCanceledResponse: CustomTaskCanceledResponseSchema,
    CustomTaskCompletedAttributesResponse: CustomTaskCompletedAttributesResponseSchema,
    CustomTaskCompletedResponse: CustomTaskCompletedResponseSchema,
    CustomTaskFailedAttributes: CustomTaskFailedAttributesSchema,
    CustomTaskFailedResponse: CustomTaskFailedResponseSchema,
    CustomTaskInProgressAttributesResponse: CustomTaskInProgressAttributesResponseSchema,
    CustomTaskInProgressResponse: CustomTaskInProgressResponseSchema,
    CustomTaskStartedAttributesResponse: CustomTaskStartedAttributesResponseSchema,
    CustomTaskStartedResponse: CustomTaskStartedResponseSchema,
    CustomTaskTimedOutAttributes: CustomTaskTimedOutAttributesSchema,
    CustomTaskTimedOutResponse: CustomTaskTimedOutResponseSchema,
    Dataset: DatasetSchema,
    DatasetImportResult: DatasetImportResultSchema,
    DatasetImportTask: DatasetImportTaskSchema,
    DatasetPreview: DatasetPreviewSchema,
    DatasetQuery: DatasetQuerySchema,
    DatasetQuerySplit: DatasetQuerySplitSchema,
    DatasetRecord: DatasetRecordSchema,
    DatasetRecordPayload: DatasetRecordPayloadSchema,
    DatasetRecordSource: DatasetRecordSourceSchema,
    DeactivateUserOUT: DeactivateUserOUTSchema,
    DeleteAPIKeyOUT: DeleteAPIKeyOUTSchema,
    DeleteBatchJobResponse: DeleteBatchJobResponseSchema,
    DeleteDatasetRecordsRequest: DeleteDatasetRecordsRequestSchema,
    DeleteDocumentsRequest: DeleteDocumentsRequestSchema,
    DeleteDocumentsResponse: DeleteDocumentsResponseSchema,
    DeleteFileResponse: DeleteFileResponseSchema,
    DeleteManagedIndexResponse: DeleteManagedIndexResponseSchema,
    DeleteModelResponse: DeleteModelResponseSchema,
    DeleteOUT: DeleteOUTSchema,
    DeleteUnavailableReason: DeleteUnavailableReasonSchema,
    DeltaMessage: DeltaMessageSchema,
    DenseVectorFieldDefinition: DenseVectorFieldDefinitionSchema,
    DeploymentArchiveResponse: DeploymentArchiveResponseSchema,
    DeploymentArchiveUploadResponse: DeploymentArchiveUploadResponseSchema,
    DeploymentBuildState: DeploymentBuildStateSchema,
    DeploymentDetailResponse: DeploymentDetailResponseSchema,
    DeploymentK8sBackendSpec: DeploymentK8sBackendSpecSchema,
    DeploymentListResponse: DeploymentListResponseSchema,
    DeploymentLocation: DeploymentLocationSchema,
    DeploymentLogRecord: DeploymentLogRecordSchema,
    DeploymentLogSearchResponse: DeploymentLogSearchResponseSchema,
    DeploymentMistralCloudBackendSpec: DeploymentMistralCloudBackendSpecSchema,
    DeploymentObservedState: DeploymentObservedStateSchema,
    DeploymentResourceConfig: DeploymentResourceConfigSchema,
    DeploymentResourceConfigUpdate: DeploymentResourceConfigUpdateSchema,
    DeploymentResponse: DeploymentResponseSchema,
    DeploymentSecretBinding: DeploymentSecretBindingSchema,
    DeploymentWorkerListResponse: DeploymentWorkerListResponseSchema,
    DeploymentWorkerResponse: DeploymentWorkerResponseSchema,
    DeploymentWorkerSpecInput: DeploymentWorkerSpecInputSchema,
    DeploymentWorkerSpecResponse: DeploymentWorkerSpecResponseSchema,
    DetectionDefinitionV1: DetectionDefinitionV1Schema,
    DetectionPattern: DetectionPatternSchema,
    DisplayFormat: DisplayFormatSchema,
    DisplaySpec: DisplaySpecSchema,
    DistanceMetric: DistanceMetricSchema,
    Document: DocumentSchema,
    DocumentFieldErrorResponse: DocumentFieldErrorResponseSchema,
    DocumentLibraryTool: DocumentLibraryToolSchema,
    DocumentTextContent: DocumentTextContentSchema,
    DocumentURLChunk: DocumentURLChunkSchema,
    EditScorerRequest: EditScorerRequestSchema,
    ElicitationCapability: ElicitationCapabilitySchema,
    EmbeddedResource: EmbeddedResourceSchema,
    EmbeddingDtype: EmbeddingDtypeSchema,
    EmbeddingInput: EmbeddingInputSchema,
    EmbeddingMismatchResponse: EmbeddingMismatchResponseSchema,
    EmbeddingRequest: EmbeddingRequestSchema,
    EmbeddingResponse: EmbeddingResponseSchema,
    EmbeddingResponseData: EmbeddingResponseDataSchema,
    EncodedPayloadOptions: EncodedPayloadOptionsSchema,
    EncodingFormat: EncodingFormatSchema,
    EncryptedPatchValue: EncryptedPatchValueSchema,
    EntityType: EntityTypeSchema,
    EnumConstraints: EnumConstraintsSchema,
    Equal: EqualSchema,
    EvaluationBooleanResultSpec: EvaluationBooleanResultSpecSchema,
    EvaluationCategoricalResultSpec: EvaluationCategoricalResultSpecSchema,
    EvaluationNumericResultSpec: EvaluationNumericResultSpecSchema,
    EvaluationResultSpec: EvaluationResultSpecSchema,
    EvaluationRunFilterInput: EvaluationRunFilterInputSchema,
    EvaluationRunGenerationV2: EvaluationRunGenerationV2Schema,
    EvaluationRunOutputRecordV2: EvaluationRunOutputRecordV2Schema,
    EvaluationRunRecordFilterInput: EvaluationRunRecordFilterInputSchema,
    EvaluationRunRecordV2Response: EvaluationRunRecordV2ResponseSchema,
    EvaluationRunRunScoreV2: EvaluationRunRunScoreV2Schema,
    EvaluationRunScoreV2: EvaluationRunScoreV2Schema,
    EvaluationRunV2Response: EvaluationRunV2ResponseSchema,
    EvaluationRunV2WithRefsResponse: EvaluationRunV2WithRefsResponseSchema,
    EvaluationV2: EvaluationV2Schema,
    EvaluationsV2: EvaluationsV2Schema,
    EvaluatorStatistics: EvaluatorStatisticsSchema,
    EvaluatorV2: EvaluatorV2Schema,
    EventProgressStatus: EventProgressStatusSchema,
    EventType: EventTypeSchema,
    ExecutionConfig: ExecutionConfigSchema,
    ExecutionLogRecord: ExecutionLogRecordSchema,
    ExecutionLogSearchResponse: ExecutionLogSearchResponseSchema,
    ExecutionTraceInfoResponse: ExecutionTraceInfoResponseSchema,
    ExportDatasetResponse: ExportDatasetResponseSchema,
    ExportDefinitionV1: ExportDefinitionV1Schema,
    ExtendedOAuthServerMetadata: ExtendedOAuthServerMetadataSchema,
    FIMCompletionRequest: FIMCompletionRequestSchema,
    FIMCompletionResponse: FIMCompletionResponseSchema,
    FTClassifierLossFunction: FTClassifierLossFunctionSchema,
    FTModelCard: FTModelCardSchema,
    Failure: FailureSchema,
    FeedResultGetLog: FeedResultGetLogSchema,
    FeedResultGetPipelineResult: FeedResultGetPipelineResultSchema,
    FeedResultGetSpan: FeedResultGetSpanSchema,
    FeedResultGetSpanEvaluation: FeedResultGetSpanEvaluationSchema,
    FeedResultGetTrace: FeedResultGetTraceSchema,
    FieldSortInput: FieldSortInputSchema,
    FileChunk: FileChunkSchema,
    FilePurpose: FilePurposeSchema,
    FileSchema: FileSchemaSchema,
    FileVisibility: FileVisibilitySchema,
    FilterCombinator: FilterCombinatorSchema,
    FineTunedModelCapabilities: FineTunedModelCapabilitiesSchema,
    FineTuningDataJSON: FineTuningDataJSONSchema,
    FloatArrayFieldDefinition: FloatArrayFieldDefinitionSchema,
    FloatConstraints: FloatConstraintsSchema,
    FloatFieldDefinition: FloatFieldDefinitionSchema,
    FormElicitationCapability: FormElicitationCapabilitySchema,
    Function: FunctionSchema,
    FunctionCall: FunctionCallSchema,
    FunctionCallEntry: FunctionCallEntrySchema,
    FunctionCallEntryArguments: FunctionCallEntryArgumentsSchema,
    FunctionName: FunctionNameSchema,
    FunctionRequest: FunctionRequestSchema,
    FunctionResultEntry: FunctionResultEntrySchema,
    FunctionTool: FunctionToolSchema,
    GeneratedToolFiller: GeneratedToolFillerSchema,
    GetBudgetResponse: GetBudgetResponseSchema,
    GetFileResponse: GetFileResponseSchema,
    GetLog: GetLogSchema,
    GetLogFieldOptions: GetLogFieldOptionsSchema,
    GetLogFields: GetLogFieldsSchema,
    GetLogs: GetLogsSchema,
    GetPipelineResultFields: GetPipelineResultFieldsSchema,
    GetPipelineResults: GetPipelineResultsSchema,
    GetSignedUrlResponse: GetSignedUrlResponseSchema,
    GetSpan: GetSpanSchema,
    GetSpanEvaluation: GetSpanEvaluationSchema,
    GetSpanEvaluationFieldOptions: GetSpanEvaluationFieldOptionsSchema,
    GetSpanEvaluationFields: GetSpanEvaluationFieldsSchema,
    GetSpanEvaluations: GetSpanEvaluationsSchema,
    GetSpanFieldOptions: GetSpanFieldOptionsSchema,
    GetSpanFields: GetSpanFieldsSchema,
    GetSpans: GetSpansSchema,
    GetSubscriptionResponse: GetSubscriptionResponseSchema,
    GetSummaryResponseSummary: GetSummaryResponseSummarySchema,
    GetTrace: GetTraceSchema,
    GetTraceFieldOptions: GetTraceFieldOptionsSchema,
    GetTraceFields: GetTraceFieldsSchema,
    GetTraces: GetTracesSchema,
    GitCommitAuthor: GitCommitAuthorSchema,
    GitCommitMetadata: GitCommitMetadataSchema,
    GlobalHeaderValue: GlobalHeaderValueSchema,
    GoalResult: GoalResultSchema,
    GoalResultItem: GoalResultItemSchema,
    GoalSpec: GoalSpecSchema,
    GoalStatus: GoalStatusSchema,
    GoalStatusFilter: GoalStatusFilterSchema,
    GoalStatusFilterGroup: GoalStatusFilterGroupSchema,
    Granularity: GranularitySchema,
    GrepMode: GrepModeSchema,
    GrepRequest: GrepRequestSchema,
    GroupLimitKind: GroupLimitKindSchema,
    GroupWorkspaceAssignmentOut: GroupWorkspaceAssignmentOutSchema,
    GroupWorkspaceAssignmentsOut: GroupWorkspaceAssignmentsOutSchema,
    GuardrailConfig: GuardrailConfigSchema,
    HTTPConnector: HTTPConnectorSchema,
    HTTPStatus: HTTPStatusSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    HangUpTool: HangUpToolSchema,
    IPAPhoneme: IPAPhonemeSchema,
    ImageContent: ImageContentSchema,
    ImageDetail: ImageDetailSchema,
    ImageGenerationTool: ImageGenerationToolSchema,
    ImageURL: ImageURLSchema,
    ImageURLChunk: ImageURLChunkSchema,
    ImportDatasetFromDatasetRequest: ImportDatasetFromDatasetRequestSchema,
    ImportDatasetFromFileRequest: ImportDatasetFromFileRequestSchema,
    ImportDatasetFromSpansRequest: ImportDatasetFromSpansRequestSchema,
    In: InSchema,
    IncorrectFieldTypeResponse: IncorrectFieldTypeResponseSchema,
    IngestDocumentsRequest: IngestDocumentsRequestSchema,
    IngestDocumentsResponse: IngestDocumentsResponseSchema,
    IngestionPipelineConfiguration: IngestionPipelineConfigurationSchema,
    InputEntries: InputEntriesSchema,
    InstructRequest: InstructRequestSchema,
    IntArrayFieldDefinition: IntArrayFieldDefinitionSchema,
    IntFieldDefinition: IntFieldDefinitionSchema,
    JSONPatch: JSONPatchSchema,
    JSONPatchAdd: JSONPatchAddSchema,
    JSONPatchAppend: JSONPatchAppendSchema,
    JSONPatchPayloadResponse: JSONPatchPayloadResponseSchema,
    JSONPatchPayloadValueResponse: JSONPatchPayloadValueResponseSchema,
    JSONPatchRemove: JSONPatchRemoveSchema,
    JSONPatchReplace: JSONPatchReplaceSchema,
    JSONPayloadResponse: JSONPayloadResponseSchema,
    JsonFieldDefinition: JsonFieldDefinitionSchema,
    JsonSchema: JsonSchemaSchema,
    JsonValue: JsonValueSchema,
    JudgeDefinitionV1: JudgeDefinitionV1Schema,
    KeywordArrayFieldDefinition: KeywordArrayFieldDefinitionSchema,
    KeywordFieldDefinition: KeywordFieldDefinitionSchema,
    KeywordRetriever: KeywordRetrieverSchema,
    LagoEventType: LagoEventTypeSchema,
    LibrariesAPIUsageDataJSON: LibrariesAPIUsageDataJSONSchema,
    Library: LibrarySchema,
    LimitAnchor: LimitAnchorSchema,
    LimitErrorCode: LimitErrorCodeSchema,
    LimitPeriod: LimitPeriodSchema,
    LimitProduct: LimitProductSchema,
    LimitScope: LimitScopeSchema,
    LimitsContext: LimitsContextSchema,
    LimitsOUT: LimitsOUTSchema,
    ListAssignableServiceAccountRolesResponse: ListAssignableServiceAccountRolesResponseSchema,
    ListBatchJobsResponse: ListBatchJobsResponseSchema,
    ListDatasetImportTasksResponse: ListDatasetImportTasksResponseSchema,
    ListDatasetRecordsResponse: ListDatasetRecordsResponseSchema,
    ListDatasetsResponse: ListDatasetsResponseSchema,
    ListDocumentsResponse: ListDocumentsResponseSchema,
    ListEvaluationRunRecordsResponse: ListEvaluationRunRecordsResponseSchema,
    ListEvaluationRunsResponse: ListEvaluationRunsResponseSchema,
    ListFilesResponse: ListFilesResponseSchema,
    ListLibrariesResponse: ListLibrariesResponseSchema,
    ListManagedIndexesResponse: ListManagedIndexesResponseSchema,
    ListOptimizationTrialsResponse: ListOptimizationTrialsResponseSchema,
    ListOptimizationsResponse: ListOptimizationsResponseSchema,
    ListOrganizationsResponse: ListOrganizationsResponseSchema,
    ListScorersResponse: ListScorersResponseSchema,
    ListServiceAccountRolesResponse: ListServiceAccountRolesResponseSchema,
    ListServiceAccountsResponse: ListServiceAccountsResponseSchema,
    ListSharingResponse: ListSharingResponseSchema,
    ListWorkflowEventResponse: ListWorkflowEventResponseSchema,
    ListWorkspacesResponse: ListWorkspacesResponseSchema,
    LlmJudgeConfig: LlmJudgeConfigSchema,
    LlmJudgeParams: LlmJudgeParamsSchema,
    LlmJudgeReference: LlmJudgeReferenceSchema,
    LocationType: LocationTypeSchema,
    LoggingCapability: LoggingCapabilitySchema,
    LogicalExpression: LogicalExpressionSchema,
    LogsRequest: LogsRequestSchema,
    LongArrayFieldDefinition: LongArrayFieldDefinitionSchema,
    LongFieldDefinition: LongFieldDefinitionSchema,
    MCPConnector: MCPConnectorSchema,
    MCPPrompt: MCPPromptSchema,
    MCPResource: MCPResourceSchema,
    MCPServerAuthenticationRequirement: MCPServerAuthenticationRequirementSchema,
    MCPServerCard: MCPServerCardSchema,
    MCPServerCardMeta: MCPServerCardMetaSchema,
    MCPServerCardTool: MCPServerCardToolSchema,
    MCPServerIcon: MCPServerIconSchema,
    MCPServerRemote: MCPServerRemoteSchema,
    MCPServerRemoteHeader: MCPServerRemoteHeaderSchema,
    MCPServerRepository: MCPServerRepositorySchema,
    MCPSupportedLanguage: MCPSupportedLanguageSchema,
    MCPTool: MCPToolSchema,
    MCPToolMeta: MCPToolMetaSchema,
    MCPUIToolMeta: MCPUIToolMetaSchema,
    ManagedDeploymentResponse: ManagedDeploymentResponseSchema,
    ManagedIndexConfig: ManagedIndexConfigSchema,
    ManagedIndexFields: ManagedIndexFieldsSchema,
    ManagedIndexResponse: ManagedIndexResponseSchema,
    ManagedIndexStatus: ManagedIndexStatusSchema,
    MaxCandidatesTooSmallResponse: MaxCandidatesTooSmallResponseSchema,
    MemberStatus: MemberStatusSchema,
    MemberSubscriptionOUT: MemberSubscriptionOUTSchema,
    MemberWorkspaceInfo: MemberWorkspaceInfoSchema,
    MessageEntries: MessageEntriesSchema,
    MessageInputContentChunks: MessageInputContentChunksSchema,
    MessageInputEntry: MessageInputEntrySchema,
    MessageOutputContentChunks: MessageOutputContentChunksSchema,
    MessageOutputEntry: MessageOutputEntrySchema,
    MessageResponse: MessageResponseSchema,
    MetadataDict: MetadataDictSchema,
    MetadataFilter: MetadataFilterSchema,
    MetadataFilterGroup: MetadataFilterGroupSchema,
    MetricAggregation: MetricAggregationSchema,
    MetricDefinition: MetricDefinitionSchema,
    MetricDirectionSpec: MetricDirectionSpecSchema,
    MissingEmbeddingResponse: MissingEmbeddingResponseSchema,
    MissingFieldResponse: MissingFieldResponseSchema,
    MissingGoalItem: MissingGoalItemSchema,
    MistralEmbeddingModel: MistralEmbeddingModelSchema,
    MistralPromptMode: MistralPromptModeSchema,
    ModelCapabilities: ModelCapabilitiesSchema,
    ModelConversation: ModelConversationSchema,
    ModelList: ModelListSchema,
    ModerationDefinitionV1: ModerationDefinitionV1Schema,
    ModerationLLMAction: ModerationLLMActionSchema,
    ModerationLLMV1CategoryThresholds: ModerationLLMV1CategoryThresholdsSchema,
    ModerationLLMV1Config: ModerationLLMV1ConfigSchema,
    ModerationLLMV2CategoryThresholds: ModerationLLMV2CategoryThresholdsSchema,
    ModerationLLMV2Config: ModerationLLMV2ConfigSchema,
    ModerationObject: ModerationObjectSchema,
    ModerationRequest: ModerationRequestSchema,
    ModerationResponse: ModerationResponseSchema,
    NamedToolChoice: NamedToolChoiceSchema,
    NavigateRequest: NavigateRequestSchema,
    NavigationChunkResponse: NavigationChunkResponseSchema,
    NavigationDirection: NavigationDirectionSchema,
    NavigationResponse: NavigationResponseSchema,
    NearestNeighbourRetriever: NearestNeighbourRetrieverSchema,
    NetworkEncodedInput: NetworkEncodedInputSchema,
    NewUsageLimitIN: NewUsageLimitINSchema,
    NoneAuthMethod: NoneAuthMethodSchema,
    Not: NotSchema,
    NumericScoreMetric: NumericScoreMetricSchema,
    NumericStatistics: NumericStatisticsSchema,
    OAuth2AuthMethod: OAuth2AuthMethodSchema,
    OAuth2AuthorizationCodeAuthMethod: OAuth2AuthorizationCodeAuthMethodSchema,
    OAuth2ClientCredentialsAuthMethod: OAuth2ClientCredentialsAuthMethodSchema,
    OAuth2ClientCredentialsInput: OAuth2ClientCredentialsInputSchema,
    OAuth2GrantType: OAuth2GrantTypeSchema,
    OAuth2TokenAuth: OAuth2TokenAuthSchema,
    OAuth2TokenEndpointAuthMethod: OAuth2TokenEndpointAuthMethodSchema,
    OAuthMetadataSource: OAuthMetadataSourceSchema,
    OCRAsideTextBlock: OCRAsideTextBlockSchema,
    OCRBlockConfidenceScores: OCRBlockConfidenceScoresSchema,
    OCRCaptionBlock: OCRCaptionBlockSchema,
    OCRCodeBlock: OCRCodeBlockSchema,
    OCRConfidenceScore: OCRConfidenceScoreSchema,
    OCREquationBlock: OCREquationBlockSchema,
    OCRFooterBlock: OCRFooterBlockSchema,
    OCRHeaderBlock: OCRHeaderBlockSchema,
    OCRImageBlock: OCRImageBlockSchema,
    OCRImageObject: OCRImageObjectSchema,
    OCRListBlock: OCRListBlockSchema,
    OCRPageConfidenceScores: OCRPageConfidenceScoresSchema,
    OCRPageDimensions: OCRPageDimensionsSchema,
    OCRPageObject: OCRPageObjectSchema,
    OCRReferencesBlock: OCRReferencesBlockSchema,
    OCRRequest: OCRRequestSchema,
    OCRResponse: OCRResponseSchema,
    OCRSignatureBlock: OCRSignatureBlockSchema,
    OCRTableBlock: OCRTableBlockSchema,
    OCRTableObject: OCRTableObjectSchema,
    OCRTextBlock: OCRTextBlockSchema,
    OCRTitleBlock: OCRTitleBlockSchema,
    OCRUsageInfo: OCRUsageInfoSchema,
    OTLPDestination: OTLPDestinationSchema,
    ObservabilityError: ObservabilityErrorSchema,
    ObservabilityErrorCode: ObservabilityErrorCodeSchema,
    ObservabilityErrorDetail: ObservabilityErrorDetailSchema,
    OpenApiFileSource: OpenApiFileSourceSchema,
    OpenApiSpecSource: OpenApiSpecSourceSchema,
    OpenApiUrlSource: OpenApiUrlSourceSchema,
    Optimization: OptimizationSchema,
    OptimizationDetail: OptimizationDetailSchema,
    OptimizationReference: OptimizationReferenceSchema,
    OptimizationTrialObservation: OptimizationTrialObservationSchema,
    OptimizationTrialWithObservations: OptimizationTrialWithObservationsSchema,
    Or: OrSchema,
    OrderByClause: OrderByClauseSchema,
    OrganizationAdminUsersOUT: OrganizationAdminUsersOUTSchema,
    OrganizationInviteIN: OrganizationInviteINSchema,
    OrganizationInviteOUT: OrganizationInviteOUTSchema,
    OrganizationInvitesCreateOUT: OrganizationInvitesCreateOUTSchema,
    OrganizationMemberCreate: OrganizationMemberCreateSchema,
    OrganizationUserInviteOUT: OrganizationUserInviteOUTSchema,
    OrganizationUsersCreateOUT: OrganizationUsersCreateOUTSchema,
    OtelEnumFieldDefinition: OtelEnumFieldDefinitionSchema,
    OtelFieldDefinition: OtelFieldDefinitionSchema,
    OtelFloatFieldDefinition: OtelFloatFieldDefinitionSchema,
    PaginatedConnectors: PaginatedConnectorsSchema,
    PaginatedResultDatasetImportTask: PaginatedResultDatasetImportTaskSchema,
    PaginatedResultDatasetPreview: PaginatedResultDatasetPreviewSchema,
    PaginatedResultDatasetRecord: PaginatedResultDatasetRecordSchema,
    PaginatedResultEvaluationRunRecordV2Response:
      PaginatedResultEvaluationRunRecordV2ResponseSchema,
    PaginatedResultEvaluationRunV2Response: PaginatedResultEvaluationRunV2ResponseSchema,
    PaginatedResultEvaluationRunV2WithRefsResponse:
      PaginatedResultEvaluationRunV2WithRefsResponseSchema,
    PaginatedResultEvaluationV2: PaginatedResultEvaluationV2Schema,
    PaginatedResultOptimization: PaginatedResultOptimizationSchema,
    PaginatedResultOptimizationTrialWithObservations:
      PaginatedResultOptimizationTrialWithObservationsSchema,
    PaginatedResultPipeline: PaginatedResultPipelineSchema,
    PaginatedResultProject: PaginatedResultProjectSchema,
    PaginatedResultScorerSummary: PaginatedResultScorerSummarySchema,
    PaginationInfo: PaginationInfoSchema,
    PaginationResponse: PaginationResponseSchema,
    PartialScheduleDefinition: PartialScheduleDefinitionSchema,
    PassStatisticSpec: PassStatisticSpecSchema,
    PercentileStatisticSpec: PercentileStatisticSpecSchema,
    PhoneDestination: PhoneDestinationSchema,
    Pipeline: PipelineSchema,
    PipelineConfig: PipelineConfigSchema,
    PipelineConfigDefinition: PipelineConfigDefinitionSchema,
    PipelineConfigHeader: PipelineConfigHeaderSchema,
    PipelineConfigSampling: PipelineConfigSamplingSchema,
    PipelineConfigScope: PipelineConfigScopeSchema,
    PipelineConfigSelector: PipelineConfigSelectorSchema,
    PipelineKind: PipelineKindSchema,
    PipelineResult: PipelineResultSchema,
    PipelineResultsRequest: PipelineResultsRequestSchema,
    PipelinesResponse: PipelinesResponseSchema,
    PlanType: PlanTypeSchema,
    Prediction: PredictionSchema,
    PriceData: PriceDataSchema,
    PrincipalType: PrincipalTypeSchema,
    ProbabilisticSampling: ProbabilisticSamplingSchema,
    ProcessStatus: ProcessStatusSchema,
    ProcessingStatus: ProcessingStatusSchema,
    Project: ProjectSchema,
    ProjectEvaluationSummary: ProjectEvaluationSummarySchema,
    Projects: ProjectsSchema,
    PromptArgument: PromptArgumentSchema,
    PromptTokensDetails: PromptTokensDetailsSchema,
    PromptsCapability: PromptsCapabilitySchema,
    PublicAuthenticationMethod: PublicAuthenticationMethodSchema,
    PublicResourceVisibility: PublicResourceVisibilitySchema,
    QueryDefinition: QueryDefinitionSchema,
    QueryInvocationBody: QueryInvocationBodySchema,
    QueryWorkflowResponse: QueryWorkflowResponseSchema,
    RRFRetriever: RRFRetrieverSchema,
    Range: RangeSchema,
    RateLimitsOUT: RateLimitsOUTSchema,
    RawAudio: RawAudioSchema,
    ReactivateUserOUT: ReactivateUserOUTSchema,
    ReadRequest: ReadRequestSchema,
    ReasoningEffort: ReasoningEffortSchema,
    RecordSortField: RecordSortFieldSchema,
    ReferenceChunk: ReferenceChunkSchema,
    RejectedDocumentResponse: RejectedDocumentResponseSchema,
    RemoveWorkspaceMembersIN: RemoveWorkspaceMembersINSchema,
    RemoveWorkspaceMembersOUT: RemoveWorkspaceMembersOUTSchema,
    RequestedServiceTier: RequestedServiceTierSchema,
    ResetInvocationBody: ResetInvocationBodySchema,
    ResourceChunk: ResourceChunkSchema,
    ResourceLink: ResourceLinkSchema,
    ResourceLinkChunk: ResourceLinkChunkSchema,
    ResourceVisibility: ResourceVisibilitySchema,
    ResourcesCapability: ResourcesCapabilitySchema,
    ResponseBase: ResponseBaseSchema,
    ResponseFormat: ResponseFormatSchema,
    ResponseFormats: ResponseFormatsSchema,
    ResponsesAnnotationContainerFileCitation: ResponsesAnnotationContainerFileCitationSchema,
    ResponsesAnnotationFileCitation: ResponsesAnnotationFileCitationSchema,
    ResponsesAnnotationFilePath: ResponsesAnnotationFilePathSchema,
    ResponsesAnnotationURLCitation: ResponsesAnnotationURLCitationSchema,
    ResponsesCallerDirect: ResponsesCallerDirectSchema,
    ResponsesCallerProgram: ResponsesCallerProgramSchema,
    ResponsesContent: ResponsesContentSchema,
    ResponsesCustomTool: ResponsesCustomToolSchema,
    ResponsesEasyInputMessage: ResponsesEasyInputMessageSchema,
    ResponsesError: ResponsesErrorSchema,
    ResponsesFormatJSONObject: ResponsesFormatJSONObjectSchema,
    ResponsesFormatText: ResponsesFormatTextSchema,
    ResponsesFormatTextJSONSchemaConfig: ResponsesFormatTextJSONSchemaConfigSchema,
    ResponsesFunctionCallOutput: ResponsesFunctionCallOutputSchema,
    ResponsesFunctionCallOutputCallerDirect: ResponsesFunctionCallOutputCallerDirectSchema,
    ResponsesFunctionCallOutputCallerProgram: ResponsesFunctionCallOutputCallerProgramSchema,
    ResponsesFunctionTool: ResponsesFunctionToolSchema,
    ResponsesFunctionToolCall: ResponsesFunctionToolCallSchema,
    ResponsesGrammar: ResponsesGrammarSchema,
    ResponsesIncompleteDetails: ResponsesIncompleteDetailsSchema,
    ResponsesInputFile: ResponsesInputFileSchema,
    ResponsesInputFileContent: ResponsesInputFileContentSchema,
    ResponsesInputImage: ResponsesInputImageSchema,
    ResponsesInputImageContent: ResponsesInputImageContentSchema,
    ResponsesInputText: ResponsesInputTextSchema,
    ResponsesInputTextContent: ResponsesInputTextContentSchema,
    ResponsesInputTokensDetails: ResponsesInputTokensDetailsSchema,
    ResponsesMessage: ResponsesMessageSchema,
    ResponsesMisalignment: ResponsesMisalignmentSchema,
    ResponsesMisalignmentSteer: ResponsesMisalignmentSteerSchema,
    ResponsesNamespaceTool: ResponsesNamespaceToolSchema,
    ResponsesOutputMessage: ResponsesOutputMessageSchema,
    ResponsesOutputRefusal: ResponsesOutputRefusalSchema,
    ResponsesOutputText: ResponsesOutputTextSchema,
    ResponsesOutputTextLogprob: ResponsesOutputTextLogprobSchema,
    ResponsesOutputTextLogprobTopLogprob: ResponsesOutputTextLogprobTopLogprobSchema,
    ResponsesOutputTokensDetails: ResponsesOutputTokensDetailsSchema,
    ResponsesPromptCacheBreakpoint: ResponsesPromptCacheBreakpointSchema,
    ResponsesReasoningItem: ResponsesReasoningItemSchema,
    ResponsesSummary: ResponsesSummarySchema,
    ResponsesSupportedReasoning: ResponsesSupportedReasoningSchema,
    ResponsesText: ResponsesTextSchema,
    ResponsesTextConfig: ResponsesTextConfigSchema,
    ResponsesToolChoiceFunction: ResponsesToolChoiceFunctionSchema,
    ResponsesToolFunction: ResponsesToolFunctionSchema,
    ResponsesUsage: ResponsesUsageSchema,
    RestartConversationRequest: RestartConversationRequestSchema,
    RoleOut: RoleOutSchema,
    RolesOut: RolesOutSchema,
    RootsCapability: RootsCapabilitySchema,
    RotateUnavailableReason: RotateUnavailableReasonSchema,
    RunEvaluationSummary: RunEvaluationSummarySchema,
    RunOptimizationRef: RunOptimizationRefSchema,
    RunOwnershipFilter: RunOwnershipFilterSchema,
    RunProjectSummary: RunProjectSummarySchema,
    RunStatisticsResponse: RunStatisticsResponseSchema,
    SampleType: SampleTypeSchema,
    SamplingCapability: SamplingCapabilitySchema,
    SamplingContextCapability: SamplingContextCapabilitySchema,
    SamplingToolsCapability: SamplingToolsCapabilitySchema,
    ScalarMetric: ScalarMetricSchema,
    ScalarStatisticValue: ScalarStatisticValueSchema,
    ScheduleCalendar: ScheduleCalendarSchema,
    ScheduleDefinition: ScheduleDefinitionSchema,
    ScheduleDefinitionOutput: ScheduleDefinitionOutputSchema,
    ScheduleFutureExecution: ScheduleFutureExecutionSchema,
    ScheduleInterval: ScheduleIntervalSchema,
    ScheduleOverlapPolicy: ScheduleOverlapPolicySchema,
    SchedulePolicy: SchedulePolicySchema,
    ScheduleRange: ScheduleRangeSchema,
    ScheduleRecentExecution: ScheduleRecentExecutionSchema,
    ScimSyncGroupActionOut: ScimSyncGroupActionOutSchema,
    ScimSyncGroupRefOut: ScimSyncGroupRefOutSchema,
    ScimSyncGroupUpdateActionOut: ScimSyncGroupUpdateActionOutSchema,
    ScimSyncGroupsSummaryOut: ScimSyncGroupsSummaryOutSchema,
    ScimSyncMembershipActionOut: ScimSyncMembershipActionOutSchema,
    ScimSyncRunStatus: ScimSyncRunStatusSchema,
    ScimSyncSummaryOut: ScimSyncSummaryOutSchema,
    ScimSyncUserActionOut: ScimSyncUserActionOutSchema,
    ScimSyncUserRefOut: ScimSyncUserRefOutSchema,
    ScimSyncUsersSummaryOut: ScimSyncUsersSummaryOutSchema,
    ScoreFilter: ScoreFilterSchema,
    ScoreFilterGroup: ScoreFilterGroupSchema,
    ScoreMetric: ScoreMetricSchema,
    ScoreOperator: ScoreOperatorSchema,
    ScoreSortInput: ScoreSortInputSchema,
    Scorer: ScorerSchema,
    ScorerKind: ScorerKindSchema,
    ScorerSummary: ScorerSummarySchema,
    ScorerVersion: ScorerVersionSchema,
    SearchAllEvaluationRunsResponse: SearchAllEvaluationRunsResponseSchema,
    SearchChunkResponse: SearchChunkResponseSchema,
    SearchHitResponse: SearchHitResponseSchema,
    SearchRequest: SearchRequestSchema,
    SearchResponse: SearchResponseSchema,
    ServerCapabilities: ServerCapabilitiesSchema,
    ServerLocale: ServerLocaleSchema,
    ServerTasksCapability: ServerTasksCapabilitySchema,
    ServerTasksRequestsCapability: ServerTasksRequestsCapabilitySchema,
    ServiceAccount: ServiceAccountSchema,
    ServiceAccountRole: ServiceAccountRoleSchema,
    ServiceTier: ServiceTierSchema,
    SetServiceAccountRolesRequest: SetServiceAccountRolesRequestSchema,
    ShareEnum: ShareEnumSchema,
    Sharing: SharingSchema,
    SharingDelete: SharingDeleteSchema,
    SharingRequest: SharingRequestSchema,
    SignalDefinition: SignalDefinitionSchema,
    SignalInvocationBody: SignalInvocationBodySchema,
    SignalWorkflowResponse: SignalWorkflowResponseSchema,
    SimpleNumericStatisticSpec: SimpleNumericStatisticSpecSchema,
    SipDestination: SipDestinationSchema,
    SortDirection: SortDirectionSchema,
    Source: SourceSchema,
    SourceKind: SourceKindSchema,
    SpanDatasetMapping: SpanDatasetMappingSchema,
    SpanDatasetMappingContract: SpanDatasetMappingContractSchema,
    SpanDatasetSourceNamespace: SpanDatasetSourceNamespaceSchema,
    SpanDatasetSourceReference: SpanDatasetSourceReferenceSchema,
    SpanEvaluationsRequest: SpanEvaluationsRequestSchema,
    SpansRequest: SpansRequestSchema,
    SpeechAssistantTurn: SpeechAssistantTurnSchema,
    SpeechOutputFormat: SpeechOutputFormatSchema,
    SpeechRequest: SpeechRequestSchema,
    SpeechUserTurn: SpeechUserTurnSchema,
    StaticOrganizationRoles: StaticOrganizationRolesSchema,
    StaticToolFiller: StaticToolFillerSchema,
    StaticWorkspaceRoles: StaticWorkspaceRolesSchema,
    StreamingDelayRange: StreamingDelayRangeSchema,
    SubscriptionStatus: SubscriptionStatusSchema,
    SummaryStatus: SummaryStatusSchema,
    SystemFilter: SystemFilterSchema,
    SystemMessage: SystemMessageSchema,
    SystemMessageContentChunks: SystemMessageContentChunksSchema,
    SystemNameFilter: SystemNameFilterSchema,
    SystemNameFilterGroup: SystemNameFilterGroupSchema,
    SystemParamFilter: SystemParamFilterSchema,
    SystemParamFilterGroup: SystemParamFilterGroupSchema,
    SystemParamOperator: SystemParamOperatorSchema,
    SystemV2: SystemV2Schema,
    TagFilter: TagFilterSchema,
    TargetType: TargetTypeSchema,
    TasksCallCapability: TasksCallCapabilitySchema,
    TasksCancelCapability: TasksCancelCapabilitySchema,
    TasksCreateElicitationCapability: TasksCreateElicitationCapabilitySchema,
    TasksCreateMessageCapability: TasksCreateMessageCapabilitySchema,
    TasksElicitationCapability: TasksElicitationCapabilitySchema,
    TasksListCapability: TasksListCapabilitySchema,
    TasksSamplingCapability: TasksSamplingCapabilitySchema,
    TasksToolsCapability: TasksToolsCapabilitySchema,
    TelemetrySpanReference: TelemetrySpanReferenceSchema,
    TempoGetTraceResponse: TempoGetTraceResponseSchema,
    TempoTraceAttribute: TempoTraceAttributeSchema,
    TempoTraceAttributeArrayContainer: TempoTraceAttributeArrayContainerSchema,
    TempoTraceAttributeArrayElement: TempoTraceAttributeArrayElementSchema,
    TempoTraceAttributeArrayValue: TempoTraceAttributeArrayValueSchema,
    TempoTraceAttributeBoolValue: TempoTraceAttributeBoolValueSchema,
    TempoTraceAttributeDoubleValue: TempoTraceAttributeDoubleValueSchema,
    TempoTraceAttributeIntValue: TempoTraceAttributeIntValueSchema,
    TempoTraceAttributeStringValue: TempoTraceAttributeStringValueSchema,
    TempoTraceBatch: TempoTraceBatchSchema,
    TempoTraceEvent: TempoTraceEventSchema,
    TempoTraceResource: TempoTraceResourceSchema,
    TempoTraceScope: TempoTraceScopeSchema,
    TempoTraceScopeKind: TempoTraceScopeKindSchema,
    TempoTraceScopeSpan: TempoTraceScopeSpanSchema,
    TempoTraceSpan: TempoTraceSpanSchema,
    TextArrayFieldDefinition: TextArrayFieldDefinitionSchema,
    TextChunk: TextChunkSchema,
    TextContent: TextContentSchema,
    TextFieldDefinition: TextFieldDefinitionSchema,
    TextResourceContents: TextResourceContentsSchema,
    ThinkChunk: ThinkChunkSchema,
    TimeDimension: TimeDimensionSchema,
    TimeSeriesMetric: TimeSeriesMetricSchema,
    TimestampArrayFieldDefinition: TimestampArrayFieldDefinitionSchema,
    TimestampFieldDefinition: TimestampFieldDefinitionSchema,
    TokenLimitsByModel: TokenLimitsByModelSchema,
    Tool: ToolSchema,
    ToolAnnotations: ToolAnnotationsSchema,
    ToolCall: ToolCallSchema,
    ToolCallConfirmation: ToolCallConfirmationSchema,
    ToolChoiceEnum: ToolChoiceEnumSchema,
    ToolConfiguration: ToolConfigurationSchema,
    ToolExecution: ToolExecutionSchema,
    ToolExecutionConfiguration: ToolExecutionConfigurationSchema,
    ToolExecutionEntry: ToolExecutionEntrySchema,
    ToolExecutionInfo: ToolExecutionInfoSchema,
    ToolFileChunk: ToolFileChunkSchema,
    ToolMessage: ToolMessageSchema,
    ToolProperties: ToolPropertiesSchema,
    ToolReferenceChunk: ToolReferenceChunkSchema,
    ToolType: ToolTypeSchema,
    ToolTypes: ToolTypesSchema,
    ToolsCapability: ToolsCapabilitySchema,
    TopKTooLargeResponse: TopKTooLargeResponseSchema,
    TracesRequest: TracesRequestSchema,
    TranscriptionResponse: TranscriptionResponseSchema,
    TranscriptionSegmentChunk: TranscriptionSegmentChunkSchema,
    TransferCallTool: TransferCallToolSchema,
    TransferTarget: TransferTargetSchema,
    Trigger: TriggerSchema,
    TriggerAction: TriggerActionSchema,
    TriggerActionType: TriggerActionTypeSchema,
    TriggerEvent: TriggerEventSchema,
    TriggerEventList: TriggerEventListSchema,
    TriggerHandler: TriggerHandlerSchema,
    TriggerStatusValue: TriggerStatusValueSchema,
    TriggersOwnerType: TriggersOwnerTypeSchema,
    TurbineMeta: TurbineMetaSchema,
    TurbineToolLocale: TurbineToolLocaleSchema,
    TurbineToolMeta: TurbineToolMetaSchema,
    UnarchiveModelResponse: UnarchiveModelResponseSchema,
    UnsupportedStatistics: UnsupportedStatisticsSchema,
    UpdateAgentRequest: UpdateAgentRequestSchema,
    UpdateDatasetRecordPayloadRequest: UpdateDatasetRecordPayloadRequestSchema,
    UpdateDatasetRecordPropertiesRequest: UpdateDatasetRecordPropertiesRequestSchema,
    UpdateDatasetRequest: UpdateDatasetRequestSchema,
    UpdateDefinition: UpdateDefinitionSchema,
    UpdateDeploymentRequest: UpdateDeploymentRequestSchema,
    UpdateDocumentRequest: UpdateDocumentRequestSchema,
    UpdateInvocationBody: UpdateInvocationBodySchema,
    UpdateLibraryRequest: UpdateLibraryRequestSchema,
    UpdateManagedIndexRequest: UpdateManagedIndexRequestSchema,
    UpdateModelRequest: UpdateModelRequestSchema,
    UpdatePipelineRequest: UpdatePipelineRequestSchema,
    UpdateRunInfo: UpdateRunInfoSchema,
    UpdateServiceAccountRequest: UpdateServiceAccountRequestSchema,
    UpdateSummaryRequestSummary: UpdateSummaryRequestSummarySchema,
    UpdateWorkflowResponse: UpdateWorkflowResponseSchema,
    UpdateWorkspaceIN: UpdateWorkspaceINSchema,
    UrlElicitationCapability: UrlElicitationCapabilitySchema,
    UsageInfo: UsageInfoSchema,
    UsageLimits: UsageLimitsSchema,
    UsageOUTJSON: UsageOUTJSONSchema,
    UsageQueryAggregatesOUT: UsageQueryAggregatesOUTSchema,
    UsageQueryIN: UsageQueryINSchema,
    UsageQueryMetadataOUT: UsageQueryMetadataOUTSchema,
    UsageQueryOUT: UsageQueryOUTSchema,
    UsageQueryParamsOUT: UsageQueryParamsOUTSchema,
    UsageQueryRowOUT: UsageQueryRowOUTSchema,
    UsageType: UsageTypeSchema,
    UserIdentity: UserIdentitySchema,
    UserIdentityApiKey: UserIdentityApiKeySchema,
    UserIdentityOrganization: UserIdentityOrganizationSchema,
    UserIdentityWorkspace: UserIdentityWorkspaceSchema,
    UserMessage: UserMessageSchema,
    UserOrganization: UserOrganizationSchema,
    UserRole: UserRoleSchema,
    UserWorkspace: UserWorkspaceSchema,
    ValidationError: ValidationErrorSchema,
    VectorDType: VectorDTypeSchema,
    VibeActiveUsersStat: VibeActiveUsersStatSchema,
    VibeCodeUsageDataJSON: VibeCodeUsageDataJSONSchema,
    VibeConsumedTokensStat: VibeConsumedTokensStatSchema,
    VibeNextEditActiveUsersStat: VibeNextEditActiveUsersStatSchema,
    VibeNextEditModifiedLOCStat: VibeNextEditModifiedLOCStatSchema,
    VibeNextEditSuggestionStat: VibeNextEditSuggestionStatSchema,
    VibeOrganizationStatsOUT: VibeOrganizationStatsOUTSchema,
    VibeSessionDurationStat: VibeSessionDurationStatSchema,
    VibeSessionStat: VibeSessionStatSchema,
    VibeToolCallsByNameStat: VibeToolCallsByNameStatSchema,
    VibeToolCallsStat: VibeToolCallsStatSchema,
    VibeUserPromptsStat: VibeUserPromptsStatSchema,
    VibeWorkByAgentStat: VibeWorkByAgentStatSchema,
    VibeWorkByAgentStatsOUT: VibeWorkByAgentStatsOUTSchema,
    VibeWorkByTimeStat: VibeWorkByTimeStatSchema,
    VibeWorkByTimeStatsOUT: VibeWorkByTimeStatsOUTSchema,
    VibeWorkByUserStat: VibeWorkByUserStatSchema,
    VibeWorkByUserStatsOUT: VibeWorkByUserStatsOUTSchema,
    VibeWorkspaceStatsOUT: VibeWorkspaceStatsOUTSchema,
    VoiceAgentCustomConnector: VoiceAgentCustomConnectorSchema,
    VoiceAgentDocumentLibraryTool: VoiceAgentDocumentLibraryToolSchema,
    VoiceAgentFunctionTool: VoiceAgentFunctionToolSchema,
    VoiceAgentFunctionToolRequest: VoiceAgentFunctionToolRequestSchema,
    VoiceAgentWebSearchTool: VoiceAgentWebSearchToolSchema,
    VoiceCreateRequest: VoiceCreateRequestSchema,
    VoiceGender: VoiceGenderSchema,
    VoiceKind: VoiceKindSchema,
    VoiceListResponse: VoiceListResponseSchema,
    VoiceResponse: VoiceResponseSchema,
    VoiceUpdateRequest: VoiceUpdateRequestSchema,
    WebSearchPremiumTool: WebSearchPremiumToolSchema,
    WebSearchTool: WebSearchToolSchema,
    Webhook: WebhookSchema,
    WebhookProvider: WebhookProviderSchema,
    WebhookSignatureEncoding: WebhookSignatureEncodingSchema,
    WebhookSignatureHashAlgorithm: WebhookSignatureHashAlgorithmSchema,
    WebhookSigningSecret: WebhookSigningSecretSchema,
    WhoamiOrganization: WhoamiOrganizationSchema,
    WhoamiResponse: WhoamiResponseSchema,
    WhoamiServiceAccountPrincipal: WhoamiServiceAccountPrincipalSchema,
    WhoamiUserPrincipal: WhoamiUserPrincipalSchema,
    Workflow: WorkflowSchema,
    WorkflowArchiveResponse: WorkflowArchiveResponseSchema,
    WorkflowBasicDefinition: WorkflowBasicDefinitionSchema,
    WorkflowBulkArchiveRequest: WorkflowBulkArchiveRequestSchema,
    WorkflowBulkArchiveResponse: WorkflowBulkArchiveResponseSchema,
    WorkflowBulkError: WorkflowBulkErrorSchema,
    WorkflowBulkUnarchiveRequest: WorkflowBulkUnarchiveRequestSchema,
    WorkflowBulkUnarchiveResponse: WorkflowBulkUnarchiveResponseSchema,
    WorkflowCodeDefinition: WorkflowCodeDefinitionSchema,
    WorkflowExecutionCanceledAttributes: WorkflowExecutionCanceledAttributesSchema,
    WorkflowExecutionCanceledResponse: WorkflowExecutionCanceledResponseSchema,
    WorkflowExecutionCompletedAttributesResponse:
      WorkflowExecutionCompletedAttributesResponseSchema,
    WorkflowExecutionCompletedResponse: WorkflowExecutionCompletedResponseSchema,
    WorkflowExecutionContinuedAsNewAttributesResponse:
      WorkflowExecutionContinuedAsNewAttributesResponseSchema,
    WorkflowExecutionContinuedAsNewResponse: WorkflowExecutionContinuedAsNewResponseSchema,
    WorkflowExecutionFailedAttributes: WorkflowExecutionFailedAttributesSchema,
    WorkflowExecutionFailedResponse: WorkflowExecutionFailedResponseSchema,
    WorkflowExecutionListResponse: WorkflowExecutionListResponseSchema,
    WorkflowExecutionProgressTraceEvent: WorkflowExecutionProgressTraceEventSchema,
    WorkflowExecutionRequest: WorkflowExecutionRequestSchema,
    WorkflowExecutionResponse: WorkflowExecutionResponseSchema,
    WorkflowExecutionStartedAttributesResponse: WorkflowExecutionStartedAttributesResponseSchema,
    WorkflowExecutionStartedResponse: WorkflowExecutionStartedResponseSchema,
    WorkflowExecutionStatus: WorkflowExecutionStatusSchema,
    WorkflowExecutionSyncResponse: WorkflowExecutionSyncResponseSchema,
    WorkflowExecutionTraceEvent: WorkflowExecutionTraceEventSchema,
    WorkflowExecutionTraceEventsResponse: WorkflowExecutionTraceEventsResponseSchema,
    WorkflowExecutionTraceOTelResponse: WorkflowExecutionTraceOTelResponseSchema,
    WorkflowExecutionTraceSummaryAttributesValues:
      WorkflowExecutionTraceSummaryAttributesValuesSchema,
    WorkflowExecutionTraceSummaryResponse: WorkflowExecutionTraceSummaryResponseSchema,
    WorkflowExecutionTraceSummarySpan: WorkflowExecutionTraceSummarySpanSchema,
    WorkflowExecutionWithoutResultResponse: WorkflowExecutionWithoutResultResponseSchema,
    WorkflowGetResponse: WorkflowGetResponseSchema,
    WorkflowListResponse: WorkflowListResponseSchema,
    WorkflowMetadata: WorkflowMetadataSchema,
    WorkflowMetrics: WorkflowMetricsSchema,
    WorkflowRegistration: WorkflowRegistrationSchema,
    WorkflowRegistrationGetResponse: WorkflowRegistrationGetResponseSchema,
    WorkflowRegistrationListResponse: WorkflowRegistrationListResponseSchema,
    WorkflowRegistrationWithWorkerStatus: WorkflowRegistrationWithWorkerStatusSchema,
    WorkflowScheduleListResponse: WorkflowScheduleListResponseSchema,
    WorkflowSchedulePauseRequest: WorkflowSchedulePauseRequestSchema,
    WorkflowScheduleRequest: WorkflowScheduleRequestSchema,
    WorkflowScheduleResponse: WorkflowScheduleResponseSchema,
    WorkflowScheduleTriggerRequest: WorkflowScheduleTriggerRequestSchema,
    WorkflowScheduleUpdateRequest: WorkflowScheduleUpdateRequestSchema,
    WorkflowTagsAddRequest: WorkflowTagsAddRequestSchema,
    WorkflowTaskFailedAttributes: WorkflowTaskFailedAttributesSchema,
    WorkflowTaskFailedResponse: WorkflowTaskFailedResponseSchema,
    WorkflowTaskTimedOutAttributes: WorkflowTaskTimedOutAttributesSchema,
    WorkflowTaskTimedOutResponse: WorkflowTaskTimedOutResponseSchema,
    WorkflowType: WorkflowTypeSchema,
    WorkflowUnarchiveResponse: WorkflowUnarchiveResponseSchema,
    WorkflowUpdateRequest: WorkflowUpdateRequestSchema,
    WorkflowUpdateResponse: WorkflowUpdateResponseSchema,
    WorkflowWithWorkerStatus: WorkflowWithWorkerStatusSchema,
    WorkflowsWorkerSpecUpdate: WorkflowsWorkerSpecUpdateSchema,
    WorkspaceEnrichedOUT: WorkspaceEnrichedOUTSchema,
    WorkspaceOUT: WorkspaceOUTSchema,
    WorkspaceRole: WorkspaceRoleSchema,
    WorkspaceRoleRef: WorkspaceRoleRefSchema,
    WorkspaceSpendLimitOUT: WorkspaceSpendLimitOUTSchema,
    WorkspacesOut: WorkspacesOutSchema,
  })
  .post('/v1/audio/speech', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SpeechRequest',
    response: { 200: V1Model.speech_v1_audio_speech_postResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.speech'],
      summary: 'Speech',
      description: 'Speech',
      operationId: 'speech_v1_audio_speech_post',
    },
  })
  .get('/v1/models', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_models_v1_models_getQuery,
    response: { 200: 'ModelList', 422: 'HTTPValidationError' },
    detail: {
      tags: ['models'],
      summary: 'List Models',
      description: 'List all models available to the user.',
      operationId: 'list_models_v1_models_get',
    },
  })
  .get('/v1/models/:model_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.retrieve_model_v1_models__model_id__getParams,
    response: {
      200: V1Model.retrieve_model_v1_models__model_id__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['models'],
      summary: 'Retrieve Model',
      description: 'Retrieve information about a model.',
      operationId: 'retrieve_model_v1_models__model_id__get',
    },
  })
  .delete('/v1/models/:model_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_model_v1_models__model_id__deleteParams,
    response: { 200: 'DeleteModelResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['models'],
      summary: 'Delete Model',
      description: 'Delete a fine-tuned model.',
      operationId: 'delete_model_v1_models__model_id__delete',
    },
  })
  .post('/v1/responses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateResponseRequest',
    response: { 200: 'CreateResponseResponse' },
    detail: {
      tags: ['responses'],
      summary: 'Create Response',
      description:
        'Create a response.\n\nGenerate a model response from text, image, or file inputs. The response can\ninclude text, reasoning, and function calls. Set stream to true to\nreceive Server-Sent Events.\n\nFor multi-turn conversations, send the full history in input, including\nprior output items and function results. Responses are not stored. Only\nclient-executed function tools are supported.',
      operationId: 'create_response_v1_responses_post',
    },
  })
  .post('/v1/responses/input_tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CountResponseInputTokensRequest',
    response: { 200: 'CountResponseInputTokensResponse' },
    detail: {
      tags: ['responses'],
      summary: 'Count Input Tokens',
      description:
        'Count response input tokens.\n\nCount the input tokens for a Responses request without generating a\nresponse. The count includes the supplied conversation, instructions,\nand tool definitions.\n\nUse the same input, instructions, and tools that you plan to send when\ncreating a response. For multi-turn conversations, include prior output\nitems and function results in input.',
      operationId: 'count_input_tokens_v1_responses_input_tokens_post',
    },
  })
  .post('/v1/client/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.create_client_session_v1_client_sessions_postBody,
    response: { 201: 'CreateRealtimeSessionResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['realtime.sessions'],
      summary: 'Create Client Session',
      description: 'Create a client session. Requires the `create_client_session` permission.',
      operationId: 'create_client_session_v1_client_sessions_post',
    },
  })
  .get('/v1/service-accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_service_accounts_v1_service_accounts_getQuery,
    response: { 200: 'ListServiceAccountsResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.service_accounts'],
      summary: 'List Service Accounts',
      description:
        'List the service accounts in a workspace, or across the organization.\n\nScoped to a workspace, this requires the Workspace admin (`workspace_admin`) role on\nit. Omitting the workspace lists the whole organization and requires the Organization\nadmin (`organization_admin`) role instead.\n\n``q`` narrows the list to accounts whose name or description contains it. ``order``\nsorts by creation time (ascending by default).',
      operationId: 'list_service_accounts_v1_service_accounts_get',
    },
  })
  .post('/v1/service-accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateServiceAccountRequest',
    response: { 201: 'ServiceAccount', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.service_accounts'],
      summary: 'Create Service Account',
      description:
        'Create a service account in a workspace. Requires the Workspace admin (`workspace_admin`) role.',
      operationId: 'create_service_account_v1_service_accounts_post',
    },
  })
  .get('/v1/service-accounts/assignable-roles', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      V1Model.list_assignable_service_account_roles_v1_service_accounts_assignable_roles_getQuery,
    response: { 200: 'ListAssignableServiceAccountRolesResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.service_accounts'],
      summary: 'List Assignable Service Account Roles',
      description:
        'List the workspace roles that can be assigned to a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
      operationId: 'list_assignable_service_account_roles_v1_service_accounts_assignable_roles_get',
    },
  })
  .get('/v1/service-accounts/:service_account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_service_account_v1_service_accounts__service_account_id__getParams,
    response: { 200: 'ServiceAccount', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.service_accounts'],
      summary: 'Get Service Account',
      description:
        'Retrieve a service account.\n\nRequires the `see_all_workspace_service_accounts` or `read_workspace_service_account` permission.',
      operationId: 'get_service_account_v1_service_accounts__service_account_id__get',
    },
  })
  .delete('/v1/service-accounts/:service_account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_service_account_v1_service_accounts__service_account_id__deleteParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.service_accounts'],
      summary: 'Delete Service Account',
      description:
        'Delete a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
      operationId: 'delete_service_account_v1_service_accounts__service_account_id__delete',
    },
  })
  .patch('/v1/service-accounts/:service_account_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_service_account_v1_service_accounts__service_account_id__patchParams,
    body: 'UpdateServiceAccountRequest',
    response: { 200: 'ServiceAccount', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.service_accounts'],
      summary: 'Update Service Account',
      description:
        'Update a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
      operationId: 'update_service_account_v1_service_accounts__service_account_id__patch',
    },
  })
  .get('/v1/service-accounts/:service_account_id/roles', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.list_service_account_roles_v1_service_accounts__service_account_id__roles_getParams,
    response: { 200: 'ListServiceAccountRolesResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.service_accounts'],
      summary: 'List Service Account Roles',
      description:
        'List the workspace roles assigned to a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
      operationId: 'list_service_account_roles_v1_service_accounts__service_account_id__roles_get',
    },
  })
  .put('/v1/service-accounts/:service_account_id/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.set_service_account_roles_v1_service_accounts__service_account_id__roles_putParams,
    body: 'SetServiceAccountRolesRequest',
    response: { 200: 'ListServiceAccountRolesResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.service_accounts'],
      summary: 'Set Service Account Roles',
      description:
        'Replace the workspace roles assigned to a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
      operationId: 'set_service_account_roles_v1_service_accounts__service_account_id__roles_put',
    },
  })
  .get('/v1/conversations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.agents_api_v1_conversations_listQuery,
    response: {
      200: V1Model.agents_api_v1_conversations_listResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['beta.conversations'],
      summary: 'List all created conversations.',
      description: 'Retrieve a list of conversation entities sorted by creation time.',
      operationId: 'agents_api_v1_conversations_list',
    },
  })
  .post('/v1/conversations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConversationRequest',
    response: { 200: 'ConversationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.conversations'],
      summary: 'Create a conversation and append entries to it.',
      description:
        'Create a new conversation, using a base model or an agent and append entries. Completion and tool executions are run and the response is appended to the conversation.Use the returned conversation_id to continue the conversation.',
      operationId: 'agents_api_v1_conversations_start',
    },
  })
  .get('/v1/conversations/:conversation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_conversations_getParams,
    response: {
      200: V1Model.agents_api_v1_conversations_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['beta.conversations'],
      summary: 'Retrieve a conversation information.',
      description: 'Given a conversation_id retrieve a conversation entity with its attributes.',
      operationId: 'agents_api_v1_conversations_get',
    },
  })
  .post('/v1/conversations/:conversation_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_conversations_appendParams,
    body: 'ConversationAppendRequest',
    response: { 200: 'ConversationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.conversations'],
      summary: 'Append new entries to an existing conversation.',
      description:
        'Run completion on the history of the conversation and the user entries. Return the new created entries.',
      operationId: 'agents_api_v1_conversations_append',
    },
  })
  .delete('/v1/conversations/:conversation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_conversations_deleteParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.conversations'],
      summary: 'Delete a conversation.',
      description: 'Delete a conversation given a conversation_id.',
      operationId: 'agents_api_v1_conversations_delete',
    },
  })
  .get('/v1/conversations/:conversation_id/history', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_conversations_historyParams,
    response: { 200: 'ConversationHistory', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.conversations'],
      summary: 'Retrieve all entries in a conversation.',
      description:
        'Given a conversation_id retrieve all the entries belonging to that conversation. The entries are sorted in the order they were appended, those can be messages, connectors or function_call.',
      operationId: 'agents_api_v1_conversations_history',
    },
  })
  .get('/v1/conversations/:conversation_id/messages', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_conversations_messagesParams,
    response: { 200: 'ConversationMessages', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.conversations'],
      summary: 'Retrieve all messages in a conversation.',
      description:
        'Given a conversation_id retrieve all the messages belonging to that conversation. This is similar to retrieving all entries except we filter the messages only.',
      operationId: 'agents_api_v1_conversations_messages',
    },
  })
  .post('/v1/conversations/:conversation_id/restart', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_conversations_restartParams,
    body: 'ConversationRestartRequest',
    response: { 200: 'ConversationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.conversations'],
      summary: 'Restart a conversation starting from a given entry.',
      description:
        'Given a conversation_id and an id, recreate a conversation from this point and run completion. A new conversation is returned with the new entries returned.',
      operationId: 'agents_api_v1_conversations_restart',
    },
  })
  .get('/v1/agents', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.agents_api_v1_agents_listQuery,
    response: { 200: V1Model.agents_api_v1_agents_listResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.agents'],
      summary: 'List agent entities.',
      description:
        'Retrieve a list of agent entities sorted by creation time. Deprecated: some features such as agent sharing are not supported by this endpoint. Use the cursor-paginated `GET /v1/agents/pages` instead.',
      operationId: 'agents_api_v1_agents_list',
    },
  })
  .post('/v1/agents', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAgentRequest',
    response: { 200: 'Agent', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.agents'],
      summary: 'Create a agent that can be used within a conversation.',
      description:
        'Create a new agent giving it instructions, tools, description. The agent is then available to be used as a regular assistant in a conversation or as part of an agent pool from which it can be used.',
      operationId: 'agents_api_v1_agents_create',
    },
  })
  .get('/v1/agents/pages', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.agents_api_v1_agents_list_pagesQuery,
    response: { 200: 'AgentListPage', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.agents'],
      summary: 'List agent entities, cursor-paginated.',
      description:
        'Retrieve a page of agent entities. Unlike the deprecated `GET /v1/agents`, this endpoint paginates by opaque cursor and honors per-agent sharing, returning only agents the caller is authorized to see.',
      operationId: 'agents_api_v1_agents_list_pages',
    },
  })
  .get('/v1/agents/:agent_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_agents_getParams,
    query: V1Model.agents_api_v1_agents_getQuery,
    response: { 200: 'Agent', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.agents'],
      summary: 'Retrieve an agent entity.',
      description:
        'Given an agent, retrieve an agent entity with its attributes. The agent_version parameter can be an integer version number or a string alias.',
      operationId: 'agents_api_v1_agents_get',
    },
  })
  .delete('/v1/agents/:agent_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_agents_deleteParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.agents'],
      summary: 'Delete an agent entity.',
      description: 'Delete an agent entity.',
      operationId: 'agents_api_v1_agents_delete',
    },
  })
  .patch('/v1/agents/:agent_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_agents_updateParams,
    body: 'UpdateAgentRequest',
    response: { 200: 'Agent', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.agents'],
      summary: 'Update an agent entity.',
      description: 'Update an agent attributes and create a new version.',
      operationId: 'agents_api_v1_agents_update',
    },
  })
  .patch('/v1/agents/:agent_id/version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_agents_update_versionParams,
    query: V1Model.agents_api_v1_agents_update_versionQuery,
    response: { 200: 'Agent', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.agents'],
      summary: 'Update an agent version.',
      description: 'Switch the version of an agent.',
      operationId: 'agents_api_v1_agents_update_version',
    },
  })
  .get('/v1/agents/:agent_id/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_agents_list_versionsParams,
    query: V1Model.agents_api_v1_agents_list_versionsQuery,
    response: {
      200: V1Model.agents_api_v1_agents_list_versionsResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['beta.agents'],
      summary: 'List all versions of an agent.',
      description:
        'Retrieve all versions for a specific agent with full agent context. Supports pagination.',
      operationId: 'agents_api_v1_agents_list_versions',
    },
  })
  .get('/v1/agents/:agent_id/versions/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_agents_get_versionParams,
    response: { 200: 'Agent', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.agents'],
      summary: 'Retrieve a specific version of an agent.',
      description: 'Get a specific agent version by version number.',
      operationId: 'agents_api_v1_agents_get_version',
    },
  })
  .get('/v1/agents/:agent_id/aliases', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_agents_list_version_aliasesParams,
    response: {
      200: V1Model.agents_api_v1_agents_list_version_aliasesResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['beta.agents'],
      summary: 'List all aliases for an agent.',
      description: 'Retrieve all version aliases for a specific agent.',
      operationId: 'agents_api_v1_agents_list_version_aliases',
    },
  })
  .put('/v1/agents/:agent_id/aliases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_agents_create_or_update_aliasParams,
    query: V1Model.agents_api_v1_agents_create_or_update_aliasQuery,
    response: { 200: 'AgentAliasResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.agents'],
      summary: 'Create or update an agent version alias.',
      description:
        'Create a new alias or update an existing alias to point to a specific version. Aliases are unique per agent and can be reassigned to different versions.',
      operationId: 'agents_api_v1_agents_create_or_update_alias',
    },
  })
  .delete('/v1/agents/:agent_id/aliases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_agents_delete_aliasParams,
    query: V1Model.agents_api_v1_agents_delete_aliasQuery,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.agents'],
      summary: 'Delete an agent version alias.',
      description: 'Delete an existing alias for an agent.',
      operationId: 'agents_api_v1_agents_delete_alias',
    },
  })
  .post('/v1/conversations#stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConversationStreamRequest',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.conversations'],
      summary: 'Create a conversation and append entries to it.',
      description:
        'Create a new conversation, using a base model or an agent and append entries. Completion and tool executions are run and the response is appended to the conversation.Use the returned conversation_id to continue the conversation.',
      operationId: 'agents_api_v1_conversations_start_stream',
    },
  })
  .post('/v1/conversations/:conversation_id/restart#stream', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.agents_api_v1_conversations_restart_streamParams,
    body: 'ConversationRestartStreamRequest',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.conversations'],
      summary: 'Restart a conversation starting from a given entry.',
      description:
        'Given a conversation_id and an id, recreate a conversation from this point and run completion. A new conversation is returned with the new entries returned.',
      operationId: 'agents_api_v1_conversations_restart_stream',
    },
  })
  .get('/v1/files', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.files_api_routes_list_filesQuery,
    response: { 200: 'ListFilesResponse' },
    detail: {
      tags: ['files'],
      summary: 'List Files',
      description: "Returns a list of files that belong to the user's organization.",
      operationId: 'files_api_routes_list_files',
    },
  })
  .post('/v1/files', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.files_api_routes_upload_fileBody,
    response: { 200: 'CreateFileResponse' },
    detail: {
      tags: ['files'],
      summary: 'Upload File',
      description:
        'Upload a file that can be used across various endpoints.\n\nThe size of individual files can be a maximum of 512 MB.\n\nPlease contact us if you need to increase these storage limits.',
      operationId: 'files_api_routes_upload_file',
    },
  })
  .get('/v1/files/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.files_api_routes_retrieve_fileParams,
    response: { 200: 'GetFileResponse' },
    detail: {
      tags: ['files'],
      summary: 'Retrieve File',
      description: 'Returns information about a specific file.',
      operationId: 'files_api_routes_retrieve_file',
    },
  })
  .delete('/v1/files/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.files_api_routes_delete_fileParams,
    response: { 200: 'DeleteFileResponse' },
    detail: {
      tags: ['files'],
      summary: 'Delete File',
      description: 'Delete a file.',
      operationId: 'files_api_routes_delete_file',
    },
  })
  .get('/v1/files/:file_id/content', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.files_api_routes_download_fileParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['files'],
      summary: 'Download File',
      description: 'Download a file',
      operationId: 'files_api_routes_download_file',
    },
  })
  .get('/v1/files/:file_id/url', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.files_api_routes_get_signed_urlParams,
    query: V1Model.files_api_routes_get_signed_urlQuery,
    response: { 200: 'GetSignedUrlResponse' },
    detail: {
      tags: ['files'],
      summary: 'Get Signed Url',
      description: 'Get Signed Url',
      operationId: 'files_api_routes_get_signed_url',
    },
  })
  .patch('/v1/fine_tuning/models/:model_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.jobs_api_routes_fine_tuning_update_fine_tuned_modelParams,
    body: 'UpdateModelRequest',
    response: { 200: V1Model.jobs_api_routes_fine_tuning_update_fine_tuned_modelResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Update Fine Tuned Model',
      description: 'Update a model name or description.',
      operationId: 'jobs_api_routes_fine_tuning_update_fine_tuned_model',
    },
  })
  .post('/v1/fine_tuning/models/:model_id/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.jobs_api_routes_fine_tuning_archive_fine_tuned_modelParams,
    response: { 200: 'ArchiveModelResponse' },
    detail: {
      tags: ['models'],
      summary: 'Archive Fine Tuned Model',
      description: 'Archive a fine-tuned model.',
      operationId: 'jobs_api_routes_fine_tuning_archive_fine_tuned_model',
    },
  })
  .delete('/v1/fine_tuning/models/:model_id/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.jobs_api_routes_fine_tuning_unarchive_fine_tuned_modelParams,
    response: { 200: 'UnarchiveModelResponse' },
    detail: {
      tags: ['models'],
      summary: 'Unarchive Fine Tuned Model',
      description: 'Un-archive a fine-tuned model.',
      operationId: 'jobs_api_routes_fine_tuning_unarchive_fine_tuned_model',
    },
  })
  .get('/v1/batch/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.jobs_api_routes_batch_get_batch_jobsQuery,
    response: { 200: 'ListBatchJobsResponse' },
    detail: {
      tags: ['batch'],
      summary: 'Get Batch Jobs',
      description: 'Get a list of batch jobs for your organization and user.',
      operationId: 'jobs_api_routes_batch_get_batch_jobs',
    },
  })
  .post('/v1/batch/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateBatchJobRequest',
    response: { 200: 'BatchJob' },
    detail: {
      tags: ['batch'],
      summary: 'Create Batch Job',
      description: 'Create a new batch job, it will be queued for processing.',
      operationId: 'jobs_api_routes_batch_create_batch_job',
    },
  })
  .get('/v1/batch/jobs/:job_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.jobs_api_routes_batch_get_batch_jobParams,
    query: V1Model.jobs_api_routes_batch_get_batch_jobQuery,
    response: { 200: 'BatchJob' },
    detail: {
      tags: ['batch'],
      summary: 'Get Batch Job',
      description:
        'Get a batch job details by its UUID.\n\nArgs:\n    inline: If True, return results inline in the response.',
      operationId: 'jobs_api_routes_batch_get_batch_job',
    },
  })
  .delete('/v1/batch/jobs/:job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.jobs_api_routes_batch_delete_batch_jobParams,
    response: { 200: 'DeleteBatchJobResponse' },
    detail: {
      tags: ['batch'],
      summary: 'Delete Batch Job',
      description: 'Request the deletion of a batch job.',
      operationId: 'jobs_api_routes_batch_delete_batch_job',
    },
  })
  .post('/v1/batch/jobs/:job_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.jobs_api_routes_batch_cancel_batch_jobParams,
    response: { 200: 'BatchJob' },
    detail: {
      tags: ['batch'],
      summary: 'Cancel Batch Job',
      description: 'Request the cancellation of a batch job.',
      operationId: 'jobs_api_routes_batch_cancel_batch_job',
    },
  })
  .post('/v1/chat/completions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChatCompletionRequest',
    response: { 200: 'ChatCompletionResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['chat'],
      summary: 'Chat Completion',
      description: 'Chat Completion',
      operationId: 'chat_completion_v1_chat_completions_post',
    },
  })
  .post('/v1/fim/completions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FIMCompletionRequest',
    response: { 200: 'FIMCompletionResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['fim'],
      summary: 'Fim Completion',
      description: 'FIM completion.',
      operationId: 'fim_completion_v1_fim_completions_post',
    },
  })
  .post('/v1/agents/completions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AgentsCompletionRequest',
    response: { 200: 'ChatCompletionResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['agents'],
      summary: 'Agents Completion',
      description: 'Agents Completion',
      operationId: 'agents_completion_v1_agents_completions_post',
    },
  })
  .post('/v1/embeddings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmbeddingRequest',
    response: { 200: 'EmbeddingResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['embeddings'],
      summary: 'Embeddings',
      description: 'Embeddings',
      operationId: 'embeddings_v1_embeddings_post',
    },
  })
  .post('/v1/moderations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ModerationRequest',
    response: { 200: 'ModerationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['classifiers'],
      summary: 'Moderations',
      description: 'Moderations',
      operationId: 'moderations_v1_moderations_post',
    },
  })
  .post('/v1/chat/moderations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChatModerationRequest',
    response: { 200: 'ModerationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['classifiers'],
      summary: 'Chat Moderations',
      description: 'Chat Moderations',
      operationId: 'chat_moderations_v1_chat_moderations_post',
    },
  })
  .post('/v1/ocr', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OCRRequest',
    response: { 200: 'OCRResponse', 422: 'HTTPValidationError' },
    detail: { tags: ['ocr'], summary: 'OCR', description: 'OCR', operationId: 'ocr_v1_ocr_post' },
  })
  .post('/v1/classifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ClassificationRequest',
    response: { 200: 'ClassificationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['classifiers'],
      summary: 'Classifications',
      description: 'Classifications',
      operationId: 'classifications_v1_classifications_post',
    },
  })
  .post('/v1/chat/classifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChatClassificationRequest',
    response: { 200: 'ClassificationResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['classifiers'],
      summary: 'Chat Classifications',
      description: 'Chat Classifications',
      operationId: 'chat_classifications_v1_chat_classifications_post',
    },
  })
  .post('/v1/audio/transcriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.audio_api_v1_transcriptions_postBody,
    response: { 200: 'TranscriptionResponse' },
    detail: {
      tags: ['audio.transcriptions'],
      summary: 'Create Transcription',
      description: 'Create Transcription',
      operationId: 'audio_api_v1_transcriptions_post',
    },
  })
  .post('/v1/audio/transcriptions#stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.audio_api_v1_transcriptions_post_streamBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['audio.transcriptions'],
      summary: 'Create Streaming Transcription (SSE)',
      description: 'Create Streaming Transcription (SSE)',
      operationId: 'audio_api_v1_transcriptions_post_stream',
    },
  })
  .get('/v1/libraries', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.libraries_list_v1Query,
    response: { 200: 'ListLibrariesResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries'],
      summary: 'List all libraries you have access to.',
      description: 'List all libraries that you have created or have been shared with you.',
      operationId: 'libraries_list_v1',
    },
  })
  .post('/v1/libraries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateLibraryRequest',
    response: { 201: 'Library', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries'],
      summary: 'Create a new Library.',
      description:
        'Create a new Library, you will be marked as the owner and only you will have the possibility to share it with others. When first created this will only be accessible by you.',
      operationId: 'libraries_create_v1',
    },
  })
  .get('/v1/libraries/:library_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_get_v1Params,
    response: { 200: 'Library', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries'],
      summary: 'Detailed information about a specific Library.',
      description: 'Given a library id, details information about that Library.',
      operationId: 'libraries_get_v1',
    },
  })
  .put('/v1/libraries/:library_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_update_v1Params,
    body: 'UpdateLibraryRequest',
    response: { 200: 'Library', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries'],
      summary: 'Update a library.',
      description: 'Given a library id, you can update the name and description.',
      operationId: 'libraries_update_v1',
    },
  })
  .delete('/v1/libraries/:library_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_delete_v1Params,
    response: { 200: 'Library', 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries'],
      summary: "Delete a library and all of it's document.",
      description:
        'Given a library id, deletes it together with all documents that have been uploaded to that library. Warning: the response will change from 200 (returning the deleted library) to 204 No Content in a future version.',
      operationId: 'libraries_delete_v1',
    },
  })
  .patch('/v1/libraries/:library_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_patch_v1Params,
    body: 'UpdateLibraryRequest',
    response: { 200: 'Library', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries'],
      summary: 'Update a library.',
      description: 'Given a library id, you can update the name and description.',
      operationId: 'libraries_patch_v1',
    },
  })
  .get('/v1/libraries/:library_id/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_documents_list_v1Params,
    query: V1Model.libraries_documents_list_v1Query,
    response: { 200: 'ListDocumentsResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries.documents'],
      summary: 'List documents in a given library.',
      description: 'Given a library, lists the document that have been uploaded to that library.',
      operationId: 'libraries_documents_list_v1',
    },
  })
  .post('/v1/libraries/:library_id/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_documents_upload_v1Params,
    body: V1Model.libraries_documents_upload_v1Body,
    response: { 200: 'Document', 201: 'Document', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries.documents'],
      summary: 'Upload a new document.',
      description:
        'Given a library, upload a new document to that library. It is queued for processing, it status will change it has been processed. The processing has to be completed in order be discoverable for the library search',
      operationId: 'libraries_documents_upload_v1',
    },
  })
  .get('/v1/libraries/:library_id/documents/:document_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_documents_get_v1Params,
    response: { 200: 'Document', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries.documents'],
      summary: 'Retrieve the metadata of a specific document.',
      description:
        'Given a library and a document in this library, you can retrieve the metadata of that document.',
      operationId: 'libraries_documents_get_v1',
    },
  })
  .put('/v1/libraries/:library_id/documents/:document_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_documents_update_v1Params,
    body: 'UpdateDocumentRequest',
    response: { 200: 'Document', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries.documents'],
      summary: 'Update the metadata of a specific document.',
      description:
        'Given a library and a document in that library, update the name of that document.',
      operationId: 'libraries_documents_update_v1',
    },
  })
  .delete('/v1/libraries/:library_id/documents/:document_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_documents_delete_v1Params,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries.documents'],
      summary: 'Delete a document.',
      description:
        'Given a library and a document in that library, delete that document. The document will be deleted from the library and the search index.',
      operationId: 'libraries_documents_delete_v1',
    },
  })
  .patch('/v1/libraries/:library_id/documents/:document_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_documents_patch_v1Params,
    body: 'UpdateDocumentRequest',
    response: { 200: 'Document', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries.documents'],
      summary: 'Update the metadata of a specific document.',
      description:
        'Given a library and a document in that library, update the name and/or attributes of that document.',
      operationId: 'libraries_documents_patch_v1',
    },
  })
  .get('/v1/libraries/:library_id/documents/:document_id/text_content', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_documents_get_text_content_v1Params,
    query: V1Model.libraries_documents_get_text_content_v1Query,
    response: { 200: 'DocumentTextContent', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries.documents'],
      summary: 'Retrieve the text content of a specific document.',
      description:
        'Given a library and a document in that library, you can retrieve the text content of that document if it exists. For documents like pdf, docx and pptx the text content results from our processing using Mistral OCR.',
      operationId: 'libraries_documents_get_text_content_v1',
    },
  })
  .get('/v1/libraries/:library_id/documents/:document_id/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_documents_get_status_v1Params,
    response: { 200: 'ProcessingStatus', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries.documents'],
      summary: 'Retrieve the processing status of a specific document.',
      description:
        'Given a library and a document in that library, retrieve the processing status of that document.',
      operationId: 'libraries_documents_get_status_v1',
    },
  })
  .get('/v1/libraries/:library_id/documents/:document_id/signed-url', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_documents_get_signed_url_v1Params,
    response: {
      200: V1Model.libraries_documents_get_signed_url_v1Response200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['beta.libraries.documents'],
      summary: 'Retrieve the signed URL of a specific document.',
      description:
        'Given a library and a document in that library, retrieve the signed URL of a specific document.The url will expire after 30 minutes and can be accessed by anyone with the link.',
      operationId: 'libraries_documents_get_signed_url_v1',
    },
  })
  .get(
    '/v1/libraries/:library_id/documents/:document_id/extracted-text-signed-url',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.libraries_documents_get_extracted_text_signed_url_v1Params,
      response: {
        200: V1Model.libraries_documents_get_extracted_text_signed_url_v1Response200,
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['beta.libraries.documents'],
        summary: 'Retrieve the signed URL of text extracted from a given document.',
        description:
          'Given a library and a document in that library, retrieve the signed URL of text extracted. For documents that are sent to the OCR this returns the result of the OCR queries.',
        operationId: 'libraries_documents_get_extracted_text_signed_url_v1',
      },
    },
  )
  .post('/v1/libraries/:library_id/documents/:document_id/reprocess', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_documents_reprocess_v1Params,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries.documents'],
      summary: 'Reprocess a document.',
      description:
        'Given a library and a document in that library, reprocess that document, it will be billed again.',
      operationId: 'libraries_documents_reprocess_v1',
    },
  })
  .get('/v1/libraries/:library_id/share', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_share_list_v1Params,
    response: { 200: 'ListSharingResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries.accesses'],
      summary: 'List all of the access to this library.',
      description: 'Given a library, list all of the Entity that have access and to what level.',
      operationId: 'libraries_share_list_v1',
    },
  })
  .put('/v1/libraries/:library_id/share', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_share_create_v1Params,
    body: 'SharingRequest',
    response: { 200: 'Sharing', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries.accesses'],
      summary: 'Create or update an access level.',
      description:
        'Given a library id, you can create or update the access level of an entity. You have to be owner of the library to share a library. An owner cannot change their own role. A library cannot be shared outside of the organization.',
      operationId: 'libraries_share_create_v1',
    },
  })
  .delete('/v1/libraries/:library_id/share', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraries_share_delete_v1Params,
    body: 'SharingDelete',
    response: { 200: 'Sharing', 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.libraries.accesses'],
      summary: 'Delete an access level.',
      description:
        'Given a library id, you can delete the access level of an entity. An owner cannot delete their own access. You have to be the owner of the library to delete an access other than yours. Warning: the response will change from 200 (returning the deleted sharing) to 204 No Content in a future version.',
      operationId: 'libraries_share_delete_v1',
    },
  })
  .get('/v1/observability/datasets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_datasets_v1_observability_datasets_getQuery,
    response: {
      200: 'ListDatasetsResponse',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets'],
      summary: 'List existing datasets',
      description: 'List existing datasets',
      operationId: 'get_datasets_v1_observability_datasets_get',
    },
  })
  .post('/v1/observability/datasets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDatasetRequest',
    response: {
      201: 'Dataset',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets'],
      summary: 'Create a new empty dataset',
      description: 'Create a new empty dataset',
      operationId: 'create_dataset_v1_observability_datasets_post',
    },
  })
  .get('/v1/observability/datasets/:dataset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_dataset_by_id_v1_observability_datasets__dataset_id__getParams,
    response: {
      200: 'DatasetPreview',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets'],
      summary: 'Get dataset by ID or slug',
      description: 'Get dataset by ID or slug',
      operationId: 'get_dataset_by_id_v1_observability_datasets__dataset_id__get',
    },
  })
  .delete('/v1/observability/datasets/:dataset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_dataset_v1_observability_datasets__dataset_id__deleteParams,
    response: {
      204: t.Void(),
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets'],
      summary: 'Delete a dataset',
      description: 'Delete a dataset',
      operationId: 'delete_dataset_v1_observability_datasets__dataset_id__delete',
    },
  })
  .patch('/v1/observability/datasets/:dataset_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_dataset_v1_observability_datasets__dataset_id__patchParams,
    body: 'UpdateDatasetRequest',
    response: {
      200: 'DatasetPreview',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets'],
      summary: 'Patch dataset',
      description: 'Patch dataset',
      operationId: 'update_dataset_v1_observability_datasets__dataset_id__patch',
    },
  })
  .get('/v1/observability/datasets/:dataset_id/records', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_dataset_records_v1_observability_datasets__dataset_id__records_getParams,
    query: V1Model.get_dataset_records_v1_observability_datasets__dataset_id__records_getQuery,
    response: {
      200: 'ListDatasetRecordsResponse',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets'],
      summary: 'List existing records in the dataset',
      description: 'List existing records in the dataset',
      operationId: 'get_dataset_records_v1_observability_datasets__dataset_id__records_get',
    },
  })
  .post('/v1/observability/datasets/:dataset_id/records', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.create_dataset_record_v1_observability_datasets__dataset_id__records_postParams,
    body: 'CreateDatasetRecordRequest',
    response: {
      201: 'DatasetRecord',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets'],
      summary: 'Add a record to the dataset',
      description: 'Add a record to the dataset',
      operationId: 'create_dataset_record_v1_observability_datasets__dataset_id__records_post',
    },
  })
  .post('/v1/observability/datasets/:dataset_id/records/bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.create_dataset_records_v1_observability_datasets__dataset_id__records_bulk_postParams,
    body: 'CreateDatasetRecordsRequest',
    response: {
      201: 'CreateDatasetRecordsResponse',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets'],
      summary: 'Add several records to the dataset',
      description:
        'Creates 1 to 100 records in one transaction: if one record is invalid, none is created. Records are returned in the request order.',
      operationId:
        'create_dataset_records_v1_observability_datasets__dataset_id__records_bulk_post',
    },
  })
  .post('/v1/observability/datasets/:dataset_id/imports/from-file', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.post_dataset_records_from_file_v1_observability_datasets__dataset_id__imports_from_file_postParams,
    body: 'ImportDatasetFromFileRequest',
    response: {
      202: 'DatasetImportTask',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets'],
      summary: 'Populate the dataset with records from an uploaded file',
      description: 'Populate the dataset with records from an uploaded file',
      operationId:
        'post_dataset_records_from_file_v1_observability_datasets__dataset_id__imports_from_file_post',
    },
  })
  .post('/v1/observability/datasets/:dataset_id/imports/from-spans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.post_dataset_records_from_spans_v1_observability_datasets__dataset_id__imports_from_spans_postParams,
    body: 'ImportDatasetFromSpansRequest',
    response: {
      202: 'DatasetImportTask',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets'],
      summary: 'Populate the dataset with records mapped from telemetry spans',
      description:
        'Starts an asynchronous import of the requested telemetry spans. References not returned by the tenant-scoped telemetry query are skipped without distinguishing absence from access restrictions.',
      operationId:
        'post_dataset_records_from_spans_v1_observability_datasets__dataset_id__imports_from_spans_post',
    },
  })
  .post('/v1/observability/datasets/:dataset_id/imports/from-dataset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.post_dataset_records_from_dataset_v1_observability_datasets__dataset_id__imports_from_dataset_postParams,
    body: 'ImportDatasetFromDatasetRequest',
    response: {
      202: 'DatasetImportTask',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets'],
      summary: 'Populate the dataset with records from another dataset',
      description: 'Populate the dataset with records from another dataset',
      operationId:
        'post_dataset_records_from_dataset_v1_observability_datasets__dataset_id__imports_from_dataset_post',
    },
  })
  .get('/v1/observability/datasets/:dataset_id/exports/to-jsonl', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.export_dataset_to_jsonl_v1_observability_datasets__dataset_id__exports_to_jsonl_getParams,
    response: {
      200: 'ExportDatasetResponse',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets'],
      summary:
        'Export to the Files API and retrieve presigned URL to download the resulting JSONL file',
      description:
        'Export to the Files API and retrieve presigned URL to download the resulting JSONL file',
      operationId:
        'export_dataset_to_jsonl_v1_observability_datasets__dataset_id__exports_to_jsonl_get',
    },
  })
  .get('/v1/observability/datasets/:dataset_id/tasks/:task_id', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.get_dataset_import_task_v1_observability_datasets__dataset_id__tasks__task_id__getParams,
    response: {
      200: 'DatasetImportTask',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets'],
      summary: 'Get status of a dataset import task',
      description: 'Get status of a dataset import task',
      operationId:
        'get_dataset_import_task_v1_observability_datasets__dataset_id__tasks__task_id__get',
    },
  })
  .get('/v1/observability/datasets/:dataset_id/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_dataset_import_tasks_v1_observability_datasets__dataset_id__tasks_getParams,
    query: V1Model.get_dataset_import_tasks_v1_observability_datasets__dataset_id__tasks_getQuery,
    response: {
      200: 'ListDatasetImportTasksResponse',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets'],
      summary: 'List import tasks for the given dataset',
      description: 'List import tasks for the given dataset',
      operationId: 'get_dataset_import_tasks_v1_observability_datasets__dataset_id__tasks_get',
    },
  })
  .get('/v1/observability/dataset-records/:dataset_record_id', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.get_dataset_record_v1_observability_dataset_records__dataset_record_id__getParams,
    response: {
      200: 'DatasetRecord',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets.records'],
      summary: 'Get the content of a given dataset record',
      description: 'Get the content of a given dataset record',
      operationId: 'get_dataset_record_v1_observability_dataset_records__dataset_record_id__get',
    },
  })
  .delete('/v1/observability/dataset-records/:dataset_record_id', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.delete_dataset_record_v1_observability_dataset_records__dataset_record_id__deleteParams,
    response: {
      204: t.Void(),
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets.records'],
      summary: 'Delete a record from a dataset',
      description: 'Delete a record from a dataset',
      operationId:
        'delete_dataset_record_v1_observability_dataset_records__dataset_record_id__delete',
    },
  })
  .post('/v1/observability/dataset-records/bulk-delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteDatasetRecordsRequest',
    response: {
      204: t.Void(),
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets.records'],
      summary: 'Delete multiple records from datasets',
      description: 'Delete multiple records from datasets',
      operationId: 'delete_dataset_records_v1_observability_dataset_records_bulk_delete_post',
    },
  })
  .put('/v1/observability/dataset-records/:dataset_record_id/payload', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.update_dataset_record_payload_v1_observability_dataset_records__dataset_record_id__payload_putParams,
    body: 'UpdateDatasetRecordPayloadRequest',
    response: {
      204: t.Void(),
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.datasets.records'],
      summary: 'Update a dataset record payload',
      description: 'Update a dataset record payload',
      operationId:
        'update_dataset_record_payload_v1_observability_dataset_records__dataset_record_id__payload_put',
    },
  })
  .put(
    '/v1/observability/dataset-records/:dataset_record_id/properties',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        V1Model.update_dataset_record_properties_v1_observability_dataset_records__dataset_record_id__properties_putParams,
      body: 'UpdateDatasetRecordPropertiesRequest',
      response: {
        204: t.Void(),
        400: 'ObservabilityError',
        404: 'ObservabilityError',
        408: 'ObservabilityError',
        409: 'ObservabilityError',
        422: 'ObservabilityError',
      },
      detail: {
        tags: ['beta.observability.datasets.records'],
        summary: 'Update dataset record properties',
        description: 'Update dataset record properties',
        operationId:
          'update_dataset_record_properties_v1_observability_dataset_records__dataset_record_id__properties_put',
      },
    },
  )
  .get('/v1/observability/pipelines', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_pipelines_v1_observability_pipelines_getQuery,
    response: {
      200: 'PipelinesResponse',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations'],
      summary: 'List pipelines',
      description: 'List pipelines',
      operationId: 'list_pipelines_v1_observability_pipelines_get',
    },
  })
  .post('/v1/observability/pipelines', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePipelineRequest',
    response: {
      201: 'Pipeline',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations'],
      summary: 'Create a pipeline',
      description: 'Create a pipeline',
      operationId: 'create_pipeline_v1_observability_pipelines_post',
    },
  })
  .get('/v1/observability/pipelines/:pipeline_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_pipeline_v1_observability_pipelines__pipeline_id__getParams,
    response: {
      200: 'Pipeline',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations'],
      summary: 'Get a pipeline',
      description: 'Get a pipeline',
      operationId: 'get_pipeline_v1_observability_pipelines__pipeline_id__get',
    },
  })
  .put('/v1/observability/pipelines/:pipeline_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_pipeline_v1_observability_pipelines__pipeline_id__putParams,
    body: 'UpdatePipelineRequest',
    response: {
      200: 'Pipeline',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations'],
      summary: 'Update a pipeline',
      description: 'Update a pipeline',
      operationId: 'update_pipeline_v1_observability_pipelines__pipeline_id__put',
    },
  })
  .delete('/v1/observability/pipelines/:pipeline_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_pipeline_v1_observability_pipelines__pipeline_id__deleteParams,
    response: {
      204: t.Void(),
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations'],
      summary: 'Delete a pipeline',
      description: 'Delete a pipeline',
      operationId: 'delete_pipeline_v1_observability_pipelines__pipeline_id__delete',
    },
  })
  .post('/v1/observability/logs/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.search_logs_v1_observability_logs_search_postQuery,
    body: 'LogsRequest',
    response: {
      200: 'GetLogs',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.logs'],
      summary: 'Search logs',
      description: 'Search logs',
      operationId: 'search_logs_v1_observability_logs_search_post',
    },
  })
  .post('/v1/observability/traces/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.search_traces_v1_observability_traces_search_postQuery,
    body: 'TracesRequest',
    response: {
      200: 'GetTraces',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.traces'],
      summary: 'Search traces',
      description: 'Search traces',
      operationId: 'search_traces_v1_observability_traces_search_post',
    },
  })
  .post('/v1/observability/traces/aggregate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.aggregate_traces_v1_observability_traces_aggregate_postQuery,
    body: 'AggregationRequest',
    response: {
      200: 'Aggregation',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.traces'],
      summary: 'Aggregate traces',
      description: 'Aggregate traces',
      operationId: 'aggregate_traces_v1_observability_traces_aggregate_post',
    },
  })
  .post('/v1/observability/spans/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.search_spans_v1_observability_spans_search_postQuery,
    body: 'SpansRequest',
    response: {
      200: 'GetSpans',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.spans'],
      summary: 'Search spans',
      description: 'Search spans',
      operationId: 'search_spans_v1_observability_spans_search_post',
    },
  })
  .post('/v1/observability/spans/aggregate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.aggregate_spans_v1_observability_spans_aggregate_postQuery,
    body: 'AggregationRequest',
    response: {
      200: 'Aggregation',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.spans'],
      summary: 'Aggregate spans',
      description: 'Aggregate spans',
      operationId: 'aggregate_spans_v1_observability_spans_aggregate_post',
    },
  })
  .post('/v1/observability/spans/evaluations/aggregate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query:
      V1Model.aggregate_span_evaluations_v1_observability_spans_evaluations_aggregate_postQuery,
    body: 'AggregationRequest',
    response: {
      200: 'Aggregation',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.spans'],
      summary: 'Aggregate span evaluations',
      description: 'Aggregate span evaluations',
      operationId: 'aggregate_span_evaluations_v1_observability_spans_evaluations_aggregate_post',
    },
  })
  .post('/v1/observability/spans/evaluations/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.search_span_evaluations_v1_observability_spans_evaluations_search_postQuery,
    body: 'SpanEvaluationsRequest',
    response: {
      200: 'GetSpanEvaluations',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.spans'],
      summary: 'Search span evaluations',
      description: 'Search span evaluations',
      operationId: 'search_span_evaluations_v1_observability_spans_evaluations_search_post',
    },
  })
  .post('/v1/observability/spans/evaluations/search/latest', ({ query, body }) => { throw new Error('Not implemented') }, {
    query:
      V1Model.search_latest_span_evaluations_v1_observability_spans_evaluations_search_latest_postQuery,
    body: 'SpanEvaluationsRequest',
    response: {
      200: 'GetSpanEvaluations',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.spans'],
      summary: 'Search latest span evaluations',
      description: 'Search latest span evaluations',
      operationId:
        'search_latest_span_evaluations_v1_observability_spans_evaluations_search_latest_post',
    },
  })
  .post('/v1/observability/pipeline-results/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.search_pipeline_results_v1_observability_pipeline_results_search_postQuery,
    body: 'PipelineResultsRequest',
    response: {
      200: 'GetPipelineResults',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.spans'],
      summary: 'Search pipeline results',
      description: 'Search pipeline results',
      operationId: 'search_pipeline_results_v1_observability_pipeline_results_search_post',
    },
  })
  .get('/v1/observability/pipelines/:pipeline_id/results/fields', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.get_pipeline_result_fields_v1_observability_pipelines__pipeline_id__results_fields_getParams,
    response: {
      200: 'GetPipelineResultFields',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.spans'],
      summary: 'Get pipeline result field definitions',
      description: 'Get pipeline result field definitions',
      operationId:
        'get_pipeline_result_fields_v1_observability_pipelines__pipeline_id__results_fields_get',
    },
  })
  .get('/v1/observability/traces/fields', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'GetTraceFields',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.traces'],
      summary: 'Get trace field definitions',
      description: 'Get trace field definitions',
      operationId: 'get_trace_fields_v1_observability_traces_fields_get',
    },
  })
  .get('/v1/observability/traces/:trace_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_trace_by_id_v1_observability_traces__trace_id__getParams,
    response: {
      200: 'GetTrace',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.traces'],
      summary: 'Get trace by id',
      description: 'Get trace by id',
      operationId: 'get_trace_by_id_v1_observability_traces__trace_id__get',
    },
  })
  .get('/v1/observability/traces/:trace_id/spans', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_trace_spans_v1_observability_traces__trace_id__spans_getParams,
    query: V1Model.get_trace_spans_v1_observability_traces__trace_id__spans_getQuery,
    response: {
      200: 'GetSpans',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.traces'],
      summary: 'Get trace spans',
      description: 'Get trace spans',
      operationId: 'get_trace_spans_v1_observability_traces__trace_id__spans_get',
    },
  })
  .get('/v1/observability/logs/fields', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'GetLogFields',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.logs'],
      summary: 'Get log field definitions',
      description: 'Get log field definitions',
      operationId: 'get_log_fields_v1_observability_logs_fields_get',
    },
  })
  .get('/v1/observability/spans/fields', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'GetSpanFields',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.spans'],
      summary: 'Get span field definitions',
      description: 'Get span field definitions',
      operationId: 'get_span_fields_v1_observability_spans_fields_get',
    },
  })
  .get('/v1/observability/spans/evaluations/fields', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'GetSpanEvaluationFields',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.spans'],
      summary: 'Get span evaluation field definitions',
      description: 'Get span evaluation field definitions',
      operationId: 'get_span_evaluation_fields_v1_observability_spans_evaluations_fields_get',
    },
  })
  .get('/v1/observability/traces/fields/:field_name/options', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.get_trace_field_options_v1_observability_traces_fields__field_name__options_getParams,
    query:
      V1Model.get_trace_field_options_v1_observability_traces_fields__field_name__options_getQuery,
    response: {
      200: 'GetTraceFieldOptions',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.traces'],
      summary: 'Get options for a trace field',
      description: 'Get options for a trace field',
      operationId:
        'get_trace_field_options_v1_observability_traces_fields__field_name__options_get',
    },
  })
  .get('/v1/observability/logs/fields/:field_name/options', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.get_log_field_options_v1_observability_logs_fields__field_name__options_getParams,
    query: V1Model.get_log_field_options_v1_observability_logs_fields__field_name__options_getQuery,
    response: {
      200: 'GetLogFieldOptions',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.logs'],
      summary: 'Get options for a log field',
      description: 'Get options for a log field',
      operationId: 'get_log_field_options_v1_observability_logs_fields__field_name__options_get',
    },
  })
  .get('/v1/observability/spans/fields/:field_name/options', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.get_span_field_options_v1_observability_spans_fields__field_name__options_getParams,
    query:
      V1Model.get_span_field_options_v1_observability_spans_fields__field_name__options_getQuery,
    response: {
      200: 'GetSpanFieldOptions',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.spans'],
      summary: 'Get options for a span field',
      description: 'Get options for a span field',
      operationId: 'get_span_field_options_v1_observability_spans_fields__field_name__options_get',
    },
  })
  .get(
    '/v1/observability/spans/evaluations/fields/:field_name/options',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        V1Model.get_span_evaluation_field_options_v1_observability_spans_evaluations_fields__field_name__options_getParams,
      query:
        V1Model.get_span_evaluation_field_options_v1_observability_spans_evaluations_fields__field_name__options_getQuery,
      response: {
        200: 'GetSpanEvaluationFieldOptions',
        400: 'ObservabilityError',
        404: 'ObservabilityError',
        408: 'ObservabilityError',
        409: 'ObservabilityError',
        422: 'ObservabilityError',
      },
      detail: {
        tags: ['beta.observability.spans'],
        summary: 'Get options for a span evaluation field',
        description: 'Get options for a span evaluation field',
        operationId:
          'get_span_evaluation_field_options_v1_observability_spans_evaluations_fields__field_name__options_get',
      },
    },
  )
  .get('/v1/observability/traces/:trace_id/spans/:span_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_span_by_id_v1_observability_traces__trace_id__spans__span_id__getParams,
    query: V1Model.get_span_by_id_v1_observability_traces__trace_id__spans__span_id__getQuery,
    response: {
      200: 'GetSpan',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.traces'],
      summary: 'Get span by id',
      description: 'Get span by id',
      operationId: 'get_span_by_id_v1_observability_traces__trace_id__spans__span_id__get',
    },
  })
  .get('/v1/observability/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_projects_v1_observability_projects_getQuery,
    response: {
      200: 'Projects',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations.projects'],
      summary: 'List projects',
      description: 'List projects',
      operationId: 'get_projects_v1_observability_projects_get',
    },
  })
  .get('/v1/observability/projects/:project_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_project_v1_observability_projects__project_slug__getParams,
    response: {
      200: 'Project',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations.projects'],
      summary: 'Get project by slug',
      description: 'Get project by slug',
      operationId: 'get_project_v1_observability_projects__project_slug__get',
    },
  })
  .get('/v1/observability/projects/:project_slug/evaluations_v2', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.get_project_evaluations_v2_v1_observability_projects__project_slug__evaluations_v2_getParams,
    query:
      V1Model.get_project_evaluations_v2_v1_observability_projects__project_slug__evaluations_v2_getQuery,
    response: {
      200: 'EvaluationsV2',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations'],
      summary: 'List evaluations for a project',
      description: 'List evaluations for a project',
      operationId:
        'get_project_evaluations_v2_v1_observability_projects__project_slug__evaluations_v2_get',
    },
  })
  .get('/v1/observability/evaluations_v2/:evaluation_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_evaluation_v2_v1_observability_evaluations_v2__evaluation_slug__getParams,
    response: {
      200: 'EvaluationV2',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations'],
      summary: 'Get evaluation by slug',
      description: 'Get evaluation by slug',
      operationId: 'get_evaluation_v2_v1_observability_evaluations_v2__evaluation_slug__get',
    },
  })
  .post(
    '/v1/observability/evaluations_v2/:evaluation_slug/runs/search',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        V1Model.search_evaluation_runs_v2_v1_observability_evaluations_v2__evaluation_slug__runs_search_postParams,
      query:
        V1Model.search_evaluation_runs_v2_v1_observability_evaluations_v2__evaluation_slug__runs_search_postQuery,
      body: V1Model.search_evaluation_runs_v2_v1_observability_evaluations_v2__evaluation_slug__runs_search_postBody,
      response: {
        200: 'ListEvaluationRunsResponse',
        400: 'ObservabilityError',
        404: 'ObservabilityError',
        408: 'ObservabilityError',
        409: 'ObservabilityError',
        422: 'ObservabilityError',
      },
      detail: {
        tags: ['beta.observability.evaluations.runs'],
        summary: 'Search evaluation runs with filters',
        description: 'Search evaluation runs with filters',
        operationId:
          'search_evaluation_runs_v2_v1_observability_evaluations_v2__evaluation_slug__runs_search_post',
      },
    },
  )
  .post('/v1/observability/evaluation-runs_v2/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query:
      V1Model.search_all_evaluation_runs_v2_v1_observability_evaluation_runs_v2_search_postQuery,
    body: V1Model.search_all_evaluation_runs_v2_v1_observability_evaluation_runs_v2_search_postBody,
    response: {
      200: 'SearchAllEvaluationRunsResponse',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations.runs'],
      summary: 'Search evaluation runs across all evaluations',
      description: 'Search evaluation runs across all evaluations',
      operationId: 'search_all_evaluation_runs_v2_v1_observability_evaluation_runs_v2_search_post',
    },
  })
  .get('/v1/observability/evaluation-runs_v2/:run_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_evaluation_run_v2_v1_observability_evaluation_runs_v2__run_id__getParams,
    response: {
      200: 'EvaluationRunV2Response',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations.runs'],
      summary: 'Get a specific evaluation run by ID',
      description: 'Get a specific evaluation run by ID',
      operationId: 'get_evaluation_run_v2_v1_observability_evaluation_runs_v2__run_id__get',
    },
  })
  .get('/v1/observability/evaluation-runs_v2/:run_id/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.get_single_evaluation_run_statistics_v2_v1_observability_evaluation_runs_v2__run_id__statistics_getParams,
    response: {
      200: 'RunStatisticsResponse',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations.runs'],
      summary: 'Get statistics for a specific evaluation run',
      description: 'Get statistics for a specific evaluation run',
      operationId:
        'get_single_evaluation_run_statistics_v2_v1_observability_evaluation_runs_v2__run_id__statistics_get',
    },
  })
  .post(
    '/v1/observability/evaluation-runs_v2/:run_id/statistics/compute',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        V1Model.compute_filtered_run_statistics_v2_v1_observability_evaluation_runs_v2__run_id__statistics_compute_postParams,
      body: V1Model.compute_filtered_run_statistics_v2_v1_observability_evaluation_runs_v2__run_id__statistics_compute_postBody,
      response: {
        200: 'RunStatisticsResponse',
        400: 'ObservabilityError',
        404: 'ObservabilityError',
        408: 'ObservabilityError',
        409: 'ObservabilityError',
        422: 'ObservabilityError',
      },
      detail: {
        tags: ['beta.observability.evaluations.runs'],
        summary: 'Compute statistics for a specific evaluation run with optional filters',
        description: 'Compute statistics for a specific evaluation run with optional filters',
        operationId:
          'compute_filtered_run_statistics_v2_v1_observability_evaluation_runs_v2__run_id__statistics_compute_post',
      },
    },
  )
  .get('/v1/observability/evaluation-runs_v2/:run_id/records/:record_id', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.get_evaluation_run_record_v2_v1_observability_evaluation_runs_v2__run_id__records__record_id__getParams,
    response: {
      200: 'EvaluationRunRecordV2Response',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations.records'],
      summary: 'Get a specific record from an evaluation run',
      description: 'Get a specific record from an evaluation run',
      operationId:
        'get_evaluation_run_record_v2_v1_observability_evaluation_runs_v2__run_id__records__record_id__get',
    },
  })
  .post(
    '/v1/observability/evaluation-runs_v2/:run_id/records/search',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        V1Model.search_evaluation_run_records_v2_v1_observability_evaluation_runs_v2__run_id__records_search_postParams,
      query:
        V1Model.search_evaluation_run_records_v2_v1_observability_evaluation_runs_v2__run_id__records_search_postQuery,
      body: V1Model.search_evaluation_run_records_v2_v1_observability_evaluation_runs_v2__run_id__records_search_postBody,
      response: {
        200: 'ListEvaluationRunRecordsResponse',
        400: 'ObservabilityError',
        404: 'ObservabilityError',
        408: 'ObservabilityError',
        409: 'ObservabilityError',
        422: 'ObservabilityError',
      },
      detail: {
        tags: ['beta.observability.evaluations.records'],
        summary: 'Search records for an evaluation run with content filters',
        description: 'Search records for an evaluation run with content filters',
        operationId:
          'search_evaluation_run_records_v2_v1_observability_evaluation_runs_v2__run_id__records_search_post',
      },
    },
  )
  .get('/v1/observability/optimizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_optimizations_v1_observability_optimizations_getQuery,
    response: {
      200: 'ListOptimizationsResponse',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations.optimizations'],
      summary: 'List optimizations with optional filters',
      description: 'List optimizations with optional filters',
      operationId: 'list_optimizations_v1_observability_optimizations_get',
    },
  })
  .get('/v1/observability/optimizations/:optimization_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_optimization_v1_observability_optimizations__optimization_id__getParams,
    response: {
      200: 'OptimizationDetail',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations.optimizations'],
      summary: 'Get an optimization by id (with its anchored evaluation + project)',
      description: 'Get an optimization by id (with its anchored evaluation + project)',
      operationId: 'get_optimization_v1_observability_optimizations__optimization_id__get',
    },
  })
  .get('/v1/observability/optimizations/:optimization_id/trials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.list_optimization_trials_v1_observability_optimizations__optimization_id__trials_getParams,
    query:
      V1Model.list_optimization_trials_v1_observability_optimizations__optimization_id__trials_getQuery,
    response: {
      200: 'ListOptimizationTrialsResponse',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations.optimizations'],
      summary: "List an optimization's trials with their observation runs (paginated)",
      description: "List an optimization's trials with their observation runs (paginated)",
      operationId:
        'list_optimization_trials_v1_observability_optimizations__optimization_id__trials_get',
    },
  })
  .get('/v1/observability/scorers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_scorers_v1_observability_scorers_getQuery,
    response: {
      200: 'ListScorersResponse',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations.scorers'],
      summary: 'List scorers',
      description: 'List scorers',
      operationId: 'list_scorers_v1_observability_scorers_get',
    },
  })
  .post('/v1/observability/scorers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateScorerRequest',
    response: {
      201: 'Scorer',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations.scorers'],
      summary: 'Create a scorer',
      description: 'Create a scorer',
      operationId: 'create_scorer_v1_observability_scorers_post',
    },
  })
  .get('/v1/observability/scorers/:scorer_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_scorer_v1_observability_scorers__scorer_slug__getParams,
    response: {
      200: 'Scorer',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations.scorers'],
      summary: 'Get a scorer by slug',
      description: 'Get a scorer by slug',
      operationId: 'get_scorer_v1_observability_scorers__scorer_slug__get',
    },
  })
  .patch('/v1/observability/scorers/:scorer_slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.edit_scorer_v1_observability_scorers__scorer_slug__patchParams,
    body: 'EditScorerRequest',
    response: {
      200: 'Scorer',
      400: 'ObservabilityError',
      404: 'ObservabilityError',
      408: 'ObservabilityError',
      409: 'ObservabilityError',
      422: 'ObservabilityError',
    },
    detail: {
      tags: ['beta.observability.evaluations.scorers'],
      summary: 'Edit a scorer',
      description: 'Edit a scorer',
      operationId: 'edit_scorer_v1_observability_scorers__scorer_slug__patch',
    },
  })
  .get('/v1/connectors', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.connector_list_v1Query,
    response: { 200: 'PaginatedConnectors', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.connectors'],
      summary: 'List all connectors.',
      description: 'List all your custom connectors with keyset pagination and filters.',
      operationId: 'connector_list_v1',
    },
  })
  .post('/v1/connectors', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.connector_create_v1Body,
    response: { 201: 'Connector', 400: 'ConnectorErrorResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.connectors'],
      summary: 'Create a new connector.',
      description:
        'Create a new MCP or HTTP connector. You can customize its visibility, URL, and auth type.',
      operationId: 'connector_create_v1',
    },
  })
  .get('/v1/connectors/:connector_id_or_name/auth_url', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.connector_get_auth_url_v1Params,
    query: V1Model.connector_get_auth_url_v1Query,
    response: { 200: 'AuthUrlResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.connectors'],
      summary: 'Get the auth URL for a connector.',
      description:
        'Get the OAuth2 authorization URL for a connector to initiate user authentication.',
      operationId: 'connector_get_auth_url_v1',
    },
  })
  .put('/v1/connectors/:connector_id_or_name/share', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.connector_share_v1Params,
    response: { 200: 'MessageResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.connectors'],
      summary: 'Share a private connector to the current workspace.',
      description:
        "Transfers ownership of a private user-owned connector to the current workspace, making it available to all workspace members. The creator can later revert this via the unshare endpoint. Any authentication flows that rely on the original owner's identity (e.g. OAuth on-behalf-of) will be affected and must be reconfigured after sharing. Only the connector's creator can call this endpoint. Requires the ShareConnectorToWorkspace workspace permission.",
      operationId: 'connector_share_v1',
    },
  })
  .delete('/v1/connectors/:connector_id_or_name/share', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.connector_unshare_v1Params,
    response: { 200: 'MessageResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.connectors'],
      summary: 'Unshare a connector from the current workspace.',
      description:
        "Reverts a workspace-shared connector back to a private, creator-owned connector. Workspace-scoped connections and other members' connections are removed; the creator's own connection is preserved. Only the connector's creator can call this endpoint. Requires the ShareConnectorToWorkspace workspace permission.",
      operationId: 'connector_unshare_v1',
    },
  })
  .put('/v1/connectors/:connector_id_or_name/organization/share', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.connector_share_to_organization_v1Params,
    response: { 200: 'MessageResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.connectors'],
      summary: 'Share a connector to the current organization.',
      description:
        "Transfers ownership of a private user-owned connector to the current organization, making it available to all organization members. The creator can later revert this via the unshare endpoint. Any authentication flows that rely on the original owner's identity (e.g. OAuth on-behalf-of) will be affected and must be reconfigured after sharing. Requires the ShareConnectorToOrg organization permission.",
      operationId: 'connector_share_to_organization_v1',
    },
  })
  .delete('/v1/connectors/:connector_id_or_name/organization/share', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.connector_unshare_from_organization_v1Params,
    response: { 200: 'MessageResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.connectors'],
      summary: 'Unshare a connector from the current organization.',
      description:
        "Reverts an organization-shared connector back to a private, creator-owned connector. Organization-scoped connections and other members' connections are removed; the creator's own connection is preserved. Requires the ShareConnectorToOrg organization permission.",
      operationId: 'connector_unshare_from_organization_v1',
    },
  })
  .post('/v1/connectors/:connector_id_or_name/:consumer_scope/activate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.connector_activate_for_consumer_v1Params,
    response: { 200: 'MessageResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.connectors'],
      summary: 'Activate a connector for the given consumer (organization, workspace, user).',
      description: 'Enable a connector for the consumer.',
      operationId: 'connector_activate_for_consumer_v1',
    },
  })
  .post('/v1/connectors/:connector_id_or_name/:consumer_scope/deactivate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.connector_deactivate_for_consumer_v1Params,
    response: { 200: 'MessageResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.connectors'],
      summary:
        'Deactivate a connector for the current consumer (at organization, workspace or user level).',
      description: 'Disable a connector for the calling consumer only.',
      operationId: 'connector_deactivate_for_consumer_v1',
    },
  })
  .post(
    '/v1/connectors/:connector_id_or_name/tools/:tool_name/call',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.connector_call_tool_v1Params,
      query: V1Model.connector_call_tool_v1Query,
      body: 'ConnectorCallToolRequest',
      response: { 200: 'ConnectorToolCallResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['beta.connectors'],
        summary: 'Call Connector Tool',
        description: 'Call a tool on an MCP connector.',
        operationId: 'connector_call_tool_v1',
      },
    },
  )
  .get('/v1/connectors/:connector_id_or_name/tools', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.connector_list_tools_v1Params,
    query: V1Model.connector_list_tools_v1Query,
    response: { 200: V1Model.connector_list_tools_v1Response200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.connectors'],
      summary: 'List tools for a connector.',
      description: 'List all tools available for an MCP connector.',
      operationId: 'connector_list_tools_v1',
    },
  })
  .get('/v1/connectors/:connector_id_or_name/authentication_methods', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.connector_get_authentication_methods_v1Params,
    response: {
      200: V1Model.connector_get_authentication_methods_v1Response200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['beta.connectors'],
      summary: 'Get authentication methods for a connector.',
      description:
        'Get the authentication schema for a connector. Returns the list of supported authentication methods and their required headers.',
      operationId: 'connector_get_authentication_methods_v1',
    },
  })
  .get('/v1/connectors/:connector_id_or_name/organization/credentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.connector_list_organization_credentials_v1Params,
    query: V1Model.connector_list_organization_credentials_v1Query,
    response: { 200: 'CredentialsResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.connectors'],
      summary: 'List organization credentials for a connector.',
      description:
        'List all credentials configured at the organization level for a given connector.',
      operationId: 'connector_list_organization_credentials_v1',
    },
  })
  .get('/v1/connectors/:connector_id_or_name/workspace/credentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.connector_list_workspace_credentials_v1Params,
    query: V1Model.connector_list_workspace_credentials_v1Query,
    response: { 200: 'CredentialsResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.connectors'],
      summary: 'List workspace credentials for a connector.',
      description: 'List all credentials configured at the workspace level for a given connector.',
      operationId: 'connector_list_workspace_credentials_v1',
    },
  })
  .get('/v1/connectors/:connector_id_or_name/user/credentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.connector_list_user_credentials_v1Params,
    query: V1Model.connector_list_user_credentials_v1Query,
    response: { 200: 'CredentialsResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.connectors'],
      summary: 'List user credentials for a connector.',
      description: 'List all credentials configured at the user level for a given connector.',
      operationId: 'connector_list_user_credentials_v1',
    },
  })
  .delete('/v1/connectors/:connector_id_or_name/user/credentials', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.connector_delete_all_user_credentials_v1Params,
    response: { 200: 'MessageResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.connectors'],
      summary: 'Delete all user credentials for a connector.',
      description: 'Delete all credentials configured at the user level for a given connector.',
      operationId: 'connector_delete_all_user_credentials_v1',
    },
  })
  .post(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.connector_create_credentials_v1Params,
      body: 'CredentialsCreateOrUpdate',
      response: {
        200: 'MessageResponse',
        401: 'ConnectorErrorResponse',
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['beta.connectors'],
        summary: 'Create consumer credentials for a connector.',
        description:
          'Create consumer credentials for a given connector and consumer scope (workspace, user)',
        operationId: 'connector_create_credentials_v1',
      },
    },
  )
  .patch(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.connector_update_credentialsParams,
      body: 'CredentialsCreateOrUpdate',
      response: {
        200: 'MessageResponse',
        401: 'ConnectorErrorResponse',
        422: 'HTTPValidationError',
      },
      detail: {
        tags: ['beta.connectors'],
        summary: 'Create or update consumer credentials for a connector.',
        description: 'Create or update consumer credentials for a given connector.',
        operationId: 'connector_update_credentials',
      },
    },
  )
  .delete(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials/:credentials_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.connector_delete_credentialsParams,
      response: { 200: 'MessageResponse', 422: 'HTTPValidationError' },
      detail: {
        tags: ['beta.connectors'],
        summary: 'Delete credentials for a consumer.',
        description: 'Delete connector credentials for a given consumer.',
        operationId: 'connector_delete_credentials',
      },
    },
  )
  .get('/v1/audio/voices', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_voices_v1_audio_voices_getQuery,
    response: { 200: 'VoiceListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.voices'],
      summary: 'List all voices',
      description:
        'Offset pagination will not be supported anymore. Use GET /v2/audio/voices instead.',
      operationId: 'list_voices_v1_audio_voices_get',
    },
  })
  .post('/v1/audio/voices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VoiceCreateRequest',
    response: { 200: 'VoiceResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.voices'],
      summary: 'Create a new voice',
      description: 'Create a new voice with a base64-encoded audio sample',
      operationId: 'create_voice_v1_audio_voices_post',
    },
  })
  .get('/v1/audio/voices/:voice_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_voice_v1_audio_voices__voice_id__getParams,
    response: { 200: 'VoiceResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.voices'],
      summary: 'Get voice details',
      description: 'Get voice details (excluding sample)',
      operationId: 'get_voice_v1_audio_voices__voice_id__get',
    },
  })
  .delete('/v1/audio/voices/:voice_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_voice_v1_audio_voices__voice_id__deleteParams,
    response: { 200: 'VoiceResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.voices'],
      summary: 'Delete a custom voice',
      description: 'Delete a custom voice',
      operationId: 'delete_voice_v1_audio_voices__voice_id__delete',
    },
  })
  .patch('/v1/audio/voices/:voice_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_voice_v1_audio_voices__voice_id__patchParams,
    body: 'VoiceUpdateRequest',
    response: { 200: 'VoiceResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.voices'],
      summary: 'Update voice metadata',
      description: 'Update voice metadata (name, gender, languages, age, tags, retention notice).',
      operationId: 'update_voice_v1_audio_voices__voice_id__patch',
    },
  })
  .get('/v1/audio/voices/:voice_id/sample', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_voice_sample_audio_v1_audio_voices__voice_id__sample_getParams,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.voices'],
      summary: 'Get voice sample audio',
      description: 'Get the audio sample for a voice',
      operationId: 'get_voice_sample_audio_v1_audio_voices__voice_id__sample_get',
    },
  })
  .post('/v1/audio/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AudioSessionCreateRequest',
    response: { 200: 'AudioSessionCreateResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.sessions'],
      summary: 'Create an agent session',
      description: 'Create a real-time audio agent session.',
      operationId: 'create_session_v1_audio_sessions_post',
    },
  })
  .get('/v1/audio/sessions/:session_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_session_v1_audio_sessions__session_id__getParams,
    response: { 200: 'AudioSessionResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.sessions'],
      summary: 'Get session status',
      description: 'Retrieve an audio agent session with the transcript of its conversation.',
      operationId: 'get_session_v1_audio_sessions__session_id__get',
    },
  })
  .delete('/v1/audio/sessions/:session_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_session_v1_audio_sessions__session_id__deleteParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.sessions'],
      summary: 'Stop an agent session',
      description: 'Stop an audio agent session and release its resources.',
      operationId: 'delete_session_v1_audio_sessions__session_id__delete',
    },
  })
  .patch('/v1/audio/sessions/:session_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_session_v1_audio_sessions__session_id__patchParams,
    body: 'AudioSessionUpdateRequest',
    response: { 200: 'AudioSessionUpdateResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.sessions'],
      summary: 'Update a live agent session',
      description:
        "Update the instructions, tools or turn handling of a live session.\n\nThe agent applies the update at its next turn boundary, so it is not yet\napplied when this returns.\nThe agent's `session_updated` and `session_update_failed` webhooks report\nthe outcome to your server.",
      operationId: 'update_session_v1_audio_sessions__session_id__patch',
    },
  })
  .get('/v1/audio/agents', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_agents_v1_audio_agents_getQuery,
    response: { 200: 'AudioAgentListPage', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.agents'],
      summary: 'List audio agents',
      description: 'List audio agents',
      operationId: 'list_agents_v1_audio_agents_get',
    },
  })
  .post('/v1/audio/agents', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AudioAgentCreateRequest',
    response: { 200: 'AudioAgentResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.agents'],
      summary: 'Create an audio agent',
      description: 'Create an audio agent',
      operationId: 'create_agent_v1_audio_agents_post',
    },
  })
  .get('/v1/audio/agents/:agent_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_agent_v1_audio_agents__agent_id__getParams,
    query: V1Model.get_agent_v1_audio_agents__agent_id__getQuery,
    response: { 200: 'AudioAgentResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.agents'],
      summary: 'Get an audio agent',
      description: 'Get an audio agent',
      operationId: 'get_agent_v1_audio_agents__agent_id__get',
    },
  })
  .put('/v1/audio/agents/:agent_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_agent_v1_audio_agents__agent_id__putParams,
    body: 'AudioAgentUpdateRequest',
    response: { 200: 'AudioAgentResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.agents'],
      summary: 'Update an audio agent',
      description: 'Update an audio agent',
      operationId: 'update_agent_v1_audio_agents__agent_id__put',
    },
  })
  .delete('/v1/audio/agents/:agent_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_agent_v1_audio_agents__agent_id__deleteParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.agents'],
      summary: 'Delete an audio agent',
      description: 'Delete an audio agent',
      operationId: 'delete_agent_v1_audio_agents__agent_id__delete',
    },
  })
  .get('/v1/audio/agents/:agent_id/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.list_agent_versions_v1_audio_agents__agent_id__versions_getParams,
    query: V1Model.list_agent_versions_v1_audio_agents__agent_id__versions_getQuery,
    response: { 200: 'AudioAgentListPage', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.agents'],
      summary: 'List audio agent versions',
      description: 'List audio agent versions',
      operationId: 'list_agent_versions_v1_audio_agents__agent_id__versions_get',
    },
  })
  .get('/v1/audio/agents/:agent_id/sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.list_agent_sessions_v1_audio_agents__agent_id__sessions_getParams,
    query: V1Model.list_agent_sessions_v1_audio_agents__agent_id__sessions_getQuery,
    response: { 200: 'AudioAgentSessionListPage', 422: 'HTTPValidationError' },
    detail: {
      tags: ['audio.agents'],
      summary: 'List audio agent sessions',
      description: 'List audio agent sessions',
      operationId: 'list_agent_sessions_v1_audio_agents__agent_id__sessions_get',
    },
  })
  .get('/v1/workflows/executions/:execution_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_workflow_execution_v1_workflows_executions__execution_id__getParams,
    query: V1Model.get_workflow_execution_v1_workflows_executions__execution_id__getQuery,
    response: { 200: 'WorkflowExecutionResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Get Workflow Execution',
      description: 'Get Workflow Execution',
      operationId: 'get_workflow_execution_v1_workflows_executions__execution_id__get',
    },
  })
  .get('/v1/workflows/executions/:execution_id/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.get_workflow_execution_history_v1_workflows_executions__execution_id__history_getParams,
    query:
      V1Model.get_workflow_execution_history_v1_workflows_executions__execution_id__history_getQuery,
    response: {
      200: V1Model.get_workflow_execution_history_v1_workflows_executions__execution_id__history_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Get Workflow Execution History',
      description: 'Get Workflow Execution History',
      operationId:
        'get_workflow_execution_history_v1_workflows_executions__execution_id__history_get',
    },
  })
  .post('/v1/workflows/executions/:execution_id/signals', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.signal_workflow_execution_v1_workflows_executions__execution_id__signals_postParams,
    body: 'SignalInvocationBody',
    response: { 202: 'SignalWorkflowResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Signal Workflow Execution',
      description: 'Signal Workflow Execution',
      operationId: 'signal_workflow_execution_v1_workflows_executions__execution_id__signals_post',
    },
  })
  .post('/v1/workflows/executions/:execution_id/queries', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.query_workflow_execution_v1_workflows_executions__execution_id__queries_postParams,
    body: 'QueryInvocationBody',
    response: { 200: 'QueryWorkflowResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Query Workflow Execution',
      description: 'Query Workflow Execution',
      operationId: 'query_workflow_execution_v1_workflows_executions__execution_id__queries_post',
    },
  })
  .post('/v1/workflows/executions/:execution_id/terminate', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.terminate_workflow_execution_v1_workflows_executions__execution_id__terminate_postParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Terminate Workflow Execution',
      description: 'Terminate Workflow Execution',
      operationId:
        'terminate_workflow_execution_v1_workflows_executions__execution_id__terminate_post',
    },
  })
  .post('/v1/workflows/executions/terminate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchExecutionBody',
    response: { 200: 'BatchExecutionResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Batch Terminate Workflow Executions',
      description: 'Batch Terminate Workflow Executions',
      operationId: 'batch_terminate_workflow_executions_v1_workflows_executions_terminate_post',
    },
  })
  .post('/v1/workflows/executions/:execution_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.cancel_workflow_execution_v1_workflows_executions__execution_id__cancel_postParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Cancel Workflow Execution',
      description: 'Cancel Workflow Execution',
      operationId: 'cancel_workflow_execution_v1_workflows_executions__execution_id__cancel_post',
    },
  })
  .post('/v1/workflows/executions/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchExecutionBody',
    response: { 200: 'BatchExecutionResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Batch Cancel Workflow Executions',
      description: 'Batch Cancel Workflow Executions',
      operationId: 'batch_cancel_workflow_executions_v1_workflows_executions_cancel_post',
    },
  })
  .post('/v1/workflows/executions/:execution_id/reset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.reset_workflow_v1_workflows_executions__execution_id__reset_postParams,
    body: 'ResetInvocationBody',
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Reset Workflow',
      description: 'Reset Workflow',
      operationId: 'reset_workflow_v1_workflows_executions__execution_id__reset_post',
    },
  })
  .post('/v1/workflows/executions/:execution_id/updates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.update_workflow_execution_v1_workflows_executions__execution_id__updates_postParams,
    body: 'UpdateInvocationBody',
    response: { 200: 'UpdateWorkflowResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Update Workflow Execution',
      description: 'Update Workflow Execution',
      operationId: 'update_workflow_execution_v1_workflows_executions__execution_id__updates_post',
    },
  })
  .get('/v1/workflows/executions/:execution_id/trace/info', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_workflow_execution_trace_infoParams,
    response: { 200: 'ExecutionTraceInfoResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Get Workflow Execution Trace Info',
      description: 'Get Workflow Execution Trace Info',
      operationId: 'get_workflow_execution_trace_info',
    },
  })
  .get('/v1/workflows/executions/:execution_id/trace/otel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_workflow_execution_trace_otelParams,
    response: { 200: 'WorkflowExecutionTraceOTelResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Get Workflow Execution Trace Otel',
      description: 'Get Workflow Execution Trace Otel',
      operationId: 'get_workflow_execution_trace_otel',
    },
  })
  .get('/v1/workflows/executions/:execution_id/trace/summary', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_workflow_execution_trace_summaryParams,
    response: { 200: 'WorkflowExecutionTraceSummaryResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Get Workflow Execution Trace Summary',
      description: 'Get Workflow Execution Trace Summary',
      operationId: 'get_workflow_execution_trace_summary',
    },
  })
  .get('/v1/workflows/executions/:execution_id/trace/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_workflow_execution_trace_eventsParams,
    query: V1Model.get_workflow_execution_trace_eventsQuery,
    response: { 200: 'WorkflowExecutionTraceEventsResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Get Workflow Execution Trace Events',
      description: 'Get Workflow Execution Trace Events',
      operationId: 'get_workflow_execution_trace_events',
    },
  })
  .get('/v1/workflows/executions/:execution_id/stream', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.stream_v1_workflows_executions__execution_id__stream_getParams,
    query: V1Model.stream_v1_workflows_executions__execution_id__stream_getQuery,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Stream',
      description: 'Stream',
      operationId: 'stream_v1_workflows_executions__execution_id__stream_get',
    },
  })
  .get('/v1/workflows/executions/:execution_id/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_workflow_execution_logsParams,
    query: V1Model.get_workflow_execution_logsQuery,
    response: { 200: 'ExecutionLogSearchResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Get Workflow Execution Logs',
      description:
        'Retrieve logs for a workflow execution.\n\nUse `after`/`before`/`order` on the first request to set the time range and sort order; for\nthe next pages pass the `cursor` from the previous response (it remembers the range and order).',
      operationId: 'get_workflow_execution_logs',
    },
  })
  .get('/v1/workflows/executions/:execution_id/logs/stream', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.stream_workflow_execution_logsParams,
    query: V1Model.stream_workflow_execution_logsQuery,
    headers: V1Model.stream_workflow_execution_logsHeaders,
    response: { 200: t.Void(), 404: t.Void(), 422: 'HTTPValidationError', 503: t.Void() },
    detail: {
      tags: ['workflows.executions'],
      summary: 'Stream Workflow Execution Logs',
      description:
        'Stream logs for a workflow execution via SSE.\n\nResume cursor comes from the `Last-Event-ID` header or `last_event_id` query param (header wins)\nand takes precedence over `after`; omit all to tail from the execution start.',
      operationId: 'stream_workflow_execution_logs',
    },
  })
  .get('/v1/workflows/:workflow_identifier/metrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_workflow_metrics_v1_workflows__workflow_name__metrics_getParams,
    query: V1Model.get_workflow_metrics_v1_workflows__workflow_name__metrics_getQuery,
    response: { 200: 'WorkflowMetrics', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.metrics'],
      summary: 'Get Workflow Metrics',
      description:
        'Get comprehensive metrics for a specific workflow.\n\nArgs:\n    workflow_name: The name of the workflow type to get metrics for\n    start_time: Optional start time filter (ISO 8601 format)\n    end_time: Optional end time filter (ISO 8601 format)\n\nReturns:\n    WorkflowMetrics: Dictionary containing metrics:\n        - execution_count: Total number of executions\n        - success_count: Number of successful executions\n        - error_count: Number of failed/terminated executions\n        - average_latency_ms: Average execution duration in milliseconds\n        - retry_rate: Deprecated, always -1. Never measured retries; use error_count instead\n        - latency_over_time: Time-series data of execution durations\n\nExample:\n    GET /v1/workflows/MyWorkflow/metrics\n    GET /v1/workflows/MyWorkflow/metrics?start_time=2025-01-01T00:00:00Z\n    GET /v1/workflows/MyWorkflow/metrics?start_time=2025-01-01T00:00:00Z&end_time=2025-12-31T23:59:59Z',
      operationId: 'get_workflow_metrics_v1_workflows__workflow_name__metrics_get',
    },
  })
  .get('/v1/workflows/runs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_runs_v1_workflows_runs_getQuery,
    response: { 200: 'WorkflowExecutionListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.runs'],
      summary: 'List Runs',
      description: 'List Runs',
      operationId: 'list_runs_v1_workflows_runs_get',
    },
  })
  .get('/v1/workflows/runs/:run_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_run_v1_workflows_runs__run_id__getParams,
    response: { 200: 'WorkflowExecutionResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.runs'],
      summary: 'Get Run',
      description: 'Get Run',
      operationId: 'get_run_v1_workflows_runs__run_id__get',
    },
  })
  .get('/v1/workflows/runs/:run_id/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_run_history_v1_workflows_runs__run_id__history_getParams,
    query: V1Model.get_run_history_v1_workflows_runs__run_id__history_getQuery,
    response: {
      200: V1Model.get_run_history_v1_workflows_runs__run_id__history_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['workflows.runs'],
      summary: 'Get Run History',
      description: 'Get Run History',
      operationId: 'get_run_history_v1_workflows_runs__run_id__history_get',
    },
  })
  .get('/v1/workflows/schedules', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_schedules_v1_workflows_schedules_getQuery,
    response: { 200: 'WorkflowScheduleListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.schedules'],
      summary: 'Get Schedules',
      description: 'Get Schedules',
      operationId: 'get_schedules_v1_workflows_schedules_get',
    },
  })
  .post('/v1/workflows/schedules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowScheduleRequest',
    response: { 201: 'WorkflowScheduleResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.schedules'],
      summary: 'Schedule Workflow',
      description: 'Schedule Workflow',
      operationId: 'schedule_workflow_v1_workflows_schedules_post',
    },
  })
  .get('/v1/workflows/schedules/:schedule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_schedule_v1_workflows_schedules__schedule_id__getParams,
    response: { 200: 'ScheduleDefinitionOutput', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.schedules'],
      summary: 'Get Schedule',
      description: 'Get Schedule',
      operationId: 'get_schedule_v1_workflows_schedules__schedule_id__get',
    },
  })
  .delete('/v1/workflows/schedules/:schedule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.unschedule_workflow_v1_workflows_schedules__schedule_id__deleteParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.schedules'],
      summary: 'Unschedule Workflow',
      description: 'Unschedule Workflow',
      operationId: 'unschedule_workflow_v1_workflows_schedules__schedule_id__delete',
    },
  })
  .patch('/v1/workflows/schedules/:schedule_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_schedule_v1_workflows_schedules__schedule_id__patchParams,
    body: 'WorkflowScheduleUpdateRequest',
    response: { 200: 'WorkflowScheduleResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.schedules'],
      summary: 'Update Schedule',
      description: 'Update Schedule',
      operationId: 'update_schedule_v1_workflows_schedules__schedule_id__patch',
    },
  })
  .post('/v1/workflows/schedules/:schedule_id/pause', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.pause_schedule_v1_workflows_schedules__schedule_id__pause_postParams,
    body: V1Model.pause_schedule_v1_workflows_schedules__schedule_id__pause_postBody,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.schedules'],
      summary: 'Pause Schedule',
      description: 'Pause Schedule',
      operationId: 'pause_schedule_v1_workflows_schedules__schedule_id__pause_post',
    },
  })
  .post('/v1/workflows/schedules/:schedule_id/resume', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.resume_schedule_v1_workflows_schedules__schedule_id__resume_postParams,
    body: V1Model.resume_schedule_v1_workflows_schedules__schedule_id__resume_postBody,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.schedules'],
      summary: 'Resume Schedule',
      description: 'Resume Schedule',
      operationId: 'resume_schedule_v1_workflows_schedules__schedule_id__resume_post',
    },
  })
  .post('/v1/workflows/schedules/:schedule_id/trigger', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.trigger_schedule_v1_workflows_schedules__schedule_id__trigger_postParams,
    body: V1Model.trigger_schedule_v1_workflows_schedules__schedule_id__trigger_postBody,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.schedules'],
      summary: 'Trigger Schedule',
      description: 'Trigger Schedule',
      operationId: 'trigger_schedule_v1_workflows_schedules__schedule_id__trigger_post',
    },
  })
  .get('/v1/workflows/events/stream', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_stream_events_v1_workflows_events_stream_getQuery,
    headers: V1Model.get_stream_events_v1_workflows_events_stream_getHeaders,
    response: { 200: t.Void(), 400: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['events', 'workflows.events'],
      summary: 'Get Stream Events',
      description:
        'Stream workflow events as Server-Sent Events (SSE).\n\nOne of `root_workflow_exec_id`, `parent_workflow_exec_id` or `workflow_exec_id` is required.',
      operationId: 'get_stream_events_v1_workflows_events_stream_get',
    },
  })
  .get('/v1/workflows/events/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_workflow_events_v1_workflows_events_list_getQuery,
    response: { 200: 'ListWorkflowEventResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['events', 'workflows.events'],
      summary: 'Get Workflow Events',
      description: 'Get Workflow Events',
      operationId: 'get_workflow_events_v1_workflows_events_list_get',
    },
  })
  .post('/v1/workflows/deployments/:deployment_id/unharden', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.unharden_deployment_v1_workflows_deployments__deployment_id__unharden_postParams,
    query: V1Model.unharden_deployment_v1_workflows_deployments__deployment_id__unharden_postQuery,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void(), 422: t.Void() },
    detail: {
      tags: ['workflows.deployments'],
      summary: 'Unharden Deployment',
      description: 'Unharden Deployment',
      operationId: 'unharden_deployment_v1_workflows_deployments__deployment_id__unharden_post',
    },
  })
  .get('/v1/workflows/deployments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_deployments_v1_workflows_deployments_getQuery,
    response: { 200: 'DeploymentListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.deployments'],
      summary: 'List Deployments',
      description: 'List Deployments',
      operationId: 'list_deployments_v1_workflows_deployments_get',
    },
  })
  .post('/v1/workflows/deployments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDeploymentRequest',
    response: { 202: 'ManagedDeploymentResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.deployments'],
      summary: 'Create Deployment',
      description: 'Create Deployment',
      operationId: 'create_deployment_v1_workflows_deployments_post',
    },
  })
  .get('/v1/workflows/deployments/:deployment_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_deployment_v1_workflows_deployments__name__getParams,
    query: V1Model.get_deployment_v1_workflows_deployments__name__getQuery,
    response: { 200: 'DeploymentDetailResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.deployments'],
      summary: 'Get Deployment',
      description: 'Get Deployment',
      operationId: 'get_deployment_v1_workflows_deployments__name__get',
    },
  })
  .delete('/v1/workflows/deployments/:deployment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_deployment_v1_workflows_deployments__name__deleteParams,
    response: { 202: 'ManagedDeploymentResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.deployments'],
      summary: 'Delete Deployment',
      description: 'Delete Deployment',
      operationId: 'delete_deployment_v1_workflows_deployments__name__delete',
    },
  })
  .patch('/v1/workflows/deployments/:deployment_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_deployment_v1_workflows_deployments__name__patchParams,
    body: 'UpdateDeploymentRequest',
    response: { 202: 'ManagedDeploymentResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.deployments'],
      summary: 'Update Deployment',
      description: 'Update Deployment',
      operationId: 'update_deployment_v1_workflows_deployments__name__patch',
    },
  })
  .post('/v1/workflows/deployments/:deployment_id/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.stop_deployment_v1_workflows_deployments__name__stop_postParams,
    response: { 202: 'ManagedDeploymentResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.deployments'],
      summary: 'Stop Deployment',
      description: 'Stop Deployment',
      operationId: 'stop_deployment_v1_workflows_deployments__name__stop_post',
    },
  })
  .post('/v1/workflows/deployments/:deployment_id/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.start_deployment_v1_workflows_deployments__name__start_postParams,
    response: { 202: 'ManagedDeploymentResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.deployments'],
      summary: 'Start Deployment',
      description: 'Start Deployment',
      operationId: 'start_deployment_v1_workflows_deployments__name__start_post',
    },
  })
  .post('/v1/workflows/deployments/:deployment_id/restart', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.restart_deployment_v1_workflows_deployments__name__restart_postParams,
    response: { 202: 'ManagedDeploymentResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.deployments'],
      summary: 'Restart Deployment',
      description: 'Restart Deployment',
      operationId: 'restart_deployment_v1_workflows_deployments__name__restart_post',
    },
  })
  .get('/v1/workflows/deployments/:deployment_id/workers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.list_deployment_workers_v1_workflows_deployments__name__workers_getParams,
    query: V1Model.list_deployment_workers_v1_workflows_deployments__name__workers_getQuery,
    response: { 200: 'DeploymentWorkerListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.deployments'],
      summary: 'List Deployment Workers',
      description: 'List Deployment Workers',
      operationId: 'list_deployment_workers_v1_workflows_deployments__name__workers_get',
    },
  })
  .get('/v1/workflows/deployments/:deployment_id/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_deployment_archive_v1_workflows_deployments__name__archive_getParams,
    response: { 200: 'DeploymentArchiveResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.deployments'],
      summary: 'Get Deployment Archive',
      description:
        'Get the archive a managed deployment builds from, with a signed URL to download it.\n\n`download_url` expires within 24 hours, and is null once Mistral Cloud has deleted the archive.\nA deployment that builds from a repository answers 404.',
      operationId: 'get_deployment_archive_v1_workflows_deployments__name__archive_get',
    },
  })
  .post('/v1/workflows/deployments/archives', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDeploymentArchiveRequest',
    response: { 201: 'DeploymentArchiveUploadResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.deployments'],
      summary: 'Create Deployment Archive',
      description:
        'Create an empty archive, with a signed URL to upload the tarball a managed deployment builds from.\n\nPUT the gzipped tar to `upload_url` with `upload_headers`, then pass `archive_id` in the spec on create or update.',
      operationId: 'create_deployment_archive_v1_workflows_deployments_archives_post',
    },
  })
  .get('/v1/workflows/deployments/:deployment_id/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_deployment_logsParams,
    query: V1Model.get_deployment_logsQuery,
    response: { 200: 'DeploymentLogSearchResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows.deployments'],
      summary: 'Get Deployment Logs',
      description:
        "Retrieve logs for a deployment (across all of its workers).\n\nUse `after`/`before`/`order` on the first request to set the time range and sort order; for\nthe next pages pass the `cursor` from the previous response (it remembers the range and order).\n\n`log_type=build` serves the managed build pipeline's output instead. It pages the same way,\nand a null `next_cursor` means the window is drained.",
      operationId: 'get_deployment_logs',
    },
  })
  .get('/v1/workflows/deployments/:deployment_id/logs/stream', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.stream_deployment_logsParams,
    query: V1Model.stream_deployment_logsQuery,
    headers: V1Model.stream_deployment_logsHeaders,
    response: { 200: t.Void(), 404: t.Void(), 422: 'HTTPValidationError', 503: t.Void() },
    detail: {
      tags: ['workflows.deployments'],
      summary: 'Stream Deployment Logs',
      description:
        'Stream logs for a deployment (all of its workers) via SSE.\n\nResume cursor comes from the `Last-Event-ID` header or `last_event_id` query param (header wins)\nand takes precedence over `after`; omit all to tail from the deployment start.',
      operationId: 'stream_deployment_logs',
    },
  })
  .get('/v1/workflows', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_workflows_v1_workflows_getQuery,
    response: { 200: 'WorkflowListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows'],
      summary: 'Get Workflows',
      description: 'Get Workflows',
      operationId: 'get_workflows_v1_workflows_get',
    },
  })
  .get('/v1/workflows/registrations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_workflow_registrations_v1_workflows_registrations_getQuery,
    response: { 200: 'WorkflowRegistrationListResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows'],
      summary: 'Get Workflow Registrations',
      description: 'Get Workflow Registrations',
      operationId: 'get_workflow_registrations_v1_workflows_registrations_get',
    },
  })
  .post('/v1/workflows/:workflow_identifier/execute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.execute_workflow_v1_workflows__workflow_identifier__execute_postParams,
    body: 'WorkflowExecutionRequest',
    response: {
      200: V1Model.execute_workflow_v1_workflows__workflow_identifier__execute_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['workflows'],
      summary: 'Execute Workflow',
      description: 'Execute Workflow',
      operationId: 'execute_workflow_v1_workflows__workflow_identifier__execute_post',
    },
  })
  .post('/v1/workflows/registrations/:workflow_registration_id/execute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.execute_workflow_registration_v1_workflows_registrations__workflow_registration_id__execute_postParams,
    body: 'WorkflowExecutionRequest',
    response: {
      200: V1Model.execute_workflow_registration_v1_workflows_registrations__workflow_registration_id__execute_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['workflows'],
      summary: 'Execute Workflow Registration',
      description: 'Execute Workflow Registration',
      operationId:
        'execute_workflow_registration_v1_workflows_registrations__workflow_registration_id__execute_post',
    },
  })
  .get('/v1/workflows/:workflow_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_workflow_v1_workflows__workflow_identifier__getParams,
    response: { 200: 'WorkflowGetResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows'],
      summary: 'Get Workflow',
      description: 'Get Workflow',
      operationId: 'get_workflow_v1_workflows__workflow_identifier__get',
    },
  })
  .put('/v1/workflows/:workflow_identifier', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_workflow_v1_workflows__workflow_identifier__putParams,
    body: 'WorkflowUpdateRequest',
    response: { 200: 'WorkflowUpdateResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows'],
      summary: 'Update Workflow',
      description: 'Update Workflow',
      operationId: 'update_workflow_v1_workflows__workflow_identifier__put',
    },
  })
  .get('/v1/workflows/registrations/:workflow_registration_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.get_workflow_registration_v1_workflows_registrations__workflow_registration_id__getParams,
    query:
      V1Model.get_workflow_registration_v1_workflows_registrations__workflow_registration_id__getQuery,
    response: { 200: 'WorkflowRegistrationGetResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows'],
      summary: 'Get Workflow Registration',
      description: 'Get Workflow Registration',
      operationId:
        'get_workflow_registration_v1_workflows_registrations__workflow_registration_id__get',
    },
  })
  .put('/v1/workflows/archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowBulkArchiveRequest',
    response: { 200: 'WorkflowBulkArchiveResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows'],
      summary: 'Bulk Archive Workflows',
      description: 'Bulk Archive Workflows',
      operationId: 'bulk_archive_workflows_v1_workflows_archive_put',
    },
  })
  .put('/v1/workflows/unarchive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowBulkUnarchiveRequest',
    response: { 200: 'WorkflowBulkUnarchiveResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows'],
      summary: 'Bulk Unarchive Workflows',
      description: 'Bulk Unarchive Workflows',
      operationId: 'bulk_unarchive_workflows_v1_workflows_unarchive_put',
    },
  })
  .post('/v1/workflows/:workflow_identifier/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.add_workflow_tags_v1_workflows__workflow_identifier__tags_postParams,
    body: 'WorkflowTagsAddRequest',
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows'],
      summary: 'Add Workflow Tags',
      description: 'Add Workflow Tags',
      operationId: 'add_workflow_tags_v1_workflows__workflow_identifier__tags_post',
    },
  })
  .put('/v1/workflows/:workflow_identifier/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.archive_workflow_v1_workflows__workflow_identifier__archive_putParams,
    response: { 200: 'WorkflowArchiveResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows'],
      summary: 'Archive Workflow',
      description: 'Archive Workflow',
      operationId: 'archive_workflow_v1_workflows__workflow_identifier__archive_put',
    },
  })
  .put('/v1/workflows/:workflow_identifier/unarchive', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.unarchive_workflow_v1_workflows__workflow_identifier__unarchive_putParams,
    response: { 200: 'WorkflowUnarchiveResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['workflows'],
      summary: 'Unarchive Workflow',
      description: 'Unarchive Workflow',
      operationId: 'unarchive_workflow_v1_workflows__workflow_identifier__unarchive_put',
    },
  })
  .get('/v1/rag/ingestion_pipeline_configurations', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.get_configs_v1_rag_ingestion_pipeline_configurations_getResponse200 },
    detail: {
      tags: ['beta.rag.ingestion_pipeline_configurations'],
      summary: 'List ingestion pipeline configurations',
      description:
        'For the current workspace, lists all of the registered ingestion pipeline configurations.',
      operationId: 'get_configs_v1_rag_ingestion_pipeline_configurations_get',
    },
  })
  .put('/v1/rag/ingestion_pipeline_configurations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateIngestionPipelineConfigurationRequest',
    response: { 200: 'IngestionPipelineConfiguration', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.rag.ingestion_pipeline_configurations'],
      summary: 'Register Config',
      description: 'Register an ingestion configuration.',
      operationId: 'register_config_v1_rag_ingestion_pipeline_configurations_put',
    },
  })
  .put('/v1/rag/ingestion_pipeline_configurations/:id/run_info', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.update_run_info_v1_rag_ingestion_pipeline_configurations__id__run_info_putParams,
    body: 'UpdateRunInfo',
    response: { 200: 'IngestionPipelineConfiguration', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.rag.ingestion_pipeline_configurations'],
      summary: 'Update Run Info',
      description: 'Update Run Info',
      operationId: 'update_run_info_v1_rag_ingestion_pipeline_configurations__id__run_info_put',
    },
  })
  .get('/v1/context/search-indexes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_indexes_v1_context_search_indexes_getQuery,
    response: {
      200: 'ListManagedIndexesResponse',
      403: t.Void(),
      422: 'HTTPValidationError',
      503: t.Void(),
    },
    detail: {
      tags: ['beta.context.search_indexes'],
      summary: 'List managed indexes',
      description: 'Lists all managed search indexes for the current workspace.',
      operationId: 'list_indexes_v1_context_search_indexes_get',
    },
  })
  .post('/v1/context/search-indexes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateManagedIndexRequest',
    response: {
      202: 'ManagedIndexResponse',
      403: t.Void(),
      409: t.Void(),
      422: 'HTTPValidationError',
      503: t.Void(),
    },
    detail: {
      tags: ['beta.context.search_indexes'],
      summary: 'Create a managed index',
      description:
        'Reserves a managed search index and starts asynchronous backing-table provisioning. Poll the returned Location until status is ready or failed.',
      operationId: 'create_index_v1_context_search_indexes_post',
    },
  })
  .get('/v1/context/search-indexes/:index_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_index_v1_context_search_indexes__index_name__getParams,
    response: {
      200: 'ManagedIndexResponse',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
      503: t.Void(),
    },
    detail: {
      tags: ['beta.context.search_indexes'],
      summary: 'Get a managed index',
      description: 'Returns the managed search index with the given name.',
      operationId: 'get_index_v1_context_search_indexes__index_name__get',
    },
  })
  .put('/v1/context/search-indexes/:index_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.update_index_v1_context_search_indexes__index_name__putParams,
    body: 'UpdateManagedIndexRequest',
    response: {
      202: 'ManagedIndexResponse',
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['beta.context.search_indexes'],
      summary: 'Update a managed index schema',
      description:
        'Records a new schema for the managed search index and applies it asynchronously. The index keeps serving its current schema until the new one is on disk; poll it until status is ready. Additive only: the new schema must keep every field the current one has.',
      operationId: 'update_index_v1_context_search_indexes__index_name__put',
    },
  })
  .delete('/v1/context/search-indexes/:index_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_index_v1_context_search_indexes__index_name__deleteParams,
    response: {
      202: 'DeleteManagedIndexResponse',
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: 'HTTPValidationError',
      503: t.Void(),
    },
    detail: {
      tags: ['beta.context.search_indexes'],
      summary: 'Delete a managed index',
      description:
        'Marks the managed search index for deletion and returns it with status deleting. The backing table is dropped asynchronously; poll the index until it returns 404.',
      operationId: 'delete_index_v1_context_search_indexes__index_name__delete',
    },
  })
  .post('/v1/context/search-indexes/:index_name/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.ingest_documents_v1_context_search_indexes__index_name__documents_postParams,
    body: 'IngestDocumentsRequest',
    response: {
      200: 'IngestDocumentsResponse',
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: 'HTTPValidationError',
      503: t.Void(),
    },
    detail: {
      tags: ['beta.context.search_indexes'],
      summary: 'Ingest documents into a managed index',
      description:
        'Validates and persists documents. Returns 200 with each document reported as accepted or rejected in the response body, or 403 once the index holds its limit of chunks.',
      operationId: 'ingest_documents_v1_context_search_indexes__index_name__documents_post',
    },
  })
  .delete('/v1/context/search-indexes/:index_name/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_documents_v1_context_search_indexes__index_name__documents_deleteParams,
    body: 'DeleteDocumentsRequest',
    response: {
      200: 'DeleteDocumentsResponse',
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: 'HTTPValidationError',
      503: t.Void(),
    },
    detail: {
      tags: ['beta.context.search_indexes'],
      summary: 'Delete documents from a managed index',
      description:
        'Deletes the given documents by id. Returns the ids actually removed and, in `missing`, any requested ids that were not present.',
      operationId: 'delete_documents_v1_context_search_indexes__index_name__documents_delete',
    },
  })
  .post('/v1/context/search-indexes/:index_name/search', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.search_index_v1_context_search_indexes__index_name__search_postParams,
    body: 'SearchRequest',
    response: {
      200: 'SearchResponse',
      400: V1Model.search_index_v1_context_search_indexes__index_name__search_postResponse400,
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: 'HTTPValidationError',
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['beta.context.search_indexes'],
      summary: 'Search a managed index',
      description:
        'Runs an approximate-nearest-neighbor vector search over the index and returns matching chunks, closest-first.',
      operationId: 'search_index_v1_context_search_indexes__index_name__search_post',
    },
  })
  .post('/v1/context/search-indexes/:index_name/navigate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.navigate_index_v1_context_search_indexes__index_name__navigate_postParams,
    body: 'NavigateRequest',
    response: {
      200: 'NavigationResponse',
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: 'HTTPValidationError',
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['beta.context.search_indexes'],
      summary: 'Navigate to adjacent chunks',
      description:
        'Returns the chunks adjacent to a position within a source, in reading order. NEXT fetches chunks at or after the end offset; PREVIOUS fetches chunks before the start offset. A 200 with an empty list means the source exists but no chunk falls in the requested direction; a 404 means the source has no chunks at all.',
      operationId: 'navigate_index_v1_context_search_indexes__index_name__navigate_post',
    },
  })
  .post('/v1/context/search-indexes/:index_name/read', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.read_index_v1_context_search_indexes__index_name__read_postParams,
    body: 'ReadRequest',
    response: {
      200: 'NavigationResponse',
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: 'HTTPValidationError',
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['beta.context.search_indexes'],
      summary: 'Read chunks within a span',
      description:
        'Returns the chunks of a source whose span falls within [start_offset, end_offset). Either bound may be omitted to leave that side open. A 200 with an empty list means the source exists but no chunk falls in the range; a 404 means the source has no chunks at all.',
      operationId: 'read_index_v1_context_search_indexes__index_name__read_post',
    },
  })
  .post('/v1/context/search-indexes/:index_name/grep', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.grep_index_v1_context_search_indexes__index_name__grep_postParams,
    body: 'GrepRequest',
    response: {
      200: 'NavigationResponse',
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: 'HTTPValidationError',
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['beta.context.search_indexes'],
      summary: 'Grep for a pattern within a source',
      description:
        'Lexical substring match within a single source, in reading order. PHRASE mode matches the pattern literally (whitespace-sensitive, case-insensitive); TERM mode requires every whitespace-split token present in any order. A 200 with an empty list means the source exists but no chunk matched; a 404 means the source has no chunks at all.',
      operationId: 'grep_index_v1_context_search_indexes__index_name__grep_post',
    },
  })
  .get('/v1/context/search-indexes/:index_name/chunks/:chunk_id', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.get_chunk_index_v1_context_search_indexes__index_name__chunks__chunk_id__getParams,
    response: {
      200: 'NavigationResponse',
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: 'HTTPValidationError',
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['beta.context.search_indexes'],
      summary: 'Get a single chunk by id',
      description:
        'Returns a single chunk by its canonical id. A 404 means no chunk with that id exists in the index.',
      operationId: 'get_chunk_index_v1_context_search_indexes__index_name__chunks__chunk_id__get',
    },
  })
  .get('/v1/context/search-indexes/:index_name/summary_field/:language', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.get_managed_index_summary_v1_context_search_indexes__index_name__summary_field__language__getParams,
    response: {
      200: 'GetSummaryResponseSummary',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['beta.context.search_indexes'],
      summary: 'Get Managed Index Summary',
      description: 'Retrieve the summary field for a managed index if it exists',
      operationId:
        'get_managed_index_summary_v1_context_search_indexes__index_name__summary_field__language__get',
    },
  })
  .put('/v1/context/search-indexes/:index_name/summary_field/:language', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.set_managed_index_summary_v1_context_search_indexes__index_name__summary_field__language__putParams,
    body: 'UpdateSummaryRequestSummary',
    response: {
      200: V1Model.set_managed_index_summary_v1_context_search_indexes__index_name__summary_field__language__putResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['beta.context.search_indexes'],
      summary: 'Set Managed Index Summary',
      description: 'Update the summary field for a managed index',
      operationId:
        'set_managed_index_summary_v1_context_search_indexes__index_name__summary_field__language__put',
    },
  })
  .post(
    '/v1/context/search-indexes/:index_name/summary_field/:language',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        V1Model.generate_managed_index_summary_post_v1_context_search_indexes__index_name__summary_field__language__postParams,
      query:
        V1Model.generate_managed_index_summary_post_v1_context_search_indexes__index_name__summary_field__language__postQuery,
      response: {
        200: t.Void(),
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
        422: 'HTTPValidationError',
        500: t.Void(),
        503: t.Void(),
      },
      detail: {
        tags: ['beta.context.search_indexes'],
        summary: 'Generate a summary field for a managed index',
        description:
          "Streams a summary for the managed index in chunks of json.\n\nThe first chunk contains metadata for the summary, the following contain\nchunks of 'content' that should be joined together to form a full summary.\n\nIf force is true, regenerate the requested language even if a summary\nalready exists.",
        operationId:
          'generate_managed_index_summary_post_v1_context_search_indexes__index_name__summary_field__language__post',
      },
    },
  )
  .get('/v1/triggers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.list_triggers_v1_triggers_getQuery,
    response: { 200: V1Model.list_triggers_v1_triggers_getResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.triggers'],
      summary: 'List Triggers',
      description: 'List Triggers',
      operationId: 'list_triggers_v1_triggers_get',
    },
  })
  .post('/v1/triggers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateTrigger',
    response: { 201: 'Trigger', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.triggers'],
      summary: 'Create Trigger',
      description: 'Create Trigger',
      operationId: 'create_trigger_v1_triggers_post',
    },
  })
  .get('/v1/triggers/:trigger_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_trigger_v1_triggers__trigger_id__getParams,
    response: { 200: 'Trigger', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.triggers'],
      summary: 'Get Trigger',
      description: 'Get Trigger',
      operationId: 'get_trigger_v1_triggers__trigger_id__get',
    },
  })
  .delete('/v1/triggers/:trigger_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_trigger_v1_triggers__trigger_id__deleteParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.triggers'],
      summary: 'Delete Trigger',
      description: 'Delete Trigger',
      operationId: 'delete_trigger_v1_triggers__trigger_id__delete',
    },
  })
  .get('/v1/triggers/:trigger_id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.list_trigger_events_v1_triggers__trigger_id__events_getParams,
    query: V1Model.list_trigger_events_v1_triggers__trigger_id__events_getQuery,
    response: { 200: 'TriggerEventList', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.triggers'],
      summary: 'List Trigger Events',
      description: 'List Trigger Events',
      operationId: 'list_trigger_events_v1_triggers__trigger_id__events_get',
    },
  })
  .get('/v1/webhooks', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.list_webhooks_v1_webhooks_getResponse200 },
    detail: {
      tags: ['beta.webhooks'],
      summary: 'List Webhooks',
      description: 'List Webhooks',
      operationId: 'list_webhooks_v1_webhooks_get',
    },
  })
  .post('/v1/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateWebhook',
    response: { 201: 'Webhook', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.webhooks'],
      summary: 'Create Webhook',
      description: 'Create Webhook',
      operationId: 'create_webhook_v1_webhooks_post',
    },
  })
  .get('/v1/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_webhook_v1_webhooks__webhook_id__getParams,
    response: { 200: 'Webhook', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.webhooks'],
      summary: 'Get Webhook',
      description: 'Get Webhook',
      operationId: 'get_webhook_v1_webhooks__webhook_id__get',
    },
  })
  .delete('/v1/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.delete_webhook_v1_webhooks__webhook_id__deleteParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.webhooks'],
      summary: 'Delete Webhook',
      description: 'Delete Webhook',
      operationId: 'delete_webhook_v1_webhooks__webhook_id__delete',
    },
  })
  .get('/v1/webhooks/:webhook_id/signing-secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.get_webhook_signing_secret_v1_webhooks__webhook_id__signing_secret_getParams,
    response: { 200: 'WebhookSigningSecret', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.webhooks'],
      summary: 'Get Webhook Signing Secret',
      description: 'Get Webhook Signing Secret',
      operationId: 'get_webhook_signing_secret_v1_webhooks__webhook_id__signing_secret_get',
    },
  })
  .get('/v1/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserIdentity' },
    detail: {
      tags: ['beta.users'],
      summary: 'Get Identity',
      description: 'Get Identity',
      operationId: 'users_api_get_identity',
      security: [{ DashboardUserContextAuth: [] }, { BearerUserContextAuth: [] }],
    },
  })
  .get('/v1/users/me/organizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.users_api_list_organizationsQuery,
    response: { 200: 'ListOrganizationsResponse' },
    detail: {
      tags: ['beta.users'],
      summary: 'List Organizations',
      description:
        'List every organization the authenticated user is a member of.\n\nIdentity-only: the caller need not have selected an organization, so this\nreads only the user and never scopes by the active org.',
      operationId: 'users_api_list_organizations',
      security: [{ DashboardUserContextAuth: [] }, { BearerUserContextAuth: [] }],
    },
  })
  .get('/v1/users/me/workspaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.users_api_list_workspacesQuery,
    response: { 200: 'ListWorkspacesResponse' },
    detail: {
      tags: ['beta.users'],
      summary: 'List Workspaces',
      description:
        'List every workspace the authenticated user is a member of, across all\ntheir organizations, each tagged with the organization it belongs to.',
      operationId: 'users_api_list_workspaces',
      security: [{ DashboardUserContextAuth: [] }, { BearerUserContextAuth: [] }],
    },
  })
  .get('/v1/whoami', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WhoamiResponse' },
    detail: {
      tags: ['beta.users'],
      summary: 'Whoami',
      description:
        "Return the authenticated caller's identity.\n\nPrincipal-agnostic: resolves both users and service accounts.",
      operationId: 'users_api_whoami',
      security: [{ DashboardUserOrServiceAccountContextAuth: [] }, { BearerUserContextAuth: [] }],
    },
  })
  .get('/v1/billing/budget', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetBudgetResponse' },
    detail: {
      tags: ['beta.billing'],
      summary: 'Get Budget',
      description:
        "Return the organization's API and Vibe budgets for the current billing period.\n\nRequires the `see_org_inference_usage` permission.",
      operationId: 'billing_api_public_get_budget',
      security: [{ DashboardContextAuth: [] }],
    },
  })
  .get('/v1/billing/subscription', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetSubscriptionResponse' },
    detail: {
      tags: ['beta.billing'],
      summary: 'Get Subscription',
      description: "Return the organization's plan and whether pay-as-you-go is enabled.",
      operationId: 'billing_api_public_get_subscription',
      security: [{ DashboardContextAuth: [] }],
    },
  })
  .post('/v1/admin/usage/query', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UsageQueryIN',
    response: { 200: 'UsageQueryOUT', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.admin.billing'],
      summary: 'Detailed Usage Query',
      description:
        "Query the organization's detailed usage for a required time range.\n\nOptional filters, caller-selected grouping and time buckets, pagination, aggregates, and distinct API-call counts\nare supported. The response contains usage quantities only; it does not include prices, currency, or calculated\ncosts. For a fixed monthly report with pricing, use `GET /v1/admin/usage`.",
      operationId: 'users_api_admin_usage_query_usage',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/spending-limits', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.admin_list_spending_limitsQuery,
    response: {
      200: 'AdminLimitsOut',
      400: 'AdminLimitErrorOut',
      404: 'AdminLimitErrorOut',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['beta.admin.billing'],
      summary: 'List Spending Limits',
      description:
        "List the organization's spending limits, each with its usage in the current window.\n\nThese limits count all usage, the included usage too. The monthly cap on what the organization is billed beyond its\nincluded usage is a different limit: `/v1/admin/spend-limit`.",
      operationId: 'admin_list_spending_limits',
      security: [{ AdminApiKey: [] }],
    },
  })
  .post('/v1/admin/spending-limits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminLimitIn',
    response: {
      201: 'AdminLimitOut',
      400: 'AdminLimitErrorOut',
      404: 'AdminLimitErrorOut',
      409: 'AdminLimitErrorOut',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['beta.admin.billing'],
      summary: 'Create Spending Limit',
      description:
        'Create a spending limit. A 409 names the limit the subject already has on that product and window.\n\nThese limits count all usage, the included usage too. The monthly cap on what the organization is billed beyond its\nincluded usage is a different limit: `/v1/admin/spend-limit`.',
      operationId: 'admin_create_spending_limit',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/spending-limits/applied', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.admin_get_applied_spending_limitsQuery,
    response: {
      200: 'AppliedLimitsOut',
      400: 'AdminLimitErrorOut',
      404: 'AdminLimitErrorOut',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['beta.admin.billing'],
      summary: 'Get Applied Spending Limits',
      description:
        "The spending limits that hold a user, as requests are checked against them, with the user's usage.",
      operationId: 'admin_get_applied_spending_limits',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/spending-limits/:limit_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.admin_get_spending_limitParams,
    response: {
      200: 'AdminLimitOut',
      400: 'AdminLimitErrorOut',
      404: 'AdminLimitErrorOut',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['beta.admin.billing'],
      summary: 'Get Spending Limit',
      description: 'Get a spending limit with its usage in the current window.',
      operationId: 'admin_get_spending_limit',
      security: [{ AdminApiKey: [] }],
    },
  })
  .delete('/v1/admin/spending-limits/:limit_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.admin_delete_spending_limitParams,
    response: {
      204: t.Void(),
      400: 'AdminLimitErrorOut',
      404: 'AdminLimitErrorOut',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['beta.admin.billing'],
      summary: 'Delete Spending Limit',
      description: 'Delete a spending limit.',
      operationId: 'admin_delete_spending_limit',
      security: [{ AdminApiKey: [] }],
    },
  })
  .patch('/v1/admin/spending-limits/:limit_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.admin_update_spending_limitParams,
    body: 'AdminLimitUpdateIn',
    response: {
      200: 'AdminLimitOut',
      400: 'AdminLimitErrorOut',
      404: 'AdminLimitErrorOut',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['beta.admin.billing'],
      summary: 'Update Spending Limit',
      description:
        "Change a spending limit's amount, or who gets its emails. To change its window, delete it and create another.",
      operationId: 'admin_update_spending_limit',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/spending-limits/:limit_id/api-keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.admin_get_spending_limit_api_keysParams,
    query: V1Model.admin_get_spending_limit_api_keysQuery,
    response: {
      200: 'AdminApiKeysUsageOut',
      400: 'AdminLimitErrorOut',
      404: 'AdminLimitErrorOut',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['beta.admin.billing'],
      summary: 'Get Spending Limit Api Keys',
      description: "Each API key's usage of the default every API key gets, largest first.",
      operationId: 'admin_get_spending_limit_api_keys',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/spending-limits/:limit_id/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.admin_get_spending_limit_usersParams,
    query: V1Model.admin_get_spending_limit_usersQuery,
    response: {
      200: 'AdminUsersUsageOut',
      400: 'AdminLimitErrorOut',
      404: 'AdminLimitErrorOut',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['beta.admin.billing'],
      summary: 'Get Spending Limit Users',
      description:
        "Each user's usage of the default every user gets, or of a group's allowance for each member, largest first.",
      operationId: 'admin_get_spending_limit_users',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.users_api_admin_users_get_usersQuery,
    response: { 200: 'OrganizationAdminUsersOUT' },
    detail: {
      tags: ['beta.admin.users'],
      summary: 'Get Users',
      description: 'List Organization members and pending invitations.',
      operationId: 'users_api_admin_users_get_users',
      security: [{ AdminApiKey: [] }],
    },
  })
  .post('/v1/admin/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.users_api_admin_users_create_usersBody,
    response: { 200: 'OrganizationUsersCreateOUT' },
    detail: {
      tags: ['beta.admin.users'],
      summary: 'Create Users',
      description: 'Create Organization members.',
      operationId: 'users_api_admin_users_create_users',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/users-invite', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.users_api_admin_users_get_inviteResponse200 },
    detail: {
      tags: ['beta.admin.users'],
      summary: 'Get Invite',
      description: 'List pending Organization invitations.',
      operationId: 'users_api_admin_users_get_invite',
      security: [{ AdminApiKey: [] }],
    },
  })
  .post('/v1/admin/users-invite', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationInviteIN',
    response: { 200: 'OrganizationInvitesCreateOUT' },
    detail: {
      tags: ['beta.admin.users'],
      summary: 'Invite Users',
      description: 'Invite users to the Organization.',
      operationId: 'users_api_admin_users_invite_users',
      security: [{ AdminApiKey: [] }],
    },
  })
  .delete('/v1/admin/users-invite/:invite_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_users_delete_inviteParams,
    response: { 200: 'DeleteOUT' },
    detail: {
      tags: ['beta.admin.users'],
      summary: 'Delete Invite',
      description: 'Delete Invite',
      operationId: 'users_api_admin_users_delete_invite',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_users_get_userParams,
    response: { 200: 'AdminUserOUT' },
    detail: {
      tags: ['beta.admin.users'],
      summary: 'Get User',
      description:
        'Get details for an Organization member, including deactivated and blocked members.',
      operationId: 'users_api_admin_users_get_user',
      security: [{ AdminApiKey: [] }],
    },
  })
  .delete('/v1/admin/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_users_delete_userParams,
    response: { 200: 'DeleteOUT' },
    detail: {
      tags: ['beta.admin.users'],
      summary: 'Delete User',
      description:
        "Remove a member from the Organization, whatever their account status.\n\nMembers whose email is on one of the Organization's verified domains cannot be removed: deactivate them instead.",
      operationId: 'users_api_admin_users_delete_user',
      security: [{ AdminApiKey: [] }],
    },
  })
  .patch('/v1/admin/users/:user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_users_update_userParams,
    body: 'AdminOrganizationMemberUpdate',
    response: { 200: 'AdminOrganizationMemberOUT' },
    detail: {
      tags: ['beta.admin.users'],
      summary: 'Update User',
      description: "Update an Organization member's roles and product seats.",
      operationId: 'users_api_admin_users_update_user',
      security: [{ AdminApiKey: [] }],
    },
  })
  .post('/v1/admin/users/:user_id/deactivate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_users_deactivate_userParams,
    response: { 200: 'DeactivateUserOUT' },
    detail: {
      tags: ['beta.admin.users'],
      summary: 'Deactivate User',
      description:
        "Deactivate a user whose email address is on one of the Organization's verified domains: end their sessions,\ndelete their API keys and release their seats. Their memberships, groups and roles are kept, so that\n`POST /users/{user_id}/reactivate` can give their access back.",
      operationId: 'users_api_admin_users_deactivate_user',
      security: [{ AdminApiKey: [] }],
    },
  })
  .post('/v1/admin/users/:user_id/reactivate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_users_reactivate_userParams,
    response: { 200: 'ReactivateUserOUT' },
    detail: {
      tags: ['beta.admin.users'],
      summary: 'Reactivate User',
      description:
        "Reactivate a deactivated user whose email address is on one of the Organization's verified domains: give\nthem their access back, with their seats when free ones remain.",
      operationId: 'users_api_admin_users_reactivate_user',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/users/:user_id/workspaces', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_users_get_user_workspacesParams,
    query: V1Model.users_api_admin_users_get_user_workspacesQuery,
    response: { 200: 'AdminUserWorkspacesOUT' },
    detail: {
      tags: ['beta.admin.users'],
      summary: 'Get User Workspaces',
      description: 'List the Workspaces an Organization member belongs to, with their roles.',
      operationId: 'users_api_admin_users_get_user_workspaces',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/roles', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RolesOut' },
    detail: {
      tags: ['beta.admin.users'],
      summary: 'Get Roles',
      description: 'List Organization and Workspace roles.',
      operationId: 'users_api_admin_roles_get_roles',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/workspaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.users_api_admin_workspaces_get_workspacesQuery,
    response: { 200: 'WorkspacesOut' },
    detail: {
      tags: ['beta.admin.workspaces'],
      summary: 'Get Workspaces',
      description: 'List Workspaces in the Organization.',
      operationId: 'users_api_admin_workspaces_get_workspaces',
      security: [{ AdminApiKey: [] }],
    },
  })
  .post('/v1/admin/workspaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminWorkspaceIn',
    response: { 200: 'WorkspaceEnrichedOUT' },
    detail: {
      tags: ['beta.admin.workspaces'],
      summary: 'Create Workspace',
      description: 'Create a Workspace.',
      operationId: 'users_api_admin_workspaces_create_workspace',
      security: [{ AdminApiKey: [] }],
    },
  })
  .delete('/v1/admin/workspaces/:workspace_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_workspaces_delete_workspacesParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['beta.admin.workspaces'],
      summary: 'Delete Workspaces',
      description: 'Archive a Workspace.',
      operationId: 'users_api_admin_workspaces_delete_workspaces',
      security: [{ AdminApiKey: [] }],
    },
  })
  .patch('/v1/admin/workspaces/:workspace_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_workspaces_update_workspacesParams,
    body: 'UpdateWorkspaceIN',
    response: { 200: 'WorkspaceOUT' },
    detail: {
      tags: ['beta.admin.workspaces'],
      summary: 'Update Workspaces',
      description: 'Update a Workspace.',
      operationId: 'users_api_admin_workspaces_update_workspaces',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/workspaces/:workspace_uuid/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_workspaces_list_workspace_usersParams,
    query: V1Model.users_api_admin_workspaces_list_workspace_usersQuery,
    response: { 200: 'AdminWorkspaceUsersOUT' },
    detail: {
      tags: ['beta.admin.workspaces'],
      summary: 'List Workspace Users',
      description: 'List the members of a Workspace, direct or through a group, with their roles.',
      operationId: 'users_api_admin_workspaces_list_workspace_users',
      security: [{ AdminApiKey: [] }],
    },
  })
  .patch('/v1/admin/workspaces/:workspace_uuid/users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_workspaces_add_or_update_users_workspacesParams,
    body: 'AdminWorkspaceMemberUpsertIN',
    response: { 200: 'AddOrUpdateUsersToWorkspaceOUT' },
    detail: {
      tags: ['beta.admin.workspaces'],
      summary: 'Add Or Update Users Workspaces',
      description:
        'Add or update Workspace members.\n\nFor each member, either set its roles with `roles` or `role_names`, which replaces all the roles it has in\nthe Workspace, or change them with `add_roles`/`add_role_names` and `remove_roles`/`remove_role_names`,\nwhich keeps its other roles. Users who are not yet members are added with the given roles.',
      operationId: 'users_api_admin_workspaces_add_or_update_users_workspaces',
      security: [{ AdminApiKey: [] }],
    },
  })
  .post('/v1/admin/workspaces/:workspace_uuid/add-users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_workspaces_add_users_workspacesParams,
    body: 'AdminWorkspaceMemberIN',
    response: { 200: 'AddUsersToWorkspaceOUT' },
    detail: {
      tags: ['beta.admin.workspaces'],
      summary: 'Add Users Workspaces',
      description: 'Add members to a Workspace.',
      operationId: 'users_api_admin_workspaces_add_users_workspaces',
      security: [{ AdminApiKey: [] }],
    },
  })
  .delete('/v1/admin/workspaces/:workspace_uuid/remove-users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_workspaces_remove_users_workspacesParams,
    body: 'RemoveWorkspaceMembersIN',
    response: { 200: 'RemoveWorkspaceMembersOUT' },
    detail: {
      tags: ['beta.admin.workspaces'],
      summary: 'Remove Users Workspaces',
      description: 'Remove members from a Workspace.',
      operationId: 'users_api_admin_workspaces_remove_users_workspaces',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/rate-limit', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RateLimitsOUT' },
    detail: {
      tags: ['beta.admin.billing'],
      summary: 'Get Rate Limits',
      description: 'Get Rate Limits',
      operationId: 'users_api_admin_rate_limits_get_rate_limits',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/spend-limit', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LimitsOUT' },
    detail: {
      tags: ['beta.admin.billing'],
      summary: 'Get Spend Limits',
      description:
        "Get the organization's monthly cap on what it is billed beyond its included usage, with this month's usage.\n\nThe spending limits on all usage (organization, workspace, user group, user, API key) are at\n`/v1/admin/spending-limits`.",
      operationId: 'users_api_admin_spend_limits_get_spend_limits',
      security: [{ AdminApiKey: [] }],
    },
  })
  .post('/v1/admin/spend-limit', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewUsageLimitIN',
    response: { 200: 'LimitsOUT' },
    detail: {
      tags: ['beta.admin.billing'],
      summary: 'Update Spend Limits',
      description:
        "Set or remove the organization's monthly cap on what it is billed beyond its included usage.\n\nThe spending limits on all usage (organization, workspace, user group, user, API key) are at\n`/v1/admin/spending-limits`.",
      operationId: 'users_api_admin_spend_limits_update_spend_limits',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/usage', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.users_api_admin_usage_get_usageQuery,
    response: { 200: 'UsageOUTJSON' },
    detail: {
      tags: ['beta.admin.billing'],
      summary: 'Monthly Usage and Pricing',
      description:
        "Return the organization's usage for a calendar month in a fixed, product-oriented format.\n\nThe response includes the applicable price catalog and currency. For custom time ranges, filters, grouping, and\npagination, use `POST /v1/admin/usage/query`.",
      operationId: 'users_api_admin_usage_get_usage',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/audit-logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.users_api_admin_audit_logs_get_audit_logsQuery,
    response: { 200: V1Model.users_api_admin_audit_logs_get_audit_logsResponse200 },
    detail: {
      tags: ['beta.admin.audit-logs'],
      summary: 'Get Audit Logs',
      description: 'List audit log entries for the Organization.',
      operationId: 'users_api_admin_audit_logs_get_audit_logs',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/user-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.users_api_admin_user_groups_get_user_groupsQuery,
    response: { 200: 'AdminUserGroupsOut' },
    detail: {
      tags: ['beta.admin.user-groups'],
      summary: 'Get User Groups',
      description: 'Get all user groups across the organization.',
      operationId: 'users_api_admin_user_groups_get_user_groups',
      security: [{ AdminApiKey: [] }],
    },
  })
  .post('/v1/admin/user-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminUserGroupIn',
    response: { 200: 'AdminUserGroupOut' },
    detail: {
      tags: ['beta.admin.user-groups'],
      summary: 'Create User Group',
      description: 'Create a new user group.',
      operationId: 'users_api_admin_user_groups_create_user_group',
      security: [{ AdminApiKey: [] }],
    },
  })
  .post('/v1/admin/user-groups/provision-workspace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminProvisionGroupToWorkspaceIn',
    response: { 204: t.Void() },
    detail: {
      tags: ['beta.admin.user-groups'],
      summary: 'Provision Group To Workspace',
      description:
        'Deprecated: provision all users from a user group to a workspace with a specific role.\n\nUse `POST /user-groups/{group_uuid}/workspaces` with `role_names` to assign the group to a workspace, and\n`PATCH /user-groups/{group_uuid}/workspaces/{workspace_uuid}` to change the roles of an existing assignment.',
      operationId: 'users_api_admin_user_groups_provision_group_to_workspace',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/user-groups/:group_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_user_groups_get_user_groupParams,
    response: { 200: 'AdminUserGroupOut' },
    detail: {
      tags: ['beta.admin.user-groups'],
      summary: 'Get User Group',
      description: 'Get a specific user group.',
      operationId: 'users_api_admin_user_groups_get_user_group',
      security: [{ AdminApiKey: [] }],
    },
  })
  .delete('/v1/admin/user-groups/:group_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_user_groups_delete_user_groupParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['beta.admin.user-groups'],
      summary: 'Delete User Group',
      description: 'Delete a user group.',
      operationId: 'users_api_admin_user_groups_delete_user_group',
      security: [{ AdminApiKey: [] }],
    },
  })
  .patch('/v1/admin/user-groups/:group_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_user_groups_update_user_groupParams,
    body: 'AdminUpdateUserGroupIn',
    response: { 200: 'AdminUserGroupOut' },
    detail: {
      tags: ['beta.admin.user-groups'],
      summary: 'Update User Group',
      description: 'Update User Group',
      operationId: 'users_api_admin_user_groups_update_user_group',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/user-groups/:group_uuid/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_user_groups_get_user_group_membersParams,
    query: V1Model.users_api_admin_user_groups_get_user_group_membersQuery,
    response: { 200: 'AdminUserGroupMembersOut' },
    detail: {
      tags: ['beta.admin.user-groups'],
      summary: 'Get User Group Members',
      description: 'Get members of a user group.',
      operationId: 'users_api_admin_user_groups_get_user_group_members',
      security: [{ AdminApiKey: [] }],
    },
  })
  .post('/v1/admin/user-groups/:group_uuid/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_user_groups_assign_users_to_groupParams,
    body: 'AdminAssignUsersToGroupIn',
    response: { 204: t.Void() },
    detail: {
      tags: ['beta.admin.user-groups'],
      summary: 'Assign Users To Group',
      description: 'Assign users to a user group.',
      operationId: 'users_api_admin_user_groups_assign_users_to_group',
      security: [{ AdminApiKey: [] }],
    },
  })
  .delete('/v1/admin/user-groups/:group_uuid/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_user_groups_remove_users_from_groupParams,
    body: 'AdminAssignUsersToGroupIn',
    response: { 204: t.Void() },
    detail: {
      tags: ['beta.admin.user-groups'],
      summary: 'Remove Users From Group',
      description: 'Remove users from a user group.',
      operationId: 'users_api_admin_user_groups_remove_users_from_group',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/user-groups/:group_uuid/workspaces', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_admin_user_groups_get_group_workspace_assignmentsParams,
    query: V1Model.users_admin_user_groups_get_group_workspace_assignmentsQuery,
    response: { 200: 'GroupWorkspaceAssignmentsOut' },
    detail: {
      tags: ['beta.admin.user-groups'],
      summary: 'Get Group Workspace Assignments',
      description: 'List workspace assignments for a user group.',
      operationId: 'users_admin_user_groups_get_group_workspace_assignments',
      security: [{ AdminApiKey: [] }],
    },
  })
  .post('/v1/admin/user-groups/:group_uuid/workspaces', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_user_groups_assign_group_to_workspaceParams,
    body: 'AdminAssignGroupToWorkspaceIn',
    response: { 201: t.Void() },
    detail: {
      tags: ['beta.admin.user-groups'],
      summary: 'Assign Group To Workspace',
      description: 'Assign a user group to a workspace.',
      operationId: 'users_api_admin_user_groups_assign_group_to_workspace',
      security: [{ AdminApiKey: [] }],
    },
  })
  .delete('/v1/admin/user-groups/:group_uuid/workspaces/:workspace_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_admin_user_groups_remove_group_from_workspaceParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['beta.admin.user-groups'],
      summary: 'Remove Group From Workspace',
      description: 'Remove a user group from a workspace.',
      operationId: 'users_admin_user_groups_remove_group_from_workspace',
      security: [{ AdminApiKey: [] }],
    },
  })
  .patch('/v1/admin/user-groups/:group_uuid/workspaces/:workspace_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_admin_user_groups_update_group_workspace_assignmentParams,
    body: 'AdminUpdateGroupWorkspaceAssignmentIn',
    response: { 204: t.Void() },
    detail: {
      tags: ['beta.admin.user-groups'],
      summary: 'Update Group Workspace Assignment',
      description:
        "Update the workspace role assignment for a user group.\n\nEither set the group's roles with `role_names` or `roles`, which replaces all the roles it has on the\nWorkspace, or change them with `add_role_names`/`add_roles` and `remove_role_names`/`remove_roles`, which\nkeeps its other roles.",
      operationId: 'users_admin_user_groups_update_group_workspace_assignment',
      security: [{ AdminApiKey: [] }],
    },
  })
  .patch('/v1/admin/user-groups/:group_uuid/organization-role', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_admin_user_groups_update_user_group_organization_roleParams,
    body: 'AdminUpdateUserGroupOrganizationRoleIn',
    response: { 204: t.Void() },
    detail: {
      tags: ['beta.admin.user-groups'],
      summary: 'Update User Group Organization Role',
      description: 'Update the organization role for a user group.',
      operationId: 'users_admin_user_groups_update_user_group_organization_role',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/api-keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.users_api_admin_api_keys_get_api_keysQuery,
    response: { 200: 'APIKeysExtendedOUT' },
    detail: {
      tags: ['beta.admin.api-keys'],
      summary: 'Get Api Keys',
      description: 'List API keys for the Organization.',
      operationId: 'users_api_admin_api_keys_get_api_keys',
      security: [{ AdminApiKey: [] }],
    },
  })
  .post('/v1/admin/api-keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminCreateAPIKeyIN',
    response: { 200: 'APIKeyOUT' },
    detail: {
      tags: ['beta.admin.api-keys'],
      summary: 'Create Api Key',
      description: 'Create a Workspace API key.',
      operationId: 'users_api_admin_api_keys_create_api_key',
      security: [{ AdminApiKey: [] }],
    },
  })
  .delete('/v1/admin/api-keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_api_keys_delete_api_keyParams,
    response: { 200: 'DeleteAPIKeyOUT' },
    detail: {
      tags: ['beta.admin.api-keys'],
      summary: 'Delete Api Key',
      description: 'Delete an API key.',
      operationId: 'users_api_admin_api_keys_delete_api_key',
      security: [{ AdminApiKey: [] }],
    },
  })
  .post('/v1/admin/scim/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminScimSyncTriggerIN',
    response: { 202: 'AdminScimSyncTriggerOUT', 409: 'AdminScimSyncActiveRunOUT' },
    detail: {
      tags: ['beta.admin.scim'],
      summary: 'Trigger Scim Sync',
      description:
        'Trigger an on-demand SCIM synchronization for the Organization.\n\nRequires SAML authentication to be enabled and the Organization to be in SCIM\nuser provisioning mode. A dry run previews every change without applying it;\na real run applies the categories selected in `sync_config`. Only one run may\nbe active at a time — a conflicting request returns the already-active run.',
      operationId: 'users_api_admin_scim_sync_trigger_scim_sync',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/scim/sync/:run_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.users_api_admin_scim_sync_get_scim_sync_runParams,
    response: { 200: 'AdminScimSyncRunOUT' },
    detail: {
      tags: ['beta.admin.scim'],
      summary: 'Get Scim Sync Run',
      description:
        "Retrieve an on-demand SCIM synchronization run for the Organization.\n\nReturns the run's lifecycle status along with the preview or result summary\nonce the synchronization plan has been built.",
      operationId: 'users_api_admin_scim_sync_get_scim_sync_run',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/analytics/vibe/work/usage/by_user_stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_by_user_stats_v1_admin_analytics_vibe_work_usage_by_user_statsQuery,
    response: { 200: 'VibeWorkByUserStatsOUT', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.admin.vibe-work-analytics'],
      summary: 'Usage by user',
      description: 'Get Vibe Work usage by user for a time range.',
      operationId: 'get_by_user_stats_v1_admin_analytics_vibe_work_usage_by_user_stats',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/analytics/vibe/work/usage/by_agent_stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_by_agent_stats_v1_admin_analytics_vibe_work_usage_by_agent_statsQuery,
    response: { 200: 'VibeWorkByAgentStatsOUT', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.admin.vibe-work-analytics'],
      summary: 'Usage by agent',
      description: 'Get Vibe Work usage by agent for a time range.',
      operationId: 'get_by_agent_stats_v1_admin_analytics_vibe_work_usage_by_agent_stats',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/analytics/vibe/work/usage/by_time_stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_by_time_stats_v1_admin_analytics_vibe_work_usage_by_time_statsQuery,
    response: { 200: 'VibeWorkByTimeStatsOUT', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.admin.vibe-work-analytics'],
      summary: 'Usage over time',
      description: 'Get Vibe Work usage over time.',
      operationId: 'get_by_time_stats_v1_admin_analytics_vibe_work_usage_by_time_stats',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/analytics/vibe/code/usage/by_workspace', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_workspace_stats_v1_admin_analytics_vibe_code_usage_by_workspaceQuery,
    response: { 200: 'VibeWorkspaceStatsOUT', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.admin.vibe-code-analytics'],
      summary: 'Usage by workspace',
      description: 'Get Vibe Code usage for a Workspace.',
      operationId: 'get_workspace_stats_v1_admin_analytics_vibe_code_usage_by_workspace',
      security: [{ AdminApiKey: [] }],
    },
  })
  .get('/v1/admin/analytics/vibe/code/usage/by_organization', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_organization_stats_v1_admin_analytics_vibe_code_usage_by_organizationQuery,
    response: { 200: 'VibeOrganizationStatsOUT', 422: 'HTTPValidationError' },
    detail: {
      tags: ['beta.admin.vibe-code-analytics'],
      summary: 'Usage by organization',
      description: 'Get Vibe Code usage for the Organization.',
      operationId: 'get_organization_stats_v1_admin_analytics_vibe_code_usage_by_organization',
      security: [{ AdminApiKey: [] }],
    },
  })
