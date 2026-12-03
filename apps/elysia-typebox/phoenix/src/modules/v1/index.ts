import { Elysia, t } from 'elysia'
import {
  AddDatasetLabelToDatasetResponseBodySchema,
  AgentModelSelectionSchema,
  AgentSessionConflictErrorSchema,
  AgentSessionDataSchema,
  AgentSessionSummarySchema,
  AnnotateSessionsRequestBodySchema,
  AnnotateSessionsResponseBodySchema,
  AnnotateSpanDocumentsRequestBodySchema,
  AnnotateSpanDocumentsResponseBodySchema,
  AnnotateSpansRequestBodySchema,
  AnnotateSpansResponseBodySchema,
  AnnotateTracesRequestBodySchema,
  AnnotateTracesResponseBodySchema,
  AnnotationResultSchema,
  AnonymousUserSchema,
  ApiKeySchema,
  ApiKeyDataSchema,
  ApiKeyUserSchema,
  AppContextSchema,
  AssignAnnotationConfigToProjectResponseBodySchema,
  AssistantMessageMetadataUsageSchema,
  AssistantMessageMetadataUsageCacheTokenDetailsSchema,
  AssistantMessageMetadataUsageTokensSchema,
  BuiltInModelProviderSchema,
  BuiltInProviderModelSelectionSchema,
  CategoricalAnnotationConfigSchema,
  CategoricalAnnotationConfigDataSchema,
  CategoricalAnnotationValueSchema,
  ChatCompletionSchema,
  ChatCompletionChoiceSchema,
  ChatCompletionErrorDetailSchema,
  ChatCompletionErrorResponseSchema,
  ChatCompletionMessageSchema,
  ChatCompletionRequestMessageSchema,
  ChatCompletionStreamOptionsSchema,
  ChatCompletionTextPartSchema,
  ChatCompletionUsageSchema,
  ChatCompletionUsagePromptTokensDetailsSchema,
  ChatContextSchema,
  ChatRequestBodySchema,
  ChatRequestCredentialSchema,
  CodeEvaluatorUIContextSchema,
  CompactAgentSessionRequestBodySchema,
  CompactAgentSessionResponseBodySchema,
  ContinuousAnnotationConfigSchema,
  ContinuousAnnotationConfigDataSchema,
  CreateAgentSessionRequestBodySchema,
  CreateAgentSessionResponseBodySchema,
  CreateAnnotationConfigDataSchema,
  CreateAnnotationConfigResponseBodySchema,
  CreateApiKeyRequestBodySchema,
  CreateApiKeyResponseBodySchema,
  CreateChatCompletionRequestBodySchema,
  CreateDatasetLabelRequestBodySchema,
  CreateDatasetLabelResponseBodySchema,
  CreateDatasetSplitRequestBodySchema,
  CreateDatasetSplitResponseBodySchema,
  CreateExperimentRequestBodySchema,
  CreateExperimentResponseBodySchema,
  CreateExperimentRunRequestBodySchema,
  CreateExperimentRunResponseBodySchema,
  CreateExperimentRunResponseBodyDataSchema,
  CreateProjectRequestBodySchema,
  CreateProjectResponseBodySchema,
  CreatePromptRequestBodySchema,
  CreatePromptResponseBodySchema,
  CreatePromptVersionRequestBodySchema,
  CreatePromptVersionResponseBodySchema,
  CreateSessionNoteRequestBodySchema,
  CreateSessionNoteResponseBodySchema,
  CreateSpanNoteRequestBodySchema,
  CreateSpanNoteResponseBodySchema,
  CreateSpansRequestBodySchema,
  CreateSpansResponseBodySchema,
  CreateTraceNoteRequestBodySchema,
  CreateTraceNoteResponseBodySchema,
  CreateUserRequestBodySchema,
  CreateUserResponseBodySchema,
  CreatedAgentSessionSchema,
  CreatedApiKeySchema,
  CustomModelProviderSchema,
  CustomProviderModelSelectionSchema,
  DataUIPartSchema,
  DatasetSchema,
  DatasetExampleSchema,
  DatasetExampleSourceSchema,
  DatasetLabelSchema,
  DatasetSplitSchema,
  DatasetUIContextSchema,
  DatasetVersionSchema,
  DatasetWithExampleCountSchema,
  DeleteAnnotationConfigResponseBodySchema,
  DeleteSessionsRequestBodySchema,
  DynamicToolApprovalRequestedPartSchema,
  DynamicToolApprovalRespondedPartSchema,
  DynamicToolInputAvailablePartSchema,
  DynamicToolOutputDeniedPartSchema,
  ExperimentSchema,
  ExperimentEvaluationResultSchema,
  ExperimentRunSchema,
  ExperimentTagSchema,
  FileUIPartSchema,
  FreeformAnnotationConfigSchema,
  FreeformAnnotationConfigDataSchema,
  GetAgentSessionResponseBodySchema,
  GetAllUserApiKeysResponseBodySchema,
  GetAnnotationConfigResponseBodySchema,
  GetAnnotationConfigsResponseBodySchema,
  GetApiKeysResponseBodySchema,
  GetCustomModelProvidersResponseBodySchema,
  GetDatasetLabelResponseBodySchema,
  GetDatasetLabelsResponseBodySchema,
  GetDatasetResponseBodySchema,
  GetExperimentResponseBodySchema,
  GetIncompleteEvaluationsResponseBodySchema,
  GetIncompleteExperimentRunsResponseBodySchema,
  GetModelProvidersResponseBodySchema,
  GetProjectAnnotationConfigsResponseBodySchema,
  GetProjectResponseBodySchema,
  GetProjectsResponseBodySchema,
  GetPromptResponseBodySchema,
  GetPromptVersionTagsResponseBodySchema,
  GetPromptVersionsResponseBodySchema,
  GetPromptsResponseBodySchema,
  GetSessionResponseBodySchema,
  GetSessionsResponseBodySchema,
  GetSpanResponseBodySchema,
  GetTracesResponseBodySchema,
  GetUsersResponseBodySchema,
  GetViewerResponseBodySchema,
  GraphQLContextSchema,
  HTTPValidationErrorSchema,
  IdentifierSchema,
  IncompleteExperimentEvaluationSchema,
  IncompleteExperimentRunSchema,
  InsertedSessionAnnotationSchema,
  InsertedSpanAnnotationSchema,
  InsertedSpanDocumentAnnotationSchema,
  InsertedTraceAnnotationSchema,
  LDAPUserSchema,
  LDAPUserDataSchema,
  ListAgentSessionMessagesResponseBodySchema,
  ListAgentSessionsResponseBodySchema,
  ListDatasetExamplesDataSchema,
  ListDatasetExamplesResponseBodySchema,
  ListDatasetLabelsForDatasetResponseBodySchema,
  ListDatasetSplitsResponseBodySchema,
  ListDatasetVersionsResponseBodySchema,
  ListDatasetsResponseBodySchema,
  ListExperimentRunsResponseBodySchema,
  ListExperimentTagsResponseBodySchema,
  ListExperimentsResponseBodySchema,
  LlmEvaluatorUIContextSchema,
  LocalUserSchema,
  LocalUserDataSchema,
  MessageMetadataSchema,
  ModelProviderSchema,
  OAuth2UserSchema,
  OAuth2UserDataSchema,
  OptimizationDirectionSchema,
  OtlpAnyValueSchema,
  OtlpArrayValueSchema,
  OtlpDoubleValueSchema,
  OtlpEventSchema,
  OtlpKeyValueSchema,
  OtlpKindSchema,
  OtlpSpanSchema,
  OtlpSpansResponseBodySchema,
  OtlpStatusSchema,
  PatchAgentSessionRequestBodySchema,
  PatchAgentSessionResponseBodySchema,
  PatchPromptRequestBodySchema,
  PatchPromptResponseBodySchema,
  PhoenixAssistantMessageMetadataSchema,
  PhoenixUIMessageSchema,
  PhoenixUserMessageMetadataSchema,
  PlaygroundBuiltinModelUIContextSchema,
  PlaygroundCustomProviderModelUIContextSchema,
  PlaygroundEvaluatorUIContextSchema,
  PlaygroundExperimentScaffoldUIContextSchema,
  PlaygroundInstanceUIContextSchema,
  PlaygroundUIContextSchema,
  ProjectSchema,
  ProjectRetentionPolicyDataSchema,
  ProjectUIContextSchema,
  PromptSchema,
  PromptAnthropicInvocationParametersSchema,
  PromptAnthropicInvocationParametersContentSchema,
  PromptAnthropicOutputConfigSchema,
  PromptAnthropicThinkingConfigAdaptiveSchema,
  PromptAnthropicThinkingConfigDisabledSchema,
  PromptAnthropicThinkingConfigEnabledSchema,
  PromptAwsInvocationParametersSchema,
  PromptAwsInvocationParametersContentSchema,
  PromptAzureOpenAIInvocationParametersSchema,
  PromptAzureOpenAIInvocationParametersContentSchema,
  PromptCerebrasInvocationParametersSchema,
  PromptCerebrasInvocationParametersContentSchema,
  PromptChatTemplateSchema,
  PromptDataSchema,
  PromptDeepSeekInvocationParametersSchema,
  PromptDeepSeekInvocationParametersContentSchema,
  PromptFireworksInvocationParametersSchema,
  PromptFireworksInvocationParametersContentSchema,
  PromptGoogleInvocationParametersSchema,
  PromptGoogleInvocationParametersContentSchema,
  PromptGoogleThinkingConfigSchema,
  PromptGroqInvocationParametersSchema,
  PromptGroqInvocationParametersContentSchema,
  PromptMessageSchema,
  PromptMetaInvocationParametersSchema,
  PromptMetaInvocationParametersContentSchema,
  PromptMoonshotInvocationParametersSchema,
  PromptMoonshotInvocationParametersContentSchema,
  PromptOllamaInvocationParametersSchema,
  PromptOllamaInvocationParametersContentSchema,
  PromptOpenAIInvocationParametersSchema,
  PromptOpenAIInvocationParametersContentSchema,
  PromptPerplexityInvocationParametersSchema,
  PromptPerplexityInvocationParametersContentSchema,
  PromptResponseFormatJSONSchemaSchema,
  PromptResponseFormatJSONSchemaDefinitionSchema,
  PromptStringTemplateSchema,
  PromptTemplateFormatSchema,
  PromptTemplateTypeSchema,
  PromptTogetherInvocationParametersSchema,
  PromptTogetherInvocationParametersContentSchema,
  PromptToolChoiceNoneSchema,
  PromptToolChoiceOneOrMoreSchema,
  PromptToolChoiceSpecificFunctionToolSchema,
  PromptToolChoiceZeroOrMoreSchema,
  PromptToolFunctionSchema,
  PromptToolFunctionDefinitionSchema,
  PromptToolRawSchema,
  PromptToolsSchema,
  PromptUIContextSchema,
  PromptVersionSchema,
  PromptVersionDataSchema,
  PromptVersionTagSchema,
  PromptVersionTagDataSchema,
  PromptVersionUIContextSchema,
  PromptXAIInvocationParametersSchema,
  PromptXAIInvocationParametersContentSchema,
  PromptZAIInvocationParametersSchema,
  PromptZAIInvocationParametersContentSchema,
  PydanticAIMessageMetadataSchema,
  ReasoningUIPartSchema,
  ResponseBodyUpsertOrDeleteSecretsResultSchema,
  SecretKeyValueSchema,
  SessionAnnotationSchema,
  SessionAnnotationDataSchema,
  SessionAnnotationsResponseBodySchema,
  SessionDataSchema,
  SessionNoteDataSchema,
  SessionTraceDataSchema,
  SessionUIContextSchema,
  SetDatasetLabelsForDatasetResponseBodySchema,
  SetDatasetLabelsRequestBodySchema,
  SetExperimentTagRequestBodySchema,
  SetExperimentTagResponseBodySchema,
  SetProjectAnnotationConfigsRequestBodySchema,
  SetProjectAnnotationConfigsResponseBodySchema,
  SetProjectRetentionPolicyRequestBodySchema,
  SetProjectRetentionPolicyResponseBodySchema,
  SourceDocumentUIPartSchema,
  SourceUrlUIPartSchema,
  SpanSchema,
  SpanAnnotationSchema,
  SpanAnnotationDataSchema,
  SpanAnnotationsResponseBodySchema,
  SpanContextSchema,
  SpanDocumentAnnotationDataSchema,
  SpanEventSchema,
  SpanNoteDataSchema,
  SpanUIContextSchema,
  SpansResponseBodySchema,
  StepStartUIPartSchema,
  SubagentsContextSchema,
  SubmitAgentSessionToolApprovalsRequestBodySchema,
  SubmitAgentSessionToolApprovalsResponseBodySchema,
  SubmitAgentSessionToolOutputsRequestBodySchema,
  SubmitAgentSessionToolOutputsResponseBodySchema,
  TextContentPartSchema,
  TextUIPartSchema,
  ToolApprovalSchema,
  ToolApprovalRequestedSchema,
  ToolApprovalRequestedPartSchema,
  ToolApprovalRespondedSchema,
  ToolApprovalRespondedPartSchema,
  ToolCallContentPartSchema,
  ToolCallFunctionSchema,
  ToolInputAvailablePartSchema,
  ToolOutputDeniedPartSchema,
  ToolResultContentPartSchema,
  TraceAnnotationSchema,
  TraceAnnotationDataSchema,
  TraceAnnotationsResponseBodySchema,
  TraceDataSchema,
  TraceNoteDataSchema,
  TraceSpanDataSchema,
  TraceUIContextSchema,
  TransferTracesDataSchema,
  TransferTracesRequestBodySchema,
  TransferTracesResponseBodySchema,
  TurnTraceContextSchema,
  UIContextsSchema,
  UpdateAnnotationConfigResponseBodySchema,
  UpdateDatasetLabelRequestBodySchema,
  UpdateDatasetLabelResponseBodySchema,
  UpdateDatasetSplitRequestBodySchema,
  UpdateDatasetSplitResponseBodySchema,
  UpdateExperimentRequestBodySchema,
  UpdateExperimentResponseBodySchema,
  UpdateProjectRequestBodySchema,
  UpdateProjectResponseBodySchema,
  UploadDatasetDataSchema,
  UploadDatasetResponseBodySchema,
  UpsertExperimentEvaluationRequestBodySchema,
  UpsertExperimentEvaluationResponseBodySchema,
  UpsertExperimentEvaluationResponseBodyDataSchema,
  UpsertOrDeleteSecretsRequestSchema,
  UpsertOrDeleteSecretsResultSchema,
  UserApiKeySchema,
  ValidationErrorSchema,
  WebAccessContextSchema,
  PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema,
  PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
  PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
  PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema,
  PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
  PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AddDatasetLabelToDatasetResponseBody: AddDatasetLabelToDatasetResponseBodySchema,
    AgentModelSelection: AgentModelSelectionSchema,
    AgentSessionConflictError: AgentSessionConflictErrorSchema,
    AgentSessionData: AgentSessionDataSchema,
    AgentSessionSummary: AgentSessionSummarySchema,
    AnnotateSessionsRequestBody: AnnotateSessionsRequestBodySchema,
    AnnotateSessionsResponseBody: AnnotateSessionsResponseBodySchema,
    AnnotateSpanDocumentsRequestBody: AnnotateSpanDocumentsRequestBodySchema,
    AnnotateSpanDocumentsResponseBody: AnnotateSpanDocumentsResponseBodySchema,
    AnnotateSpansRequestBody: AnnotateSpansRequestBodySchema,
    AnnotateSpansResponseBody: AnnotateSpansResponseBodySchema,
    AnnotateTracesRequestBody: AnnotateTracesRequestBodySchema,
    AnnotateTracesResponseBody: AnnotateTracesResponseBodySchema,
    AnnotationResult: AnnotationResultSchema,
    AnonymousUser: AnonymousUserSchema,
    ApiKey: ApiKeySchema,
    ApiKeyData: ApiKeyDataSchema,
    ApiKeyUser: ApiKeyUserSchema,
    AppContext: AppContextSchema,
    AssignAnnotationConfigToProjectResponseBody: AssignAnnotationConfigToProjectResponseBodySchema,
    AssistantMessageMetadataUsage: AssistantMessageMetadataUsageSchema,
    AssistantMessageMetadataUsageCacheTokenDetails:
      AssistantMessageMetadataUsageCacheTokenDetailsSchema,
    AssistantMessageMetadataUsageTokens: AssistantMessageMetadataUsageTokensSchema,
    BuiltInModelProvider: BuiltInModelProviderSchema,
    BuiltInProviderModelSelection: BuiltInProviderModelSelectionSchema,
    CategoricalAnnotationConfig: CategoricalAnnotationConfigSchema,
    CategoricalAnnotationConfigData: CategoricalAnnotationConfigDataSchema,
    CategoricalAnnotationValue: CategoricalAnnotationValueSchema,
    ChatCompletion: ChatCompletionSchema,
    ChatCompletionChoice: ChatCompletionChoiceSchema,
    ChatCompletionErrorDetail: ChatCompletionErrorDetailSchema,
    ChatCompletionErrorResponse: ChatCompletionErrorResponseSchema,
    ChatCompletionMessage: ChatCompletionMessageSchema,
    ChatCompletionRequestMessage: ChatCompletionRequestMessageSchema,
    ChatCompletionStreamOptions: ChatCompletionStreamOptionsSchema,
    ChatCompletionTextPart: ChatCompletionTextPartSchema,
    ChatCompletionUsage: ChatCompletionUsageSchema,
    ChatCompletionUsagePromptTokensDetails: ChatCompletionUsagePromptTokensDetailsSchema,
    ChatContext: ChatContextSchema,
    ChatRequestBody: ChatRequestBodySchema,
    ChatRequestCredential: ChatRequestCredentialSchema,
    CodeEvaluatorUIContext: CodeEvaluatorUIContextSchema,
    CompactAgentSessionRequestBody: CompactAgentSessionRequestBodySchema,
    CompactAgentSessionResponseBody: CompactAgentSessionResponseBodySchema,
    ContinuousAnnotationConfig: ContinuousAnnotationConfigSchema,
    ContinuousAnnotationConfigData: ContinuousAnnotationConfigDataSchema,
    CreateAgentSessionRequestBody: CreateAgentSessionRequestBodySchema,
    CreateAgentSessionResponseBody: CreateAgentSessionResponseBodySchema,
    CreateAnnotationConfigData: CreateAnnotationConfigDataSchema,
    CreateAnnotationConfigResponseBody: CreateAnnotationConfigResponseBodySchema,
    CreateApiKeyRequestBody: CreateApiKeyRequestBodySchema,
    CreateApiKeyResponseBody: CreateApiKeyResponseBodySchema,
    CreateChatCompletionRequestBody: CreateChatCompletionRequestBodySchema,
    CreateDatasetLabelRequestBody: CreateDatasetLabelRequestBodySchema,
    CreateDatasetLabelResponseBody: CreateDatasetLabelResponseBodySchema,
    CreateDatasetSplitRequestBody: CreateDatasetSplitRequestBodySchema,
    CreateDatasetSplitResponseBody: CreateDatasetSplitResponseBodySchema,
    CreateExperimentRequestBody: CreateExperimentRequestBodySchema,
    CreateExperimentResponseBody: CreateExperimentResponseBodySchema,
    CreateExperimentRunRequestBody: CreateExperimentRunRequestBodySchema,
    CreateExperimentRunResponseBody: CreateExperimentRunResponseBodySchema,
    CreateExperimentRunResponseBodyData: CreateExperimentRunResponseBodyDataSchema,
    CreateProjectRequestBody: CreateProjectRequestBodySchema,
    CreateProjectResponseBody: CreateProjectResponseBodySchema,
    CreatePromptRequestBody: CreatePromptRequestBodySchema,
    CreatePromptResponseBody: CreatePromptResponseBodySchema,
    CreatePromptVersionRequestBody: CreatePromptVersionRequestBodySchema,
    CreatePromptVersionResponseBody: CreatePromptVersionResponseBodySchema,
    CreateSessionNoteRequestBody: CreateSessionNoteRequestBodySchema,
    CreateSessionNoteResponseBody: CreateSessionNoteResponseBodySchema,
    CreateSpanNoteRequestBody: CreateSpanNoteRequestBodySchema,
    CreateSpanNoteResponseBody: CreateSpanNoteResponseBodySchema,
    CreateSpansRequestBody: CreateSpansRequestBodySchema,
    CreateSpansResponseBody: CreateSpansResponseBodySchema,
    CreateTraceNoteRequestBody: CreateTraceNoteRequestBodySchema,
    CreateTraceNoteResponseBody: CreateTraceNoteResponseBodySchema,
    CreateUserRequestBody: CreateUserRequestBodySchema,
    CreateUserResponseBody: CreateUserResponseBodySchema,
    CreatedAgentSession: CreatedAgentSessionSchema,
    CreatedApiKey: CreatedApiKeySchema,
    CustomModelProvider: CustomModelProviderSchema,
    CustomProviderModelSelection: CustomProviderModelSelectionSchema,
    DataUIPart: DataUIPartSchema,
    Dataset: DatasetSchema,
    DatasetExample: DatasetExampleSchema,
    DatasetExampleSource: DatasetExampleSourceSchema,
    DatasetLabel: DatasetLabelSchema,
    DatasetSplit: DatasetSplitSchema,
    DatasetUIContext: DatasetUIContextSchema,
    DatasetVersion: DatasetVersionSchema,
    DatasetWithExampleCount: DatasetWithExampleCountSchema,
    DeleteAnnotationConfigResponseBody: DeleteAnnotationConfigResponseBodySchema,
    DeleteSessionsRequestBody: DeleteSessionsRequestBodySchema,
    DynamicToolApprovalRequestedPart: DynamicToolApprovalRequestedPartSchema,
    DynamicToolApprovalRespondedPart: DynamicToolApprovalRespondedPartSchema,
    DynamicToolInputAvailablePart: DynamicToolInputAvailablePartSchema,
    DynamicToolOutputDeniedPart: DynamicToolOutputDeniedPartSchema,
    Experiment: ExperimentSchema,
    ExperimentEvaluationResult: ExperimentEvaluationResultSchema,
    ExperimentRun: ExperimentRunSchema,
    ExperimentTag: ExperimentTagSchema,
    FileUIPart: FileUIPartSchema,
    FreeformAnnotationConfig: FreeformAnnotationConfigSchema,
    FreeformAnnotationConfigData: FreeformAnnotationConfigDataSchema,
    GetAgentSessionResponseBody: GetAgentSessionResponseBodySchema,
    GetAllUserApiKeysResponseBody: GetAllUserApiKeysResponseBodySchema,
    GetAnnotationConfigResponseBody: GetAnnotationConfigResponseBodySchema,
    GetAnnotationConfigsResponseBody: GetAnnotationConfigsResponseBodySchema,
    GetApiKeysResponseBody: GetApiKeysResponseBodySchema,
    GetCustomModelProvidersResponseBody: GetCustomModelProvidersResponseBodySchema,
    GetDatasetLabelResponseBody: GetDatasetLabelResponseBodySchema,
    GetDatasetLabelsResponseBody: GetDatasetLabelsResponseBodySchema,
    GetDatasetResponseBody: GetDatasetResponseBodySchema,
    GetExperimentResponseBody: GetExperimentResponseBodySchema,
    GetIncompleteEvaluationsResponseBody: GetIncompleteEvaluationsResponseBodySchema,
    GetIncompleteExperimentRunsResponseBody: GetIncompleteExperimentRunsResponseBodySchema,
    GetModelProvidersResponseBody: GetModelProvidersResponseBodySchema,
    GetProjectAnnotationConfigsResponseBody: GetProjectAnnotationConfigsResponseBodySchema,
    GetProjectResponseBody: GetProjectResponseBodySchema,
    GetProjectsResponseBody: GetProjectsResponseBodySchema,
    GetPromptResponseBody: GetPromptResponseBodySchema,
    GetPromptVersionTagsResponseBody: GetPromptVersionTagsResponseBodySchema,
    GetPromptVersionsResponseBody: GetPromptVersionsResponseBodySchema,
    GetPromptsResponseBody: GetPromptsResponseBodySchema,
    GetSessionResponseBody: GetSessionResponseBodySchema,
    GetSessionsResponseBody: GetSessionsResponseBodySchema,
    GetSpanResponseBody: GetSpanResponseBodySchema,
    GetTracesResponseBody: GetTracesResponseBodySchema,
    GetUsersResponseBody: GetUsersResponseBodySchema,
    GetViewerResponseBody: GetViewerResponseBodySchema,
    GraphQLContext: GraphQLContextSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Identifier: IdentifierSchema,
    IncompleteExperimentEvaluation: IncompleteExperimentEvaluationSchema,
    IncompleteExperimentRun: IncompleteExperimentRunSchema,
    InsertedSessionAnnotation: InsertedSessionAnnotationSchema,
    InsertedSpanAnnotation: InsertedSpanAnnotationSchema,
    InsertedSpanDocumentAnnotation: InsertedSpanDocumentAnnotationSchema,
    InsertedTraceAnnotation: InsertedTraceAnnotationSchema,
    LDAPUser: LDAPUserSchema,
    LDAPUserData: LDAPUserDataSchema,
    ListAgentSessionMessagesResponseBody: ListAgentSessionMessagesResponseBodySchema,
    ListAgentSessionsResponseBody: ListAgentSessionsResponseBodySchema,
    ListDatasetExamplesData: ListDatasetExamplesDataSchema,
    ListDatasetExamplesResponseBody: ListDatasetExamplesResponseBodySchema,
    ListDatasetLabelsForDatasetResponseBody: ListDatasetLabelsForDatasetResponseBodySchema,
    ListDatasetSplitsResponseBody: ListDatasetSplitsResponseBodySchema,
    ListDatasetVersionsResponseBody: ListDatasetVersionsResponseBodySchema,
    ListDatasetsResponseBody: ListDatasetsResponseBodySchema,
    ListExperimentRunsResponseBody: ListExperimentRunsResponseBodySchema,
    ListExperimentTagsResponseBody: ListExperimentTagsResponseBodySchema,
    ListExperimentsResponseBody: ListExperimentsResponseBodySchema,
    LlmEvaluatorUIContext: LlmEvaluatorUIContextSchema,
    LocalUser: LocalUserSchema,
    LocalUserData: LocalUserDataSchema,
    MessageMetadata: MessageMetadataSchema,
    ModelProvider: ModelProviderSchema,
    OAuth2User: OAuth2UserSchema,
    OAuth2UserData: OAuth2UserDataSchema,
    OptimizationDirection: OptimizationDirectionSchema,
    OtlpAnyValue: OtlpAnyValueSchema,
    OtlpArrayValue: OtlpArrayValueSchema,
    OtlpDoubleValue: OtlpDoubleValueSchema,
    OtlpEvent: OtlpEventSchema,
    OtlpKeyValue: OtlpKeyValueSchema,
    OtlpKind: OtlpKindSchema,
    OtlpSpan: OtlpSpanSchema,
    OtlpSpansResponseBody: OtlpSpansResponseBodySchema,
    OtlpStatus: OtlpStatusSchema,
    PatchAgentSessionRequestBody: PatchAgentSessionRequestBodySchema,
    PatchAgentSessionResponseBody: PatchAgentSessionResponseBodySchema,
    PatchPromptRequestBody: PatchPromptRequestBodySchema,
    PatchPromptResponseBody: PatchPromptResponseBodySchema,
    PhoenixAssistantMessageMetadata: PhoenixAssistantMessageMetadataSchema,
    PhoenixUIMessage: PhoenixUIMessageSchema,
    PhoenixUserMessageMetadata: PhoenixUserMessageMetadataSchema,
    PlaygroundBuiltinModelUIContext: PlaygroundBuiltinModelUIContextSchema,
    PlaygroundCustomProviderModelUIContext: PlaygroundCustomProviderModelUIContextSchema,
    PlaygroundEvaluatorUIContext: PlaygroundEvaluatorUIContextSchema,
    PlaygroundExperimentScaffoldUIContext: PlaygroundExperimentScaffoldUIContextSchema,
    PlaygroundInstanceUIContext: PlaygroundInstanceUIContextSchema,
    PlaygroundUIContext: PlaygroundUIContextSchema,
    Project: ProjectSchema,
    ProjectRetentionPolicyData: ProjectRetentionPolicyDataSchema,
    ProjectUIContext: ProjectUIContextSchema,
    Prompt: PromptSchema,
    PromptAnthropicInvocationParameters: PromptAnthropicInvocationParametersSchema,
    PromptAnthropicInvocationParametersContent: PromptAnthropicInvocationParametersContentSchema,
    PromptAnthropicOutputConfig: PromptAnthropicOutputConfigSchema,
    PromptAnthropicThinkingConfigAdaptive: PromptAnthropicThinkingConfigAdaptiveSchema,
    PromptAnthropicThinkingConfigDisabled: PromptAnthropicThinkingConfigDisabledSchema,
    PromptAnthropicThinkingConfigEnabled: PromptAnthropicThinkingConfigEnabledSchema,
    PromptAwsInvocationParameters: PromptAwsInvocationParametersSchema,
    PromptAwsInvocationParametersContent: PromptAwsInvocationParametersContentSchema,
    PromptAzureOpenAIInvocationParameters: PromptAzureOpenAIInvocationParametersSchema,
    PromptAzureOpenAIInvocationParametersContent:
      PromptAzureOpenAIInvocationParametersContentSchema,
    PromptCerebrasInvocationParameters: PromptCerebrasInvocationParametersSchema,
    PromptCerebrasInvocationParametersContent: PromptCerebrasInvocationParametersContentSchema,
    PromptChatTemplate: PromptChatTemplateSchema,
    PromptData: PromptDataSchema,
    PromptDeepSeekInvocationParameters: PromptDeepSeekInvocationParametersSchema,
    PromptDeepSeekInvocationParametersContent: PromptDeepSeekInvocationParametersContentSchema,
    PromptFireworksInvocationParameters: PromptFireworksInvocationParametersSchema,
    PromptFireworksInvocationParametersContent: PromptFireworksInvocationParametersContentSchema,
    PromptGoogleInvocationParameters: PromptGoogleInvocationParametersSchema,
    PromptGoogleInvocationParametersContent: PromptGoogleInvocationParametersContentSchema,
    PromptGoogleThinkingConfig: PromptGoogleThinkingConfigSchema,
    PromptGroqInvocationParameters: PromptGroqInvocationParametersSchema,
    PromptGroqInvocationParametersContent: PromptGroqInvocationParametersContentSchema,
    PromptMessage: PromptMessageSchema,
    PromptMetaInvocationParameters: PromptMetaInvocationParametersSchema,
    PromptMetaInvocationParametersContent: PromptMetaInvocationParametersContentSchema,
    PromptMoonshotInvocationParameters: PromptMoonshotInvocationParametersSchema,
    PromptMoonshotInvocationParametersContent: PromptMoonshotInvocationParametersContentSchema,
    PromptOllamaInvocationParameters: PromptOllamaInvocationParametersSchema,
    PromptOllamaInvocationParametersContent: PromptOllamaInvocationParametersContentSchema,
    PromptOpenAIInvocationParameters: PromptOpenAIInvocationParametersSchema,
    PromptOpenAIInvocationParametersContent: PromptOpenAIInvocationParametersContentSchema,
    PromptPerplexityInvocationParameters: PromptPerplexityInvocationParametersSchema,
    PromptPerplexityInvocationParametersContent: PromptPerplexityInvocationParametersContentSchema,
    PromptResponseFormatJSONSchema: PromptResponseFormatJSONSchemaSchema,
    PromptResponseFormatJSONSchemaDefinition: PromptResponseFormatJSONSchemaDefinitionSchema,
    PromptStringTemplate: PromptStringTemplateSchema,
    PromptTemplateFormat: PromptTemplateFormatSchema,
    PromptTemplateType: PromptTemplateTypeSchema,
    PromptTogetherInvocationParameters: PromptTogetherInvocationParametersSchema,
    PromptTogetherInvocationParametersContent: PromptTogetherInvocationParametersContentSchema,
    PromptToolChoiceNone: PromptToolChoiceNoneSchema,
    PromptToolChoiceOneOrMore: PromptToolChoiceOneOrMoreSchema,
    PromptToolChoiceSpecificFunctionTool: PromptToolChoiceSpecificFunctionToolSchema,
    PromptToolChoiceZeroOrMore: PromptToolChoiceZeroOrMoreSchema,
    PromptToolFunction: PromptToolFunctionSchema,
    PromptToolFunctionDefinition: PromptToolFunctionDefinitionSchema,
    PromptToolRaw: PromptToolRawSchema,
    PromptTools: PromptToolsSchema,
    PromptUIContext: PromptUIContextSchema,
    PromptVersion: PromptVersionSchema,
    PromptVersionData: PromptVersionDataSchema,
    PromptVersionTag: PromptVersionTagSchema,
    PromptVersionTagData: PromptVersionTagDataSchema,
    PromptVersionUIContext: PromptVersionUIContextSchema,
    PromptXAIInvocationParameters: PromptXAIInvocationParametersSchema,
    PromptXAIInvocationParametersContent: PromptXAIInvocationParametersContentSchema,
    PromptZAIInvocationParameters: PromptZAIInvocationParametersSchema,
    PromptZAIInvocationParametersContent: PromptZAIInvocationParametersContentSchema,
    PydanticAIMessageMetadata: PydanticAIMessageMetadataSchema,
    ReasoningUIPart: ReasoningUIPartSchema,
    ResponseBodyUpsertOrDeleteSecretsResult: ResponseBodyUpsertOrDeleteSecretsResultSchema,
    SecretKeyValue: SecretKeyValueSchema,
    SessionAnnotation: SessionAnnotationSchema,
    SessionAnnotationData: SessionAnnotationDataSchema,
    SessionAnnotationsResponseBody: SessionAnnotationsResponseBodySchema,
    SessionData: SessionDataSchema,
    SessionNoteData: SessionNoteDataSchema,
    SessionTraceData: SessionTraceDataSchema,
    SessionUIContext: SessionUIContextSchema,
    SetDatasetLabelsForDatasetResponseBody: SetDatasetLabelsForDatasetResponseBodySchema,
    SetDatasetLabelsRequestBody: SetDatasetLabelsRequestBodySchema,
    SetExperimentTagRequestBody: SetExperimentTagRequestBodySchema,
    SetExperimentTagResponseBody: SetExperimentTagResponseBodySchema,
    SetProjectAnnotationConfigsRequestBody: SetProjectAnnotationConfigsRequestBodySchema,
    SetProjectAnnotationConfigsResponseBody: SetProjectAnnotationConfigsResponseBodySchema,
    SetProjectRetentionPolicyRequestBody: SetProjectRetentionPolicyRequestBodySchema,
    SetProjectRetentionPolicyResponseBody: SetProjectRetentionPolicyResponseBodySchema,
    SourceDocumentUIPart: SourceDocumentUIPartSchema,
    SourceUrlUIPart: SourceUrlUIPartSchema,
    Span: SpanSchema,
    SpanAnnotation: SpanAnnotationSchema,
    SpanAnnotationData: SpanAnnotationDataSchema,
    SpanAnnotationsResponseBody: SpanAnnotationsResponseBodySchema,
    SpanContext: SpanContextSchema,
    SpanDocumentAnnotationData: SpanDocumentAnnotationDataSchema,
    SpanEvent: SpanEventSchema,
    SpanNoteData: SpanNoteDataSchema,
    SpanUIContext: SpanUIContextSchema,
    SpansResponseBody: SpansResponseBodySchema,
    StepStartUIPart: StepStartUIPartSchema,
    SubagentsContext: SubagentsContextSchema,
    SubmitAgentSessionToolApprovalsRequestBody: SubmitAgentSessionToolApprovalsRequestBodySchema,
    SubmitAgentSessionToolApprovalsResponseBody: SubmitAgentSessionToolApprovalsResponseBodySchema,
    SubmitAgentSessionToolOutputsRequestBody: SubmitAgentSessionToolOutputsRequestBodySchema,
    SubmitAgentSessionToolOutputsResponseBody: SubmitAgentSessionToolOutputsResponseBodySchema,
    TextContentPart: TextContentPartSchema,
    TextUIPart: TextUIPartSchema,
    ToolApproval: ToolApprovalSchema,
    ToolApprovalRequested: ToolApprovalRequestedSchema,
    ToolApprovalRequestedPart: ToolApprovalRequestedPartSchema,
    ToolApprovalResponded: ToolApprovalRespondedSchema,
    ToolApprovalRespondedPart: ToolApprovalRespondedPartSchema,
    ToolCallContentPart: ToolCallContentPartSchema,
    ToolCallFunction: ToolCallFunctionSchema,
    ToolInputAvailablePart: ToolInputAvailablePartSchema,
    ToolOutputDeniedPart: ToolOutputDeniedPartSchema,
    ToolResultContentPart: ToolResultContentPartSchema,
    TraceAnnotation: TraceAnnotationSchema,
    TraceAnnotationData: TraceAnnotationDataSchema,
    TraceAnnotationsResponseBody: TraceAnnotationsResponseBodySchema,
    TraceData: TraceDataSchema,
    TraceNoteData: TraceNoteDataSchema,
    TraceSpanData: TraceSpanDataSchema,
    TraceUIContext: TraceUIContextSchema,
    TransferTracesData: TransferTracesDataSchema,
    TransferTracesRequestBody: TransferTracesRequestBodySchema,
    TransferTracesResponseBody: TransferTracesResponseBodySchema,
    TurnTraceContext: TurnTraceContextSchema,
    UIContexts: UIContextsSchema,
    UpdateAnnotationConfigResponseBody: UpdateAnnotationConfigResponseBodySchema,
    UpdateDatasetLabelRequestBody: UpdateDatasetLabelRequestBodySchema,
    UpdateDatasetLabelResponseBody: UpdateDatasetLabelResponseBodySchema,
    UpdateDatasetSplitRequestBody: UpdateDatasetSplitRequestBodySchema,
    UpdateDatasetSplitResponseBody: UpdateDatasetSplitResponseBodySchema,
    UpdateExperimentRequestBody: UpdateExperimentRequestBodySchema,
    UpdateExperimentResponseBody: UpdateExperimentResponseBodySchema,
    UpdateProjectRequestBody: UpdateProjectRequestBodySchema,
    UpdateProjectResponseBody: UpdateProjectResponseBodySchema,
    UploadDatasetData: UploadDatasetDataSchema,
    UploadDatasetResponseBody: UploadDatasetResponseBodySchema,
    UpsertExperimentEvaluationRequestBody: UpsertExperimentEvaluationRequestBodySchema,
    UpsertExperimentEvaluationResponseBody: UpsertExperimentEvaluationResponseBodySchema,
    UpsertExperimentEvaluationResponseBodyData: UpsertExperimentEvaluationResponseBodyDataSchema,
    UpsertOrDeleteSecretsRequest: UpsertOrDeleteSecretsRequestSchema,
    UpsertOrDeleteSecretsResult: UpsertOrDeleteSecretsResultSchema,
    UserApiKey: UserApiKeySchema,
    ValidationError: ValidationErrorSchema,
    WebAccessContext: WebAccessContextSchema,
    PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPart:
      PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema,
    PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePart:
      PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
    PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPart:
      PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
    PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPart:
      PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema,
    PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePart:
      PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
    PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPart:
      PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
  })
  .get('/v1/annotation_configs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listAnnotationConfigsQuery,
    response: {
      200: 'GetAnnotationConfigsResponseBody',
      403: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['annotation_configs'],
      summary: 'List annotation configurations',
      description: 'Retrieve a paginated list of all annotation configurations in the system.',
      operationId: 'listAnnotationConfigs',
    },
  })
  .post('/v1/annotation_configs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAnnotationConfigData',
    response: {
      200: 'CreateAnnotationConfigResponseBody',
      403: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['annotation_configs'],
      summary: 'Create an annotation configuration',
      operationId: 'createAnnotationConfig',
    },
  })
  .get('/v1/annotation_configs/:config_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAnnotationConfigParams,
    response: { 200: 'GetAnnotationConfigResponseBody', 403: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['annotation_configs'],
      summary: 'Get an annotation configuration by ID or name',
      operationId: 'getAnnotationConfig',
    },
  })
  .put('/v1/annotation_configs/:config_identifier', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateAnnotationConfigParams,
    body: 'CreateAnnotationConfigData',
    response: {
      200: 'UpdateAnnotationConfigResponseBody',
      403: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['annotation_configs'],
      summary: 'Update an annotation configuration',
      operationId: 'updateAnnotationConfig',
    },
  })
  .delete('/v1/annotation_configs/:config_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteAnnotationConfigParams,
    response: {
      200: 'DeleteAnnotationConfigResponseBody',
      403: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['annotation_configs'],
      summary: 'Delete an annotation configuration',
      operationId: 'deleteAnnotationConfig',
    },
  })
  .get('/v1/projects/:project_identifier/annotation_configs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectAnnotationConfigsParams,
    query: V1Model.getProjectAnnotationConfigsQuery,
    response: {
      200: 'GetProjectAnnotationConfigsResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['annotation_configs'],
      summary: 'List annotation configurations assigned to a project',
      description:
        'Retrieve a paginated list of the annotation configurations assigned to a project, identified by either project ID or project name.',
      operationId: 'getProjectAnnotationConfigs',
    },
  })
  .put('/v1/projects/:project_identifier/annotation_configs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.setProjectAnnotationConfigsParams,
    body: 'SetProjectAnnotationConfigsRequestBody',
    response: {
      200: 'SetProjectAnnotationConfigsResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['annotation_configs'],
      summary: 'Replace the set of annotation configurations assigned to a project',
      description:
        "Replace the project's entire set of assigned annotation configurations with the provided set. The server diffs the desired set against the current set: configs in the body but not assigned are added, and configs assigned but not in the body are removed. An empty array clears all assignments.",
      operationId: 'setProjectAnnotationConfigs',
    },
  })
  .put(
    '/v1/projects/:project_identifier/annotation_configs/:config_identifier',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.assignAnnotationConfigToProjectParams,
      response: {
        200: 'AssignAnnotationConfigToProjectResponseBody',
        403: t.Void(),
        404: t.Void(),
        422: t.Void(),
      },
      detail: {
        tags: ['annotation_configs'],
        summary: 'Assign an annotation configuration to a project',
        description:
          'Assign an annotation configuration to a project. This operation is idempotent: re-assigning a config that is already assigned is a no-op that returns the config. Both the project and the config are identified by either ID or name.',
        operationId: 'assignAnnotationConfigToProject',
      },
    },
  )
  .delete(
    '/v1/projects/:project_identifier/annotation_configs/:config_identifier',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.unassignAnnotationConfigFromProjectParams,
      response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
      detail: {
        tags: ['annotation_configs'],
        summary: 'Unassign an annotation configuration from a project',
        description:
          'Unassign an annotation configuration from a project. This operation is idempotent: unassigning a config that is not currently assigned is a no-op. The underlying annotation config is not deleted. Both the project and the config are identified by either ID or name.',
        operationId: 'unassignAnnotationConfigFromProject',
      },
    },
  )
  .get('/v1/projects/:project_identifier/span_annotations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listSpanAnnotationsBySpanIdsParams,
    query: V1Model.listSpanAnnotationsBySpanIdsQuery,
    response: { 200: 'SpanAnnotationsResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['annotations'],
      summary: 'Get span annotations filtered by span_ids and/or identifier.',
      description:
        'Return span annotations for a project, filtered by `span_ids`, `identifier`, or both. At least one of `span_ids` or `identifier` must be supplied. When both are supplied, results are the AND-intersection of the two filters.',
      operationId: 'listSpanAnnotationsBySpanIds',
    },
  })
  .delete('/v1/projects/:project_identifier/span_annotations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSpanAnnotationsParams,
    query: V1Model.deleteSpanAnnotationsQuery,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['annotations'],
      summary: 'Delete span annotations in a project that match the supplied filter.',
      description:
        'Hard-delete span annotations within the named project that match the\nsupplied filter.\n\n- The request must either supply both `start_time` AND `end_time`\n  to bound the delete to a `[start_time, end_time)` time window,\n  OR set `delete_all=true` to acknowledge an unbounded sweep. A request\n  that satisfies neither is rejected with 422.\n- `name`, `identifier`, and `annotator_kind` are optional narrowing\n  filters; on their own they do NOT authorize the request — they only\n  narrow within an already-authorized request (bounded time range or\n  `delete_all=true`).\n- All supplied filters are combined with AND. `name` and `identifier`,\n  when present, must be non-empty.\n- `start_time` is inclusive (`>=`); `end_time` is exclusive\n  (`<`). When both are supplied, `start_time` must be strictly earlier\n  than `end_time` (else 422). A half-bounded range (only one of\n  the two) does NOT satisfy the gate and is rejected unless\n  `delete_all=true` is also set. Naive datetimes are interpreted as UTC.\n- The endpoint is idempotent: a request that matches no rows still\n  returns 204.\n- When authentication is enabled, non-admin callers can only delete rows\n  they own (`user_id == current_user.id`); admins delete all matching\n  rows.',
      operationId: 'deleteSpanAnnotations',
    },
  })
  .get('/v1/projects/:project_identifier/trace_annotations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listTraceAnnotationsByTraceIdsParams,
    query: V1Model.listTraceAnnotationsByTraceIdsQuery,
    response: { 200: 'TraceAnnotationsResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['annotations'],
      summary: 'Get trace annotations filtered by trace_ids and/or identifier.',
      description:
        'Return trace annotations for a project, filtered by `trace_ids`, `identifier`, or both. At least one of `trace_ids` or `identifier` must be supplied. When both are supplied, results are the AND-intersection of the two filters.',
      operationId: 'listTraceAnnotationsByTraceIds',
    },
  })
  .delete('/v1/projects/:project_identifier/trace_annotations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTraceAnnotationsParams,
    query: V1Model.deleteTraceAnnotationsQuery,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['annotations'],
      summary: 'Delete trace annotations in a project that match the supplied filter.',
      description:
        'Hard-delete trace annotations within the named project that match the\nsupplied filter.\n\n- The request must either supply both `start_time` AND `end_time`\n  to bound the delete to a `[start_time, end_time)` time window,\n  OR set `delete_all=true` to acknowledge an unbounded sweep. A request\n  that satisfies neither is rejected with 422.\n- `name`, `identifier`, and `annotator_kind` are optional narrowing\n  filters; on their own they do NOT authorize the request — they only\n  narrow within an already-authorized request (bounded time range or\n  `delete_all=true`).\n- All supplied filters are combined with AND. `name` and `identifier`,\n  when present, must be non-empty.\n- `start_time` is inclusive (`>=`); `end_time` is exclusive\n  (`<`). When both are supplied, `start_time` must be strictly earlier\n  than `end_time` (else 422). A half-bounded range (only one of\n  the two) does NOT satisfy the gate and is rejected unless\n  `delete_all=true` is also set. Naive datetimes are interpreted as UTC.\n- The endpoint is idempotent: a request that matches no rows still\n  returns 204.\n- When authentication is enabled, non-admin callers can only delete rows\n  they own (`user_id == current_user.id`); admins delete all matching\n  rows.',
      operationId: 'deleteTraceAnnotations',
    },
  })
  .get('/v1/projects/:project_identifier/session_annotations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listSessionAnnotationsBySessionIdsParams,
    query: V1Model.listSessionAnnotationsBySessionIdsQuery,
    response: {
      200: 'SessionAnnotationsResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['annotations'],
      summary: 'Get session annotations filtered by session_ids and/or identifier.',
      description:
        'Return session annotations for a project, filtered by `session_ids`, `identifier`, or both. At least one of `session_ids` or `identifier` must be supplied. When both are supplied, results are the AND-intersection of the two filters.',
      operationId: 'listSessionAnnotationsBySessionIds',
    },
  })
  .delete('/v1/projects/:project_identifier/session_annotations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSessionAnnotationsParams,
    query: V1Model.deleteSessionAnnotationsQuery,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['annotations'],
      summary: 'Delete session annotations in a project that match the supplied filter.',
      description:
        'Hard-delete session annotations within the named project that match the\nsupplied filter.\n\n- The request must either supply both `start_time` AND `end_time`\n  to bound the delete to a `[start_time, end_time)` time window,\n  OR set `delete_all=true` to acknowledge an unbounded sweep. A request\n  that satisfies neither is rejected with 422.\n- `name`, `identifier`, and `annotator_kind` are optional narrowing\n  filters; on their own they do NOT authorize the request — they only\n  narrow within an already-authorized request (bounded time range or\n  `delete_all=true`).\n- All supplied filters are combined with AND. `name` and `identifier`,\n  when present, must be non-empty.\n- `start_time` is inclusive (`>=`); `end_time` is exclusive\n  (`<`). When both are supplied, `start_time` must be strictly earlier\n  than `end_time` (else 422). A half-bounded range (only one of\n  the two) does NOT satisfy the gate and is rejected unless\n  `delete_all=true` is also set. Naive datetimes are interpreted as UTC.\n- The endpoint is idempotent: a request that matches no rows still\n  returns 204.\n- When authentication is enabled, non-admin callers can only delete rows\n  they own (`user_id == current_user.id`); admins delete all matching\n  rows.',
      operationId: 'deleteSessionAnnotations',
    },
  })
  .get('/v1/dataset_labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listDatasetLabelsQuery,
    response: { 200: 'GetDatasetLabelsResponseBody', 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['datasets'],
      summary: 'List dataset labels',
      description: 'Retrieve a paginated list of all dataset labels in the system.',
      operationId: 'listDatasetLabels',
    },
  })
  .post('/v1/dataset_labels', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDatasetLabelRequestBody',
    response: {
      201: 'CreateDatasetLabelResponseBody',
      403: t.Void(),
      409: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['datasets'],
      summary: 'Create a dataset label',
      operationId: 'createDatasetLabel',
    },
  })
  .get('/v1/dataset_labels/:label_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDatasetLabelParams,
    response: { 200: 'GetDatasetLabelResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['datasets'],
      summary: 'Get a dataset label by ID',
      operationId: 'getDatasetLabel',
    },
  })
  .delete('/v1/dataset_labels/:label_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDatasetLabelParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['datasets'],
      summary: 'Delete a dataset label by ID',
      description:
        'Delete a dataset label. This also removes the label from every dataset it is applied to.',
      operationId: 'deleteDatasetLabel',
    },
  })
  .patch('/v1/dataset_labels/:label_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateDatasetLabelParams,
    body: 'UpdateDatasetLabelRequestBody',
    response: {
      200: 'UpdateDatasetLabelResponseBody',
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['datasets'],
      summary: 'Update a dataset label by ID',
      description:
        "Partially update a dataset label's name, color, and/or description. Only the fields included in the request body are changed; omitted fields are left as-is.",
      operationId: 'updateDatasetLabel',
    },
  })
  .get('/v1/datasets/:dataset_identifier/labels', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listDatasetLabelsForDatasetParams,
    response: {
      200: 'ListDatasetLabelsForDatasetResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['datasets'],
      summary: 'List the labels applied to a dataset',
      operationId: 'listDatasetLabelsForDataset',
    },
  })
  .put('/v1/datasets/:dataset_identifier/labels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.setDatasetLabelsForDatasetParams,
    body: 'SetDatasetLabelsRequestBody',
    response: {
      200: 'SetDatasetLabelsForDatasetResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['datasets'],
      summary: 'Replace the set of labels applied to a dataset',
      description:
        'Replace the entire set of labels applied to a dataset. Labels present in the request but not currently applied are added; labels currently applied but absent from the request are removed. An empty list removes all labels.',
      operationId: 'setDatasetLabelsForDataset',
    },
  })
  .put('/v1/datasets/:dataset_identifier/labels/:label_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.addDatasetLabelToDatasetParams,
    response: {
      200: 'AddDatasetLabelToDatasetResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['datasets'],
      summary: 'Apply a label to a dataset',
      description:
        'Apply an existing label to a dataset. This operation is idempotent: applying a label that is already applied is a no-op that returns the label.',
      operationId: 'addDatasetLabelToDataset',
    },
  })
  .delete('/v1/datasets/:dataset_identifier/labels/:label_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.removeDatasetLabelFromDatasetParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['datasets'],
      summary: 'Remove a label from a dataset',
      description:
        'Remove a label from a dataset without deleting the label itself. This operation is idempotent: removing a label that is not applied is a no-op.',
      operationId: 'removeDatasetLabelFromDataset',
    },
  })
  .get('/v1/datasets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listDatasetsQuery,
    response: { 200: 'ListDatasetsResponseBody', 403: t.Void(), 422: t.Void() },
    detail: { tags: ['datasets'], summary: 'List datasets', operationId: 'listDatasets' },
  })
  .get('/v1/datasets/:dataset_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDatasetParams,
    response: {
      200: 'GetDatasetResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: { tags: ['datasets'], summary: 'Get dataset by ID', operationId: 'getDataset' },
  })
  .delete('/v1/datasets/:dataset_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDatasetByIdParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['datasets'],
      summary: 'Delete dataset by ID',
      operationId: 'deleteDatasetById',
    },
  })
  .get('/v1/datasets/:dataset_identifier/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listDatasetVersionsByDatasetIdParams,
    query: V1Model.listDatasetVersionsByDatasetIdQuery,
    response: { 200: 'ListDatasetVersionsResponseBody', 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['datasets'],
      summary: 'List dataset versions',
      operationId: 'listDatasetVersionsByDatasetId',
    },
  })
  .post('/v1/datasets/upload', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.uploadDatasetQuery,
    body: V1Model.uploadDatasetBody,
    response: {
      200: V1Model.uploadDatasetResponse200,
      403: t.Void(),
      409: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['datasets'],
      summary: 'Upload dataset from JSON, JSONL, CSV, or PyArrow',
      operationId: 'uploadDataset',
    },
  })
  .get('/v1/datasets/:dataset_identifier/examples', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDatasetExamplesParams,
    query: V1Model.getDatasetExamplesQuery,
    response: {
      200: 'ListDatasetExamplesResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['datasets'],
      summary: 'Get examples from a dataset',
      operationId: 'getDatasetExamples',
    },
  })
  .delete('/v1/datasets/:dataset_identifier/examples', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDatasetExamplesParams,
    query: V1Model.deleteDatasetExamplesQuery,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['datasets'],
      summary: 'Permanently delete examples from a dataset',
      description:
        'Permanently delete examples and all of their revisions from every version of the dataset. The experiment runs on these examples, their evaluations, their task and evaluator traces, and their experiment logs are deleted too. The dataset, its versions, its experiments, and its other examples are kept. This cannot be undone. Example IDs that are not in the dataset are skipped, so a repeated request succeeds. Wait for experiments on the dataset to finish first, because runs and traces that arrive after the request are kept.',
      operationId: 'deleteDatasetExamples',
    },
  })
  .get('/v1/datasets/:dataset_identifier/splits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listDatasetSplitsParams,
    query: V1Model.listDatasetSplitsQuery,
    response: { 200: 'ListDatasetSplitsResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['datasets'],
      summary: 'List dataset splits',
      operationId: 'listDatasetSplits',
    },
  })
  .post('/v1/datasets/:dataset_identifier/splits', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createDatasetSplitParams,
    body: 'CreateDatasetSplitRequestBody',
    response: {
      201: 'CreateDatasetSplitResponseBody',
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['datasets'],
      summary: 'Create a dataset split',
      operationId: 'createDatasetSplit',
    },
  })
  .delete('/v1/datasets/:dataset_identifier/splits/:split_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDatasetSplitParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['datasets'],
      summary: 'Delete a dataset split',
      operationId: 'deleteDatasetSplit',
    },
  })
  .patch('/v1/datasets/:dataset_identifier/splits/:split_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateDatasetSplitParams,
    body: 'UpdateDatasetSplitRequestBody',
    response: {
      200: 'UpdateDatasetSplitResponseBody',
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['datasets'],
      summary: 'Update a dataset split',
      operationId: 'updateDatasetSplit',
    },
  })
  .get('/v1/datasets/:dataset_identifier/csv', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDatasetCsvParams,
    query: V1Model.getDatasetCsvQuery,
    response: { 200: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['datasets'],
      summary: 'Download dataset examples as CSV file',
      operationId: 'getDatasetCsv',
    },
  })
  .get('/v1/datasets/:dataset_identifier/jsonl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDatasetJSONLParams,
    query: V1Model.getDatasetJSONLQuery,
    response: { 200: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['datasets'],
      summary: 'Download dataset examples as JSONL file',
      operationId: 'getDatasetJSONL',
    },
  })
  .get('/v1/datasets/:dataset_identifier/jsonl/openai_ft', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDatasetJSONLOpenAIFineTuningParams,
    query: V1Model.getDatasetJSONLOpenAIFineTuningQuery,
    response: { 200: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['datasets'],
      summary: 'Download dataset examples as OpenAI fine-tuning JSONL file',
      operationId: 'getDatasetJSONLOpenAIFineTuning',
    },
  })
  .get('/v1/datasets/:dataset_identifier/jsonl/openai_evals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDatasetJSONLOpenAIEvalsParams,
    query: V1Model.getDatasetJSONLOpenAIEvalsQuery,
    response: { 200: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['datasets'],
      summary: 'Download dataset examples as OpenAI evals JSONL file',
      operationId: 'getDatasetJSONLOpenAIEvals',
    },
  })
  .get('/v1/datasets/:dataset_identifier/experiments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listExperimentsParams,
    query: V1Model.listExperimentsQuery,
    response: { 200: 'ListExperimentsResponseBody', 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['experiments'],
      summary: 'List experiments by dataset',
      description: 'Retrieve a paginated list of experiments for the specified dataset.',
      operationId: 'listExperiments',
    },
  })
  .post('/v1/datasets/:dataset_identifier/experiments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createExperimentParams,
    body: 'CreateExperimentRequestBody',
    response: {
      200: 'CreateExperimentResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['experiments'],
      summary: 'Create experiment on a dataset',
      operationId: 'createExperiment',
    },
  })
  .get('/v1/experiments/:experiment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getExperimentParams,
    response: {
      200: 'GetExperimentResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['experiments'],
      summary: 'Get experiment by ID',
      operationId: 'getExperiment',
    },
  })
  .delete('/v1/experiments/:experiment_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteExperimentParams,
    query: V1Model.deleteExperimentQuery,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['experiments'],
      summary: 'Delete experiment by ID',
      operationId: 'deleteExperiment',
    },
  })
  .patch('/v1/experiments/:experiment_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateExperimentParams,
    body: 'UpdateExperimentRequestBody',
    response: { 200: 'UpdateExperimentResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['experiments'],
      summary: 'Update an experiment by ID',
      description:
        "Partially update an experiment's name, description, and/or metadata. Only the fields included in the request body are changed; omitted fields are left as-is. Patching an ephemeral experiment refreshes its last-update timestamp, which extends the window before it is swept away.",
      operationId: 'updateExperiment',
    },
  })
  .get('/v1/experiments/:experiment_id/incomplete-runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getIncompleteExperimentRunsParams,
    query: V1Model.getIncompleteExperimentRunsQuery,
    response: {
      200: 'GetIncompleteExperimentRunsResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['experiments'],
      summary: 'Get incomplete runs for an experiment',
      description:
        'Get runs that need to be completed for this experiment.\n\nReturns all incomplete runs, including both missing runs (not yet attempted)\nand failed runs (attempted but have errors).\n\nArgs:\n    experiment_id: The ID of the experiment\n    cursor: Cursor for pagination\n    limit: Maximum number of results to return\n\nReturns:\n    Paginated list of incomplete runs grouped by dataset example,\n    with repetition numbers that need to be run',
      operationId: 'getIncompleteExperimentRuns',
    },
  })
  .get('/v1/experiments/:experiment_id/json', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getExperimentJSONParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['experiments'],
      summary: 'Download experiment runs as a JSON file',
      operationId: 'getExperimentJSON',
    },
  })
  .get('/v1/experiments/:experiment_id/csv', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getExperimentCSVParams,
    response: {
      200: V1Model.getExperimentCSVResponse200,
      403: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['experiments'],
      summary: 'Download experiment runs as a CSV file',
      operationId: 'getExperimentCSV',
    },
  })
  .get('/v1/experiments/:experiment_id/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listExperimentTagsParams,
    response: {
      200: 'ListExperimentTagsResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['experiments'],
      summary: 'List the tags applied to an experiment',
      description:
        "List the tags currently pointing at this experiment. Tags are scoped to the experiment's dataset, so a tag appears here only while this experiment owns it.",
      operationId: 'listExperimentTags',
    },
  })
  .post('/v1/experiments/:experiment_id/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.setExperimentTagParams,
    body: 'SetExperimentTagRequestBody',
    response: { 200: 'SetExperimentTagResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['experiments'],
      summary: 'Assign a tag to an experiment',
      description:
        "Assign a tag to an experiment. Tags are scoped to the experiment's dataset and each tag name points at a single experiment, so assigning a tag that another experiment on the same dataset owns atomically moves the tag to this experiment. Re-assigning a tag the experiment already owns is idempotent and replaces the description. Assigning the reserved 'baseline' tag makes this experiment the dataset's baseline; ephemeral experiments cannot become the baseline.",
      operationId: 'setExperimentTag',
    },
  })
  .delete('/v1/experiments/:experiment_id/tags/:tag_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteExperimentTagParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['experiments'],
      summary: 'Remove a tag from an experiment',
      description:
        'Remove a tag, identified by its node ID or name, from the experiment that owns it. This operation is idempotent and never steals a tag from another experiment: if the experiment does not currently own the tag, the request is a no-op.',
      operationId: 'deleteExperimentTag',
    },
  })
  .get('/v1/experiments/:experiment_id/runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listExperimentRunsParams,
    query: V1Model.listExperimentRunsQuery,
    response: {
      200: 'ListExperimentRunsResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['experiments'],
      summary: 'List runs for an experiment',
      description: 'Retrieve a paginated list of runs for an experiment',
      operationId: 'listExperimentRuns',
    },
  })
  .post('/v1/experiments/:experiment_id/runs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createExperimentRunParams,
    body: 'CreateExperimentRunRequestBody',
    response: {
      200: 'CreateExperimentRunResponseBody',
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['experiments'],
      summary: 'Create run for an experiment',
      operationId: 'createExperimentRun',
    },
  })
  .get('/v1/experiments/:experiment_id/incomplete-evaluations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getIncompleteExperimentEvaluationsParams,
    query: V1Model.getIncompleteExperimentEvaluationsQuery,
    response: {
      200: 'GetIncompleteEvaluationsResponseBody',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['experiments'],
      summary: 'Get incomplete evaluations for an experiment',
      description:
        'Get experiment runs that have incomplete evaluations.\n\nReturns runs with:\n- Missing evaluations (evaluator has not been run)\n- Failed evaluations (evaluator ran but has errors)\n\nArgs:\n    experiment_id: The ID of the experiment\n    evaluation_name: List of evaluation names to check (required, at least one)\n    cursor: Cursor for pagination\n    limit: Maximum number of results to return\n\nReturns:\n    Paginated list of runs with incomplete evaluations',
      operationId: 'getIncompleteExperimentEvaluations',
    },
  })
  .post('/v1/experiment_evaluations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpsertExperimentEvaluationRequestBody',
    response: {
      200: 'UpsertExperimentEvaluationResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['experiments'],
      summary: 'Create or update evaluation for an experiment run',
      operationId: 'upsertExperimentEvaluation',
    },
  })
  .get('/v1/projects/:project_identifier/traces', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listProjectTracesParams,
    query: V1Model.listProjectTracesQuery,
    response: {
      200: 'GetTracesResponseBody',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['traces'],
      summary: 'List traces for a project',
      operationId: 'listProjectTraces',
    },
  })
  .delete('/v1/projects/:project_identifier/traces', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteProjectTracesParams,
    query: V1Model.deleteProjectTracesQuery,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['traces'],
      summary: 'Delete traces from a project',
      description:
        'Delete traces from a project without deleting the project or its configuration. Only traces whose start time is within the required `[start_time, end_time)` interval are deleted. Associated spans are cascade deleted, and project sessions left with no remaining traces are also deleted. Naive datetimes are interpreted as UTC.',
      operationId: 'deleteProjectTraces',
    },
  })
  .post('/v1/trace_annotations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.annotateTracesQuery,
    body: 'AnnotateTracesRequestBody',
    response: {
      200: 'AnnotateTracesResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['traces'],
      summary: 'Create trace annotations',
      operationId: 'annotateTraces',
    },
  })
  .post('/v1/trace_notes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateTraceNoteRequestBody',
    response: {
      200: 'CreateTraceNoteResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['traces'],
      summary: 'Create a trace note',
      description:
        "Add a note annotation to a trace. By default each call appends a new note with an auto-generated UUIDv4 identifier, so multiple notes accumulate on the same trace. Callers may supply a non-empty `identifier` to upsert on (trace_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note, matching the semantics of structured annotations.",
      operationId: 'createTraceNote',
    },
  })
  .post('/v1/traces/transfer', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferTracesRequestBody',
    response: { 200: 'TransferTracesResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['traces'],
      summary: 'Transfer traces to a project',
      description:
        'Move traces into a different project. This re-parents the traces rather than copying them, so they no longer appear under their original project. All traces must currently belong to the same source project.',
      operationId: 'transferTraces',
    },
  })
  .delete('/v1/traces/:trace_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTraceParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['traces'],
      summary: 'Delete a trace by identifier',
      description:
        'Delete an entire trace by its identifier. The identifier can be either:\n1. A Relay node ID (base64-encoded)\n2. An OpenTelemetry trace_id (hex string)\n\nThis will permanently remove all spans in the trace and their associated data.',
      operationId: 'deleteTrace',
    },
  })
  .get('/v1/projects/:project_identifier/spans/otlpv1', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spanSearchParams,
    query: V1Model.spanSearchQuery,
    response: { 200: 'OtlpSpansResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['spans'],
      summary: 'Search spans with simple filters (no DSL)',
      description:
        'Return spans within a project filtered by time range. Supports cursor-based pagination.',
      operationId: 'spanSearch',
    },
  })
  .get('/v1/projects/:project_identifier/spans', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSpansParams,
    query: V1Model.getSpansQuery,
    response: { 200: 'SpansResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['spans'],
      summary: 'List spans with simple filters (no DSL)',
      description:
        'Return spans within a project filtered by time range. Supports cursor-based pagination.',
      operationId: 'getSpans',
    },
  })
  .post('/v1/projects/:project_identifier/spans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createSpansParams,
    body: 'CreateSpansRequestBody',
    response: {
      202: 'CreateSpansResponseBody',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
      503: t.Void(),
    },
    detail: {
      tags: ['spans'],
      summary: 'Create spans',
      description:
        'Submit spans to be inserted into a project. If any spans are invalid or duplicates, no spans will be inserted.',
      operationId: 'createSpans',
    },
  })
  .post('/v1/span_annotations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.annotateSpansQuery,
    body: 'AnnotateSpansRequestBody',
    response: {
      200: 'AnnotateSpansResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: { tags: ['spans'], summary: 'Create span annotations', operationId: 'annotateSpans' },
  })
  .post('/v1/span_notes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSpanNoteRequestBody',
    response: {
      200: 'CreateSpanNoteResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['spans'],
      summary: 'Create a span note',
      description:
        "Add a note annotation to a span. By default each call appends a new note with an auto-generated UUIDv4 identifier, so multiple notes accumulate on the same span. Callers may supply a non-empty `identifier` to upsert on (span_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note, matching the semantics of structured annotations.",
      operationId: 'createSpanNote',
    },
  })
  .get('/v1/spans/:span_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSpanParams,
    response: {
      200: 'GetSpanResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['spans'],
      summary: 'Get a single span by span_identifier',
      description:
        'Fetch a single span by identifier. The identifier may be either a Global ID or an OpenTelemetry span_id. Returns the span in the same shape as the elements of the list-spans endpoint.',
      operationId: 'getSpan',
    },
  })
  .delete('/v1/spans/:span_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSpanParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['spans'],
      summary: 'Delete a span by span_identifier',
      description:
        'Delete a single span by identifier.\n\n        **Important**: This operation deletes ONLY the specified span itself and does NOT\n        delete its descendants/children. All child spans will remain in the trace and\n        become orphaned (their parent_id will point to a non-existent span).\n\n        Behavior:\n        - Deletes only the target span (preserves all descendant spans)\n        - If this was the last span in the trace, the trace record is also deleted\n        - If the deleted span had a parent, its cumulative metrics (error count, token counts)\n          are subtracted from all ancestor spans in the chain\n\n        **Note**: This operation is irreversible and may create orphaned spans.',
      operationId: 'deleteSpan',
    },
  })
  .get('/v1/prompts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getPromptsQuery,
    response: { 200: 'GetPromptsResponseBody', 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['prompts'],
      summary: 'List all prompts',
      description:
        'Retrieve a paginated list of all prompts in the system. A prompt can have multiple versions.',
      operationId: 'getPrompts',
    },
  })
  .post('/v1/prompts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePromptRequestBody',
    response: { 200: 'CreatePromptResponseBody', 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['prompts'],
      summary: 'Create a new prompt',
      description:
        'Create a new prompt and its initial version. A prompt can have multiple versions.',
      operationId: 'postPromptVersion',
    },
  })
  .get('/v1/prompts/:prompt_identifier/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listPromptVersionsParams,
    query: V1Model.listPromptVersionsQuery,
    response: { 200: 'GetPromptVersionsResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['prompts'],
      summary: 'List prompt versions',
      description:
        'Retrieve all versions of a specific prompt with pagination support. Each prompt can have multiple versions with different configurations.',
      operationId: 'listPromptVersions',
    },
  })
  .post('/v1/prompts/:prompt_identifier/versions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createPromptVersionParams,
    body: 'CreatePromptVersionRequestBody',
    response: {
      201: 'CreatePromptVersionResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['prompts'],
      summary: 'Create prompt version',
      description: 'Create a new version for an existing prompt by identifier.',
      operationId: 'createPromptVersion',
    },
  })
  .get('/v1/prompt_versions/:prompt_version_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPromptVersionByPromptVersionIdParams,
    response: { 200: 'GetPromptResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['prompts'],
      summary: 'Get prompt version by ID',
      description:
        'Retrieve a specific prompt version using its unique identifier. A prompt version contains the actual template and configuration.',
      operationId: 'getPromptVersionByPromptVersionId',
    },
  })
  .get('/v1/prompts/:prompt_identifier/tags/:tag_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPromptVersionByTagNameParams,
    response: { 200: 'GetPromptResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['prompts'],
      summary: 'Get prompt version by tag',
      description:
        'Retrieve a specific prompt version using its tag name. Tags are used to identify specific versions of a prompt.',
      operationId: 'getPromptVersionByTagName',
    },
  })
  .get('/v1/prompts/:prompt_identifier/latest', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPromptVersionLatestParams,
    response: { 200: 'GetPromptResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['prompts'],
      summary: 'Get latest prompt version',
      description: 'Retrieve the most recent version of a specific prompt.',
      operationId: 'getPromptVersionLatest',
    },
  })
  .get('/v1/prompt_versions/:prompt_version_id/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPromptVersionTagsParams,
    query: V1Model.getPromptVersionTagsQuery,
    response: {
      200: 'GetPromptVersionTagsResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['prompts'],
      summary: 'List prompt version tags',
      description:
        'Retrieve all tags associated with a specific prompt version. Tags are used to identify and categorize different versions of a prompt.',
      operationId: 'getPromptVersionTags',
    },
  })
  .post('/v1/prompt_versions/:prompt_version_id/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createPromptVersionTagParams,
    body: 'PromptVersionTagData',
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['prompts'],
      summary: 'Add tag to prompt version',
      description:
        'Add a new tag to a specific prompt version. Tags help identify and categorize different versions of a prompt.',
      operationId: 'createPromptVersionTag',
    },
  })
  .delete('/v1/prompt_versions/:prompt_version_id/tags/:tag_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deletePromptVersionTagParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['prompts'],
      summary: 'Delete a tag from a prompt version',
      description:
        'Delete a tag from a specific prompt version by tag name. The tag is resolved within the scope of the prompt linked to the version.',
      operationId: 'deletePromptVersionTag',
    },
  })
  .delete('/v1/prompts/:prompt_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deletePromptParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void(), 422: t.Void() },
    detail: {
      tags: ['prompts'],
      summary: 'Delete a prompt',
      description:
        'Delete a prompt and all its versions, tags, and labels by identifier. Returns 409 if one or more LLM evaluators use the prompt.',
      operationId: 'deletePrompt',
    },
  })
  .patch('/v1/prompts/:prompt_identifier', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchPromptParams,
    body: 'PatchPromptRequestBody',
    response: { 200: 'PatchPromptResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['prompts'],
      summary: 'Update prompt metadata',
      description: "Update a prompt's description and metadata by identifier.",
      operationId: 'patchPrompt',
    },
  })
  .get('/v1/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getProjectsQuery,
    response: { 200: 'GetProjectsResponseBody', 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'List all projects',
      description: 'Retrieve a paginated list of all projects in the system.',
      operationId: 'getProjects',
    },
  })
  .post('/v1/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateProjectRequestBody',
    response: { 200: 'CreateProjectResponseBody', 403: t.Void(), 409: t.Void(), 422: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Create a new project',
      description: 'Create a new project with the specified configuration.',
      operationId: 'createProject',
    },
  })
  .get('/v1/projects/:project_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectParams,
    response: { 200: 'GetProjectResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Get project by ID or name',
      description:
        'Retrieve a specific project using its unique identifier: either project ID or project name. Note: When using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      operationId: 'getProject',
    },
  })
  .put('/v1/projects/:project_identifier', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateProjectParams,
    body: 'UpdateProjectRequestBody',
    response: { 200: 'UpdateProjectResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Update a project by ID or name',
      description:
        'Update an existing project with new configuration. Project names cannot be changed. The project identifier is either project ID or project name. Note: When using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      operationId: 'updateProject',
    },
  })
  .delete('/v1/projects/:project_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteProjectParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Delete a project by ID or name',
      description:
        'Delete an existing project and all its associated data. The project identifier is either project ID or project name. The default project cannot be deleted. Note: When using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      operationId: 'deleteProject',
    },
  })
  .patch('/v1/projects/:project_identifier/retention', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.setProjectRetentionPolicyParams,
    body: 'SetProjectRetentionPolicyRequestBody',
    response: {
      200: 'SetProjectRetentionPolicyResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: "Set a project's trace retention policy",
      description:
        'Assign an existing trace retention policy to a project, or reset the project to the default policy with a null `policy_id`. Retention policies are standalone, reusable entities: this endpoint only changes which policy the project points at, and never creates, edits, or deletes a policy.',
      operationId: 'setProjectRetentionPolicy',
    },
  })
  .get('/v1/model_providers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetModelProvidersResponseBody', 403: t.Void() },
    detail: {
      tags: ['model_providers'],
      summary: 'List built-in model provider families',
      description:
        'Retrieve the built-in model provider families available to this deployment. Built-in families are a fixed enum rather than stored records, so this list is not paginated; it is narrowed by the PHOENIX_ALLOWED_PROVIDERS environment variable when that is set. User-defined providers are listed separately by `GET /v1/custom_model_providers`.',
      operationId: 'getModelProviders',
    },
  })
  .get('/v1/custom_model_providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getCustomModelProvidersQuery,
    response: { 200: 'GetCustomModelProvidersResponseBody', 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['model_providers'],
      summary: 'List custom model providers',
      description:
        'Retrieve a paginated list of user-defined custom model providers. Encrypted provider credentials are never returned. Built-in provider families are listed separately by `GET /v1/model_providers`.',
      operationId: 'getCustomModelProviders',
    },
  })
  .get('/v1/sessions/:session_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSessionParams,
    response: { 200: 'GetSessionResponseBody', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['sessions'],
      summary: 'Get session by ID or session_id',
      operationId: 'getSession',
    },
  })
  .delete('/v1/sessions/:session_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSessionParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['sessions'],
      summary: 'Delete a session by identifier',
      description:
        'Delete a session by its identifier. The identifier can be either:\n1. A global ID (base64-encoded)\n2. A user-provided session_id string\n\nThis will permanently remove the session and all associated traces, spans, and annotations via cascade delete.',
      operationId: 'deleteSession',
    },
  })
  .post('/v1/sessions/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteSessionsRequestBody',
    response: { 204: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['sessions'],
      summary: 'Bulk delete sessions',
      description:
        'Delete multiple sessions by their identifiers (GlobalIDs or session_id strings). All identifiers in a single request must be the same type. Non-existent IDs are silently skipped. All associated traces, spans, and annotations are cascade deleted.',
      operationId: 'deleteSessions',
    },
  })
  .get('/v1/projects/:project_identifier/sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listProjectSessionsParams,
    query: V1Model.listProjectSessionsQuery,
    response: {
      200: 'GetSessionsResponseBody',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['sessions'],
      summary: 'List sessions for a project',
      operationId: 'listProjectSessions',
    },
  })
  .post('/v1/session_annotations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.annotateSessionsQuery,
    body: 'AnnotateSessionsRequestBody',
    response: {
      200: 'AnnotateSessionsResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['sessions'],
      summary: 'Create session annotations',
      operationId: 'annotateSessions',
    },
  })
  .post('/v1/session_notes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSessionNoteRequestBody',
    response: {
      200: 'CreateSessionNoteResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['sessions'],
      summary: 'Create a session note',
      description:
        "Add a note annotation to a session. By default each call appends a new note with an auto-generated UUIDv4 identifier, so multiple notes accumulate on the same session. Callers may supply a non-empty `identifier` to upsert on (session_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note, matching the semantics of structured annotations.",
      operationId: 'createSessionNote',
    },
  })
  .post('/v1/document_annotations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.annotateSpanDocumentsQuery,
    body: 'AnnotateSpanDocumentsRequestBody',
    response: {
      200: 'AnnotateSpanDocumentsResponseBody',
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['spans'],
      summary: 'Create span document annotations',
      operationId: 'annotateSpanDocuments',
    },
  })
  .get('/v1/user', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetViewerResponseBody', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Get the authenticated user',
      description:
        'Returns the profile of the currently authenticated user. When authentication is disabled, returns an anonymous user representation.',
      operationId: 'getViewer',
    },
  })
  .get('/v1/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getUsersQuery,
    response: { 200: 'GetUsersResponseBody', 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'List all users',
      description: 'Retrieve a paginated list of all users in the system.',
      operationId: 'getUsers',
    },
  })
  .post('/v1/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateUserRequestBody',
    response: {
      201: 'CreateUserResponseBody',
      400: t.Void(),
      403: t.Void(),
      409: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['users'],
      summary: 'Create a new user',
      description: 'Create a new user with the specified configuration.',
      operationId: 'createUser',
    },
  })
  .delete('/v1/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteUserParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Delete a user by ID',
      description: 'Delete an existing user by their unique GlobalID.',
      operationId: 'deleteUser',
    },
  })
  .put('/v1/secrets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpsertOrDeleteSecretsRequest',
    response: {
      200: 'ResponseBodyUpsertOrDeleteSecretsResult',
      403: t.Void(),
      422: t.Void(),
      507: t.Void(),
    },
    detail: {
      tags: ['secrets'],
      summary: 'Upsert or delete secrets',
      description:
        'Atomically upsert or delete a batch of secrets. Entries with a non-null `value` are created or updated; entries with `value: null` are deleted. The `value` field is required for every entry, and omitting it returns 422. When the same key appears more than once, the last occurrence wins. Deleting a non-existent key succeeds silently. Secret values are never returned in the response.',
      operationId: 'upsertOrDeleteSecrets',
    },
  })
  .get('/v1/user/api_keys', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetApiKeysResponseBody', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['api_keys'],
      summary: "List the authenticated user's API keys",
      description:
        'Retrieve the API keys belonging to the currently authenticated user. The keys themselves are not recoverable and are never included in the response.',
      operationId: 'getUserApiKeys',
    },
  })
  .post('/v1/user/api_keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateApiKeyRequestBody',
    response: {
      201: 'CreateApiKeyResponseBody',
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      507: t.Void(),
    },
    detail: {
      tags: ['api_keys'],
      summary: 'Create an API key for the authenticated user',
      description:
        "Create a personal API key for the currently authenticated user. The key inherits the user's role, so it grants no more access than the user already has. Creation requires an access-token session; API keys cannot mint replacement keys. The response contains the key itself, which is shown only once and cannot be retrieved afterwards.",
      operationId: 'createUserApiKey',
    },
  })
  .get('/v1/users/api_keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getAllUserApiKeysQuery,
    response: { 200: 'GetAllUserApiKeysResponseBody', 401: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['api_keys'],
      summary: 'List all user API keys',
      description:
        'Retrieve API keys belonging to human users across the organization. System API keys are excluded. Restricted to admins.',
      operationId: 'getAllUserApiKeys',
    },
  })
  .delete('/v1/user/api_keys/:api_key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteUserApiKeyParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['api_keys'],
      summary: 'Delete a user API key',
      description:
        'Permanently revoke a user API key. Users can revoke their own keys, and admins can revoke keys belonging to other users. The key stops working immediately.',
      operationId: 'deleteUserApiKey',
    },
  })
  .get('/v1/system/api_keys', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetApiKeysResponseBody', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['api_keys'],
      summary: 'List system API keys',
      description:
        'Retrieve all system API keys. System keys belong to the system user rather than to any human, so this endpoint is restricted to admins. The keys themselves are not recoverable and are never included in the response.',
      operationId: 'getSystemApiKeys',
    },
  })
  .post('/v1/system/api_keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateApiKeyRequestBody',
    response: {
      201: 'CreateApiKeyResponseBody',
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      507: t.Void(),
    },
    detail: {
      tags: ['api_keys'],
      summary: 'Create a system API key',
      description:
        'Create a system API key. System keys belong to the system user rather than to any human, so this endpoint is restricted to admins. Creation requires an admin access-token session or the configured admin secret; API keys cannot mint keys. The response contains the key itself, which is shown only once and cannot be retrieved afterwards.',
      operationId: 'createSystemApiKey',
    },
  })
  .delete('/v1/system/api_keys/:api_key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSystemApiKeyParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['api_keys'],
      summary: 'Delete a system API key',
      description:
        'Permanently revoke a system API key. The key stops working immediately. Restricted to admins.',
      operationId: 'deleteSystemApiKey',
    },
  })
  .post('/v1/chat/completions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateChatCompletionRequestBody',
    response: {
      200: 'ChatCompletion',
      400: 'ChatCompletionErrorResponse',
      403: t.Void(),
      404: 'ChatCompletionErrorResponse',
      422: 'ChatCompletionErrorResponse',
    },
    detail: {
      tags: ['chat_completions'],
      summary: 'OpenAI-compatible chat completions',
      description:
        "Creates a chat completion using the OpenAI wire format, proxying to the selected provider with credentials resolved on the server (secret store first, environment second) — callers never handle provider API keys. Model must be '{provider}:{model_name}' for a built-in provider (one of anthropic, aws, azure_openai, cerebras, deepseek, fireworks, google, groq, meta, minimax, moonshot, ollama, openai, perplexity, together, xai, zai) or 'custom:{provider_id}:{model_name}' for a stored custom provider, e.g. 'openai:gpt-4o' or 'anthropic:claude-sonnet-4-5'. Set `stream: true` for server-sent events of `chat.completion.chunk` payloads terminated by `data: [DONE]`. Tool calling is not supported.\n\n**Phoenix is not an AI gateway.** The same server also takes on trace ingestion traffic, so routing production LLM calls through it competes with ingestion. Use this endpoint only to quickly try out different models in non-production environments.",
      operationId: 'createChatCompletion',
    },
  })
  .get('/v1/agent_sessions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listAgentSessionsQuery,
    response: {
      200: 'ListAgentSessionsResponseBody',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['chat'],
      summary: 'List Sessions',
      description: "List the viewer's persisted sessions, most recently active first.",
      operationId: 'listAgentSessions',
    },
  })
  .post('/v1/agent_sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAgentSessionRequestBody',
    response: {
      201: 'CreateAgentSessionResponseBody',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      507: t.Void(),
    },
    detail: {
      tags: ['chat'],
      summary: 'Create Session',
      description: 'Create a persisted agent session owned by the requesting user.',
      operationId: 'createAgentSession',
    },
  })
  .get('/v1/agent_sessions/:session_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAgentSessionParams,
    response: {
      200: 'GetAgentSessionResponseBody',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['chat'],
      summary: 'Get Session',
      description: "Retrieve an owned session's metadata.",
      operationId: 'getAgentSession',
    },
  })
  .patch('/v1/agent_sessions/:session_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchAgentSessionParams,
    body: 'PatchAgentSessionRequestBody',
    response: {
      200: 'PatchAgentSessionResponseBody',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: 'AgentSessionConflictError',
      422: t.Void(),
      507: t.Void(),
    },
    detail: {
      tags: ['chat'],
      summary: 'Patch Session',
      description: "Update a persisted session's mutable fields.",
      operationId: 'patchAgentSession',
    },
  })
  .get('/v1/agent_sessions/:session_id/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listAgentSessionMessagesParams,
    query: V1Model.listAgentSessionMessagesQuery,
    response: {
      200: 'ListAgentSessionMessagesResponseBody',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['chat'],
      summary: 'List Session Messages',
      description: "Page through an owned session's persisted transcript, oldest first.",
      operationId: 'listAgentSessionMessages',
    },
  })
  .post('/v1/agent_sessions/:session_id/compact', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.compactAgentSessionParams,
    body: 'CompactAgentSessionRequestBody',
    response: {
      200: 'CompactAgentSessionResponseBody',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: 'AgentSessionConflictError',
      422: 'HTTPValidationError',
      502: t.Void(),
      507: t.Void(),
    },
    detail: {
      tags: ['chat'],
      summary: 'Compact Agent Session',
      operationId: 'compactAgentSession',
    },
  })
  .post('/v1/agent_sessions/:session_id/tool_outputs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.submitAgentSessionToolOutputsParams,
    body: 'SubmitAgentSessionToolOutputsRequestBody',
    response: {
      200: 'SubmitAgentSessionToolOutputsResponseBody',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: 'AgentSessionConflictError',
      422: 'HTTPValidationError',
      507: t.Void(),
    },
    detail: {
      tags: ['chat'],
      summary: 'Submit Agent Session Tool Outputs',
      description: "Persist resolved client tool outputs for the session's open turn.",
      operationId: 'submitAgentSessionToolOutputs',
    },
  })
  .post('/v1/agent_sessions/:session_id/tool_approvals', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.submitAgentSessionToolApprovalsParams,
    body: 'SubmitAgentSessionToolApprovalsRequestBody',
    response: {
      200: 'SubmitAgentSessionToolApprovalsResponseBody',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: 'AgentSessionConflictError',
      422: 'HTTPValidationError',
      507: t.Void(),
    },
    detail: {
      tags: ['chat'],
      summary: 'Submit Agent Session Tool Approvals',
      description: "Persist answered tool approvals for the session's open turn.",
      operationId: 'submitAgentSessionToolApprovals',
    },
  })
  .post('/v1/agent_sessions/:session_id/chat', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.agentSessionChatParams,
    body: 'ChatRequestBody',
    response: {
      200: V1Model.agentSessionChatResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: 'AgentSessionConflictError',
      422: 'HTTPValidationError',
      507: t.Void(),
    },
    detail: { tags: ['chat'], summary: 'Chat', operationId: 'agentSessionChat' },
  })
