import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  APIKeyOUTSchema,
  APIKeysExtendedOUTSchema,
  ActorTypeSchema,
  AddOrUpdateUsersToWorkspaceOUTSchema,
  AddUsersToWorkspaceOUTSchema,
  AdminApiKeysUsageOutSchema,
  AdminCreateAPIKeyINSchema,
  AdminLimitInSchema,
  AdminLimitOutSchema,
  AdminLimitsOutSchema,
  AdminOrganizationMemberOUTSchema,
  AdminProvisionGroupToWorkspaceInSchema,
  AdminScimSyncRunOUTSchema,
  AdminScimSyncTriggerINSchema,
  AdminScimSyncTriggerOUTSchema,
  AdminUserGroupInSchema,
  AdminUserGroupMembersOutSchema,
  AdminUserGroupOutSchema,
  AdminUserGroupsOutSchema,
  AdminUserOUTSchema,
  AdminUserWorkspacesOUTSchema,
  AdminUsersUsageOutSchema,
  AdminWorkspaceInSchema,
  AdminWorkspaceMemberSingleINSchema,
  AdminWorkspaceMemberUpsertSingleINSchema,
  AdminWorkspaceUsersOUTSchema,
  AgentAliasResponseSchema,
  AgentConversationSchema,
  AgentListPageSchema,
  AgentSchema,
  AgentsCompletionRequestSchema,
  AggregationSchema,
  ApiZoneSchema,
  AppliedLimitsOutSchema,
  ArchiveModelResponseSchema,
  AudioAgentConfigurationRequestSchema,
  AudioAgentCreateRequestSchema,
  AudioAgentListPageSchema,
  AudioAgentResponseSchema,
  AudioAgentSessionListPageSchema,
  AudioSessionCreateRequestSchema,
  AudioSessionCreateResponseSchema,
  AudioSessionResponseSchema,
  AudioSessionTurnUpdateSchema,
  AudioSessionUpdateResponseSchema,
  AuditLogEventTypeSchema,
  AuditLogOutSchema,
  AuthUrlResponseSchema,
  AuthenticationTypeSchema,
  BaseModelCardSchema,
  BaseWorkspaceMemberINSchema,
  BatchExecutionBodySchema,
  BatchExecutionResponseSchema,
  BatchJobSchema,
  BatchJobStatusSchema,
  ChatClassificationRequestSchema,
  ChatCompletionRequestSchema,
  ChatCompletionResponseSchema,
  ChatModerationRequestSchema,
  ClassificationRequestSchema,
  ClassificationResponseSchema,
  ClassifierFineTunedModelSchema,
  CodeInterpreterToolSchema,
  CompletionArgsSchema,
  CompletionFineTunedModelSchema,
  ConnectionCredentialsInputSchema,
  ConnectorMCPPublicUpdateSchema,
  ConnectorSchema,
  ConnectorToolCallResponseSchema,
  ConnectorsQueryFiltersSchema,
  ConversationAppendRequestSchema,
  ConversationAppendStreamRequestSchema,
  ConversationHistorySchema,
  ConversationMessagesSchema,
  ConversationRequestSchema,
  ConversationResponseSchema,
  ConversationRestartRequestSchema,
  ConversationRestartStreamRequestSchema,
  ConversationStreamRequestSchema,
  CountResponseInputTokensRequestSchema,
  CountResponseInputTokensResponseSchema,
  CreateAgentRequestSchema,
  CreateBatchJobRequestSchema,
  CreateConnectorRequestSchema,
  CreateDatasetRecordsItemSchema,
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
  CreateWebhookSchema,
  CredentialsResponseSchema,
  CustomConnectorSchema,
  DatasetImportTaskSchema,
  DatasetPreviewSchema,
  DatasetRecordPayloadSchema,
  DatasetRecordSchema,
  DatasetSchema,
  DeactivateUserOUTSchema,
  DeleteAPIKeyOUTSchema,
  DeleteBatchJobResponseSchema,
  DeleteDatasetRecordsRequestSchema,
  DeleteDocumentsResponseSchema,
  DeleteFileResponseSchema,
  DeleteManagedIndexResponseSchema,
  DeleteModelResponseSchema,
  DeleteOUTSchema,
  DeploymentArchiveResponseSchema,
  DeploymentArchiveUploadResponseSchema,
  DeploymentDetailResponseSchema,
  DeploymentListResponseSchema,
  DeploymentLogSearchResponseSchema,
  DeploymentLogTypeSchema,
  DeploymentResourceConfigUpdateSchema,
  DeploymentWorkerListResponseSchema,
  DocumentLibraryToolSchema,
  DocumentSchema,
  DocumentTextContentSchema,
  EmbeddingRequestSchema,
  EmbeddingResponseSchema,
  EntityTypeSchema,
  EvaluationRunFilterInputSchema,
  EvaluationRunRecordFilterInputSchema,
  EvaluationRunRecordV2ResponseSchema,
  EvaluationRunV2ResponseSchema,
  EvaluationV2Schema,
  EvaluationsV2Schema,
  EventSourceSchema,
  ExecutionLogSearchResponseSchema,
  ExecutionTraceInfoResponseSchema,
  ExportDatasetResponseSchema,
  FIMCompletionRequestSchema,
  FIMCompletionResponseSchema,
  FTModelCardSchema,
  FilePurposeSchema,
  FunctionToolSchema,
  GetBudgetResponseSchema,
  GetFileResponseSchema,
  GetLogFieldOptionsSchema,
  GetLogFieldsSchema,
  GetLogsSchema,
  GetPipelineResultFieldsSchema,
  GetPipelineResultsSchema,
  GetSignedUrlResponseSchema,
  GetSpanEvaluationFieldOptionsSchema,
  GetSpanEvaluationFieldsSchema,
  GetSpanEvaluationsSchema,
  GetSpanFieldOptionsSchema,
  GetSpanFieldsSchema,
  GetSpanSchema,
  GetSpansSchema,
  GetSubscriptionResponseSchema,
  GetSummaryResponseSummarySchema,
  GetTraceFieldOptionsSchema,
  GetTraceFieldsSchema,
  GetTraceSchema,
  GetTracesSchema,
  GrepModeSchema,
  GroupWorkspaceAssignmentsOutSchema,
  GuardrailConfigSchema,
  HangUpToolSchema,
  ImageGenerationToolSchema,
  IngestDocumentsResponseSchema,
  IngestionPipelineConfigurationSchema,
  JsonValueSchema,
  KeywordRetrieverSchema,
  LibrarySchema,
  LimitScopeSchema,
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
  LlmJudgeReferenceSchema,
  LocationTypeSchema,
  MCPToolSchema,
  ManagedDeploymentResponseSchema,
  ManagedIndexFieldsSchema,
  ManagedIndexResponseSchema,
  ManagedIndexStatusSchema,
  MessageResponseSchema,
  MetadataDictSchema,
  MetricDefinitionSchema,
  ModelConversationSchema,
  ModelListSchema,
  ModerationRequestSchema,
  ModerationResponseSchema,
  NavigationDirectionSchema,
  NavigationResponseSchema,
  NearestNeighbourRetrieverSchema,
  NetworkEncodedInputSchema,
  NewUsageLimitINSchema,
  OCRRequestSchema,
  OCRResponseSchema,
  OptimizationDetailSchema,
  OrderByClauseSchema,
  OrganizationAdminUsersOUTSchema,
  OrganizationInviteINSchema,
  OrganizationInvitesCreateOUTSchema,
  OrganizationMemberCreateSchema,
  OrganizationUserInviteOUTSchema,
  OrganizationUsersCreateOUTSchema,
  PaginatedConnectorsSchema,
  PartialScheduleDefinitionSchema,
  PipelineConfigSelectorSchema,
  PipelineSchema,
  PipelinesResponseSchema,
  ProcessingStatusSchema,
  ProjectSchema,
  ProjectsSchema,
  PublicAuthenticationMethodSchema,
  QueryWorkflowResponseSchema,
  RRFRetrieverSchema,
  RateLimitsOUTSchema,
  ReactivateUserOUTSchema,
  RemoveWorkspaceMembersOUTSchema,
  RequestSourceSchema,
  RolesOutSchema,
  RunStatisticsResponseSchema,
  SampleTypeSchema,
  ScheduleDefinitionOutputSchema,
  ScorerSchema,
  SearchAllEvaluationRunsResponseSchema,
  SearchResponseSchema,
  ServiceAccountSchema,
  ShareEnumSchema,
  SharingSchema,
  SignalWorkflowResponseSchema,
  SortOrderSchema,
  SourceSchema,
  SpanDatasetMappingContractSchema,
  SpeechRequestSchema,
  StaticOrganizationRolesSchema,
  StaticWorkspaceRolesSchema,
  TargetTypeSchema,
  TelemetrySpanReferenceSchema,
  TimeDimensionSchema,
  TranscriptionResponseSchema,
  TransferCallToolSchema,
  TriggerEventListSchema,
  TriggerHandlerSchema,
  TriggerSchema,
  UnarchiveModelResponseSchema,
  UpdateHTTPConnectorRequestSchema,
  UpdateWorkflowResponseSchema,
  UsageOUTJSONSchema,
  UsageQueryINSchema,
  UsageQueryOUTSchema,
  UserIdentitySchema,
  UserRoleSchema,
  VibeOrganizationStatsOUTSchema,
  VibeWorkByAgentStatsOUTSchema,
  VibeWorkByTimeStatsOUTSchema,
  VibeWorkByUserStatsOUTSchema,
  VibeWorkspaceStatsOUTSchema,
  VoiceAgentCustomConnectorSchema,
  VoiceAgentDocumentLibraryToolSchema,
  VoiceAgentFunctionToolRequestSchema,
  VoiceAgentWebSearchToolSchema,
  VoiceCreateRequestSchema,
  VoiceGenderSchema,
  VoiceListResponseSchema,
  VoiceResponseSchema,
  WebSearchPremiumToolSchema,
  WebSearchToolSchema,
  WebhookSchema,
  WebhookSigningSecretSchema,
  WhoamiResponseSchema,
  WorkflowArchiveResponseSchema,
  WorkflowBulkArchiveRequestSchema,
  WorkflowBulkArchiveResponseSchema,
  WorkflowBulkUnarchiveRequestSchema,
  WorkflowBulkUnarchiveResponseSchema,
  WorkflowEventTypeSchema,
  WorkflowExecutionListResponseSchema,
  WorkflowExecutionResponseSchema,
  WorkflowExecutionStatusSchema,
  WorkflowExecutionSyncResponseSchema,
  WorkflowExecutionTraceEventsResponseSchema,
  WorkflowExecutionTraceOTelResponseSchema,
  WorkflowExecutionTraceSummaryResponseSchema,
  WorkflowGetResponseSchema,
  WorkflowListResponseSchema,
  WorkflowMetricsSchema,
  WorkflowRegistrationGetResponseSchema,
  WorkflowRegistrationListResponseSchema,
  WorkflowScheduleListResponseSchema,
  WorkflowSchedulePauseRequestSchema,
  WorkflowScheduleRequestSchema,
  WorkflowScheduleResponseSchema,
  WorkflowScheduleTriggerRequestSchema,
  WorkflowUnarchiveResponseSchema,
  WorkflowUpdateResponseSchema,
  WorkflowsWorkerSpecUpdateSchema,
  WorkspaceEnrichedOUTSchema,
  WorkspaceOUTSchema,
  WorkspaceRoleSchema,
  WorkspacesOutSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AudioSpeech: t.procedure
    .input(SpeechRequestSchema)
    .output(
      type({ audio_data: type('string').describe('Base64 encoded audio data'), '+': 'reject' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure
    .input(type({ 'provider?': 'string | null', 'model?': 'string | null' }))
    .output(ModelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ModelsModelId: t.procedure
    .input(type({ model_id: type('string').describe('The ID of the model to retrieve.') }))
    .output(
      type(type(BaseModelCardSchema).and({ type: "'base'" })).or(
        type(FTModelCardSchema).and({ type: "'fine-tuned'" }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ModelsModelId: t.procedure
    .input(type({ model_id: type('string').describe('The ID of the model to delete.') }))
    .output(DeleteModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Responses: t.procedure
    .input(CreateResponseRequestSchema)
    .output(CreateResponseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResponsesInputTokens: t.procedure
    .input(CountResponseInputTokensRequestSchema)
    .output(CountResponseInputTokensResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClientSessions: t.procedure
    .input(type(CreateRealtimeSessionRequestSchema).and({ purpose: "'realtime'" }))
    .output(CreateRealtimeSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccounts: t.procedure
    .input(
      type({
        'workspace_id?': 'string.uuid | null',
        'include_deleted?': 'boolean',
        'q?': 'string | null',
        'order?': SortOrderSchema,
        offset: 'number.integer >= 0 & number.integer <= 9223372036854776000',
        limit: 'number.integer > 0 & number.integer <= 500',
      }),
    )
    .output(ListServiceAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccounts: t.procedure
    .input(CreateServiceAccountRequestSchema)
    .output(ServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsAssignableRoles: t.procedure
    .input(type({ workspace_id: 'string.uuid' }))
    .output(ListAssignableServiceAccountRolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsServiceAccountId: t.procedure
    .input(type({ service_account_id: 'string.uuid' }))
    .output(ServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ServiceAccountsServiceAccountId: t.procedure
    .input(type({ service_account_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ServiceAccountsServiceAccountId: t.procedure
    .input(
      type({
        service_account_id: 'string.uuid',
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(ServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsServiceAccountIdRoles: t.procedure
    .input(type({ service_account_id: 'string.uuid' }))
    .output(ListServiceAccountRolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ServiceAccountsServiceAccountIdRoles: t.procedure
    .input(
      type({
        service_account_id: 'string.uuid',
        role_ids: type('string.uuid[]')
          .and(type('1 <= unknown[] <= 16'))
          .describe(
            'Workspace role UUIDs to assign. Required and non-empty; omitted or empty lists return 422. Select member explicitly for no role-granted permissions; workspace-wide sharing may still grant access.',
          ),
      }),
    )
    .output(ListServiceAccountRolesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Conversations: t.procedure
    .input(type({ 'page?': 'number.integer', 'page_size?': 'number.integer' }))
    .output(type(type(ModelConversationSchema).or(AgentConversationSchema)).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Conversations: t.procedure
    .input(ConversationRequestSchema)
    .output(ConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConversationsConversationId: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          'ID of the conversation from which we are fetching metadata.',
        ),
      }),
    )
    .output(type(ModelConversationSchema).or(AgentConversationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsConversationId: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          'ID of the conversation to which we append entries.',
        ),
        body: ConversationAppendRequestSchema,
      }),
    )
    .output(ConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConversationsConversationId: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          'ID of the conversation from which we are fetching metadata.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConversationsConversationIdHistory: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          'ID of the conversation from which we are fetching entries.',
        ),
      }),
    )
    .output(ConversationHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConversationsConversationIdMessages: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          'ID of the conversation from which we are fetching messages.',
        ),
      }),
    )
    .output(ConversationMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsConversationIdRestart: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          'ID of the original conversation which is being restarted.',
        ),
        body: ConversationRestartRequestSchema,
      }),
    )
    .output(ConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Agents: t.procedure
    .input(
      type({
        'page?': type('number.integer >= 0').describe('Page number (0-indexed)'),
        'page_size?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Number of agents per page',
        ),
        'deployment_chat?': 'boolean | null',
        'sources?': type(type(RequestSourceSchema).array()).or('null'),
        'name?': type('string | null').describe('Filter by agent name'),
        'search?': type('string | null').describe('Search agents by name or ID'),
        'id?': 'string | null',
      }),
    )
    .output(type(AgentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Agents: t.procedure
    .input(CreateAgentRequestSchema)
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsPages: t.procedure
    .input(
      type({
        'page_size?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Number of agents per page',
        ),
        'deployment_chat?': 'boolean | null',
        'sources?': type(type(RequestSourceSchema).array()).or('null'),
        'name?': type('string | null').describe('Filter by agent name'),
        'search?': type('string | null').describe('Search agents by name or ID'),
        'id?': 'string | null',
        'page_token?': type('string | null').describe(
          "Opaque cursor from a previous response's next_page_token. When set, results page forward from the cursor.",
        ),
      }),
    )
    .output(AgentListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentId: t.procedure
    .input(type({ agent_id: 'string', 'agent_version?': 'number.integer | string | null' }))
    .output(AgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AgentsAgentId: t.procedure.input(type({ agent_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AgentsAgentId: t.procedure
    .input(
      type({
        agent_id: 'string',
        'instructions?': type('string | null').describe(
          'Instruction prompt the model will follow during the conversation.',
        ),
        'tools?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(FunctionToolSchema).and({ type: "'function'" })).or(
                      type(WebSearchToolSchema).and({ type: "'web_search'" }),
                    ),
                  ).or(type(WebSearchPremiumToolSchema).and({ type: "'web_search_premium'" })),
                ).or(type(CodeInterpreterToolSchema).and({ type: "'code_interpreter'" })),
              ).or(type(ImageGenerationToolSchema).and({ type: "'image_generation'" })),
            ).or(type(DocumentLibraryToolSchema).and({ type: "'document_library'" })),
          ).or(type(CustomConnectorSchema).and({ type: "'connector'" })),
        )
          .array()
          .describe('List of tools which are available to the model during the conversation.'),
        'completion_args?': CompletionArgsSchema.describe(
          'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
        ),
        'guardrails?': type(type(GuardrailConfigSchema).array()).or('null'),
        'model?': 'string | null',
        'name?': 'string | null',
        'description?': 'string | null',
        'handoffs?': type(type('string[]').and(type('unknown[] >= 1'))).or('null'),
        'deployment_chat?': 'boolean | null',
        'metadata?': type(MetadataDictSchema).or('null'),
        'version_message?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AgentsAgentIdVersion: t.procedure
    .input(type({ agent_id: 'string', version: 'number.integer' }))
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentIdVersions: t.procedure
    .input(
      type({
        agent_id: 'string',
        'page?': type('number.integer >= 0').describe('Page number (0-indexed)'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Number of versions per page',
        ),
      }),
    )
    .output(type(AgentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentIdVersionsVersion: t.procedure
    .input(type({ agent_id: 'string', version: 'string' }))
    .output(AgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentIdAliases: t.procedure
    .input(type({ agent_id: 'string' }))
    .output(type(AgentAliasResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AgentsAgentIdAliases: t.procedure
    .input(
      type({
        agent_id: 'string',
        alias: type('string')
          .and(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        version: 'number.integer',
      }),
    )
    .output(AgentAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AgentsAgentIdAliases: t.procedure
    .input(
      type({
        agent_id: 'string',
        alias: type('string')
          .and(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsStream: t.procedure.input(ConversationStreamRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ConversationsConversationIdStream: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          'ID of the conversation to which we append entries.',
        ),
        body: ConversationAppendStreamRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsConversationIdRestartStream: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          'ID of the original conversation which is being restarted.',
        ),
        body: ConversationRestartStreamRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Files: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'include_total?': 'boolean',
        'sample_type?': type(type(SampleTypeSchema).array()).or('null'),
        'source?': type(type(SourceSchema).array()).or('null'),
        'search?': 'string | null',
        'purpose?': type(FilePurposeSchema).or('null'),
        'mimetypes?': 'string[] | null',
      }),
    )
    .output(ListFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Files: t.procedure.output(CreateFileResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1FilesFileId: t.procedure
    .input(type({ file_id: 'string.uuid' }))
    .output(GetFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileId: t.procedure
    .input(type({ file_id: 'string.uuid' }))
    .output(DeleteFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileIdContent: t.procedure.input(type({ file_id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1FilesFileIdUrl: t.procedure
    .input(
      type({
        file_id: 'string.uuid',
        'expiry?': type('number.integer').describe(
          'Number of hours before the URL becomes invalid. Defaults to 24h. Must be between 1h and 168h.',
        ),
      }),
    )
    .output(GetSignedUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1FineTuningModelsModelId: t.procedure
    .input(
      type({
        model_id: type('string').describe('The ID of the model to update.'),
        'name?': 'string | null',
        'description?': 'string | null',
      }),
    )
    .output(
      type(type(CompletionFineTunedModelSchema).and({ model_type: "'completion'" })).or(
        type(ClassifierFineTunedModelSchema).and({ model_type: "'classifier'" }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FineTuningModelsModelIdArchive: t.procedure
    .input(type({ model_id: type('string').describe('The ID of the model to archive.') }))
    .output(ArchiveModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FineTuningModelsModelIdArchive: t.procedure
    .input(type({ model_id: type('string').describe('The ID of the model to unarchive.') }))
    .output(UnarchiveModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchJobs: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'model?': 'string | null',
        'agent_id?': 'string | null',
        'metadata?': 'unknown | null',
        'created_after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'created_by_me?': 'boolean',
        'status?': type(type(BatchJobStatusSchema).array()).or('null'),
        'order_by?': "'created' | '-created'",
      }),
    )
    .output(ListBatchJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchJobs: t.procedure
    .input(CreateBatchJobRequestSchema)
    .output(BatchJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchJobsJobId: t.procedure
    .input(type({ job_id: 'string.uuid', 'inline?': 'boolean | null' }))
    .output(BatchJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BatchJobsJobId: t.procedure
    .input(type({ job_id: 'string.uuid' }))
    .output(DeleteBatchJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchJobsJobIdCancel: t.procedure
    .input(type({ job_id: 'string.uuid' }))
    .output(BatchJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChatCompletions: t.procedure
    .input(ChatCompletionRequestSchema)
    .output(ChatCompletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FimCompletions: t.procedure
    .input(FIMCompletionRequestSchema)
    .output(FIMCompletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentsCompletions: t.procedure
    .input(AgentsCompletionRequestSchema)
    .output(ChatCompletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Embeddings: t.procedure
    .input(EmbeddingRequestSchema)
    .output(EmbeddingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Moderations: t.procedure
    .input(ModerationRequestSchema)
    .output(ModerationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChatModerations: t.procedure
    .input(ChatModerationRequestSchema)
    .output(ModerationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Ocr: t.procedure
    .input(OCRRequestSchema)
    .output(OCRResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Classifications: t.procedure
    .input(ClassificationRequestSchema)
    .output(ClassificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChatClassifications: t.procedure
    .input(ChatClassificationRequestSchema)
    .output(ClassificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioTranscriptions: t.procedure.output(TranscriptionResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AudioTranscriptionsStream: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Libraries: t.procedure
    .input(
      type({
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'page_token?': type('string | null').describe(
          "Continuation token from a previous response's next_page_token. Preferred over `page`.",
        ),
        'page?': type('number.integer').describe(
          'Deprecated: use page_token. Offset paging re-scans earlier pages and is being phased out.',
        ),
        'search?': type('string | null').describe('Case-insensitive search on the library name.'),
        'filter_owned_by_me?': type('boolean | null').describe(
          'Deprecated: this parameter will be removed in a future version.',
        ),
      }),
    )
    .output(ListLibrariesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Libraries: t.procedure
    .input(CreateLibraryRequestSchema)
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryId: t.procedure
    .input(type({ library_id: 'string.uuid' }))
    .output(LibrarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LibrariesLibraryId: t.procedure
    .input(type({ library_id: 'string.uuid', 'name?': 'string', 'description?': 'string | null' }))
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LibrariesLibraryId: t.procedure
    .input(type({ library_id: 'string.uuid' }))
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1LibrariesLibraryId: t.procedure
    .input(type({ library_id: 'string.uuid', 'name?': 'string', 'description?': 'string | null' }))
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocuments: t.procedure
    .input(
      type({
        library_id: 'string.uuid',
        'search?': 'string | null',
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 0',
        'filters_attributes?': type('string | null').describe(
          'Deprecated: this parameter will be removed in a future version.',
        ),
        'sort_by?': 'string',
        'sort_order?': 'string',
      }),
    )
    .output(ListDocumentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LibrariesLibraryIdDocuments: t.procedure
    .input(type({ library_id: 'string.uuid' }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(type({ library_id: 'string.uuid', document_id: 'string.uuid' }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(
      type({
        library_id: 'string.uuid',
        document_id: 'string.uuid',
        'name?': 'string',
        'attributes?': type(
          type({
            '[string]': type(
              type(
                type(
                  type(
                    type(
                      type(type(type('boolean').or('string')).or('number.integer')).or('number'),
                    ).or(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).or('string[]'),
                ).or('number.integer[]'),
              ).or('number[]'),
            ).or('boolean[]'),
          }),
        ).or('null'),
        'expires_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('If set, the document will be automatically deleted after this date.'),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(type({ library_id: 'string.uuid', document_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(
      type({
        library_id: 'string.uuid',
        document_id: 'string.uuid',
        'name?': 'string',
        'attributes?': type(
          type({
            '[string]': type(
              type(
                type(
                  type(
                    type(
                      type(type(type('boolean').or('string')).or('number.integer')).or('number'),
                    ).or(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).or('string[]'),
                ).or('number.integer[]'),
              ).or('number[]'),
            ).or('boolean[]'),
          }),
        ).or('null'),
        'expires_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('If set, the document will be automatically deleted after this date.'),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdTextContent: t.procedure
    .input(
      type({
        library_id: 'string.uuid',
        document_id: 'string.uuid',
        'page_start?': 'number.integer | null',
        'page_end?': 'number.integer | null',
      }),
    )
    .output(DocumentTextContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdStatus: t.procedure
    .input(type({ library_id: 'string.uuid', document_id: 'string.uuid' }))
    .output(ProcessingStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrl: t.procedure
    .input(type({ library_id: 'string.uuid', document_id: 'string.uuid' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrl: t.procedure
    .input(type({ library_id: 'string.uuid', document_id: 'string.uuid' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LibrariesLibraryIdDocumentsDocumentIdReprocess: t.procedure
    .input(type({ library_id: 'string.uuid', document_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdShare: t.procedure
    .input(type({ library_id: 'string.uuid' }))
    .output(ListSharingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LibrariesLibraryIdShare: t.procedure
    .input(
      type({
        library_id: 'string.uuid',
        'org_id?': 'string.uuid | null',
        level: ShareEnumSchema,
        share_with_uuid: type('string.uuid').describe(
          'The id of the user or workspace to share with',
        ),
        share_with_type: EntityTypeSchema,
      }),
    )
    .output(SharingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LibrariesLibraryIdShare: t.procedure
    .input(
      type({
        library_id: 'string.uuid',
        'org_id?': 'string.uuid | null',
        share_with_uuid: type('string.uuid').describe(
          'The id of the entity to stop sharing with, as returned by the list endpoint',
        ),
        share_with_type: EntityTypeSchema,
        level: 'unknown',
      }),
    )
    .output(SharingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasets: t.procedure
    .input(
      type({
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'page?': 'number.integer >= 1',
        'q?': 'string | null',
      }),
    )
    .output(ListDatasetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasets: t.procedure
    .input(CreateDatasetRequestSchema)
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetId: t.procedure
    .input(
      type({
        dataset_id: type('string').describe(
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        ),
      }),
    )
    .output(DatasetPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObservabilityDatasetsDatasetId: t.procedure
    .input(
      type({
        dataset_id: type('string').describe(
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ObservabilityDatasetsDatasetId: t.procedure
    .input(
      type({
        dataset_id: type('string').describe(
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        ),
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ).or('null'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        ).or('null'),
        'metadata?': type(type({ '[string]': JsonValueSchema })).or('null'),
      }),
    )
    .output(DatasetPreviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdRecords: t.procedure
    .input(
      type({
        dataset_id: type('string').describe(
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        ),
        'split?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        )
          .or('null')
          .describe(
            'Only the records of this split: those whose label at `split_path` equals it, as text.',
          ),
        'split_path?': type('string')
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'Where the split label is read in each record: `payload` or `properties`, then the nested keys, separated by dots. Only used with `split`.',
          ),
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'page?': 'number.integer >= 1',
      }),
    )
    .output(ListDatasetRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdRecords: t.procedure
    .input(
      type({
        dataset_id: type('string').describe(
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        ),
        payload: DatasetRecordPayloadSchema,
        'properties?': 'unknown',
        'source?': type("'DIRECT_INPUT' | 'TELEMETRY_SPAN'").describe(
          'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
        ),
      }),
    )
    .output(DatasetRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdRecordsBulk: t.procedure
    .input(
      type({
        dataset_id: type('string').describe(
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        ),
        records: type(type(CreateDatasetRecordsItemSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            'Records to add. They are created together: if one is invalid, none is created.',
          ),
      }),
    )
    .output(CreateDatasetRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdImportsFromFile: t.procedure
    .input(
      type({
        dataset_id: type('string').describe(
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        ),
        file_id: 'string',
      }),
    )
    .output(DatasetImportTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdImportsFromSpans: t.procedure
    .input(
      type({
        dataset_id: type('string').describe(
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        ),
        span_references: type(type(TelemetrySpanReferenceSchema).array())
          .and(type('1 <= unknown[] <= 500'))
          .describe(
            'Spans to attempt to import; unavailable references are skipped, and trace and span IDs are attached as record properties automatically.',
          ),
        mapping_contract: SpanDatasetMappingContractSchema.describe(
          'Versioned rules for mapping span or resource attributes into top-level payload keys.',
        ),
      }),
    )
    .output(DatasetImportTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdImportsFromDataset: t.procedure
    .input(
      type({
        dataset_id: type('string').describe(
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        ),
        dataset_record_ids: type('string.uuid[]').and(type('1 <= unknown[] <= 10000')),
      }),
    )
    .output(DatasetImportTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdExportsToJsonl: t.procedure
    .input(
      type({
        dataset_id: type('string').describe(
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        ),
      }),
    )
    .output(ExportDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdTasksTaskId: t.procedure
    .input(
      type({
        dataset_id: type('string').describe(
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        ),
        task_id: 'string.uuid',
      }),
    )
    .output(DatasetImportTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdTasks: t.procedure
    .input(
      type({
        dataset_id: type('string').describe(
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        ),
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'page?': 'number.integer >= 1',
      }),
    )
    .output(ListDatasetImportTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetRecordsDatasetRecordId: t.procedure
    .input(type({ dataset_record_id: 'string.uuid' }))
    .output(DatasetRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObservabilityDatasetRecordsDatasetRecordId: t.procedure
    .input(type({ dataset_record_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetRecordsBulkDelete: t.procedure
    .input(DeleteDatasetRecordsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObservabilityDatasetRecordsDatasetRecordIdPayload: t.procedure
    .input(type({ dataset_record_id: 'string.uuid', payload: DatasetRecordPayloadSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObservabilityDatasetRecordsDatasetRecordIdProperties: t.procedure
    .input(type({ dataset_record_id: 'string.uuid', properties: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityPipelines: t.procedure
    .input(
      type({
        'enabled?': 'boolean | null',
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'page?': 'number.integer >= 1',
        'q?': 'string | null',
      }),
    )
    .output(PipelinesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityPipelines: t.procedure
    .input(CreatePipelineRequestSchema)
    .output(PipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityPipelinesPipelineId: t.procedure
    .input(type({ pipeline_id: 'string.uuid' }))
    .output(PipelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObservabilityPipelinesPipelineId: t.procedure
    .input(
      type({
        pipeline_id: 'string.uuid',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        ).or('null'),
        'selectors?': type(type(PipelineConfigSelectorSchema).array()).and(type('unknown[] >= 1')),
        'definitions?': type(type(LlmJudgeReferenceSchema).array()).and(type('unknown[] >= 1')),
        'enabled?': 'boolean',
      }),
    )
    .output(PipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObservabilityPipelinesPipelineId: t.procedure
    .input(type({ pipeline_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityLogsSearch: t.procedure
    .input(
      type({
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'cursor?': 'string | null',
        'search_expression?': 'string | null',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(GetLogsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityTracesSearch: t.procedure
    .input(
      type({
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'cursor?': 'string | null',
        'search_expression?': type('string | null').describe(
          "Filter expression. Trace fields (e.g. `service_name`, `error_count`, `models_used`) are evaluated on the aggregated trace. Span attribute fields (e.g. `temporalWorkflowID`, `wf.type`, `gen_ai.provider.name`) are evaluated on the spans of the trace: a trace matches when one of its spans matches. Span attribute conditions combined with AND must hold on the same span, e.g. `temporalWorkflowID = 'wf-1' AND wf.type = 'activity'` only matches traces with a span carrying both attributes. Results are always one row per trace.",
        ),
      }),
    )
    .output(GetTracesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityTracesAggregate: t.procedure
    .input(
      type({
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        metric: MetricDefinitionSchema,
        'dimensions?': 'string[]',
        'time_dimension?': type(TimeDimensionSchema).or('null'),
        'search_expression?': 'string | null',
        'order_by?': type(type(OrderByClauseSchema).array()).or('null'),
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
      }),
    )
    .output(AggregationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansSearch: t.procedure
    .input(
      type({
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'cursor?': 'string | null',
        'search_expression?': 'string | null',
      }),
    )
    .output(GetSpansSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansAggregate: t.procedure
    .input(
      type({
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        metric: MetricDefinitionSchema,
        'dimensions?': 'string[]',
        'time_dimension?': type(TimeDimensionSchema).or('null'),
        'search_expression?': 'string | null',
        'order_by?': type(type(OrderByClauseSchema).array()).or('null'),
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
      }),
    )
    .output(AggregationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansEvaluationsAggregate: t.procedure
    .input(
      type({
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        metric: MetricDefinitionSchema,
        'dimensions?': 'string[]',
        'time_dimension?': type(TimeDimensionSchema).or('null'),
        'search_expression?': 'string | null',
        'order_by?': type(type(OrderByClauseSchema).array()).or('null'),
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
      }),
    )
    .output(AggregationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansEvaluationsSearch: t.procedure
    .input(
      type({
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'cursor?': 'string | null',
        'search_expression?': 'string | null',
      }),
    )
    .output(GetSpanEvaluationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansEvaluationsSearchLatest: t.procedure
    .input(
      type({
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'cursor?': 'string | null',
        'search_expression?': 'string | null',
      }),
    )
    .output(GetSpanEvaluationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityPipelineResultsSearch: t.procedure
    .input(
      type({
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'cursor?': 'string | null',
        pipeline_config_slugs: type('string[]').and(type('1 <= unknown[] <= 100')),
        'search_expression?': 'string | null',
      }),
    )
    .output(GetPipelineResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityPipelinesPipelineIdResultsFields: t.procedure
    .input(type({ pipeline_id: 'string.uuid' }))
    .output(GetPipelineResultFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesFields: t.procedure.output(GetTraceFieldsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObservabilityTracesTraceId: t.procedure
    .input(type({ trace_id: 'string' }))
    .output(GetTraceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesTraceIdSpans: t.procedure
    .input(
      type({
        trace_id: 'string',
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'cursor?': 'string | null',
      }),
    )
    .output(GetSpansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityLogsFields: t.procedure.output(GetLogFieldsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObservabilitySpansFields: t.procedure.output(GetSpanFieldsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObservabilitySpansEvaluationsFields: t.procedure
    .output(GetSpanEvaluationFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesFieldsFieldNameOptions: t.procedure
    .input(
      type({
        field_name: 'string',
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(GetTraceFieldOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityLogsFieldsFieldNameOptions: t.procedure
    .input(
      type({
        field_name: 'string',
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(GetLogFieldOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilitySpansFieldsFieldNameOptions: t.procedure
    .input(
      type({
        field_name: 'string',
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(GetSpanFieldOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilitySpansEvaluationsFieldsFieldNameOptions: t.procedure
    .input(
      type({
        field_name: 'string',
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(GetSpanEvaluationFieldOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesTraceIdSpansSpanId: t.procedure
    .input(
      type({
        trace_id: 'string',
        span_id: 'string',
        'from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(GetSpanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityProjects: t.procedure
    .input(
      type({
        'q?': type('string | null').describe('Case-insensitive filter on project name/slug.'),
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'page?': 'number.integer >= 1',
      }),
    )
    .output(ProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityProjectsProjectSlug: t.procedure
    .input(type({ project_slug: 'string' }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityProjectsProjectSlugEvaluationsV2: t.procedure
    .input(
      type({
        project_slug: 'string',
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'page?': 'number.integer >= 1',
      }),
    )
    .output(EvaluationsV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationsV2EvaluationSlug: t.procedure
    .input(type({ evaluation_slug: 'string' }))
    .output(EvaluationV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationsV2EvaluationSlugRunsSearch: t.procedure
    .input(
      type({
        evaluation_slug: 'string',
        'page_size?': 'number.integer >= 0 & number.integer <= 1000',
        'page?': 'number.integer >= 1',
        body: type(EvaluationRunFilterInputSchema).or('null'),
      }),
    )
    .output(ListEvaluationRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationRunsV2Search: t.procedure
    .input(
      type({
        'page_size?': 'number.integer >= 0 & number.integer <= 1000',
        'page?': 'number.integer >= 1',
        body: type(EvaluationRunFilterInputSchema).or('null'),
      }),
    )
    .output(SearchAllEvaluationRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationRunsV2RunId: t.procedure
    .input(type({ run_id: 'string.uuid' }))
    .output(EvaluationRunV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationRunsV2RunIdStatistics: t.procedure
    .input(type({ run_id: 'string.uuid' }))
    .output(RunStatisticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationRunsV2RunIdStatisticsCompute: t.procedure
    .input(
      type({ run_id: 'string.uuid', body: type(EvaluationRunRecordFilterInputSchema).or('null') }),
    )
    .output(RunStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordId: t.procedure
    .input(type({ run_id: 'string.uuid', record_id: 'string.uuid' }))
    .output(EvaluationRunRecordV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationRunsV2RunIdRecordsSearch: t.procedure
    .input(
      type({
        run_id: 'string.uuid',
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'page?': 'number.integer >= 1',
        body: type(EvaluationRunRecordFilterInputSchema).or('null'),
      }),
    )
    .output(ListEvaluationRunRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityOptimizations: t.procedure
    .input(
      type({
        'project?': type('string | null').describe('Filter by project slug'),
        'evaluation?': type('string | null').describe('Filter by evaluation slug'),
        'status?': type('string | null').describe('Filter by lifecycle status'),
        'algorithm?': type('string | null').describe('Filter by algorithm'),
        'tags?': type('string[] | null').describe('Filter by tags'),
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'page?': 'number.integer >= 1',
      }),
    )
    .output(ListOptimizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityOptimizationsOptimizationId: t.procedure
    .input(type({ optimization_id: 'string.uuid' }))
    .output(OptimizationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityOptimizationsOptimizationIdTrials: t.procedure
    .input(
      type({
        optimization_id: 'string.uuid',
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'page?': 'number.integer >= 1',
      }),
    )
    .output(ListOptimizationTrialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityScorers: t.procedure
    .input(
      type({
        'created_by_me?': type('boolean').describe(
          'Only return scorers created by the current user',
        ),
        'ootb?': type('boolean').describe('Only return out-of-the-box scorers'),
        'q?': type('string | null').describe(
          'Case-insensitive filter on scorer slug, name, or description',
        ),
        'page_size?': 'number.integer >= 0 & number.integer <= 100',
        'page?': 'number.integer >= 1',
      }),
    )
    .output(ListScorersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityScorers: t.procedure
    .input(CreateScorerRequestSchema)
    .output(ScorerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityScorersScorerSlug: t.procedure
    .input(type({ scorer_slug: 'string' }))
    .output(ScorerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ObservabilityScorersScorerSlug: t.procedure
    .input(
      type({
        scorer_slug: 'string',
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        ).or('null'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        ).or('null'),
        'config?': type(LlmJudgeConfigSchema).or('null'),
      }),
    )
    .output(ScorerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Connectors: t.procedure
    .input(
      type({
        'query_filters?': ConnectorsQueryFiltersSchema,
        'cursor?': 'string | null',
        'page_size?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(PaginatedConnectorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Connectors: t.procedure
    .input(
      type(type(CreateConnectorRequestSchema).and({ protocol: "'mcp'" })).or(
        type(CreateHTTPConnectorRequestSchema).and({ protocol: "'http'" }),
      ),
    )
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameAuthUrl: t.procedure
    .input(
      type({
        connector_id_or_name: 'string.uuid | string',
        'app_return_url?': 'string | null',
        'method_type?': AuthenticationTypeSchema.describe(
          "Auth method type to use for the authorization URL. Required when the connector supports multiple interactive auth methods; otherwise the sole method is selected automatically. Use this to pick a specific method (e.g. 'oauth2' vs 'github_app').",
        ),
        'credentials_name?': type(type('string').and(/^[a-zA-Z0-9_-]{1,64}$/)).or('null'),
        'credentials_title?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'github_installation_link?': type('boolean').describe(
          "Only valid with method_type=oauth2. When true, returns a GitHub App installation URL (https://github.com/apps/&lt;slug&gt;/installations/new) if the connector has the proper configuration The Github application needs to have 'Request user authorization (OAuth) during installation' enabled to perform the proper auth loop.",
        ),
      }),
    )
    .output(AuthUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConnectorsConnectorIdShare: t.procedure
    .input(type({ connector_id: 'string.uuid' }))
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdShare: t.procedure
    .input(type({ connector_id: 'string.uuid' }))
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConnectorsConnectorIdOrganizationShare: t.procedure
    .input(type({ connector_id: 'string.uuid' }))
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdOrganizationShare: t.procedure
    .input(type({ connector_id: 'string.uuid' }))
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdConsumerScopeActivate: t.procedure
    .input(
      type({
        connector_id: 'string.uuid',
        consumer_scope: "'user' | 'workspace' | 'organization'",
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdConsumerScopeDeactivate: t.procedure
    .input(
      type({
        connector_id: 'string.uuid',
        consumer_scope: "'user' | 'workspace' | 'organization'",
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdOrNameToolsToolNameCall: t.procedure
    .input(
      type({
        tool_name: 'string',
        connector_id_or_name: 'string.uuid | string',
        'credentials_name?': type(type('string').and(/^[a-zA-Z0-9_-]{1,64}$/)).or('null'),
        'arguments?': 'unknown',
      }),
    )
    .output(ConnectorToolCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameTools: t.procedure
    .input(
      type({
        connector_id_or_name: 'string.uuid | string',
        'page_size?': 'number.integer',
        'refresh?': 'boolean',
        'pretty?': type('boolean').describe(
          'Return a simplified payload with only name, description, annotations, and a compact inputSchema.',
        ),
        'credentials_name?': type(type('string').and(/^[a-zA-Z0-9_-]{1,64}$/)).or('null'),
      }),
    )
    .output(type(type(MCPToolSchema).array()).or('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameAuthenticationMethods: t.procedure
    .input(type({ connector_id_or_name: 'string.uuid | string' }))
    .output(type(PublicAuthenticationMethodSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameOrganizationCredentials: t.procedure
    .input(
      type({
        connector_id_or_name: 'string.uuid | string',
        'auth_type?': type(AuthenticationTypeSchema).or('null'),
        'fetch_default?': 'boolean',
      }),
    )
    .output(CredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameWorkspaceCredentials: t.procedure
    .input(
      type({
        connector_id_or_name: 'string.uuid | string',
        'auth_type?': type(AuthenticationTypeSchema).or('null'),
        'fetch_default?': 'boolean',
      }),
    )
    .output(CredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameUserCredentials: t.procedure
    .input(
      type({
        connector_id_or_name: 'string.uuid | string',
        'auth_type?': type(AuthenticationTypeSchema).or('null'),
        'fetch_default?': 'boolean',
      }),
    )
    .output(CredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdOrNameUserCredentials: t.procedure
    .input(type({ connector_id_or_name: 'string.uuid | string' }))
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdOrNameConsumerScopeCredentials: t.procedure
    .input(
      type({
        connector_id_or_name: 'string.uuid | string',
        consumer_scope: "'user' | 'workspace'",
        name: type('string').describe(
          'Name of the credentials. Use this name to access or modify your credentials.',
        ),
        'title?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Human-readable title for the credentials.'),
        'is_default?': type('boolean | null').describe(
          'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
        ),
        'credentials?': type(ConnectionCredentialsInputSchema)
          .or('null')
          .describe(
            'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
          ),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConnectorsConnectorIdOrNameConsumerScopeCredentials: t.procedure
    .input(
      type({
        connector_id_or_name: 'string.uuid | string',
        consumer_scope: "'user' | 'workspace' | 'organization'",
        name: type('string').describe(
          'Name of the credentials. Use this name to access or modify your credentials.',
        ),
        'title?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Human-readable title for the credentials.'),
        'is_default?': type('boolean | null').describe(
          'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
        ),
        'credentials?': type(ConnectionCredentialsInputSchema)
          .or('null')
          .describe(
            'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
          ),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsName: t.procedure
    .input(
      type({
        credentials_name: type('string').and(/^[a-zA-Z0-9_-]{1,64}$/),
        connector_id_or_name: 'string.uuid | string',
        consumer_scope: "'user' | 'workspace' | 'organization'",
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameIdOrName: t.procedure
    .input(
      type({
        connector_id_or_name: 'string.uuid | string',
        'fetch_user_data?': type('boolean').describe(
          'Fetch the user-level data associated with the connector (e.g. connection credentials).',
        ),
      }),
    )
    .output(ConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdId: t.procedure
    .input(type({ connector_id: 'string.uuid' }))
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConnectorsConnectorIdId: t.procedure
    .input(
      type({
        connector_id: 'string.uuid',
        body: type(type(ConnectorMCPPublicUpdateSchema).and({ protocol: "'mcp'" })).or(
          type(UpdateHTTPConnectorRequestSchema).and({ protocol: "'http'" }),
        ),
      }),
    )
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioVoices: t.procedure
    .input(
      type({
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of voices to return',
        ),
        'offset?': type('number.integer >= 0').describe('Offset for pagination'),
        'type?': type("'all' | 'custom' | 'preset'").describe(
          'Filter the voices between customs and presets',
        ),
      }),
    )
    .output(VoiceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioVoices: t.procedure
    .input(VoiceCreateRequestSchema)
    .output(VoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioVoicesVoiceId: t.procedure
    .input(type({ voice_id: 'string' }))
    .output(VoiceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioVoicesVoiceId: t.procedure
    .input(type({ voice_id: 'string.uuid' }))
    .output(VoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AudioVoicesVoiceId: t.procedure
    .input(
      type({
        voice_id: 'string.uuid',
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        ).or('null'),
        'languages?': type(type('string[]').and(type('unknown[] <= 16'))).or('null'),
        'gender?': type(VoiceGenderSchema).or('null'),
        'age?': 'number.integer >= 0 & number.integer <= 120 | null',
        'tags?': type(
          type(
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                ),
            ).array(),
          ).and(type('unknown[] <= 16')),
        ).or('null'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        ).or('null'),
        'retention_notice?': 'number.integer >= 1 & number.integer <= 365 | null',
      }),
    )
    .output(VoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioVoicesVoiceIdSample: t.procedure.input(type({ voice_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AudioSessions: t.procedure
    .input(AudioSessionCreateRequestSchema)
    .output(AudioSessionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioSessionsSessionId: t.procedure
    .input(type({ session_id: 'string.uuid' }))
    .output(AudioSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioSessionsSessionId: t.procedure
    .input(type({ session_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AudioSessionsSessionId: t.procedure
    .input(
      type({
        session_id: 'string.uuid',
        'instructions?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 32000 || ctx.mustBe('at most 32000 characters'),
          ),
        ).or('null'),
        'tools?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(type(VoiceAgentWebSearchToolSchema).and({ type: "'web_search'" })).or(
                        type(VoiceAgentDocumentLibraryToolSchema).and({
                          type: "'document_library'",
                        }),
                      ),
                    ).or(type(VoiceAgentCustomConnectorSchema).and({ type: "'connector'" })),
                  ).or(type(VoiceAgentFunctionToolRequestSchema).and({ type: "'function'" })),
                ).or(type(TransferCallToolSchema).and({ type: "'transfer_call'" })),
              ).or(type(HangUpToolSchema).and({ type: "'hang_up'" })),
            ).array(),
          ).and(type('unknown[] <= 32')),
        ).or('null'),
        'turn?': type(AudioSessionTurnUpdateSchema).or('null'),
      }),
    )
    .output(AudioSessionUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioAgents: t.procedure
    .input(
      type({
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of agents to return',
        ),
        'page_token?': type('string | null').describe(
          'Cursor returned as next_page_token by the previous page',
        ),
        'search?': type('string | null').describe('Substring match on the agent name'),
      }),
    )
    .output(AudioAgentListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioAgents: t.procedure
    .input(AudioAgentCreateRequestSchema)
    .output(AudioAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioAgentsAgentId: t.procedure
    .input(
      type({
        agent_id: 'string.uuid',
        'version?': type('number.integer >= 1 | null').describe(
          'Version to return. Defaults to the latest version.',
        ),
      }),
    )
    .output(AudioAgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AudioAgentsAgentId: t.procedure
    .input(
      type({
        agent_id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        ).or('null'),
        configuration: AudioAgentConfigurationRequestSchema,
      }),
    )
    .output(AudioAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioAgentsAgentId: t.procedure.input(type({ agent_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AudioAgentsAgentIdVersions: t.procedure
    .input(
      type({
        agent_id: 'string.uuid',
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of versions to return',
        ),
        'page_token?': type('string | null').describe(
          'Cursor returned as next_page_token by the previous page',
        ),
      }),
    )
    .output(AudioAgentListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioAgentsAgentIdSessions: t.procedure
    .input(
      type({
        agent_id: 'string.uuid',
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of sessions to return',
        ),
        'page_token?': type('string | null').describe(
          'Cursor returned as next_page_token by the previous page',
        ),
      }),
    )
    .output(AudioAgentSessionListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionId: t.procedure
    .input(
      type({
        execution_id: 'string',
        'include_search_keys?': type('boolean').describe(
          "Include the execution's search keys (metadata) in the response.",
        ),
      }),
    )
    .output(WorkflowExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdHistory: t.procedure
    .input(type({ execution_id: 'string', 'decode_payloads?': 'boolean' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdSignals: t.procedure
    .input(
      type({
        execution_id: 'string',
        name: type('string').describe('The name of the signal to send'),
        'input?': type(type(NetworkEncodedInputSchema).or('unknown'))
          .or('null')
          .describe('Input data for the signal, matching its schema'),
        'call_context?': type(
          type({
            '[string]': type(
              type('boolean').or(
                'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
              ),
            ).or(type('string').and(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
          }).narrow((data) =>
            Object.keys(data).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
          ),
        )
          .or('null')
          .describe(
            'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
          ),
      }),
    )
    .output(SignalWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdQueries: t.procedure
    .input(
      type({
        execution_id: 'string',
        name: type('string').describe('The name of the query to request'),
        'input?': type(type(NetworkEncodedInputSchema).or('unknown'))
          .or('null')
          .describe('Input data for the query, matching its schema'),
      }),
    )
    .output(QueryWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdTerminate: t.procedure
    .input(type({ execution_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsTerminate: t.procedure
    .input(BatchExecutionBodySchema)
    .output(BatchExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdCancel: t.procedure
    .input(type({ execution_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsCancel: t.procedure
    .input(BatchExecutionBodySchema)
    .output(BatchExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdReset: t.procedure
    .input(
      type({
        execution_id: 'string',
        event_id: type('number.integer').describe(
          'The event ID to reset the workflow execution to',
        ),
        'reason?': type('string | null').describe('Reason for resetting the workflow execution'),
        'exclude_signals?': type('boolean').describe(
          'Whether to exclude signals that happened after the reset point',
        ),
        'exclude_updates?': type('boolean').describe(
          'Whether to exclude updates that happened after the reset point',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdUpdates: t.procedure
    .input(
      type({
        execution_id: 'string',
        name: type('string').describe('The name of the update to request'),
        'input?': type(type(NetworkEncodedInputSchema).or('unknown'))
          .or('null')
          .describe('Input data for the update, matching its schema'),
        'call_context?': type(
          type({
            '[string]': type(
              type('boolean').or(
                'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
              ),
            ).or(type('string').and(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
          }).narrow((data) =>
            Object.keys(data).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
          ),
        )
          .or('null')
          .describe(
            'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
          ),
      }),
    )
    .output(UpdateWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceInfo: t.procedure
    .input(type({ execution_id: 'string' }))
    .output(ExecutionTraceInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceOtel: t.procedure
    .input(type({ execution_id: 'string' }))
    .output(WorkflowExecutionTraceOTelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceSummary: t.procedure
    .input(type({ execution_id: 'string' }))
    .output(WorkflowExecutionTraceSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceEvents: t.procedure
    .input(
      type({
        execution_id: 'string',
        'merge_same_id_events?': 'boolean',
        'include_internal_events?': 'boolean',
      }),
    )
    .output(WorkflowExecutionTraceEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdStream: t.procedure
    .input(
      type({
        execution_id: 'string',
        'event_source?': type(EventSourceSchema).or('null'),
        'last_event_id?': 'string | null',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdLogs: t.procedure
    .input(
      type({
        execution_id: 'string',
        'run_id?': type('string.uuid | null').describe('Filter logs by workflow run ID'),
        'activity_id?': type(type('string').and(/^\d+$/))
          .or('null')
          .describe('Filter logs by activity ID'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Only return logs at or after this timestamp'),
        'before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Only return logs before this timestamp'),
        'order?': type("'asc' | 'desc'").describe(
          "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
        ),
        'cursor?': type('string | null').describe(
          "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
        ),
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of logs to return',
        ),
      }),
    )
    .output(ExecutionLogSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdLogsStream: t.procedure
    .input(
      type({
        execution_id: 'string',
        'run_id?': type('string.uuid | null').describe('Filter logs by workflow run ID'),
        'activity_id?': type(type('string').and(/^\d+$/))
          .or('null')
          .describe('Filter logs by activity ID'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
          ),
        'last_event_id?': type('string | null').describe(
          "Resume from this cursor (a prior response's SSE id)",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsWorkflowNameMetrics: t.procedure
    .input(
      type({
        workflow_name: 'string',
        'start_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Filter workflows started after this time (ISO 8601)'),
        'end_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Filter workflows started before this time (ISO 8601)'),
      }),
    )
    .output(WorkflowMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRuns: t.procedure
    .input(
      type({
        'workflow_identifier?': type('string | null').describe('Filter by workflow name or id'),
        'root_execution_id?': type('string | null').describe(
          'Filter by root execution id; returns the whole execution tree (the root and all its descendant sub-workflows).',
        ),
        'search?': type('string | null').describe('Search by workflow name, display name, or ID'),
        'status?': type(
          type(WorkflowExecutionStatusSchema).or(type(WorkflowExecutionStatusSchema).array()),
        )
          .or('null')
          .describe('Filter by workflow status'),
        'deployment_name?': type('string | null').describe('Filter by deployment name'),
        'sort_by?': type("'start_time' | 'end_time' | null").describe('Field to sort by'),
        'order?': type("'asc' | 'desc'").describe('Sort direction'),
        'start_time_after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Include runs with start_time >= value'),
        'start_time_before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Include runs with start_time &lt;= value'),
        'end_time_after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Include runs with end_time >= value. Running executions (no end_time) are excluded; use the status filter to include them.',
          ),
        'end_time_before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Include runs with end_time &lt;= value. Running executions (no end_time) are excluded; use the status filter to include them.',
          ),
        'user_id?': type('string | null').describe(
          "Filter by user id. Use 'current' to filter by the authenticated user",
        ),
        'workflow_tags?': type(type('string[]').and(type('unknown[] <= 20')))
          .or('null')
          .describe('Filter to runs of workflows tagged with all listed tags (AND).'),
        'exclude_workflow_tags?': type(type('string[]').and(type('unknown[] <= 20')))
          .or('null')
          .describe('Exclude runs of workflows tagged with any of the listed tags.'),
        'include_internal?': type('boolean').describe(
          'Include runs of internal/technical workflows (e.g. parallel-execution)',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Number of items per page',
        ),
        'next_page_token?': type('string | null').describe('Token for the next page of results'),
        'search_key?': type(
          type(type(type('string').and(/^(?:[^:]+==:.+|[^:]+==|[^:]+:.+|[^:]+)$/)).array()).and(
            type('unknown[] <= 3'),
          ),
        )
          .or('null')
          .describe(
            "Filter executions by search key as repeated entries (max 3, AND'd together). 'key:value' matches a similar value, 'key==:value' matches the exact value, a bare 'key' matches executions that have the key set at all, and 'key==' matches executions whose value for the key is null.",
          ),
      }),
    )
    .output(WorkflowExecutionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRunsRunId: t.procedure
    .input(type({ run_id: 'string.uuid' }))
    .output(WorkflowExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRunsRunIdHistory: t.procedure
    .input(type({ run_id: 'string.uuid', 'decode_payloads?': 'boolean' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsSchedules: t.procedure
    .input(
      type({
        'workflow_name?': type('string | null').describe('Filter by exact workflow name'),
        'user_id?': type('string | null').describe(
          "Filter by user ID. Pass 'current' to resolve to the authenticated user's ID.",
        ),
        'status?': type("'active' | 'paused' | null").describe(
          "Filter by schedule status: 'active' or 'paused'",
        ),
        'search?': type('string | null').describe(
          'Fuzzy search query for workflow name, display name, description, or ID',
        ),
        'page_size?': type('number.integer >= 1 & number.integer <= 1000 | null').describe(
          'Number of items per page. Omitting this parameter fetches all results at once (deprecated — pass page_size to use pagination).',
        ),
        'next_page_token?': type('string | null').describe('Token for the next page of results'),
      }),
    )
    .output(WorkflowScheduleListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedules: t.procedure
    .input(WorkflowScheduleRequestSchema)
    .output(WorkflowScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsSchedulesScheduleId: t.procedure
    .input(type({ schedule_id: 'string' }))
    .output(ScheduleDefinitionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkflowsSchedulesScheduleId: t.procedure
    .input(type({ schedule_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkflowsSchedulesScheduleId: t.procedure
    .input(
      type({
        schedule_id: 'string',
        schedule: PartialScheduleDefinitionSchema.describe(
          'Partial schedule definition to update. Unset fields preserve existing values.',
        ),
      }),
    )
    .output(WorkflowScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedulesScheduleIdPause: t.procedure
    .input(
      type({ schedule_id: 'string', body: type(WorkflowSchedulePauseRequestSchema).or('null') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedulesScheduleIdResume: t.procedure
    .input(
      type({ schedule_id: 'string', body: type(WorkflowSchedulePauseRequestSchema).or('null') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedulesScheduleIdTrigger: t.procedure
    .input(
      type({ schedule_id: 'string', body: type(WorkflowScheduleTriggerRequestSchema).or('null') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsEventsStream: t.procedure
    .input(
      type({
        'scope?': "'activity' | 'workflow' | '*'",
        'activity_name?': 'string',
        'activity_id?': 'string',
        'workflow_name?': 'string',
        'workflow_exec_id?': 'string',
        'root_workflow_exec_id?': 'string',
        'parent_workflow_exec_id?': 'string',
        'stream?': 'string',
        'start_seq?': 'number.integer',
        'metadata_filters?': 'unknown | null',
        'workflow_event_types?': type(type(WorkflowEventTypeSchema).array()).or('null'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsEventsList: t.procedure
    .input(
      type({
        'root_workflow_exec_id?': type('string | null').describe(
          'Execution ID of the root workflow that initiated this execution chain.',
        ),
        'workflow_exec_id?': type('string | null').describe(
          'Execution ID of the workflow that emitted this event.',
        ),
        'workflow_run_id?': type('string | null').describe(
          'Run ID of the workflow that emitted this event.',
        ),
        'limit?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Maximum number of events to return.',
        ),
        'cursor?': type('string | null').describe('Cursor for pagination.'),
      }),
    )
    .output(ListWorkflowEventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsDeploymentIdUnharden: t.procedure
    .input(
      type({
        deployment_id: 'string.uuid',
        'workspace_id?': type('string.uuid | null').describe(
          "Workspace ID to scope the request to. Defaults to the caller's context.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeployments: t.procedure
    .input(
      type({
        'active_only?': 'boolean',
        'is_hardened?': type('boolean | null').describe('Filter deployments by hardened status'),
        'workflow_name?': 'string | null',
        'created_by?': type('string | null').describe("Filter deployments by creator's user id"),
        'owner?': type('string | null').describe("Filter deployments by owner's user id"),
        'location_types?': type(type(LocationTypeSchema).array())
          .or('null')
          .describe(
            'Filter deployments with at least one worker on any of these location types (OR)',
          ),
        'search?': type('string | null').describe('Filter deployments by name or ID prefix'),
        'order_by?': type("'updated_at' | 'created_at' | null").describe(
          'Field to sort by. When omitted, active and managed deployments are grouped first, then sorted by created_at. When set, results are sorted purely by the specified field with no grouping.',
        ),
        'order?': type("'asc' | 'desc'").describe(
          'Sort direction. Applied to order_by when set, or within each activity group when omitted.',
        ),
        'limit?': type('number.integer >= 1').describe('Maximum number of deployments to return'),
        'cursor?': type('string | null').describe('Cursor from a previous response for pagination'),
        'workspace_id?': type('string.uuid | null').describe(
          "Workspace ID to scope the request to. Defaults to the caller's context.",
        ),
        'repository_url?': type('string | null').describe(
          'Filter managed deployments by source repository URL (exact match)',
        ),
        'dockerfile_path?': type('string | null').describe(
          'Filter managed deployments by Dockerfile path (exact match)',
        ),
      }),
    )
    .output(DeploymentListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeployments: t.procedure
    .input(CreateDeploymentRequestSchema)
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsName: t.procedure
    .input(
      type({
        name: 'string',
        'workflow_name?': type('string | null').describe('Scope serving status to this workflow'),
      }),
    )
    .output(DeploymentDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkflowsDeploymentsName: t.procedure
    .input(type({ name: 'string' }))
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkflowsDeploymentsName: t.procedure
    .input(
      type({
        name: 'string',
        'spec?': type(WorkflowsWorkerSpecUpdateSchema).or('null'),
        'resources?': type(DeploymentResourceConfigUpdateSchema).or('null'),
      }),
    )
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsNameStop: t.procedure
    .input(type({ name: 'string' }))
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsNameStart: t.procedure
    .input(type({ name: 'string' }))
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsNameRestart: t.procedure
    .input(type({ name: 'string' }))
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameWorkers: t.procedure
    .input(
      type({
        name: 'string',
        'worker_status?': type("'active' | 'inactive' | null").describe(
          'Filter by worker activity. active=only active, inactive=only inactive, None=no filter',
        ),
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of workers to return',
        ),
        'cursor?': type('string | null').describe(
          "Cursor from a previous response's `next_cursor`. Resend `worker_status` unchanged alongside it.",
        ),
      }),
    )
    .output(DeploymentWorkerListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameArchive: t.procedure
    .input(type({ name: 'string' }))
    .output(DeploymentArchiveResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsArchives: t.procedure
    .input(CreateDeploymentArchiveRequestSchema)
    .output(DeploymentArchiveUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameLogs: t.procedure
    .input(
      type({
        name: 'string',
        'log_type?': DeploymentLogTypeSchema.describe(
          "Which stream to read. 'runtime' is the workers' own logs; 'build' reads the image build output and requires a managed deployment.",
        ),
        'worker_name?': type('string | null').describe('Filter logs by worker name'),
        'workflow_name?': type('string | null').describe('Filter logs by workflow name'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Only return logs at or after this timestamp'),
        'before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Only return logs before this timestamp'),
        'order?': type("'asc' | 'desc'").describe(
          "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
        ),
        'cursor?': type('string | null').describe(
          "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
        ),
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of logs to return',
        ),
      }),
    )
    .output(DeploymentLogSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameLogsStream: t.procedure
    .input(
      type({
        name: 'string',
        'worker_name?': type('string | null').describe('Filter logs by worker name'),
        'workflow_name?': type('string | null').describe('Filter logs by workflow name'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
          ),
        'last_event_id?': type('string | null').describe(
          "Resume from this cursor (a prior response's SSE id)",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Workflows: t.procedure
    .input(
      type({
        'status?': type(
          type(WorkflowExecutionStatusSchema).or(type(WorkflowExecutionStatusSchema).array()),
        )
          .or('null')
          .describe('Filter by workflow status'),
        'include_shared?': type('boolean').describe('Whether to include shared workflows'),
        'available_in_chat_assistant?': type('boolean | null').describe(
          'Whether to only return workflows available in chat assistant',
        ),
        'deployment_name?': type('string[] | null').describe('Filter by deployment name(s)'),
        'deployment_status?': type("'active' | 'inactive' | null").describe(
          'Filter by deployment activity. active=only active, inactive=only inactive, None=no filter',
        ),
        'archived?': type('boolean | null').describe(
          'Filter by archived state. False=exclude archived, True=only archived, None=include all',
        ),
        'tags?': type('string[] | null').describe(
          'Filter to workflows tagged with all listed tags (AND).',
        ),
        'exclude_tags?': type('string[] | null').describe(
          'Exclude workflows tagged with any of the listed tags.',
        ),
        'sort_by?': type("'display_name' | null").describe('Field to sort by'),
        'order?': type("'asc' | 'desc'").describe('Sort direction'),
        'cursor?': type('string | null').describe('The cursor for pagination'),
        'limit?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum number of workflows to return',
        ),
        'active_only?': type('boolean').describe('Deprecated: use deployment_status instead'),
        'search?': type('string | null').describe(
          'Fuzzy search query for workflow name, display name, description, or ID',
        ),
      }),
    )
    .output(WorkflowListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRegistrations: t.procedure
    .input(
      type({
        'workflow_id?': type('string.uuid | null').describe('The workflow ID to filter by'),
        'task_queue?': type('string | null').describe('The task queue to filter by'),
        'active_only?': type('boolean').describe(
          'Whether to only return active workflows versions',
        ),
        'include_shared?': type('boolean').describe('Whether to include shared workflow versions'),
        'workflow_name?': type('string | null').describe('Exact workflow name to filter by'),
        'workflow_search?': type('string | null').describe('The workflow name to filter by'),
        'archived?': type('boolean | null').describe(
          'Filter by archived state. False=exclude archived, True=only archived, None=include all',
        ),
        'with_workflow?': type('boolean').describe('Whether to include the workflow definition'),
        'available_in_chat_assistant?': type('boolean | null').describe(
          'Whether to only return workflows available in chat assistant',
        ),
        'exclude_tags?': type('string[] | null').describe(
          'Exclude registrations of workflows tagged with any of the listed tags.',
        ),
        'limit?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum number of workflows versions to return',
        ),
        'cursor?': type('string | null').describe('The cursor for pagination'),
      }),
    )
    .output(WorkflowRegistrationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsWorkflowIdentifierExecute: t.procedure
    .input(
      type({
        workflow_identifier: 'string',
        'execution_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
          ),
        'input?': type(type('unknown').or(type({})))
          .or('null')
          .describe(
            "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
          ),
        'wait_for_result?': type('boolean').describe(
          'If true, wait for the workflow to complete and return the result directly.',
        ),
        'timeout_seconds?': type('number | null').describe(
          'Maximum time to wait for completion when wait_for_result is true.',
        ),
        'custom_tracing_attributes?': type(type({ '[string]': 'string' })).or('null'),
        'force_new_trace?': type('boolean').describe(
          "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
        ),
        'traceparent?': type('string | null').describe(
          "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
        ),
        'extensions?': type('unknown | null').describe(
          'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
        ),
        'call_context?': type(
          type({
            '[string]': type(
              type('boolean').or(
                'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
              ),
            ).or(type('string').and(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
          }).narrow((data) =>
            Object.keys(data).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
          ),
        )
          .or('null')
          .describe(
            'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
          ),
        'task_queue?': type('string | null').describe('Deprecated. Use deployment_name instead.'),
        'deployment_name?': type('string | null').describe(
          'Name of the deployment to route this execution to',
        ),
      }),
    )
    .output(type(WorkflowExecutionResponseSchema).or(WorkflowExecutionSyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsRegistrationsWorkflowRegistrationIdExecute: t.procedure
    .input(
      type({
        workflow_registration_id: 'string.uuid',
        'execution_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
          ),
        'input?': type(type('unknown').or(type({})))
          .or('null')
          .describe(
            "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
          ),
        'wait_for_result?': type('boolean').describe(
          'If true, wait for the workflow to complete and return the result directly.',
        ),
        'timeout_seconds?': type('number | null').describe(
          'Maximum time to wait for completion when wait_for_result is true.',
        ),
        'custom_tracing_attributes?': type(type({ '[string]': 'string' })).or('null'),
        'force_new_trace?': type('boolean').describe(
          "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
        ),
        'traceparent?': type('string | null').describe(
          "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
        ),
        'extensions?': type('unknown | null').describe(
          'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
        ),
        'call_context?': type(
          type({
            '[string]': type(
              type('boolean').or(
                'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
              ),
            ).or(type('string').and(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
          }).narrow((data) =>
            Object.keys(data).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
          ),
        )
          .or('null')
          .describe(
            'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
          ),
        'task_queue?': type('string | null').describe('Deprecated. Use deployment_name instead.'),
        'deployment_name?': type('string | null').describe(
          'Name of the deployment to route this execution to',
        ),
      }),
    )
    .output(type(WorkflowExecutionResponseSchema).or(WorkflowExecutionSyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsWorkflowIdentifier: t.procedure
    .input(type({ workflow_identifier: 'string' }))
    .output(WorkflowGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowIdentifier: t.procedure
    .input(
      type({
        workflow_identifier: 'string',
        'display_name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        )
          .or('null')
          .describe('New display name value'),
        'description?': type('string | null').describe('New description value'),
        'available_in_chat_assistant?': type('boolean | null').describe(
          'Whether to make the workflow available in the chat assistant',
        ),
        'tags?': type('string[] | null').describe('New tags. Replaces the existing tag list.'),
      }),
    )
    .output(WorkflowUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRegistrationsWorkflowRegistrationId: t.procedure
    .input(
      type({
        workflow_registration_id: 'string.uuid',
        'with_workflow?': type('boolean').describe('Whether to include the workflow definition'),
        'include_shared?': type('boolean').describe('Whether to include shared workflow versions'),
      }),
    )
    .output(WorkflowRegistrationGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsArchive: t.procedure
    .input(WorkflowBulkArchiveRequestSchema)
    .output(WorkflowBulkArchiveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsUnarchive: t.procedure
    .input(WorkflowBulkUnarchiveRequestSchema)
    .output(WorkflowBulkUnarchiveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsWorkflowIdentifierTags: t.procedure
    .input(
      type({
        workflow_identifier: 'string',
        tags: type('string[]').describe('Tags to add to the workflow. Existing tags are kept.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowIdentifierArchive: t.procedure
    .input(type({ workflow_identifier: 'string' }))
    .output(WorkflowArchiveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowIdentifierUnarchive: t.procedure
    .input(type({ workflow_identifier: 'string' }))
    .output(WorkflowUnarchiveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RagIngestionPipelineConfigurations: t.procedure
    .output(type(IngestionPipelineConfigurationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RagIngestionPipelineConfigurations: t.procedure
    .input(CreateIngestionPipelineConfigurationRequestSchema)
    .output(IngestionPipelineConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RagIngestionPipelineConfigurationsIdRunInfo: t.procedure
    .input(
      type({
        id: 'string.uuid',
        execution_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        chunks_count: 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(IngestionPipelineConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexes: t.procedure
    .input(
      type({
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of indexes to return',
        ),
        'page_token?': type('string | null').describe(
          'Cursor returned as next_page_token by the previous page',
        ),
        'name?': type('string | null').describe(
          'Case-insensitive substring to match against index names',
        ),
        'status?': type(ManagedIndexStatusSchema).or('null').describe('Status to match'),
        'creator_id?': type('string | null').describe('Creator ID to match'),
      }),
    )
    .output(ListManagedIndexesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexes: t.procedure
    .input(CreateManagedIndexRequestSchema)
    .output(ManagedIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexesIndexName: t.procedure
    .input(type({ index_name: 'string' }))
    .output(ManagedIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ContextSearchIndexesIndexName: t.procedure
    .input(type({ index_name: 'string', schema: ManagedIndexFieldsSchema }))
    .output(ManagedIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ContextSearchIndexesIndexName: t.procedure
    .input(type({ index_name: 'string' }))
    .output(DeleteManagedIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameDocuments: t.procedure
    .input(
      type({
        index_name: 'string',
        documents: type('unknown[]').and(type('1 <= unknown[] <= 100')),
      }),
    )
    .output(IngestDocumentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ContextSearchIndexesIndexNameDocuments: t.procedure
    .input(
      type({
        index_name: 'string',
        document_ids: type('string[]').and(type('1 <= unknown[] <= 100')),
      }),
    )
    .output(DeleteDocumentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameSearch: t.procedure
    .input(
      type({
        index_name: 'string',
        retriever: type(
          type(type(KeywordRetrieverSchema).and({ type: "'keyword'" })).or(
            type(NearestNeighbourRetrieverSchema).and({ type: "'nearest_neighbour'" }),
          ),
        ).or(type(RRFRetrieverSchema).and({ type: "'rrf'" })),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameNavigate: t.procedure
    .input(
      type({
        index_name: 'string',
        source_id: 'string',
        start_offset: 'number.integer',
        end_offset: 'number.integer',
        direction: NavigationDirectionSchema,
        'top_k?': 'number.integer >= 1',
        'content_type?': 'string',
      }),
    )
    .output(NavigationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameRead: t.procedure
    .input(
      type({
        index_name: 'string',
        source_id: 'string',
        'start_offset?': 'number.integer | null',
        'end_offset?': 'number.integer | null',
        'top_k?': 'number.integer >= 1',
        'content_type?': 'string',
      }),
    )
    .output(NavigationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameGrep: t.procedure
    .input(
      type({
        index_name: 'string',
        source_id: 'string',
        pattern: 'string',
        'mode?': GrepModeSchema,
        'top_k?': 'number.integer >= 1',
        'content_type?': 'string',
      }),
    )
    .output(NavigationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexesIndexNameChunksChunkId: t.procedure
    .input(type({ index_name: 'string', chunk_id: 'string' }))
    .output(NavigationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexesIndexNameSummaryFieldLanguage: t.procedure
    .input(
      type({
        language: "'en' | 'fr' | 'es' | 'de' | 'it' | 'pt_br' | 'pl' | 'ar' | 'nl'",
        index_name: 'string',
      }),
    )
    .output(GetSummaryResponseSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ContextSearchIndexesIndexNameSummaryFieldLanguage: t.procedure
    .input(
      type({
        language: "'en' | 'fr' | 'es' | 'de' | 'it' | 'pt_br' | 'pl' | 'ar' | 'nl'",
        index_name: 'string',
        content: 'string',
        status: "'handwritten' | 'generated_confirmed'",
        translated: 'boolean',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameSummaryFieldLanguage: t.procedure
    .input(
      type({
        language: "'en' | 'fr' | 'es' | 'de' | 'it' | 'pt_br' | 'pl' | 'ar' | 'nl'",
        index_name: 'string',
        'force?': type('boolean').describe(
          'Regenerate the summary even if one already exists for this language',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Triggers: t.procedure
    .input(
      type({
        'handler?': type(TriggerHandlerSchema).or('null').describe('Filter by handler type'),
        'primitive_id?': type('string | null').describe(
          'Filter by primitive ID (workflow, agent, or app)',
        ),
        'event_source_id?': type('string.uuid | null').describe(
          'Filter by event source ID (webhook id)',
        ),
      }),
    )
    .output(type(TriggerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Triggers: t.procedure
    .input(CreateTriggerSchema)
    .output(TriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TriggersTriggerId: t.procedure
    .input(type({ trigger_id: 'string.uuid' }))
    .output(TriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TriggersTriggerId: t.procedure.input(type({ trigger_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TriggersTriggerIdEvents: t.procedure
    .input(
      type({
        trigger_id: 'string.uuid',
        'limit?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Maximum number of events to return',
        ),
      }),
    )
    .output(TriggerEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Webhooks: t.procedure.output(type(WebhookSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Webhooks: t.procedure
    .input(CreateWebhookSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebhooksWebhookId: t.procedure
    .input(type({ webhook_id: 'string.uuid' }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WebhooksWebhookId: t.procedure.input(type({ webhook_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1WebhooksWebhookIdSigningSecret: t.procedure
    .input(type({ webhook_id: 'string.uuid' }))
    .output(WebhookSigningSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersMe: t.procedure.output(UserIdentitySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsersMeOrganizations: t.procedure
    .input(
      type({
        'offset?': type('number.integer >= 0').describe(
          'Number of organizations to skip before returning results.',
        ),
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of organizations to return.',
        ),
      }),
    )
    .output(ListOrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersMeWorkspaces: t.procedure
    .input(
      type({
        'organization_id?': type('string.uuid | null').describe(
          'Return only workspaces belonging to this organization.',
        ),
        'offset?': type('number.integer >= 0').describe(
          'Number of workspaces to skip before returning results.',
        ),
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of workspaces to return.',
        ),
      }),
    )
    .output(ListWorkspacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Whoami: t.procedure.output(WhoamiResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1BillingBudget: t.procedure.output(GetBudgetResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1BillingSubscription: t.procedure.output(GetSubscriptionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AdminUsageQuery: t.procedure
    .input(UsageQueryINSchema)
    .output(UsageQueryOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimits: t.procedure
    .input(
      type({
        'scope?': type(LimitScopeSchema)
          .or('null')
          .describe(
            'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
          ),
        'subject_id?': type('string | null').describe('Needs a scope.'),
        'page?': type('number.integer >= 1').describe('The page to return.'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'The most results on a page.',
        ),
      }),
    )
    .output(AdminLimitsOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminSpendingLimits: t.procedure
    .input(AdminLimitInSchema)
    .output(AdminLimitOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsApplied: t.procedure
    .input(
      type({
        user_id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The user.'),
      }),
    )
    .output(AppliedLimitsOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsLimitId: t.procedure
    .input(type({ limit_id: 'string' }))
    .output(AdminLimitOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminSpendingLimitsLimitId: t.procedure
    .input(type({ limit_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminSpendingLimitsLimitId: t.procedure
    .input(
      type({
        limit_id: 'string',
        'amount?': type('number.integer | null').describe(
          "The new limit, a whole amount in the limit's currency. Left out: unchanged. An exemption has no amount to change: delete it, then create a limit.",
        ),
        'email_admins?': type('boolean | null').describe('Left out: unchanged.'),
        'email_user?': type('boolean | null').describe('Left out: unchanged.'),
      }),
    )
    .output(AdminLimitOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsLimitIdApiKeys: t.procedure
    .input(
      type({
        limit_id: 'string',
        'api_key_id?': type(type('string[]').and(type('unknown[] <= 100')))
          .or('null')
          .describe('Only these API keys.'),
        'page?': type('number.integer >= 1').describe('The page to return.'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'The most results on a page.',
        ),
      }),
    )
    .output(AdminApiKeysUsageOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsLimitIdUsers: t.procedure
    .input(
      type({
        limit_id: 'string',
        'user_id?': type(type('string[]').and(type('unknown[] <= 100')))
          .or('null')
          .describe('Only these users.'),
        'page?': type('number.integer >= 1').describe('The page to return.'),
        'page_size?': type('number.integer >= 1 & number.integer <= 100').describe(
          'The most results on a page.',
        ),
      }),
    )
    .output(AdminUsersUsageOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsers: t.procedure
    .input(
      type({
        'page?': type('number.integer > 0 & number.integer <= 1000000').describe(
          'Page number to return.',
        ),
        'page_size?': type('number.integer > 0 & number.integer <= 100').describe(
          'Maximum number of results per page.',
        ),
        'email?': type('string | null').describe('Email address to filter users and invitations.'),
        'include_inactive?': type('boolean').describe(
          'Also return deactivated and blocked members.',
        ),
      }),
    )
    .output(OrganizationAdminUsersOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsers: t.procedure
    .input(type(OrganizationMemberCreateSchema).array())
    .output(OrganizationUsersCreateOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsersInvite: t.procedure
    .output(type(OrganizationUserInviteOUTSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsersInvite: t.procedure
    .input(OrganizationInviteINSchema)
    .output(OrganizationInvitesCreateOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUsersInviteInviteUuid: t.procedure
    .input(type({ invite_uuid: type('string.uuid').describe('Organization invitation ID.') }))
    .output(DeleteOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsersUserId: t.procedure
    .input(type({ user_id: type('string.uuid').describe('User ID.') }))
    .output(AdminUserOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUsersUserId: t.procedure
    .input(type({ user_id: type('string.uuid').describe('User ID.') }))
    .output(DeleteOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUsersUserId: t.procedure
    .input(
      type({
        user_id: type('string.uuid').describe('User ID.'),
        'role_names?': type(
          type(type("'member' | 'billing_manager' | 'organization_admin'").array()).and(
            type('unknown[] >= 1'),
          ),
        )
          .or('null')
          .describe("Simplified role names to assign. Mutually exclusive with 'roles'."),
        'roles?': type(
          type(type(type(UserRoleSchema).array()).and(type('unknown[] >= 1'))).or(
            type(type(StaticOrganizationRolesSchema).array()).and(type('unknown[] >= 1')),
          ),
        )
          .or('null')
          .describe("Role values to assign. Mutually exclusive with 'role_names'."),
        'role_name?': type("'member' | 'billing_manager' | 'organization_admin' | null").describe(
          "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
        ),
        'role?': type(type(UserRoleSchema).or(StaticOrganizationRolesSchema))
          .or('null')
          .describe(
            "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
          ),
        'subscription_types?': type(type("'CHAT' | 'MISTRAL_CODE'").array())
          .or('null')
          .describe('Product seats to assign to the member.'),
      }),
    )
    .output(AdminOrganizationMemberOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsersUserIdDeactivate: t.procedure
    .input(type({ user_id: type('string.uuid').describe('User ID.') }))
    .output(DeactivateUserOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsersUserIdReactivate: t.procedure
    .input(type({ user_id: type('string.uuid').describe('User ID.') }))
    .output(ReactivateUserOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsersUserIdWorkspaces: t.procedure
    .input(
      type({
        user_id: type('string.uuid').describe('User ID.'),
        'page?': type('number.integer > 0 & number.integer <= 1000000').describe(
          'Page number to return.',
        ),
        'page_size?': type('number.integer > 0 & number.integer <= 100').describe(
          'Maximum number of results per page.',
        ),
      }),
    )
    .output(AdminUserWorkspacesOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminRoles: t.procedure.output(RolesOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AdminWorkspaces: t.procedure
    .input(
      type({
        'page?': type('number.integer > 0 & number.integer <= 1000000').describe(
          'Page number to return.',
        ),
        'page_size?': type('number.integer > 0 & number.integer <= 100').describe(
          'Maximum number of results per page.',
        ),
        'is_archived?': type('boolean').describe('Whether to include archived Workspaces.'),
        'search?': type('string | null').describe('Search term to filter Workspaces by name.'),
      }),
    )
    .output(WorkspacesOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminWorkspaces: t.procedure
    .input(AdminWorkspaceInSchema)
    .output(WorkspaceEnrichedOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminWorkspacesWorkspaceUuid: t.procedure
    .input(type({ workspace_uuid: type('string.uuid').describe('Workspace ID.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminWorkspacesWorkspaceUuid: t.procedure
    .input(
      type({
        workspace_uuid: type('string.uuid').describe('Workspace ID.'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Updated Workspace name.'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Updated Workspace description.'),
        'icon?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
          ),
        )
          .or('null')
          .describe('Updated Workspace icon.'),
      }),
    )
    .output(WorkspaceOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminWorkspacesWorkspaceUuidUsers: t.procedure
    .input(
      type({
        workspace_uuid: type('string.uuid').describe('Workspace ID.'),
        'page?': type('number.integer > 0 & number.integer <= 1000000').describe(
          'Page number to return.',
        ),
        'page_size?': type('number.integer > 0 & number.integer <= 100').describe(
          'Maximum number of results per page.',
        ),
        'include_inactive?': type('boolean').describe(
          'Whether to include deactivated and blocked members.',
        ),
      }),
    )
    .output(AdminWorkspaceUsersOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminWorkspacesWorkspaceUuidUsers: t.procedure
    .input(
      type({
        workspace_uuid: type('string.uuid').describe('Workspace ID.'),
        'members?': type(type(AdminWorkspaceMemberUpsertSingleINSchema).array())
          .or('null')
          .describe(
            "Workspace members to add or update. 'roles' or 'role_names' replace the member's roles; 'add_*' and 'remove_*' change them without touching the others.",
          ),
      }),
    )
    .output(AddOrUpdateUsersToWorkspaceOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminWorkspacesWorkspaceUuidAddUsers: t.procedure
    .input(
      type({
        workspace_uuid: type('string.uuid').describe('Workspace ID.'),
        'members?': type(type(AdminWorkspaceMemberSingleINSchema).array())
          .or('null')
          .describe('Workspace members to add or update.'),
      }),
    )
    .output(AddUsersToWorkspaceOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminWorkspacesWorkspaceUuidRemoveUsers: t.procedure
    .input(
      type({
        workspace_uuid: type('string.uuid').describe('Workspace ID.'),
        members: type(BaseWorkspaceMemberINSchema).array().describe('Workspace members to remove.'),
      }),
    )
    .output(RemoveWorkspaceMembersOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminRateLimit: t.procedure.output(RateLimitsOUTSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AdminSpendLimit: t.procedure.output(LimitsOUTSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AdminSpendLimit: t.procedure
    .input(NewUsageLimitINSchema)
    .output(LimitsOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsage: t.procedure
    .input(
      type({
        'month?': type('string | null').describe('Month to return usage for.'),
        'year?': type('string | null').describe('Year to return usage for.'),
        'workspace_id?': type('string.uuid | null').describe('Workspace ID to filter results.'),
        'api_zone?': type(ApiZoneSchema)
          .or('null')
          .describe('Regional inference zone to filter results.'),
      }),
    )
    .output(UsageOUTJSONSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAuditLogs: t.procedure
    .input(
      type({
        'actor_type?': type(type(ActorTypeSchema).array())
          .or('null')
          .describe('Actor types to include in the audit log results.'),
        'event_type?': type(type(AuditLogEventTypeSchema).array())
          .or('null')
          .describe('Event types to include in the audit log results.'),
        'target_type?': type(type(TargetTypeSchema).array())
          .or('null')
          .describe('Target resource types to include in the audit log results.'),
        'actor_user_uuid?': type('string | null').describe(
          'Filter logs by the UUID of the user who performed the action.',
        ),
        'sort?': type("'ascending' | 'descending'").describe('Sort order for audit log entries.'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Return audit log entries after this time.'),
        'before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Return audit log entries before this time.'),
        'limit?': type('number.integer').describe('Maximum number of results to return.'),
      }),
    )
    .output(type(AuditLogOutSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroups: t.procedure
    .input(
      type({
        'page?': type('number.integer > 0 & number.integer <= 1000000').describe(
          'Page number to return.',
        ),
        'page_size?': type('number.integer > 0 & number.integer <= 100').describe(
          'Maximum number of results per page.',
        ),
        'search?': type('string | null').describe(
          'Search term used to filter user groups by name.',
        ),
        'workspace_uuid?': type('string.uuid | null').describe(
          'Filter groups to those assigned to this Workspace. Assignments to archived Workspaces never match.',
        ),
        'role?': type(
          "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin' | null",
        ).describe(
          'Filter groups to those holding this role on a Workspace. When combined with workspace_uuid, the role must be held on that Workspace. Assignments to archived Workspaces never match.',
        ),
      }),
    )
    .output(AdminUserGroupsOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUserGroups: t.procedure
    .input(AdminUserGroupInSchema)
    .output(AdminUserGroupOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUserGroupsProvisionWorkspace: t.procedure
    .input(AdminProvisionGroupToWorkspaceInSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroupsGroupUuid: t.procedure
    .input(type({ group_uuid: type('string.uuid').describe('User group ID.') }))
    .output(AdminUserGroupOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUserGroupsGroupUuid: t.procedure
    .input(type({ group_uuid: type('string.uuid').describe('User group ID.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUserGroupsGroupUuid: t.procedure
    .input(
      type({
        group_uuid: 'string.uuid',
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Updated name of the user group.'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'Updated description of the user group. Pass an empty string to clear it; omit the field or pass null to leave it unchanged.',
          ),
      }),
    )
    .output(AdminUserGroupOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroupsGroupUuidMembers: t.procedure
    .input(
      type({
        group_uuid: type('string.uuid').describe('User group ID.'),
        'page?': type('number.integer > 0 & number.integer <= 1000000').describe(
          'Page number to return.',
        ),
        'page_size?': type('number.integer > 0 & number.integer <= 100').describe(
          'Maximum number of results per page.',
        ),
      }),
    )
    .output(AdminUserGroupMembersOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUserGroupsGroupUuidMembers: t.procedure
    .input(
      type({
        group_uuid: 'string.uuid',
        user_uuids: type('string.uuid[]').describe('User IDs to add to the group.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUserGroupsGroupUuidMembers: t.procedure
    .input(
      type({
        group_uuid: 'string.uuid',
        user_uuids: type('string.uuid[]').describe('User IDs to add to the group.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroupsGroupUuidWorkspaces: t.procedure
    .input(
      type({
        group_uuid: type('string.uuid').describe('User group ID.'),
        'page?': type('number.integer > 0').describe('Page number to return.'),
        'page_size?': type('number.integer > 0 & number.integer <= 100').describe(
          'Maximum number of results per page.',
        ),
      }),
    )
    .output(GroupWorkspaceAssignmentsOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUserGroupsGroupUuidWorkspaces: t.procedure
    .input(
      type({
        group_uuid: type('string.uuid').describe('User group ID.'),
        'role_names?': type(
          type(
            type(
              "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
            ).array(),
          ).and(type('unknown[] >= 1')),
        )
          .or('null')
          .describe("Simplified role names to assign. Mutually exclusive with 'roles'."),
        'roles?': type(
          type(type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema)).array()).and(
            type('unknown[] >= 1'),
          ),
        )
          .or('null')
          .describe("Role values to assign. Mutually exclusive with 'role_names'."),
        'role?': type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema))
          .or('null')
          .describe("Deprecated single role value. Use 'role_names' instead."),
        workspace_uuid: 'string.uuid',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid: t.procedure
    .input(
      type({
        group_uuid: type('string.uuid').describe('User group ID.'),
        workspace_uuid: type('string.uuid').describe('Workspace ID.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid: t.procedure
    .input(
      type({
        group_uuid: type('string.uuid').describe('User group ID.'),
        workspace_uuid: type('string.uuid').describe('Workspace ID.'),
        'add_roles?': type(
          type(type(StaticWorkspaceRolesSchema).array()).and(type('unknown[] >= 1')),
        )
          .or('null')
          .describe(
            "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
          ),
        'add_role_names?': type(
          type(
            type(
              "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
            ).array(),
          ).and(type('unknown[] >= 1')),
        )
          .or('null')
          .describe(
            "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
          ),
        'remove_roles?': type(
          type(type(StaticWorkspaceRolesSchema).array()).and(type('unknown[] >= 1')),
        )
          .or('null')
          .describe(
            "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
          ),
        'remove_role_names?': type(
          type(
            type(
              "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
            ).array(),
          ).and(type('unknown[] >= 1')),
        )
          .or('null')
          .describe(
            "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
          ),
        'role_names?': type(
          type(
            type(
              "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
            ).array(),
          ).and(type('unknown[] >= 1')),
        )
          .or('null')
          .describe("Simplified role names to assign. Mutually exclusive with 'roles'."),
        'roles?': type(
          type(type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema)).array()).and(
            type('unknown[] >= 1'),
          ),
        )
          .or('null')
          .describe("Role values to assign. Mutually exclusive with 'role_names'."),
        'role?': type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema))
          .or('null')
          .describe("Deprecated single role value. Use 'role_names' instead."),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUserGroupsGroupUuidOrganizationRole: t.procedure
    .input(
      type({
        group_uuid: type('string.uuid').describe('User group ID.'),
        organization_role: type(
          type("'member' | 'billing_manager' | 'organization_admin'").or(UserRoleSchema),
        )
          .or(StaticOrganizationRolesSchema)
          .describe(
            'Organization role to assign to the group: a role name (`member`, `billing_manager`, `organization_admin`) or a role UUID.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminApiKeys: t.procedure
    .input(
      type({
        'limit?': type('number.integer').describe('Maximum number of results to return.'),
        'offset?': type('number.integer').describe(
          'Number of results to skip before returning results.',
        ),
        'name?': type('string | null').describe(
          'Filter API keys by name substring or the last 4 characters of the key. Matching is case-insensitive and accent-insensitive.',
        ),
      }),
    )
    .output(APIKeysExtendedOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminApiKeys: t.procedure
    .input(AdminCreateAPIKeyINSchema)
    .output(APIKeyOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminApiKeysKeyId: t.procedure
    .input(type({ key_id: type('string.uuid').describe('API key ID.') }))
    .output(DeleteAPIKeyOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminScimSync: t.procedure
    .input(AdminScimSyncTriggerINSchema)
    .output(AdminScimSyncTriggerOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminScimSyncRunId: t.procedure
    .input(
      type({ run_id: type('string.uuid').describe('Identifier of the SCIM synchronization run.') }),
    )
    .output(AdminScimSyncRunOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeWorkUsageByUserStats: t.procedure
    .input(
      type({
        start_time: type('number.integer').describe(
          'Start of the queried window, as a Unix timestamp in seconds.',
        ),
        end_time: type('number.integer').describe(
          'End of the queried window, as a Unix timestamp in seconds.',
        ),
      }),
    )
    .output(VibeWorkByUserStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeWorkUsageByAgentStats: t.procedure
    .input(
      type({
        start_time: type('number.integer').describe(
          'Start of the queried window, as a Unix timestamp in seconds.',
        ),
        end_time: type('number.integer').describe(
          'End of the queried window, as a Unix timestamp in seconds.',
        ),
      }),
    )
    .output(VibeWorkByAgentStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeWorkUsageByTimeStats: t.procedure
    .input(
      type({
        start_time: type('number.integer').describe(
          'Start of the queried window, as a Unix timestamp in seconds.',
        ),
        end_time: type('number.integer').describe(
          'End of the queried window, as a Unix timestamp in seconds.',
        ),
        'granularity?': type("'hour' | 'day' | 'week' | 'month' | null").describe(
          'Time interval used to group usage results.',
        ),
      }),
    )
    .output(VibeWorkByTimeStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeCodeUsageByWorkspace: t.procedure
    .input(
      type({
        start_time: type('number.integer').describe(
          'Start of the queried window, as a Unix timestamp in seconds.',
        ),
        end_time: type('number.integer').describe(
          'End of the queried window, as a Unix timestamp in seconds.',
        ),
        'workspace_id?': type('string | null').describe('Workspace ID to filter results.'),
      }),
    )
    .output(VibeWorkspaceStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeCodeUsageByOrganization: t.procedure
    .input(
      type({
        start_time: type('number.integer').describe(
          'Start of the queried window, as a Unix timestamp in seconds.',
        ),
        end_time: type('number.integer').describe(
          'End of the queried window, as a Unix timestamp in seconds.',
        ),
      }),
    )
    .output(VibeOrganizationStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
