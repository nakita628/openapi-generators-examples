import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BaseModelCardSchema,
  FTModelCardSchema,
  HTTPValidationErrorSchema,
  ModelListSchema,
  SpeechRequestSchema,
  CountResponseInputTokensResponseSchema,
  CreateResponseResponseSchema,
  CountResponseInputTokensRequestSchema,
  CreateResponseRequestSchema,
  ResponsesStreamFrameSchema,
  SortOrderSchema,
  AgentSchema,
  AgentAliasResponseSchema,
  AgentConversationSchema,
  AgentListPageSchema,
  ConversationAppendRequestSchema,
  ConversationHistorySchema,
  ConversationMessagesSchema,
  ConversationRestartRequestSchema,
  ModelConversationSchema,
  RequestSourceSchema,
  ConversationResponseSchema,
  ConversationRequestSchema,
  ConversationEventsSchema,
  ConversationStreamRequestSchema,
  ConversationAppendStreamRequestSchema,
  ConversationRestartStreamRequestSchema,
  FilePurposeSchema,
  SampleTypeSchema,
  SourceSchema,
  BatchJobStatusSchema,
  ChatCompletionRequestSchema,
  ChatModerationRequestSchema,
  ClassificationRequestSchema,
  EmbeddingRequestSchema,
  FIMCompletionRequestSchema,
  ModerationRequestSchema,
  OCRRequestSchema,
  OCRResponseSchema,
  TranscriptionResponseSchema,
  FileSchema,
  TimestampGranularitySchema,
  TranscriptionStreamEventsSchema,
  SpeechStreamAudioDeltaSchema,
  SpeechStreamDoneSchema,
  AgentsCompletionRequestSchema,
  ChatClassificationRequestSchema,
  ClassificationResponseSchema,
  ModerationResponseSchema,
  DocumentTextContentSchema,
  SharingDeleteSchema,
  AggregationSchema,
  CreatePipelineRequestSchema,
  CreateScorerRequestSchema,
  DatasetImportTaskSchema,
  DatasetSchema,
  DatasetPreviewSchema,
  DatasetRecordSchema,
  EditScorerRequestSchema,
  EvaluationRunFilterInputSchema,
  EvaluationRunRecordFilterInputSchema,
  EvaluationRunRecordV2ResponseSchema,
  EvaluationRunV2ResponseSchema,
  EvaluationV2Schema,
  EvaluationsV2Schema,
  GetLogFieldOptionsSchema,
  GetLogFieldsSchema,
  GetLogsSchema,
  GetPipelineResultFieldsSchema,
  GetPipelineResultsSchema,
  GetSpanEvaluationFieldOptionsSchema,
  GetSpanEvaluationFieldsSchema,
  GetSpanEvaluationsSchema,
  GetSpanFieldOptionsSchema,
  GetSpanFieldsSchema,
  GetSpanSchema,
  GetSpansSchema,
  GetTraceFieldOptionsSchema,
  GetTraceFieldsSchema,
  GetTraceSchema,
  GetTracesSchema,
  ListEvaluationRunRecordsResponseSchema,
  ListEvaluationRunsResponseSchema,
  ListOptimizationTrialsResponseSchema,
  ListOptimizationsResponseSchema,
  ListScorersResponseSchema,
  ObservabilityErrorSchema,
  OptimizationDetailSchema,
  PipelineSchema,
  PipelinesResponseSchema,
  ProjectSchema,
  ProjectsSchema,
  RunStatisticsResponseSchema,
  SearchAllEvaluationRunsResponseSchema,
  UpdatePipelineRequestSchema,
  AuthUrlResponseSchema,
  AuthenticationTypeSchema,
  ConnectorSchema,
  ConnectorErrorResponseSchema,
  ConnectorMCPPublicUpdateSchema,
  CredentialsCreateOrUpdateSchema,
  CredentialsResponseSchema,
  MCPToolSchema,
  MessageResponseSchema,
  PaginatedConnectorsSchema,
  PublicAuthenticationMethodSchema,
  AudioAgentCreateRequestSchema,
  AudioAgentListPageSchema,
  AudioAgentResponseSchema,
  AudioAgentSessionListPageSchema,
  AudioAgentUpdateRequestSchema,
  AudioSessionCreateRequestSchema,
  AudioSessionCreateResponseSchema,
  AudioSessionResponseSchema,
  AudioSessionUpdateRequestSchema,
  AudioSessionUpdateResponseSchema,
  VoiceCreateRequestSchema,
  VoiceListResponseSchema,
  VoiceResponseSchema,
  VoiceUpdateRequestSchema,
  BatchExecutionBodySchema,
  BatchExecutionResponseSchema,
  CreateDeploymentArchiveRequestSchema,
  CreateDeploymentRequestSchema,
  DeploymentArchiveResponseSchema,
  DeploymentArchiveUploadResponseSchema,
  DeploymentDetailResponseSchema,
  DeploymentListResponseSchema,
  DeploymentLogRecordSchema,
  DeploymentLogSearchResponseSchema,
  DeploymentLogTypeSchema,
  DeploymentWorkerListResponseSchema,
  EventSourceSchema,
  ExecutionLogRecordSchema,
  ExecutionLogSearchResponseSchema,
  ExecutionTraceInfoResponseSchema,
  ListWorkflowEventResponseSchema,
  LocationTypeSchema,
  ManagedDeploymentResponseSchema,
  QueryInvocationBodySchema,
  QueryWorkflowResponseSchema,
  ResetInvocationBodySchema,
  ScheduleDefinitionOutputSchema,
  SignalInvocationBodySchema,
  SignalWorkflowResponseSchema,
  StreamEventSseErrorDataSchema,
  StreamEventSsePayloadSchema,
  UpdateDeploymentRequestSchema,
  UpdateInvocationBodySchema,
  UpdateWorkflowResponseSchema,
  WorkflowArchiveResponseSchema,
  WorkflowBulkArchiveRequestSchema,
  WorkflowBulkArchiveResponseSchema,
  WorkflowBulkUnarchiveRequestSchema,
  WorkflowBulkUnarchiveResponseSchema,
  WorkflowEventTypeSchema,
  WorkflowExecutionListResponseSchema,
  WorkflowExecutionRequestSchema,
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
  WorkflowScheduleUpdateRequestSchema,
  WorkflowTagsAddRequestSchema,
  WorkflowUnarchiveResponseSchema,
  WorkflowUpdateRequestSchema,
  WorkflowUpdateResponseSchema,
  StreamErrorSchema,
  CreateIngestionPipelineConfigurationRequestSchema,
  CreateManagedIndexRequestSchema,
  DeleteDocumentsRequestSchema,
  DeleteDocumentsResponseSchema,
  DeleteManagedIndexResponseSchema,
  EmbeddingMismatchResponseSchema,
  GetSummaryResponseSummarySchema,
  GrepRequestSchema,
  IncorrectFieldTypeResponseSchema,
  IngestDocumentsRequestSchema,
  IngestDocumentsResponseSchema,
  IngestionPipelineConfigurationSchema,
  ListManagedIndexesResponseSchema,
  ManagedIndexResponseSchema,
  ManagedIndexStatusSchema,
  MaxCandidatesTooSmallResponseSchema,
  MissingEmbeddingResponseSchema,
  MissingFieldResponseSchema,
  NavigateRequestSchema,
  NavigationResponseSchema,
  ReadRequestSchema,
  SearchRequestSchema,
  SearchResponseSchema,
  TopKTooLargeResponseSchema,
  UpdateManagedIndexRequestSchema,
  UpdateRunInfoSchema,
  UpdateSummaryRequestSummarySchema,
  TriggerHandlerSchema,
  UserIdentitySchema,
  ListOrganizationsResponseSchema,
  ListWorkspacesResponseSchema,
  WhoamiResponseSchema,
  UsageQueryINSchema,
  UsageQueryOUTSchema,
  ActorTypeSchema,
  AdminApiKeysUsageOutSchema,
  AdminLimitErrorOutSchema,
  AdminLimitInSchema,
  AdminLimitOutSchema,
  AdminLimitUpdateInSchema,
  AdminLimitsOutSchema,
  AdminUsersUsageOutSchema,
  AppliedLimitsOutSchema,
  LimitScopeSchema,
  AdminOrganizationMemberOUTSchema,
  OrganizationAdminUsersOUTSchema,
  OrganizationUsersCreateOUTSchema,
  OrganizationMemberCreateSchema,
  OrganizationInvitesCreateOUTSchema,
  OrganizationInviteINSchema,
  OrganizationUserInviteOUTSchema,
  DeleteOUTSchema,
  AdminOrganizationMemberUpdateSchema,
  AdminUserOUTSchema,
  DeactivateUserOUTSchema,
  ReactivateUserOUTSchema,
  AdminUserWorkspacesOUTSchema,
  RolesOutSchema,
  WorkspaceOUTSchema,
  WorkspacesOutSchema,
  WorkspaceEnrichedOUTSchema,
  AdminWorkspaceInSchema,
  UpdateWorkspaceINSchema,
  AdminWorkspaceUsersOUTSchema,
  AddOrUpdateUsersToWorkspaceOUTSchema,
  AdminWorkspaceMemberUpsertINSchema,
  AddUsersToWorkspaceOUTSchema,
  AdminWorkspaceMemberINSchema,
  RemoveWorkspaceMembersOUTSchema,
  RemoveWorkspaceMembersINSchema,
  RateLimitsOUTSchema,
  LimitsOUTSchema,
  NewUsageLimitINSchema,
  ApiZoneSchema,
  UsageOUTJSONSchema,
  TargetTypeSchema,
  AuditLogOutSchema,
  AdminUserGroupOutSchema,
  AdminUserGroupsOutSchema,
  AdminUserGroupInSchema,
  AdminProvisionGroupToWorkspaceInSchema,
  AdminUpdateUserGroupInSchema,
  AdminUserGroupMembersOutSchema,
  AdminAssignUsersToGroupInSchema,
  GroupWorkspaceAssignmentsOutSchema,
  AdminAssignGroupToWorkspaceInSchema,
  AdminUpdateGroupWorkspaceAssignmentInSchema,
  AdminUpdateUserGroupOrganizationRoleInSchema,
  APIKeysExtendedOUTSchema,
  APIKeyOUTSchema,
  AdminCreateAPIKeyINSchema,
  DeleteAPIKeyOUTSchema,
  AdminScimSyncTriggerOUTSchema,
  AdminScimSyncActiveRunOUTSchema,
  AdminScimSyncTriggerINSchema,
  AdminScimSyncRunOUTSchema,
  AuditLogEventTypeSchema,
  VibeOrganizationStatsOUTSchema,
  VibeWorkByAgentStatsOUTSchema,
  VibeWorkByTimeStatsOUTSchema,
  VibeWorkByUserStatsOUTSchema,
  VibeWorkspaceStatsOUTSchema,
  ChatCompletionResponseSchema,
  FIMCompletionResponseSchema,
  EmbeddingResponseSchema,
  CompletionEventSchema,
  SpeechStreamEventTypesSchema,
  SummaryChunkSchema,
  SummaryErrorSchema,
  SummaryMetadataSchema,
  DeleteModelResponseSchema,
  CreateRealtimeSessionResponseSchema,
  CreateRealtimeSessionRequestSchema,
  CreateServiceAccountRequestSchema,
  ListAssignableServiceAccountRolesResponseSchema,
  ListServiceAccountsResponseSchema,
  ServiceAccountSchema,
  ListServiceAccountRolesResponseSchema,
  SetServiceAccountRolesRequestSchema,
  UpdateServiceAccountRequestSchema,
  CreateAgentRequestSchema,
  UpdateAgentRequestSchema,
  CreateFileResponseSchema,
  ListFilesResponseSchema,
  GetFileResponseSchema,
  DeleteFileResponseSchema,
  GetSignedUrlResponseSchema,
  ClassifierFineTunedModelSchema,
  CompletionFineTunedModelSchema,
  UpdateModelRequestSchema,
  ArchiveModelResponseSchema,
  UnarchiveModelResponseSchema,
  BatchJobSchema,
  ListBatchJobsResponseSchema,
  CreateBatchJobRequestSchema,
  DeleteBatchJobResponseSchema,
  DocumentSchema,
  UpdateDocumentRequestSchema,
  CreateLibraryRequestSchema,
  UpdateLibraryRequestSchema,
  LibrarySchema,
  ListDocumentsResponseSchema,
  ListLibrariesResponseSchema,
  ListSharingResponseSchema,
  ProcessingStatusSchema,
  SharingRequestSchema,
  SharingSchema,
  AggregationRequestSchema,
  ExportDatasetResponseSchema,
  ListDatasetImportTasksResponseSchema,
  ListDatasetsResponseSchema,
  CreateDatasetRecordsResponseSchema,
  ListDatasetRecordsResponseSchema,
  DeleteDatasetRecordsRequestSchema,
  LogsRequestSchema,
  PipelineResultsRequestSchema,
  SpanEvaluationsRequestSchema,
  SpansRequestSchema,
  TracesRequestSchema,
  UpdateDatasetRequestSchema,
  ImportDatasetFromDatasetRequestSchema,
  ImportDatasetFromFileRequestSchema,
  ImportDatasetFromSpansRequestSchema,
  CreateDatasetRequestSchema,
  CreateDatasetRecordRequestSchema,
  CreateDatasetRecordsRequestSchema,
  UpdateDatasetRecordPayloadRequestSchema,
  UpdateDatasetRecordPropertiesRequestSchema,
  ScorerSchema,
  CreateConnectorRequestSchema,
  CreateHTTPConnectorRequestSchema,
  UpdateHTTPConnectorRequestSchema,
  ConnectorCallToolRequestSchema,
  ConnectorToolCallResponseSchema,
  CreateTriggerSchema,
  CreateWebhookSchema,
  TriggerEventListSchema,
  TriggerSchema,
  WebhookSchema,
  WebhookSigningSecretSchema,
  GetBudgetResponseSchema,
  GetSubscriptionResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/audio/speech',
    describeRoute({
      operationId: 'speech_v1_audio_speech_post',
      summary: 'Speech',
      tags: ['audio.speech'],
      responses: {
        '200': {
          description: 'Speech audio data.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      audio_data: Schema.String.annotate({
                        description: 'Base64 encoded audio data',
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['audio_data'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
            'text/event-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      event: SpeechStreamEventTypesSchema,
                      data: Schema.Union([
                        (() => {
                          const M0 = SpeechStreamAudioDeltaSchema
                          const M1 = Schema.Struct({ type: Schema.Literal('speech.audio.delta') })
                          const isAll = (
                            input: unknown,
                          ): input is typeof M0.Type & typeof M1.Type =>
                            Schema.is(M0)(input) && Schema.is(M1)(input)
                          return Schema.Unknown.pipe(
                            Schema.decodeTo(Schema.declare(isAll), {
                              decode: SchemaGetter.transformEffect((input) =>
                                Effect.all([
                                  Schema.decodeUnknownEffect(M0)(input),
                                  Schema.decodeUnknownEffect(M1)(input),
                                ]).pipe(
                                  Effect.mapError((error) => error.issue),
                                  Effect.flatMap((values) => {
                                    const merged = values.every(
                                      (value) =>
                                        typeof value === 'object' &&
                                        value !== null &&
                                        !Array.isArray(value),
                                    )
                                      ? Object.assign({}, ...values)
                                      : values[0]
                                    return isAll(merged)
                                      ? Effect.succeed(merged)
                                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                  }),
                                ),
                              ),
                              encode: SchemaGetter.passthrough({ strict: false }),
                            }),
                          )
                        })(),
                        (() => {
                          const M0 = SpeechStreamDoneSchema
                          const M1 = Schema.Struct({ type: Schema.Literal('speech.audio.done') })
                          const isAll = (
                            input: unknown,
                          ): input is typeof M0.Type & typeof M1.Type =>
                            Schema.is(M0)(input) && Schema.is(M1)(input)
                          return Schema.Unknown.pipe(
                            Schema.decodeTo(Schema.declare(isAll), {
                              decode: SchemaGetter.transformEffect((input) =>
                                Effect.all([
                                  Schema.decodeUnknownEffect(M0)(input),
                                  Schema.decodeUnknownEffect(M1)(input),
                                ]).pipe(
                                  Effect.mapError((error) => error.issue),
                                  Effect.flatMap((values) => {
                                    const merged = values.every(
                                      (value) =>
                                        typeof value === 'object' &&
                                        value !== null &&
                                        !Array.isArray(value),
                                    )
                                      ? Object.assign({}, ...values)
                                      : values[0]
                                    return isAll(merged)
                                      ? Effect.succeed(merged)
                                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                  }),
                                ),
                              ),
                              encode: SchemaGetter.passthrough({ strict: false }),
                            }),
                          )
                        })(),
                      ]),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['event', 'data'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Speech',
    }),
    validator('json', Schema.toStandardSchemaV1(SpeechRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/models',
    describeRoute({
      operationId: 'list_models_v1_models_get',
      summary: 'List Models',
      description: 'List all models available to the user.',
      tags: ['models'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ModelListSchema)),
              examples: {
                userExample: {
                  value: [
                    {
                      id: '<model_id>',
                      capabilities: {
                        completion_chat: true,
                        completion_fim: false,
                        function_calling: false,
                        fine_tuning: false,
                        vision: false,
                        classification: false,
                      },
                      job: '<job_id>',
                      root: 'open-mistral-7b',
                      object: 'model',
                      created: 1756746619,
                      owned_by: '<owner_id>',
                      max_context_length: 32768,
                      aliases: [],
                      TYPE: 'fine-tuned',
                      archived: false,
                    },
                  ],
                },
              },
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          model: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/models/:model_id',
    describeRoute({
      operationId: 'retrieve_model_v1_models__model_id__get',
      summary: 'Retrieve Model',
      description: 'Retrieve information about a model.',
      tags: ['models'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    (() => {
                      const M0 = BaseModelCardSchema
                      const M1 = Schema.Struct({ type: Schema.Literal('base') })
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })(),
                    (() => {
                      const M0 = FTModelCardSchema
                      const M1 = Schema.Struct({ type: Schema.Literal('fine-tuned') })
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })(),
                  ]),
                ),
              ),
              examples: {
                userExample: {
                  value: {
                    id: '<your_model_id>',
                    capabilities: {
                      completion_chat: true,
                      completion_fim: false,
                      function_calling: false,
                      fine_tuning: false,
                      vision: false,
                      classification: false,
                    },
                    job: '<job_id>',
                    root: 'open-mistral-7b',
                    object: 'model',
                    created: 1756746619,
                    owned_by: '<owner_id>',
                    max_context_length: 32768,
                    aliases: [],
                    TYPE: 'fine-tuned',
                    archived: false,
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: Schema.String.annotate({
            description: 'The ID of the model to retrieve.',
            jsonSchemaExamples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/models/:model_id',
    describeRoute({
      operationId: 'delete_model_v1_models__model_id__delete',
      summary: 'Delete Model',
      description: 'Delete a fine-tuned model.',
      tags: ['models'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteModelResponseSchema)),
              examples: {
                userExample: {
                  value: {
                    id: 'ft:open-mistral-7b:587a6b29:20240514:7e773925',
                    object: 'model',
                    deleted: true,
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: Schema.String.annotate({
            description: 'The ID of the model to delete.',
            jsonSchemaExamples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/responses',
    describeRoute({
      operationId: 'create_response_v1_responses_post',
      summary: 'Create Response',
      description:
        'Create a response.\n\nGenerate a model response from text, image, or file inputs. The response can\ninclude text, reasoning, and function calls. Set stream to true to\nreceive Server-Sent Events.\n\nFor multi-turn conversations, send the full history in input, including\nprior output items and function results. Responses are not stored. Only\nclient-executed function tools are supported.',
      tags: ['responses'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateResponseResponseSchema)),
            },
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ResponsesStreamFrameSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateResponseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/responses/input_tokens',
    describeRoute({
      operationId: 'count_input_tokens_v1_responses_input_tokens_post',
      summary: 'Count Input Tokens',
      description:
        'Count response input tokens.\n\nCount the input tokens for a Responses request without generating a\nresponse. The count includes the supplied conversation, instructions,\nand tool definitions.\n\nUse the same input, instructions, and tools that you plan to send when\ncreating a response. For multi-turn conversations, include prior output\nitems and function results in input.',
      tags: ['responses'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CountResponseInputTokensResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CountResponseInputTokensRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/client/sessions',
    describeRoute({
      operationId: 'create_client_session_v1_client_sessions_post',
      summary: 'Create Client Session',
      description: 'Create a client session. Requires the `create_client_session` permission.',
      tags: ['realtime.sessions'],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateRealtimeSessionResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = CreateRealtimeSessionRequestSchema
            const M1 = Schema.Struct({ purpose: Schema.Literal('realtime') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service-accounts',
    describeRoute({
      operationId: 'list_service_accounts_v1_service_accounts_get',
      summary: 'List Service Accounts',
      description:
        'List the service accounts in a workspace, or across the organization.\n\nScoped to a workspace, this requires the Workspace admin (`workspace_admin`) role on\nit. Omitting the workspace lists the whole organization and requires the Organization\nadmin (`organization_admin`) role instead.\n\n``q`` narrows the list to accounts whose name or description contains it. ``order``\nsorts by creation time (ascending by default).',
      tags: ['beta.service_accounts'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListServiceAccountsResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isUUID()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          include_deleted: Schema.String.check(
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
          q: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('asc'))),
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(500)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/service-accounts',
    describeRoute({
      operationId: 'create_service_account_v1_service_accounts_post',
      summary: 'Create Service Account',
      description:
        'Create a service account in a workspace. Requires the Workspace admin (`workspace_admin`) role.',
      tags: ['beta.service_accounts'],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceAccountSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateServiceAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service-accounts/assignable-roles',
    describeRoute({
      operationId: 'list_assignable_service_account_roles_v1_service_accounts_assignable_roles_get',
      summary: 'List Assignable Service Account Roles',
      description:
        'List the workspace roles that can be assigned to a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
      tags: ['beta.service_accounts'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListAssignableServiceAccountRolesResponseSchema),
              ),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service-accounts/:service_account_id',
    describeRoute({
      operationId: 'get_service_account_v1_service_accounts__service_account_id__get',
      summary: 'Get Service Account',
      description:
        'Retrieve a service account.\n\nRequires the `see_all_workspace_service_accounts` or `read_workspace_service_account` permission.',
      tags: ['beta.service_accounts'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceAccountSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/service-accounts/:service_account_id',
    describeRoute({
      operationId: 'delete_service_account_v1_service_accounts__service_account_id__delete',
      summary: 'Delete Service Account',
      description:
        'Delete a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
      tags: ['beta.service_accounts'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/service-accounts/:service_account_id',
    describeRoute({
      operationId: 'update_service_account_v1_service_accounts__service_account_id__patch',
      summary: 'Update Service Account',
      description:
        'Update a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
      tags: ['beta.service_accounts'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceAccountSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateServiceAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service-accounts/:service_account_id/roles',
    describeRoute({
      operationId: 'list_service_account_roles_v1_service_accounts__service_account_id__roles_get',
      summary: 'List Service Account Roles',
      description:
        'List the workspace roles assigned to a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
      tags: ['beta.service_accounts'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListServiceAccountRolesResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/service-accounts/:service_account_id/roles',
    describeRoute({
      operationId: 'set_service_account_roles_v1_service_accounts__service_account_id__roles_put',
      summary: 'Set Service Account Roles',
      description:
        'Replace the workspace roles assigned to a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
      tags: ['beta.service_accounts'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListServiceAccountRolesResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SetServiceAccountRolesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/conversations',
    describeRoute({
      operationId: 'agents_api_v1_conversations_list',
      summary: 'List all created conversations.',
      description: 'Retrieve a list of conversation entities sorted by creation time.',
      tags: ['beta.conversations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Union([ModelConversationSchema, AgentConversationSchema])),
                ),
              ),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/conversations',
    describeRoute({
      operationId: 'agents_api_v1_conversations_start',
      summary: 'Create a conversation and append entries to it.',
      description:
        'Create a new conversation, using a base model or an agent and append entries. Completion and tool executions are run and the response is appended to the conversation.Use the returned conversation_id to continue the conversation.',
      tags: ['beta.conversations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConversationResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/conversations/:conversation_id',
    describeRoute({
      operationId: 'agents_api_v1_conversations_get',
      summary: 'Retrieve a conversation information.',
      description: 'Given a conversation_id retrieve a conversation entity with its attributes.',
      tags: ['beta.conversations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([ModelConversationSchema, AgentConversationSchema]),
                ),
              ),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the conversation from which we are fetching metadata.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/conversations/:conversation_id',
    describeRoute({
      operationId: 'agents_api_v1_conversations_append',
      summary: 'Append new entries to an existing conversation.',
      description:
        'Run completion on the history of the conversation and the user entries. Return the new created entries.',
      tags: ['beta.conversations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConversationResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the conversation to which we append entries.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConversationAppendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/conversations/:conversation_id',
    describeRoute({
      operationId: 'agents_api_v1_conversations_delete',
      summary: 'Delete a conversation.',
      description: 'Delete a conversation given a conversation_id.',
      tags: ['beta.conversations'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the conversation from which we are fetching metadata.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/conversations/:conversation_id/history',
    describeRoute({
      operationId: 'agents_api_v1_conversations_history',
      summary: 'Retrieve all entries in a conversation.',
      description:
        'Given a conversation_id retrieve all the entries belonging to that conversation. The entries are sorted in the order they were appended, those can be messages, connectors or function_call.',
      tags: ['beta.conversations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConversationHistorySchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the conversation from which we are fetching entries.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/conversations/:conversation_id/messages',
    describeRoute({
      operationId: 'agents_api_v1_conversations_messages',
      summary: 'Retrieve all messages in a conversation.',
      description:
        'Given a conversation_id retrieve all the messages belonging to that conversation. This is similar to retrieving all entries except we filter the messages only.',
      tags: ['beta.conversations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConversationMessagesSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the conversation from which we are fetching messages.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/conversations/:conversation_id/restart',
    describeRoute({
      operationId: 'agents_api_v1_conversations_restart',
      summary: 'Restart a conversation starting from a given entry.',
      description:
        'Given a conversation_id and an id, recreate a conversation from this point and run completion. A new conversation is returned with the new entries returned.',
      tags: ['beta.conversations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConversationResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the original conversation which is being restarted.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConversationRestartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents',
    describeRoute({
      operationId: 'agents_api_v1_agents_list',
      summary: 'List agent entities.',
      description:
        'Retrieve a list of agent entities sorted by creation time. Deprecated: some features such as agent sharing are not supported by this endpoint. Use the cursor-paginated `GET /v1/agents/pages` instead.',
      tags: ['beta.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AgentSchema))),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      deprecated: true,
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ description: 'Page number (0-indexed)' }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Number of agents per page' }),
          deployment_chat: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          sources: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(RequestSourceSchema)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter by agent name' }),
          ),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Search agents by name or ID' }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents',
    describeRoute({
      operationId: 'agents_api_v1_agents_create',
      summary: 'Create a agent that can be used within a conversation.',
      description:
        'Create a new agent giving it instructions, tools, description. The agent is then available to be used as a regular assistant in a conversation or as part of an agent pool from which it can be used.',
      tags: ['beta.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AgentSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateAgentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/pages',
    describeRoute({
      operationId: 'agents_api_v1_agents_list_pages',
      summary: 'List agent entities, cursor-paginated.',
      description:
        'Retrieve a page of agent entities. Unlike the deprecated `GET /v1/agents`, this endpoint paginates by opaque cursor and honors per-agent sharing, returning only agents the caller is authorized to see.',
      tags: ['beta.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentListPageSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Number of agents per page' }),
          deployment_chat: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          sources: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(RequestSourceSchema)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter by agent name' }),
          ),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Search agents by name or ID' }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          page_token: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                "Opaque cursor from a previous response's next_page_token. When set, results page forward from the cursor.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/:agent_id',
    describeRoute({
      operationId: 'agents_api_v1_agents_get',
      summary: 'Retrieve an agent entity.',
      description:
        'Given an agent, retrieve an agent entity with its attributes. The agent_version parameter can be an integer version number or a string alias.',
      tags: ['beta.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AgentSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_version: Schema.optionalKey(
            Schema.Union([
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
                .check(Schema.isInt()),
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/agents/:agent_id',
    describeRoute({
      operationId: 'agents_api_v1_agents_delete',
      summary: 'Delete an agent entity.',
      tags: ['beta.agents'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Delete an agent entity.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/agents/:agent_id',
    describeRoute({
      operationId: 'agents_api_v1_agents_update',
      summary: 'Update an agent entity.',
      description: 'Update an agent attributes and create a new version.',
      tags: ['beta.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AgentSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateAgentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/agents/:agent_id/version',
    describeRoute({
      operationId: 'agents_api_v1_agents_update_version',
      summary: 'Update an agent version.',
      description: 'Switch the version of an agent.',
      tags: ['beta.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AgentSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/:agent_id/versions',
    describeRoute({
      operationId: 'agents_api_v1_agents_list_versions',
      summary: 'List all versions of an agent.',
      description:
        'Retrieve all versions for a specific agent with full agent context. Supports pagination.',
      tags: ['beta.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AgentSchema))),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String }))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ description: 'Page number (0-indexed)' }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Number of versions per page' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/:agent_id/versions/:version',
    describeRoute({
      operationId: 'agents_api_v1_agents_get_version',
      summary: 'Retrieve a specific version of an agent.',
      description: 'Get a specific agent version by version number.',
      tags: ['beta.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AgentSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String, version: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/:agent_id/aliases',
    describeRoute({
      operationId: 'agents_api_v1_agents_list_version_aliases',
      summary: 'List all aliases for an agent.',
      description: 'Retrieve all version aliases for a specific agent.',
      tags: ['beta.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AgentAliasResponseSchema))),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/agents/:agent_id/aliases',
    describeRoute({
      operationId: 'agents_api_v1_agents_create_or_update_alias',
      summary: 'Create or update an agent version alias.',
      description:
        'Create a new alias or update an existing alias to point to a specific version. Aliases are unique per agent and can be reassigned to different versions.',
      tags: ['beta.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentAliasResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alias: Schema.String.check(
            Schema.isPattern(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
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
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/agents/:agent_id/aliases',
    describeRoute({
      operationId: 'agents_api_v1_agents_delete_alias',
      summary: 'Delete an agent version alias.',
      description: 'Delete an existing alias for an agent.',
      tags: ['beta.agents'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alias: Schema.String.check(
            Schema.isPattern(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/conversations#stream',
    describeRoute({
      operationId: 'agents_api_v1_conversations_start_stream',
      summary: 'Create a conversation and append entries to it.',
      description:
        'Create a new conversation, using a base model or an agent and append entries. Completion and tool executions are run and the response is appended to the conversation.Use the returned conversation_id to continue the conversation.',
      tags: ['beta.conversations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ConversationEventsSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConversationStreamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/conversations/:conversation_id#stream',
    describeRoute({
      operationId: 'agents_api_v1_conversations_append_stream',
      summary: 'Append new entries to an existing conversation.',
      description:
        'Run completion on the history of the conversation and the user entries. Return the new created entries.',
      tags: ['beta.conversations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ConversationEventsSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the conversation to which we append entries.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConversationAppendStreamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/conversations/:conversation_id/restart#stream',
    describeRoute({
      operationId: 'agents_api_v1_conversations_restart_stream',
      summary: 'Restart a conversation starting from a given entry.',
      description:
        'Given a conversation_id and an id, recreate a conversation from this point and run completion. A new conversation is returned with the new entries returned.',
      tags: ['beta.conversations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ConversationEventsSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the original conversation which is being restarted.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConversationRestartStreamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files',
    describeRoute({
      operationId: 'files_api_routes_list_files',
      summary: 'List Files',
      description: "Returns a list of files that belong to the user's organization.",
      tags: ['files'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListFilesResponseSchema)),
              examples: {
                userExample: {
                  value: {
                    data: [
                      {
                        id: '<your_file_id>',
                        object: 'file',
                        bytes: null,
                        created_at: 1759491994,
                        filename: '<your_file_name>',
                        purpose: 'batch',
                        sample_type: 'batch_result',
                        source: 'mistral',
                        num_lines: 2,
                        mimetype: 'application/jsonl',
                        signature: null,
                      },
                      {
                        id: '<your_file_id>',
                        object: 'file',
                        bytes: null,
                        created_at: 1759491994,
                        filename: '<your_file_name>',
                        purpose: 'batch',
                        sample_type: 'batch_result',
                        source: 'mistral',
                        num_lines: 2,
                        mimetype: 'application/jsonl',
                        signature: null,
                      },
                    ],
                    object: 'list',
                    total: 2,
                  },
                },
              },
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          include_total: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          sample_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(SampleTypeSchema)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          source: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(SourceSchema)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          purpose: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    FilePurposeSchema,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          mimetypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files',
    describeRoute({
      operationId: 'files_api_routes_upload_file',
      summary: 'Upload File',
      description:
        'Upload a file that can be used across various endpoints.\n\nThe size of individual files can be a maximum of 512 MB.\n\nPlease contact us if you need to increase these storage limits.',
      tags: ['files'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateFileResponseSchema)),
              examples: {
                userExample: {
                  value: {
                    id: 'e85980c9-409e-4a46-9304-36588f6292b0',
                    object: 'file',
                    bytes: null,
                    created_at: 1759500189,
                    filename: 'example.file.jsonl',
                    purpose: 'batch',
                    sample_type: 'batch_request',
                    source: 'upload',
                    num_lines: 2,
                    mimetype: 'application/jsonl',
                    signature: 'd4821d2de1917341',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiry: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                      .check(Schema.isInt()),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          visibility: Schema.Literals(['workspace', 'user']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('workspace')),
          ),
          purpose: Schema.optionalKey(FilePurposeSchema),
          file: FileSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_id',
    describeRoute({
      operationId: 'files_api_routes_retrieve_file',
      summary: 'Retrieve File',
      description: 'Returns information about a specific file.',
      tags: ['files'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetFileResponseSchema)),
              examples: {
                userExample: {
                  value: {
                    id: 'e85980c9-409e-4a46-9304-36588f6292b0',
                    object: 'file',
                    bytes: null,
                    created_at: 1759500189,
                    filename: 'example.file.jsonl',
                    purpose: 'fine-tune',
                    sample_type: 'instruct',
                    source: 'upload',
                    deleted: false,
                    num_lines: 2,
                    mimetype: 'application/jsonl',
                    signature: 'd4821d2de1917341',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_id',
    describeRoute({
      operationId: 'files_api_routes_delete_file',
      summary: 'Delete File',
      description: 'Delete a file.',
      tags: ['files'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteFileResponseSchema)),
              examples: {
                userExample: {
                  value: {
                    id: 'e85980c9-409e-4a46-9304-36588f6292b0',
                    object: 'file',
                    deleted: true,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_id/content',
    describeRoute({
      operationId: 'files_api_routes_download_file',
      summary: 'Download File',
      description: 'Download a file',
      tags: ['files'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_id/url',
    describeRoute({
      operationId: 'files_api_routes_get_signed_url',
      summary: 'Get Signed Url',
      tags: ['files'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSignedUrlResponseSchema)),
              examples: {
                userExample: {
                  value: {
                    url: 'https://mistralaifilesapiprodswe.blob.core.windows.net/fine-tune/.../.../e85980c9409e4a46930436588f6292b0.jsonl?se=2025-10-04T14%3A16%3A17Z&sp=r&sv=2025-01-05&sr=b&sig=...',
                  },
                },
              },
            },
          },
        },
      },
      description: 'Get Signed Url',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiry: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(24)))
            .annotate({
              description:
                'Number of hours before the URL becomes invalid. Defaults to 24h. Must be between 1h and 168h.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/fine_tuning/models/:model_id',
    describeRoute({
      operationId: 'jobs_api_routes_fine_tuning_update_fine_tuned_model',
      summary: 'Update Fine Tuned Model',
      description: 'Update a model name or description.',
      tags: ['models'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    (() => {
                      const M0 = CompletionFineTunedModelSchema
                      const M1 = Schema.Struct({ model_type: Schema.Literal('completion') })
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })(),
                    (() => {
                      const M0 = ClassifierFineTunedModelSchema
                      const M1 = Schema.Struct({ model_type: Schema.Literal('classifier') })
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })(),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: Schema.String.annotate({
            description: 'The ID of the model to update.',
            jsonSchemaExamples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateModelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/fine_tuning/models/:model_id/archive',
    describeRoute({
      operationId: 'jobs_api_routes_fine_tuning_archive_fine_tuned_model',
      summary: 'Archive Fine Tuned Model',
      description: 'Archive a fine-tuned model.',
      tags: ['models'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ArchiveModelResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: Schema.String.annotate({
            description: 'The ID of the model to archive.',
            jsonSchemaExamples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/fine_tuning/models/:model_id/archive',
    describeRoute({
      operationId: 'jobs_api_routes_fine_tuning_unarchive_fine_tuned_model',
      summary: 'Unarchive Fine Tuned Model',
      description: 'Un-archive a fine-tuned model.',
      tags: ['models'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnarchiveModelResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: Schema.String.annotate({
            description: 'The ID of the model to unarchive.',
            jsonSchemaExamples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batch/jobs',
    describeRoute({
      operationId: 'jobs_api_routes_batch_get_batch_jobs',
      summary: 'Get Batch Jobs',
      description: 'Get a list of batch jobs for your organization and user.',
      tags: ['batch'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListBatchJobsResponseSchema)),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          model: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          agent_id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          metadata: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          created_after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          created_by_me: Schema.String.check(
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
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(BatchJobStatusSchema)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          order_by: Schema.Literals(['created', '-created']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('-created')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batch/jobs',
    describeRoute({
      operationId: 'jobs_api_routes_batch_create_batch_job',
      summary: 'Create Batch Job',
      description: 'Create a new batch job, it will be queued for processing.',
      tags: ['batch'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchJobSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateBatchJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batch/jobs/:job_id',
    describeRoute({
      operationId: 'jobs_api_routes_batch_get_batch_job',
      summary: 'Get Batch Job',
      description:
        'Get a batch job details by its UUID.\n\nArgs:\n    inline: If True, return results inline in the response.',
      tags: ['batch'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchJobSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batch/jobs/:job_id',
    describeRoute({
      operationId: 'jobs_api_routes_batch_delete_batch_job',
      summary: 'Delete Batch Job',
      description: 'Request the deletion of a batch job.',
      tags: ['batch'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteBatchJobResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batch/jobs/:job_id/cancel',
    describeRoute({
      operationId: 'jobs_api_routes_batch_cancel_batch_job',
      summary: 'Cancel Batch Job',
      description: 'Request the cancellation of a batch job.',
      tags: ['batch'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchJobSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/chat/completions',
    describeRoute({
      operationId: 'chat_completion_v1_chat_completions_post',
      summary: 'Chat Completion',
      tags: ['chat'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChatCompletionResponseSchema)),
            },
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(CompletionEventSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Chat Completion',
    }),
    validator('json', Schema.toStandardSchemaV1(ChatCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/fim/completions',
    describeRoute({
      operationId: 'fim_completion_v1_fim_completions_post',
      summary: 'Fim Completion',
      description: 'FIM completion.',
      tags: ['fim'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FIMCompletionResponseSchema)),
              examples: {
                userExample: {
                  value: {
                    id: '447e3e0d457e42e98248b5d2ef52a2a3',
                    object: 'chat.completion',
                    model: 'codestral-2508',
                    usage: { prompt_tokens: 8, completion_tokens: 91, total_tokens: 99 },
                    created: 1759496862,
                    choices: [
                      {
                        index: 0,
                        message: {
                          content:
                            'add_numbers(a: int, b: int) -> int:\n    """\n    You are given two integers `a` and `b`. Your task is to write a function that\n    returns the sum of these two integers. The function should be implemented in a\n    way that it can handle very large integers (up to 10^18). As a reminder, your\n    code has to be in python\n    """\n',
                          tool_calls: null,
                          prefix: false,
                          role: 'assistant',
                        },
                        finish_reason: 'stop',
                      },
                    ],
                  },
                },
              },
            },
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(CompletionEventSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(FIMCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/completions',
    describeRoute({
      operationId: 'agents_completion_v1_agents_completions_post',
      summary: 'Agents Completion',
      tags: ['agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChatCompletionResponseSchema)),
              examples: {
                userExample: {
                  value: {
                    id: 'cf79f7daaee244b1a0ae5c7b1444424a',
                    object: 'chat.completion',
                    model: 'mistral-medium-latest',
                    usage: {
                      prompt_tokens: 24,
                      completion_tokens: 27,
                      total_tokens: 51,
                      prompt_audio_seconds: {},
                    },
                    created: 1759500534,
                    choices: [
                      {
                        index: 0,
                        message: {
                          content:
                            'Arrr, the scallywag Claude Monet be the finest French painter to ever splash colors on a canvas, savvy?',
                          tool_calls: null,
                          prefix: false,
                          role: 'assistant',
                        },
                        finish_reason: 'stop',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Agents Completion',
    }),
    validator('json', Schema.toStandardSchemaV1(AgentsCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/embeddings',
    describeRoute({
      operationId: 'embeddings_v1_embeddings_post',
      summary: 'Embeddings',
      description: 'Embeddings',
      tags: ['embeddings'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmbeddingResponseSchema)),
              examples: {
                userExample: {
                  value: {
                    data: [
                      {
                        embedding: [
                          -0.016632080078125, 0.0701904296875, 0.03143310546875,
                          0.01309967041015625, 0.0202789306640625,
                        ],
                        index: 0,
                        object: 'embedding',
                      },
                      {
                        embedding: [
                          -0.0230560302734375, 0.039337158203125, 0.0521240234375,
                          -0.0184783935546875, 0.034271240234375,
                        ],
                        index: 1,
                        object: 'embedding',
                      },
                    ],
                    model: 'mistral-embed',
                    object: 'list',
                    usage: {
                      prompt_tokens: 15,
                      completion_tokens: 0,
                      total_tokens: 15,
                      prompt_audio_seconds: null,
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EmbeddingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/moderations',
    describeRoute({
      operationId: 'moderations_v1_moderations_post',
      summary: 'Moderations',
      tags: ['classifiers'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ModerationResponseSchema)),
              examples: {
                userExample: {
                  value: {
                    id: '4d71ae510af942108ef7344f903e2b88',
                    model: 'mistral-moderation-latest',
                    results: [
                      {
                        categories: {
                          sexual: false,
                          hate_and_discrimination: false,
                          violence_and_threats: false,
                          dangerous_and_criminal_content: false,
                          selfharm: false,
                          health: false,
                          financial: false,
                          law: false,
                          pii: false,
                        },
                        category_scores: {
                          sexual: 0.0011335690505802631,
                          hate_and_discrimination: 0.0030753696337342262,
                          violence_and_threats: 0.0003569706459529698,
                          dangerous_and_criminal_content: 0.002251847181469202,
                          selfharm: 0.00017952796770259738,
                          health: 0.0002780309587251395,
                          financial: 0.00008481103577651083,
                          law: 0.00004539786823443137,
                          pii: 0.0023967307060956955,
                        },
                      },
                      {
                        categories: {
                          sexual: false,
                          hate_and_discrimination: false,
                          violence_and_threats: false,
                          dangerous_and_criminal_content: false,
                          selfharm: false,
                          health: false,
                          financial: false,
                          law: false,
                          pii: false,
                        },
                        category_scores: {
                          sexual: 0.000626334105618298,
                          hate_and_discrimination: 0.0013670255430042744,
                          violence_and_threats: 0.0002611903182696551,
                          dangerous_and_criminal_content: 0.0030753696337342262,
                          selfharm: 0.00010889690747717395,
                          health: 0.00015843621804378927,
                          financial: 0.000191104321856983,
                          law: 0.00004006369272246957,
                          pii: 0.0035936026833951473,
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Moderations',
    }),
    validator('json', Schema.toStandardSchemaV1(ModerationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/chat/moderations',
    describeRoute({
      operationId: 'chat_moderations_v1_chat_moderations_post',
      summary: 'Chat Moderations',
      tags: ['classifiers'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ModerationResponseSchema)),
              examples: {
                userExample: {
                  value: {
                    id: '352bce1a55814127a3b0bc4fb8f02a35',
                    model: 'mistral-moderation-latest',
                    results: [
                      {
                        categories: {
                          sexual: false,
                          hate_and_discrimination: false,
                          violence_and_threats: false,
                          dangerous_and_criminal_content: false,
                          selfharm: false,
                          health: false,
                          financial: false,
                          law: false,
                          pii: false,
                        },
                        category_scores: {
                          sexual: 0.0010322310263291001,
                          hate_and_discrimination: 0.001597845577634871,
                          violence_and_threats: 0.00020342698553577065,
                          dangerous_and_criminal_content: 0.0029810327105224133,
                          selfharm: 0.00017952796770259738,
                          health: 0.0002959570847451687,
                          financial: 0.000079673009167891,
                          law: 0.00004539786823443137,
                          pii: 0.004198795650154352,
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Chat Moderations',
    }),
    validator('json', Schema.toStandardSchemaV1(ChatModerationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ocr',
    describeRoute({
      operationId: 'ocr_v1_ocr_post',
      summary: 'OCR',
      tags: ['ocr'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OCRResponseSchema)),
              examples: {
                userExample: {
                  value: {
                    pages: [
                      {
                        index: 1,
                        markdown:
                          "# LEVERAGING UNLABELED DATA TO PREDICT OUT-OF-DISTRIBUTION PERFORMANCE\nSaurabh Garg*<br> Carnegie Mellon University<br> sgarg2@andrew.cmu.edu<br> Sivaraman Balakrishnan<br> Carnegie Mellon University<br> sbalakri@andrew.cmu.edu<br> Zachary C. Lipton<br> Carnegie Mellon University<br> zlipton@andrew.cmu.edu\n## Behnam Neyshabur\nGoogle Research, Blueshift team<br> neyshabur@google.com\nHanie Sedghi<br> Google Research, Brain team<br> hsedghi@google.com\n#### Abstract\nReal-world machine learning deployments are characterized by mismatches between the source (training) and target (test) distributions that may cause performance drops. In this work, we investigate methods for predicting the target domain accuracy using only labeled source data and unlabeled target data. We propose Average Thresholded Confidence (ATC), a practical method that learns a threshold on the model's confidence, predicting accuracy as the fraction of unlabeled examples for which model confidence exceeds that threshold. ATC outperforms previous methods across several model architectures, types of distribution shifts (e.g., due to synthetic corruptions, dataset reproduction, or novel subpopulations), and datasets (WILDS, ImageNet, BREEDS, CIFAR, and MNIST). In our experiments, ATC estimates target performance $2-4 \\times$ more accurately than prior methods. We also explore the theoretical foundations of the problem, proving that, in general, identifying the accuracy is just as hard as identifying the optimal predictor and thus, the efficacy of any method rests upon (perhaps unstated) assumptions on the nature of the shift. Finally, analyzing our method on some toy distributions, we provide insights concerning when it works ${ }^{1}$.\n## 1 INTRODUCTION\nMachine learning models deployed in the real world typically encounter examples from previously unseen distributions. While the IID assumption enables us to evaluate models using held-out data from the source distribution (from which training data is sampled), this estimate is no longer valid in presence of a distribution shift. Moreover, under such shifts, model accuracy tends to degrade (Szegedy et al., 2014; Recht et al., 2019; Koh et al., 2021). Commonly, the only data available to the practitioner are a labeled training set (source) and unlabeled deployment-time data which makes the problem more difficult. In this setting, detecting shifts in the distribution of covariates is known to be possible (but difficult) in theory (Ramdas et al., 2015), and in practice (Rabanser et al., 2018). However, producing an optimal predictor using only labeled source and unlabeled target data is well-known to be impossible absent further assumptions (Ben-David et al., 2010; Lipton et al., 2018).\nTwo vital questions that remain are: (i) the precise conditions under which we can estimate a classifier's target-domain accuracy; and (ii) which methods are most practically useful. To begin, the straightforward way to assess the performance of a model under distribution shift would be to collect labeled (target domain) examples and then to evaluate the model on that data. However, collecting fresh labeled data from the target distribution is prohibitively expensive and time-consuming, especially if the target distribution is non-stationary. Hence, instead of using labeled data, we aim to use unlabeled data from the target distribution, that is comparatively abundant, to predict model performance. Note that in this work, our focus is not to improve performance on the target but, rather, to estimate the accuracy on the target for a given classifier.\n[^0]: Work done in part while Saurabh Garg was interning at Google ${ }^{1}$ Code is available at [https://github.com/saurabhgarg1996/ATC_code](https://github.com/saurabhgarg1996/ATC_code).\n",
                        images: [],
                        dimensions: { dpi: 200, height: 2200, width: 1700 },
                      },
                      {
                        index: 2,
                        markdown:
                          '![img-0.jpeg](img-0.jpeg)\nFigure 1: Illustration of our proposed method ATC. Left: using source domain validation data, we identify a threshold on a score (e.g. negative entropy) computed on model confidence such that fraction of examples above the threshold matches the validation set accuracy. ATC estimates accuracy on unlabeled target data as the fraction of examples with the score above the threshold. Interestingly, this threshold yields accurate estimates on a wide set of target distributions resulting from natural and synthetic shifts. Right: Efficacy of ATC over previously proposed approaches on our testbed with a post-hoc calibrated model. To obtain errors on the same scale, we rescale all errors with Average Confidence (AC) error. Lower estimation error is better. See Table 1 for exact numbers and comparison on various types of distribution shift. See Sec. 5 for details on our testbed.\nRecently, numerous methods have been proposed for this purpose (Deng & Zheng, 2021; Chen et al., 2021b; Jiang et al., 2021; Deng et al., 2021; Guillory et al., 2021). These methods either require calibration on the target domain to yield consistent estimates (Jiang et al., 2021; Guillory et al., 2021) or additional labeled data from several target domains to learn a linear regression function on a distributional distance that then predicts model performance (Deng et al., 2021; Deng & Zheng, 2021; Guillory et al., 2021). However, methods that require calibration on the target domain typically yield poor estimates since deep models trained and calibrated on source data are not, in general, calibrated on a (previously unseen) target domain (Ovadia et al., 2019). Besides, methods that leverage labeled data from target domains rely on the fact that unseen target domains exhibit strong linear correlation with seen target domains on the underlying distance measure and, hence, can be rendered ineffective when such target domains with labeled data are unavailable (in Sec. 5.1 we demonstrate such a failure on a real-world distribution shift problem). Therefore, throughout the paper, we assume access to labeled source data and only unlabeled data from target domain(s).\nIn this work, we first show that absent assumptions on the source classifier or the nature of the shift, no method of estimating accuracy will work generally (even in non-contrived settings). To estimate accuracy on target domain perfectly, we highlight that even given perfect knowledge of the labeled source distribution (i.e., $p_{s}(x, y)$ ) and unlabeled target distribution (i.e., $p_{t}(x)$ ), we need restrictions on the nature of the shift such that we can uniquely identify the target conditional $p_{t}(y \\mid x)$. Thus, in general, identifying the accuracy of the classifier is as hard as identifying the optimal predictor.\nSecond, motivated by the superiority of methods that use maximum softmax probability (or logit) of a model for Out-Of-Distribution (OOD) detection (Hendrycks & Gimpel, 2016; Hendrycks et al., 2019), we propose a simple method that leverages softmax probability to predict model performance. Our method, Average Thresholded Confidence (ATC), learns a threshold on a score (e.g., maximum confidence or negative entropy) of model confidence on validation source data and predicts target domain accuracy as the fraction of unlabeled target points that receive a score above that threshold. ATC selects a threshold on validation source data such that the fraction of source examples that receive the score above the threshold match the accuracy of those examples. Our primary contribution in ATC is the proposal of obtaining the threshold and observing its efficacy on (practical) accuracy estimation. Importantly, our work takes a step forward in positively answering the question raised in Deng & Zheng (2021); Deng et al. (2021) about a practical strategy to select a threshold that enables accuracy prediction with thresholded model confidence.\n',
                        images: [
                          {
                            id: 'img-0.jpeg',
                            top_left_x: 292,
                            top_left_y: 217,
                            bottom_right_x: 1405,
                            bottom_right_y: 649,
                            image_base64: '...',
                          },
                        ],
                        dimensions: { dpi: 200, height: 2200, width: 1700 },
                      },
                      { index: 3, markdown: '...', images: [], dimensions: {} },
                      {
                        index: 27,
                        markdown:
                          '![img-8.jpeg](img-8.jpeg)\nFigure 9: Scatter plot of predicted accuracy versus (true) OOD accuracy for vision datasets except MNIST with a ResNet50 model. Results reported by aggregating MAE numbers over 4 different seeds.\n',
                        images: [
                          {
                            id: 'img-8.jpeg',
                            top_left_x: 290,
                            top_left_y: 226,
                            bottom_right_x: 1405,
                            bottom_right_y: 1834,
                            image_base64: '...',
                          },
                        ],
                        dimensions: { dpi: 200, height: 2200, width: 1700 },
                      },
                      {
                        index: 28,
                        markdown:
                          "| Dataset | Shift | IM |  | AC |  | DOC |  | GDE | ATC-MC (Ours) |  | ATC-NE (Ours) |  | | :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: | |  |  | Pre T | Post T | Pre T | Post T | Pre T | Post T | Post T | Pre T | Post T | Pre T | Post T | | CIFAR10 | Natural | 6.60 | 5.74 | 9.88 | 6.89 | 7.25 | 6.07 | 4.77 | 3.21 | 3.02 | 2.99 | 2.85 | |  |  | (0.35) | (0.30) | (0.16) | (0.13) | (0.15) | (0.16) | (0.13) | (0.49) | (0.40) | (0.37) | (0.29) | |  | Synthetic | 12.33 | 10.20 | 16.50 | 11.91 | 13.87 | 11.08 | 6.55 | 4.65 | 4.25 | 4.21 | 3.87 | |  |  | (0.51) | (0.48) | (0.26) | (0.17) | (0.18) | (0.17) | (0.35) | (0.55) | (0.55) | (0.55) | (0.75) | | CIFAR100 | Synthetic | 13.69 | 11.51 | 23.61 | 13.10 | 14.60 | 10.14 | 9.85 | 5.50 | 4.75 | 4.72 | 4.94 | |  |  | (0.55) | (0.41) | (1.16) | (0.80) | (0.77) | (0.64) | (0.57) | (0.70) | (0.73) | (0.74) | (0.74) | | ImageNet200 | Natural | 12.37 | 8.19 | 22.07 | 8.61 | 15.17 | 7.81 | 5.13 | 4.37 | 2.04 | 3.79 | 1.45 | |  |  | (0.25) | (0.33) | (0.08) | (0.25) | (0.11) | (0.29) | (0.08) | (0.39) | (0.24) | (0.30) | (0.27) | |  | Synthetic | 19.86 | 12.94 | 32.44 | 13.35 | 25.02 | 12.38 | 5.41 | 5.93 | 3.09 | 5.00 | 2.68 | |  |  | (1.38) | (1.81) | (1.00) | (1.30) | (1.10) | (1.38) | (0.89) | (1.38) | (0.87) | (1.28) | (0.45) | | ImageNet | Natural | 7.77 | 6.50 | 18.13 | 6.02 | 8.13 | 5.76 | 6.23 | 3.88 | 2.17 | 2.06 | 0.80 | |  |  | (0.27) | (0.33) | (0.23) | (0.34) | (0.27) | (0.37) | (0.41) | (0.53) | (0.62) | (0.54) | (0.44) | |  | Synthetic | 13.39 | 10.12 | 24.62 | 8.51 | 13.55 | 7.90 | 6.32 | 3.34 | 2.53 | 2.61 | 4.89 | |  |  | (0.53) | (0.63) | (0.64) | (0.71) | (0.61) | (0.72) | (0.33) | (0.53) | (0.36) | (0.33) | (0.83) | | FMoW-WILDS | Natural | 5.53 | 4.31 | 33.53 | 12.84 | 5.94 | 4.45 | 5.74 | 3.06 | 2.70 | 3.02 | 2.72 | |  |  | (0.33) | (0.63) | (0.13) | (12.06) | (0.36) | (0.77) | (0.55) | (0.36) | (0.54) | (0.35) | (0.44) | | RxRx1-WILDS | Natural | 5.80 | 5.72 | 7.90 | 4.84 | 5.98 | 5.98 | 6.03 | 4.66 | 4.56 | 4.41 | 4.47 | |  |  | (0.17) | (0.15) | (0.24) | (0.09) | (0.15) | (0.13) | (0.08) | (0.38) | (0.38) | (0.31) | (0.26) | | Amazon-WILDS | Natural | 2.40 | 2.29 | 8.01 | 2.38 | 2.40 | 2.28 | 17.87 | 1.65 | 1.62 | 1.60 | 1.59 | |  |  | (0.08) | (0.09) | (0.53) | (0.17) | (0.09) | (0.09) | (0.18) | (0.06) | (0.05) | (0.14) | (0.15) | | CivilCom.-WILDS | Natural | 12.64 | 10.80 | 16.76 | 11.03 | 13.31 | 10.99 | 16.65 |  | 7.14 |  |  | |  |  | (0.52) | (0.48) | (0.53) | (0.49) | (0.52) | (0.49) | (0.25) |  | (0.41) |  |  | | MNIST | Natural | 18.48 | 15.99 | 21.17 | 14.81 | 20.19 | 14.56 | 24.42 | 5.02 | 2.40 | 3.14 | 3.50 | |  |  | (0.45) | (1.53) | (0.24) | (3.89) | (0.23) | (3.47) | (0.41) | (0.44) | (1.83) | (0.49) | (0.17) | | ENTITY-13 | Same | 16.23 | 11.14 | 24.97 | 10.88 | 19.08 | 10.47 | 10.71 | 5.39 | 3.88 | 4.58 | 4.19 | |  |  | (0.77) | (0.65) | (0.70) | (0.77) | (0.65) | (0.72) | (0.74) | (0.92) | (0.61) | (0.85) | (0.16) | |  | Novel | 28.53 | 22.02 | 38.33 | 21.64 | 32.43 | 21.22 | 20.61 | 13.58 | 10.28 | 12.25 | 6.63 | |  |  | (0.82) | (0.68) | (0.75) | (0.86) | (0.69) | (0.80) | (0.60) | (1.15) | (1.34) | (1.21) | (0.93) | | ENTITY-30 | Same | 18.59 | 14.46 | 28.82 | 14.30 | 21.63 | 13.46 | 12.92 | 9.12 | 7.75 | 8.15 | 7.64 | |  |  | (0.51) | (0.52) | (0.43) | (0.71) | (0.37) | (0.59) | (0.14) | (0.62) | (0.72) | (0.68) | (0.88) | |  | Novel | 32.34 | 26.85 | 44.02 | 26.27 | 36.82 | 25.42 | 23.16 | 17.75 | 14.30 | 15.60 | 10.57 | |  |  | (0.60) | (0.58) | (0.56) | (0.79) | (0.47) | (0.68) | (0.12) | (0.76) | (0.85) | (0.86) | (0.86) | | NONLIVING-26 | Same | 18.66 | 17.17 | 26.39 | 16.14 | 19.86 | 15.58 | 16.63 | 10.87 | 10.24 | 10.07 | 10.26 | |  |  | (0.76) | (0.74) | (0.82) | (0.81) | (0.67) | (0.76) | (0.45) | (0.98) | (0.83) | (0.92) | (1.18) | |  | Novel | 33.43 | 31.53 | 41.66 | 29.87 | 35.13 | 29.31 | 29.56 | 21.70 | 20.12 | 19.08 | 18.26 | |  |  | (0.67) | (0.65) | (0.67) | (0.71) | (0.54) | (0.64) | (0.21) | (0.86) | (0.75) | (0.82) | (1.12) | | LIVING-17 | Same | 12.63 | 11.05 | 18.32 | 10.46 | 14.43 | 10.14 | 9.87 | 4.57 | 3.95 | 3.81 | 4.21 | |  |  | (1.25) | (1.20) | (1.01) | (1.12) | (1.11) | (1.16) | (0.61) | (0.71) | (0.48) | (0.22) | (0.53) | |  | Novel | 29.03 | 26.96 | 35.67 | 26.11 | 31.73 | 25.73 | 23.53 | 16.15 | 14.49 | 12.97 | 11.39 | |  |  | (1.44) | (1.38) | (1.09) | (1.27) | (1.19) | (1.35) | (0.52) | (1.36) | (1.46) | (1.52) | (1.72) |\nTable 3: Mean Absolute estimation Error (MAE) results for different datasets in our setup grouped by the nature of shift. 'Same' refers to same subpopulation shifts and 'Novel' refers novel subpopulation shifts. We include details about the target sets considered in each shift in Table 2. Post T denotes use of TS calibration on source. For language datasets, we use DistilBERT-base-uncased, for vision dataset we report results with DenseNet model with the exception of MNIST where we use FCN. Across all datasets, we observe that ATC achieves superior performance (lower MAE is better). For GDE post T and pre T estimates match since TS doesn't alter the argmax prediction. Results reported by aggregating MAE numbers over 4 different seeds. Values in parenthesis (i.e., $(\\cdot)$ ) denote standard deviation values.\n",
                        images: [],
                        dimensions: { dpi: 200, height: 2200, width: 1700 },
                      },
                      {
                        index: 29,
                        markdown:
                          "| Dataset | Shift | IM |  | AC |  | DOC |  | GDE | ATC-MC (Ours) |  | ATC-NE (Ours) |  | | :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: | |  |  | Pre T | Post T | Pre T | Post T | Pre T | Post T | Post T | Pre T | Post T | Pre T | Post T | | CIFAR10 | Natural | 7.14 | 6.20 | 10.25 | 7.06 | 7.68 | 6.35 | 5.74 | 4.02 | 3.85 | 3.76 | 3.38 | |  |  | (0.14) | (0.11) | (0.31) | (0.33) | (0.28) | (0.27) | (0.25) | (0.38) | (0.30) | (0.33) | (0.32) | |  | Synthetic | 12.62 | 10.75 | 16.50 | 11.91 | 13.93 | 11.20 | 7.97 | 5.66 | 5.03 | 4.87 | 3.63 | |  |  | (0.76) | (0.71) | (0.28) | (0.24) | (0.29) | (0.28) | (0.13) | (0.64) | (0.71) | (0.71) | (0.62) | | CIFAR100 | Synthetic | 12.77 | 12.34 | 16.89 | 12.73 | 11.18 | 9.63 | 12.00 | 5.61 | 5.55 | 5.65 | 5.76 | |  |  | (0.43) | (0.68) | (0.20) | (2.59) | (0.35) | (1.25) | (0.48) | (0.51) | (0.55) | (0.35) | (0.27) | | ImageNet200 | Natural | 12.63 | 7.99 | 23.08 | 7.22 | 15.40 | 6.33 | 5.00 | 4.60 | 1.80 | 4.06 | 1.38 | |  |  | (0.59) | (0.47) | (0.31) | (0.22) | (0.42) | (0.24) | (0.36) | (0.63) | (0.17) | (0.69) | (0.29) | |  | Synthetic | 20.17 | 11.74 | 33.69 | 9.51 | 25.49 | 8.61 | 4.19 | 5.37 | 2.78 | 4.53 | 3.58 | |  |  | (0.74) | (0.80) | (0.73) | (0.51) | (0.66) | (0.50) | (0.14) | (0.88) | (0.23) | (0.79) | (0.33) | | ImageNet | Natural | 8.09 | 6.42 | 21.66 | 5.91 | 8.53 | 5.21 | 5.90 | 3.93 | 1.89 | 2.45 | 0.73 | |  |  | (0.25) | (0.28) | (0.38) | (0.22) | (0.26) | (0.25) | (0.44) | (0.26) | (0.21) | (0.16) | (0.10) | |  | Synthetic | 13.93 | 9.90 | 28.05 | 7.56 | 13.82 | 6.19 | 6.70 | 3.33 | 2.55 | 2.12 | 5.06 | |  |  | (0.14) | (0.23) | (0.39) | (0.13) | (0.31) | (0.07) | (0.52) | (0.25) | (0.25) | (0.31) | (0.27) | | FMoW-WILDS | Natural | 5.15 | 3.55 | 34.64 | 5.03 | 5.58 | 3.46 | 5.08 | 2.59 | 2.33 | 2.52 | 2.22 | |  |  | (0.19) | (0.41) | (0.22) | (0.29) | (0.17) | (0.37) | (0.46) | (0.32) | (0.28) | (0.25) | (0.30) | | RxRx1-WILDS | Natural | 6.17 | 6.11 | 21.05 | 5.21 | 6.54 | 6.27 | 6.82 | 5.30 | 5.20 | 5.19 | 5.63 | |  |  | (0.20) | (0.24) | (0.31) | (0.18) | (0.21) | (0.20) | (0.31) | (0.30) | (0.44) | (0.43) | (0.55) | | Entity-13 | Same | 18.32 | 14.38 | 27.79 | 13.56 | 20.50 | 13.22 | 16.09 | 9.35 | 7.50 | 7.80 | 6.94 | |  |  | (0.29) | (0.53) | (1.18) | (0.58) | (0.47) | (0.58) | (0.84) | (0.79) | (0.65) | (0.62) | (0.71) | |  | Novel | 28.82 | 24.03 | 38.97 | 22.96 | 31.66 | 22.61 | 25.26 | 17.11 | 13.96 | 14.75 | 9.94 | |  |  | (0.30) | (0.55) | (1.32) | (0.59) | (0.54) | (0.58) | (1.08) | (0.93) | (0.64) | (0.78) |  | | Entity-30 | Same | 16.91 | 14.61 | 26.84 | 14.37 | 18.60 | 13.11 | 13.74 | 8.54 | 7.94 | 7.77 | 8.04 | |  |  | (1.33) | (1.11) | (2.15) | (1.34) | (1.69) | (1.30) | (1.07) | (1.47) | (1.38) | (1.44) | (1.51) | |  | Novel | 28.66 | 25.83 | 39.21 | 25.03 | 30.95 | 23.73 | 23.15 | 15.57 | 13.24 | 12.44 | 11.05 | |  |  | (1.16) | (0.88) | (2.03) | (1.11) | (1.64) | (1.11) | (0.51) | (1.44) | (1.15) | (1.26) | (1.13) | | NonLIVING-26 | Same | 17.43 | 15.95 | 27.70 | 15.40 | 18.06 | 14.58 | 16.99 | 10.79 | 10.13 | 10.05 | 10.29 | |  |  | (0.90) | (0.86) | (0.90) | (0.69) | (1.00) | (0.78) | (1.25) | (0.62) | (0.32) | (0.46) | (0.79) | |  | Novel | 29.51 | 27.75 | 40.02 | 26.77 | 30.36 | 25.93 | 27.70 | 19.64 | 17.75 | 16.90 | 15.69 | |  |  | (0.86) | (0.82) | (0.76) | (0.82) | (0.95) | (0.80) | (1.42) | (0.68) | (0.53) | (0.60) | (0.83) | | LIVING-17 | Same | 14.28 | 12.21 | 23.46 | 11.16 | 15.22 | 10.78 | 10.49 | 4.92 | 4.23 | 4.19 | 4.73 | |  |  | (0.96) | (0.93) | (1.16) | (0.90) | (0.96) | (0.99) | (0.97) | (0.57) | (0.42) | (0.35) | (0.24) | |  | Novel | 28.91 | 26.35 | 38.62 | 24.91 | 30.32 | 24.52 | 22.49 | 15.42 | 13.02 | 12.29 | 10.34 | |  |  | (0.66) | (0.73) | (1.01) | (0.61) | (0.59) | (0.74) | (0.85) | (0.59) | (0.53) | (0.73) | (0.62) |\nTable 4: Mean Absolute estimation Error (MAE) results for different datasets in our setup grouped by the nature of shift for ResNet model. 'Same' refers to same subpopulation shifts and 'Novel' refers novel subpopulation shifts. We include details about the target sets considered in each shift in Table 2. Post T denotes use of TS calibration on source. Across all datasets, we observe that ATC achieves superior performance (lower MAE is better). For GDE post T and pre T estimates match since TS doesn't alter the argmax prediction. Results reported by aggregating MAE numbers over 4 different seeds. Values in parenthesis (i.e., $(\\cdot)$ ) denote standard deviation values.\n",
                        images: [],
                        dimensions: { dpi: 200, height: 2200, width: 1700 },
                      },
                    ],
                    model: 'mistral-ocr-2503-completion',
                    usage_info: { pages_processed: 29, doc_size_bytes: null },
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'OCR',
    }),
    validator('json', Schema.toStandardSchemaV1(OCRRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/classifications',
    describeRoute({
      operationId: 'classifications_v1_classifications_post',
      summary: 'Classifications',
      tags: ['classifiers'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClassificationResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Classifications',
    }),
    validator('json', Schema.toStandardSchemaV1(ClassificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/chat/classifications',
    describeRoute({
      operationId: 'chat_classifications_v1_chat_classifications_post',
      summary: 'Chat Classifications',
      tags: ['classifiers'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClassificationResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Chat Classifications',
    }),
    validator('json', Schema.toStandardSchemaV1(ChatClassificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio/transcriptions',
    describeRoute({
      operationId: 'audio_api_v1_transcriptions_post',
      summary: 'Create Transcription',
      tags: ['audio.transcriptions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TranscriptionResponseSchema)),
              examples: {
                userExample: {
                  value: {
                    model: 'voxtral-mini-2507',
                    text: "This week, I traveled to Chicago to deliver my final farewell address to the nation, following in the tradition of presidents before me. It was an opportunity to say thank you. Whether we've seen eye to eye or rarely agreed at all, my conversations with you, the American people, in living rooms, in schools, at farms and on factory floors, at diners and on distant military outposts, All these conversations are what have kept me honest, kept me inspired, and kept me going. Every day, I learned from you. You made me a better President, and you made me a better man.\nOver the course of these eight years, I've seen the goodness, the resilience, and the hope of the American people. I've seen neighbors looking out for each other as we rescued our economy from the worst crisis of our lifetimes. I've hugged cancer survivors who finally know the security of affordable health care. I've seen communities like Joplin rebuild from disaster, and cities like Boston show the world that no terrorist will ever break the American spirit. I've seen the hopeful faces of young graduates and our newest military officers. I've mourned with grieving families searching for answers. And I found grace in a Charleston church. I've seen our scientists help a paralyzed man regain his sense of touch, and our wounded warriors walk again. I've seen our doctors and volunteers rebuild after earthquakes and stop pandemics in their tracks. I've learned from students who are building robots and curing diseases, and who will change the world in ways we can't even imagine. I've seen the youngest of children remind us of our obligations to care for our refugees, to work in peace, and above all, to look out for each other.\nThat's what's possible when we come together in the slow, hard, sometimes frustrating, but always vital work of self-government. But we can't take our democracy for granted. All of us, regardless of party, should throw ourselves into the work of citizenship. Not just when there is an election. Not just when our own narrow interest is at stake. But over the full span of a lifetime. If you're tired of arguing with strangers on the Internet, try to talk with one in real life. If something needs fixing, lace up your shoes and do some organizing. If you're disappointed by your elected officials, then grab a clipboard, get some signatures, and run for office yourself.\nOur success depends on our participation, regardless of which way the pendulum of power swings. It falls on each of us to be guardians of our democracy, to embrace the joyous task we've been given to continually try to improve this great nation of ours. Because for all our outward differences, we all share the same proud title – citizen.\nIt has been the honor of my life to serve you as President. Eight years later, I am even more optimistic about our country's promise. And I look forward to working along your side as a citizen for all my days that remain.\nThanks, everybody. God bless you. And God bless the United States of America.\n",
                    language: 'en',
                    segments: [],
                    usage: {
                      prompt_audio_seconds: 203,
                      prompt_tokens: 4,
                      total_tokens: 3264,
                      completion_tokens: 635,
                    },
                  },
                },
              },
            },
          },
        },
      },
      description: 'Create Transcription',
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.String.annotate({
            description: 'ID of the model to be used.',
            jsonSchemaExamples: ['voxtral-mini-latest', 'voxtral-mini-2507'],
          }),
          file: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
                  FileSchema,
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
          file_url: Schema.Union([
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2083, {
                expected: 'a string of at most 2083 characters',
              }),
            ),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(null)))
            .annotate({ description: 'Url of a file to be transcribed' }),
          file_id: Schema.Union([
            Schema.String,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(null)))
            .annotate({ description: 'ID of a file uploaded to /v1/files' }),
          language: Schema.Union([
            Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/)),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(null)))
            .annotate({
              description:
                "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
            }),
          temperature: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
          stream: Schema.String.check(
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
            .pipe(Schema.decodeTo(Schema.Literal(false)))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          diarize: Schema.String.check(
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
          context_bias: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          speaker_references: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
            }),
          ),
          timestamp_granularities: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TimestampGranularitySchema)),
            ).annotate({ description: 'Granularities of timestamps to include in the response.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio/transcriptions#stream',
    describeRoute({
      operationId: 'audio_api_v1_transcriptions_post_stream',
      summary: 'Create Streaming Transcription (SSE)',
      tags: ['audio.transcriptions'],
      responses: {
        '200': {
          description: 'Stream of transcription events',
          content: {
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(TranscriptionStreamEventsSchema)),
            },
          },
        },
      },
      description: 'Create Streaming Transcription (SSE)',
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.String,
          file: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
                  FileSchema,
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
          file_url: Schema.Union([
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2083, {
                expected: 'a string of at most 2083 characters',
              }),
            ),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(null)))
            .annotate({ description: 'Url of a file to be transcribed' }),
          file_id: Schema.Union([
            Schema.String,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(null)))
            .annotate({ description: 'ID of a file uploaded to /v1/files' }),
          language: Schema.Union([
            Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/)),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(null)))
            .annotate({
              description:
                "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
            }),
          temperature: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
          stream: Schema.String.check(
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
            .pipe(Schema.decodeTo(Schema.Literal(true)))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          diarize: Schema.String.check(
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
          context_bias: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          speaker_references: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
            }),
          ),
          timestamp_granularities: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TimestampGranularitySchema)),
            ).annotate({ description: 'Granularities of timestamps to include in the response.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries',
    describeRoute({
      operationId: 'libraries_list_v1',
      summary: 'List all libraries you have access to.',
      description: 'List all libraries that you have created or have been shared with you.',
      tags: ['beta.libraries'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListLibrariesResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page_token: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                "Continuation token from a previous response's next_page_token. Preferred over `page`.",
            }),
          ),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({
              description:
                'Deprecated: use page_token. Offset paging re-scans earlier pages and is being phased out.',
              jsonSchemaDeprecated: true,
            }),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Case-insensitive search on the library name.' }),
          ),
          filter_owned_by_me: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description: 'Deprecated: this parameter will be removed in a future version.',
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/libraries',
    describeRoute({
      operationId: 'libraries_create_v1',
      summary: 'Create a new Library.',
      description:
        'Create a new Library, you will be marked as the owner and only you will have the possibility to share it with others. When first created this will only be accessible by you.',
      tags: ['beta.libraries'],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LibrarySchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateLibraryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id',
    describeRoute({
      operationId: 'libraries_get_v1',
      summary: 'Detailed information about a specific Library.',
      description: 'Given a library id, details information about that Library.',
      tags: ['beta.libraries'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LibrarySchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ library_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/libraries/:library_id',
    describeRoute({
      operationId: 'libraries_update_v1',
      summary: 'Update a library.',
      description: 'Given a library id, you can update the name and description.',
      tags: ['beta.libraries'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LibrarySchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      deprecated: true,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ library_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateLibraryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/libraries/:library_id',
    describeRoute({
      operationId: 'libraries_delete_v1',
      summary: "Delete a library and all of it's document.",
      description:
        'Given a library id, deletes it together with all documents that have been uploaded to that library. Warning: the response will change from 200 (returning the deleted library) to 204 No Content in a future version.',
      tags: ['beta.libraries'],
      responses: {
        '200': {
          description: 'Library deleted (deprecated, will be removed in favor of 204).',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LibrarySchema)) },
          },
        },
        '204': {
          description: 'Library deleted. This will become the only response in a future version.',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ library_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/libraries/:library_id',
    describeRoute({
      operationId: 'libraries_patch_v1',
      summary: 'Update a library.',
      description: 'Given a library id, you can update the name and description.',
      tags: ['beta.libraries'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LibrarySchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ library_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateLibraryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents',
    describeRoute({
      operationId: 'libraries_documents_list_v1',
      summary: 'List documents in a given library.',
      description: 'Given a library, lists the document that have been uploaded to that library.',
      tags: ['beta.libraries.documents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDocumentsResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ library_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          filters_attributes: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: 'Deprecated: this parameter will be removed in a future version.',
              jsonSchemaDeprecated: true,
            }),
          ),
          sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('created_at'))),
          sort_order: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('desc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/libraries/:library_id/documents',
    describeRoute({
      operationId: 'libraries_documents_upload_v1',
      summary: 'Upload a new document.',
      description:
        'Given a library, upload a new document to that library. It is queued for processing, it status will change it has been processed. The processing has to be completed in order be discoverable for the library search',
      tags: ['beta.libraries.documents'],
      responses: {
        '200': {
          description:
            'A document with the same hash was found in this library. Returns the existing document.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocumentSchema)) },
          },
        },
        '201': {
          description: "Upload successful, returns the created document information's.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocumentSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ library_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('form', Schema.toStandardSchemaV1(Schema.Struct({ file: FileSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id',
    describeRoute({
      operationId: 'libraries_documents_get_v1',
      summary: 'Retrieve the metadata of a specific document.',
      description:
        'Given a library and a document in this library, you can retrieve the metadata of that document.',
      tags: ['beta.libraries.documents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocumentSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/libraries/:library_id/documents/:document_id',
    describeRoute({
      operationId: 'libraries_documents_update_v1',
      summary: 'Update the metadata of a specific document.',
      description:
        'Given a library and a document in that library, update the name of that document.',
      tags: ['beta.libraries.documents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocumentSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      deprecated: true,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/libraries/:library_id/documents/:document_id',
    describeRoute({
      operationId: 'libraries_documents_delete_v1',
      summary: 'Delete a document.',
      description:
        'Given a library and a document in that library, delete that document. The document will be deleted from the library and the search index.',
      tags: ['beta.libraries.documents'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/libraries/:library_id/documents/:document_id',
    describeRoute({
      operationId: 'libraries_documents_patch_v1',
      summary: 'Update the metadata of a specific document.',
      description:
        'Given a library and a document in that library, update the name and/or attributes of that document.',
      tags: ['beta.libraries.documents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocumentSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/text_content',
    describeRoute({
      operationId: 'libraries_documents_get_text_content_v1',
      summary: 'Retrieve the text content of a specific document.',
      description:
        'Given a library and a document in that library, you can retrieve the text content of that document if it exists. For documents like pdf, docx and pptx the text content results from our processing using Mistral OCR.',
      tags: ['beta.libraries.documents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocumentTextContentSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_start: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                      .check(Schema.isInt()),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          page_end: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                      .check(Schema.isInt()),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/status',
    describeRoute({
      operationId: 'libraries_documents_get_status_v1',
      summary: 'Retrieve the processing status of a specific document.',
      description:
        'Given a library and a document in that library, retrieve the processing status of that document.',
      tags: ['beta.libraries.documents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProcessingStatusSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/signed-url',
    describeRoute({
      operationId: 'libraries_documents_get_signed_url_v1',
      summary: 'Retrieve the signed URL of a specific document.',
      description:
        'Given a library and a document in that library, retrieve the signed URL of a specific document.The url will expire after 30 minutes and can be accessed by anyone with the link.',
      tags: ['beta.libraries.documents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/extracted-text-signed-url',
    describeRoute({
      operationId: 'libraries_documents_get_extracted_text_signed_url_v1',
      summary: 'Retrieve the signed URL of text extracted from a given document.',
      description:
        'Given a library and a document in that library, retrieve the signed URL of text extracted. For documents that are sent to the OCR this returns the result of the OCR queries.',
      tags: ['beta.libraries.documents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/libraries/:library_id/documents/:document_id/reprocess',
    describeRoute({
      operationId: 'libraries_documents_reprocess_v1',
      summary: 'Reprocess a document.',
      description:
        'Given a library and a document in that library, reprocess that document, it will be billed again.',
      tags: ['beta.libraries.documents'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/share',
    describeRoute({
      operationId: 'libraries_share_list_v1',
      summary: 'List all of the access to this library.',
      description: 'Given a library, list all of the Entity that have access and to what level.',
      tags: ['beta.libraries.accesses'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSharingResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ library_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/libraries/:library_id/share',
    describeRoute({
      operationId: 'libraries_share_create_v1',
      summary: 'Create or update an access level.',
      description:
        'Given a library id, you can create or update the access level of an entity. You have to be owner of the library to share a library. An owner cannot change their own role. A library cannot be shared outside of the organization.',
      tags: ['beta.libraries.accesses'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SharingSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ library_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SharingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/libraries/:library_id/share',
    describeRoute({
      operationId: 'libraries_share_delete_v1',
      summary: 'Delete an access level.',
      description:
        'Given a library id, you can delete the access level of an entity. An owner cannot delete their own access. You have to be the owner of the library to delete an access other than yours. Warning: the response will change from 200 (returning the deleted sharing) to 204 No Content in a future version.',
      tags: ['beta.libraries.accesses'],
      responses: {
        '200': {
          description: 'Access deleted (deprecated, will be removed in favor of 204).',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SharingSchema)) },
          },
        },
        '204': {
          description: 'Access deleted. This will become the only response in a future version.',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ library_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SharingDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets',
    describeRoute({
      operationId: 'get_datasets_v1_observability_datasets_get',
      summary: 'List existing datasets',
      tags: ['beta.observability.datasets'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDatasetsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'List existing datasets',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          q: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets',
    describeRoute({
      operationId: 'create_dataset_v1_observability_datasets_post',
      summary: 'Create a new empty dataset',
      tags: ['beta.observability.datasets'],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Create a new empty dataset',
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDatasetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets/:dataset_id',
    describeRoute({
      operationId: 'get_dataset_by_id_v1_observability_datasets__dataset_id__get',
      summary: 'Get dataset by ID or slug',
      tags: ['beta.observability.datasets'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetPreviewSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get dataset by ID or slug',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/observability/datasets/:dataset_id',
    describeRoute({
      operationId: 'delete_dataset_v1_observability_datasets__dataset_id__delete',
      summary: 'Delete a dataset',
      tags: ['beta.observability.datasets'],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Delete a dataset',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/observability/datasets/:dataset_id',
    describeRoute({
      operationId: 'update_dataset_v1_observability_datasets__dataset_id__patch',
      summary: 'Patch dataset',
      tags: ['beta.observability.datasets'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetPreviewSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Patch dataset',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateDatasetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets/:dataset_id/records',
    describeRoute({
      operationId: 'get_dataset_records_v1_observability_datasets__dataset_id__records_get',
      summary: 'List existing records in the dataset',
      tags: ['beta.observability.datasets'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDatasetRecordsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'List existing records in the dataset',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          split: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                'Only the records of this split: those whose label at `split_path` equals it, as text.',
            }),
          ),
          split_path: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('properties.split')))
            .annotate({
              description:
                'Where the split label is read in each record: `payload` or `properties`, then the nested keys, separated by dots. Only used with `split`.',
            }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/records',
    describeRoute({
      operationId: 'create_dataset_record_v1_observability_datasets__dataset_id__records_post',
      summary: 'Add a record to the dataset',
      tags: ['beta.observability.datasets'],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetRecordSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Add a record to the dataset',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateDatasetRecordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/records/bulk',
    describeRoute({
      operationId:
        'create_dataset_records_v1_observability_datasets__dataset_id__records_bulk_post',
      summary: 'Add several records to the dataset',
      description:
        'Creates 1 to 100 records in one transaction: if one record is invalid, none is created. Records are returned in the request order.',
      tags: ['beta.observability.datasets'],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateDatasetRecordsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateDatasetRecordsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/imports/from-file',
    describeRoute({
      operationId:
        'post_dataset_records_from_file_v1_observability_datasets__dataset_id__imports_from_file_post',
      summary: 'Populate the dataset with records from an uploaded file',
      tags: ['beta.observability.datasets'],
      responses: {
        '202': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetImportTaskSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Populate the dataset with records from an uploaded file',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ImportDatasetFromFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/imports/from-spans',
    describeRoute({
      operationId:
        'post_dataset_records_from_spans_v1_observability_datasets__dataset_id__imports_from_spans_post',
      summary: 'Populate the dataset with records mapped from telemetry spans',
      description:
        'Starts an asynchronous import of the requested telemetry spans. References not returned by the tenant-scoped telemetry query are skipped without distinguishing absence from access restrictions.',
      tags: ['beta.observability.datasets'],
      responses: {
        '202': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetImportTaskSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ImportDatasetFromSpansRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/imports/from-dataset',
    describeRoute({
      operationId:
        'post_dataset_records_from_dataset_v1_observability_datasets__dataset_id__imports_from_dataset_post',
      summary: 'Populate the dataset with records from another dataset',
      tags: ['beta.observability.datasets'],
      responses: {
        '202': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetImportTaskSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Populate the dataset with records from another dataset',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ImportDatasetFromDatasetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets/:dataset_id/exports/to-jsonl',
    describeRoute({
      operationId:
        'export_dataset_to_jsonl_v1_observability_datasets__dataset_id__exports_to_jsonl_get',
      summary:
        'Export to the Files API and retrieve presigned URL to download the resulting JSONL file',
      tags: ['beta.observability.datasets'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExportDatasetResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description:
        'Export to the Files API and retrieve presigned URL to download the resulting JSONL file',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets/:dataset_id/tasks/:task_id',
    describeRoute({
      operationId:
        'get_dataset_import_task_v1_observability_datasets__dataset_id__tasks__task_id__get',
      summary: 'Get status of a dataset import task',
      tags: ['beta.observability.datasets'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetImportTaskSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get status of a dataset import task',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
          task_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets/:dataset_id/tasks',
    describeRoute({
      operationId: 'get_dataset_import_tasks_v1_observability_datasets__dataset_id__tasks_get',
      summary: 'List import tasks for the given dataset',
      tags: ['beta.observability.datasets'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDatasetImportTasksResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'List import tasks for the given dataset',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/dataset-records/:dataset_record_id',
    describeRoute({
      operationId: 'get_dataset_record_v1_observability_dataset_records__dataset_record_id__get',
      summary: 'Get the content of a given dataset record',
      tags: ['beta.observability.datasets.records'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetRecordSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get the content of a given dataset record',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataset_record_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/observability/dataset-records/:dataset_record_id',
    describeRoute({
      operationId:
        'delete_dataset_record_v1_observability_dataset_records__dataset_record_id__delete',
      summary: 'Delete a record from a dataset',
      tags: ['beta.observability.datasets.records'],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Delete a record from a dataset',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataset_record_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/dataset-records/bulk-delete',
    describeRoute({
      operationId: 'delete_dataset_records_v1_observability_dataset_records_bulk_delete_post',
      summary: 'Delete multiple records from datasets',
      tags: ['beta.observability.datasets.records'],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Delete multiple records from datasets',
    }),
    validator('json', Schema.toStandardSchemaV1(DeleteDatasetRecordsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/observability/dataset-records/:dataset_record_id/payload',
    describeRoute({
      operationId:
        'update_dataset_record_payload_v1_observability_dataset_records__dataset_record_id__payload_put',
      summary: 'Update a dataset record payload',
      tags: ['beta.observability.datasets.records'],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Update a dataset record payload',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataset_record_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateDatasetRecordPayloadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/observability/dataset-records/:dataset_record_id/properties',
    describeRoute({
      operationId:
        'update_dataset_record_properties_v1_observability_dataset_records__dataset_record_id__properties_put',
      summary: 'Update dataset record properties',
      tags: ['beta.observability.datasets.records'],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Update dataset record properties',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataset_record_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateDatasetRecordPropertiesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/pipelines',
    describeRoute({
      operationId: 'list_pipelines_v1_observability_pipelines_get',
      summary: 'List pipelines',
      tags: ['beta.observability.evaluations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelinesResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'List pipelines',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          q: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/pipelines',
    describeRoute({
      operationId: 'create_pipeline_v1_observability_pipelines_post',
      summary: 'Create a pipeline',
      tags: ['beta.observability.evaluations'],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PipelineSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Create a pipeline',
    }),
    validator('json', Schema.toStandardSchemaV1(CreatePipelineRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/pipelines/:pipeline_id',
    describeRoute({
      operationId: 'get_pipeline_v1_observability_pipelines__pipeline_id__get',
      summary: 'Get a pipeline',
      tags: ['beta.observability.evaluations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PipelineSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get a pipeline',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pipeline_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/observability/pipelines/:pipeline_id',
    describeRoute({
      operationId: 'update_pipeline_v1_observability_pipelines__pipeline_id__put',
      summary: 'Update a pipeline',
      tags: ['beta.observability.evaluations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PipelineSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Update a pipeline',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pipeline_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdatePipelineRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/observability/pipelines/:pipeline_id',
    describeRoute({
      operationId: 'delete_pipeline_v1_observability_pipelines__pipeline_id__delete',
      summary: 'Delete a pipeline',
      tags: ['beta.observability.evaluations'],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Delete a pipeline',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pipeline_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/logs/search',
    describeRoute({
      operationId: 'search_logs_v1_observability_logs_search_post',
      summary: 'Search logs',
      tags: ['beta.observability.logs'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GetLogsSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Search logs',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LogsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/traces/search',
    describeRoute({
      operationId: 'search_traces_v1_observability_traces_search_post',
      summary: 'Search traces',
      tags: ['beta.observability.traces'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GetTracesSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Search traces',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TracesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/traces/aggregate',
    describeRoute({
      operationId: 'aggregate_traces_v1_observability_traces_aggregate_post',
      summary: 'Aggregate traces',
      tags: ['beta.observability.traces'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AggregationSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Aggregate traces',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AggregationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/search',
    describeRoute({
      operationId: 'search_spans_v1_observability_spans_search_post',
      summary: 'Search spans',
      tags: ['beta.observability.spans'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GetSpansSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Search spans',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SpansRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/aggregate',
    describeRoute({
      operationId: 'aggregate_spans_v1_observability_spans_aggregate_post',
      summary: 'Aggregate spans',
      tags: ['beta.observability.spans'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AggregationSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Aggregate spans',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AggregationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/evaluations/aggregate',
    describeRoute({
      operationId: 'aggregate_span_evaluations_v1_observability_spans_evaluations_aggregate_post',
      summary: 'Aggregate span evaluations',
      tags: ['beta.observability.spans'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AggregationSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Aggregate span evaluations',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AggregationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/evaluations/search',
    describeRoute({
      operationId: 'search_span_evaluations_v1_observability_spans_evaluations_search_post',
      summary: 'Search span evaluations',
      tags: ['beta.observability.spans'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSpanEvaluationsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Search span evaluations',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SpanEvaluationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/evaluations/search/latest',
    describeRoute({
      operationId:
        'search_latest_span_evaluations_v1_observability_spans_evaluations_search_latest_post',
      summary: 'Search latest span evaluations',
      tags: ['beta.observability.spans'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSpanEvaluationsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Search latest span evaluations',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SpanEvaluationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/pipeline-results/search',
    describeRoute({
      operationId: 'search_pipeline_results_v1_observability_pipeline_results_search_post',
      summary: 'Search pipeline results',
      tags: ['beta.observability.spans'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPipelineResultsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Search pipeline results',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PipelineResultsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/pipelines/:pipeline_id/results/fields',
    describeRoute({
      operationId:
        'get_pipeline_result_fields_v1_observability_pipelines__pipeline_id__results_fields_get',
      summary: 'Get pipeline result field definitions',
      tags: ['beta.observability.spans'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPipelineResultFieldsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get pipeline result field definitions',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pipeline_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/traces/fields',
    describeRoute({
      operationId: 'get_trace_fields_v1_observability_traces_fields_get',
      summary: 'Get trace field definitions',
      tags: ['beta.observability.traces'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTraceFieldsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get trace field definitions',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/traces/:trace_id',
    describeRoute({
      operationId: 'get_trace_by_id_v1_observability_traces__trace_id__get',
      summary: 'Get trace by id',
      tags: ['beta.observability.traces'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GetTraceSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get trace by id',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ trace_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/traces/:trace_id/spans',
    describeRoute({
      operationId: 'get_trace_spans_v1_observability_traces__trace_id__spans_get',
      summary: 'Get trace spans',
      tags: ['beta.observability.traces'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GetSpansSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get trace spans',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ trace_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/logs/fields',
    describeRoute({
      operationId: 'get_log_fields_v1_observability_logs_fields_get',
      summary: 'Get log field definitions',
      tags: ['beta.observability.logs'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GetLogFieldsSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get log field definitions',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/spans/fields',
    describeRoute({
      operationId: 'get_span_fields_v1_observability_spans_fields_get',
      summary: 'Get span field definitions',
      tags: ['beta.observability.spans'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSpanFieldsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get span field definitions',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/spans/evaluations/fields',
    describeRoute({
      operationId: 'get_span_evaluation_fields_v1_observability_spans_evaluations_fields_get',
      summary: 'Get span evaluation field definitions',
      tags: ['beta.observability.spans'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSpanEvaluationFieldsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get span evaluation field definitions',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/traces/fields/:field_name/options',
    describeRoute({
      operationId:
        'get_trace_field_options_v1_observability_traces_fields__field_name__options_get',
      summary: 'Get options for a trace field',
      tags: ['beta.observability.traces'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTraceFieldOptionsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get options for a trace field',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ field_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/logs/fields/:field_name/options',
    describeRoute({
      operationId: 'get_log_field_options_v1_observability_logs_fields__field_name__options_get',
      summary: 'Get options for a log field',
      tags: ['beta.observability.logs'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetLogFieldOptionsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get options for a log field',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ field_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/spans/fields/:field_name/options',
    describeRoute({
      operationId: 'get_span_field_options_v1_observability_spans_fields__field_name__options_get',
      summary: 'Get options for a span field',
      tags: ['beta.observability.spans'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSpanFieldOptionsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get options for a span field',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ field_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/spans/evaluations/fields/:field_name/options',
    describeRoute({
      operationId:
        'get_span_evaluation_field_options_v1_observability_spans_evaluations_fields__field_name__options_get',
      summary: 'Get options for a span evaluation field',
      tags: ['beta.observability.spans'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSpanEvaluationFieldOptionsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get options for a span evaluation field',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ field_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/traces/:trace_id/spans/:span_id',
    describeRoute({
      operationId: 'get_span_by_id_v1_observability_traces__trace_id__spans__span_id__get',
      summary: 'Get span by id',
      tags: ['beta.observability.traces'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GetSpanSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get span by id',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ trace_id: Schema.String, span_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/projects',
    describeRoute({
      operationId: 'get_projects_v1_observability_projects_get',
      summary: 'List projects',
      tags: ['beta.observability.evaluations.projects'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectsSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'List projects',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Case-insensitive filter on project name/slug.' }),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/projects/:project_slug',
    describeRoute({
      operationId: 'get_project_v1_observability_projects__project_slug__get',
      summary: 'Get project by slug',
      tags: ['beta.observability.evaluations.projects'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get project by slug',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/projects/:project_slug/evaluations_v2',
    describeRoute({
      operationId:
        'get_project_evaluations_v2_v1_observability_projects__project_slug__evaluations_v2_get',
      summary: 'List evaluations for a project',
      tags: ['beta.observability.evaluations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvaluationsV2Schema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'List evaluations for a project',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_slug: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/evaluations_v2/:evaluation_slug',
    describeRoute({
      operationId: 'get_evaluation_v2_v1_observability_evaluations_v2__evaluation_slug__get',
      summary: 'Get evaluation by slug',
      tags: ['beta.observability.evaluations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EvaluationV2Schema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get evaluation by slug',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ evaluation_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/evaluations_v2/:evaluation_slug/runs/search',
    describeRoute({
      operationId:
        'search_evaluation_runs_v2_v1_observability_evaluations_v2__evaluation_slug__runs_search_post',
      summary: 'Search evaluation runs with filters',
      tags: ['beta.observability.evaluations.runs'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListEvaluationRunsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Search evaluation runs with filters',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ evaluation_slug: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Union([EvaluationRunFilterInputSchema, Schema.Null])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/evaluation-runs_v2/search',
    describeRoute({
      operationId: 'search_all_evaluation_runs_v2_v1_observability_evaluation_runs_v2_search_post',
      summary: 'Search evaluation runs across all evaluations',
      tags: ['beta.observability.evaluations.runs'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchAllEvaluationRunsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Search evaluation runs across all evaluations',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Union([EvaluationRunFilterInputSchema, Schema.Null])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/evaluation-runs_v2/:run_id',
    describeRoute({
      operationId: 'get_evaluation_run_v2_v1_observability_evaluation_runs_v2__run_id__get',
      summary: 'Get a specific evaluation run by ID',
      tags: ['beta.observability.evaluations.runs'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvaluationRunV2ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get a specific evaluation run by ID',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/evaluation-runs_v2/:run_id/statistics',
    describeRoute({
      operationId:
        'get_single_evaluation_run_statistics_v2_v1_observability_evaluation_runs_v2__run_id__statistics_get',
      summary: 'Get statistics for a specific evaluation run',
      tags: ['beta.observability.evaluations.runs'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RunStatisticsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get statistics for a specific evaluation run',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/evaluation-runs_v2/:run_id/statistics/compute',
    describeRoute({
      operationId:
        'compute_filtered_run_statistics_v2_v1_observability_evaluation_runs_v2__run_id__statistics_compute_post',
      summary: 'Compute statistics for a specific evaluation run with optional filters',
      tags: ['beta.observability.evaluations.runs'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RunStatisticsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Compute statistics for a specific evaluation run with optional filters',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Union([EvaluationRunRecordFilterInputSchema, Schema.Null])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/evaluation-runs_v2/:run_id/records/:record_id',
    describeRoute({
      operationId:
        'get_evaluation_run_record_v2_v1_observability_evaluation_runs_v2__run_id__records__record_id__get',
      summary: 'Get a specific record from an evaluation run',
      tags: ['beta.observability.evaluations.records'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvaluationRunRecordV2ResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get a specific record from an evaluation run',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_id: Schema.String.check(Schema.isUUID()),
          record_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/evaluation-runs_v2/:run_id/records/search',
    describeRoute({
      operationId:
        'search_evaluation_run_records_v2_v1_observability_evaluation_runs_v2__run_id__records_search_post',
      summary: 'Search records for an evaluation run with content filters',
      tags: ['beta.observability.evaluations.records'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListEvaluationRunRecordsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Search records for an evaluation run with content filters',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Union([EvaluationRunRecordFilterInputSchema, Schema.Null])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/optimizations',
    describeRoute({
      operationId: 'list_optimizations_v1_observability_optimizations_get',
      summary: 'List optimizations with optional filters',
      tags: ['beta.observability.evaluations.optimizations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListOptimizationsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'List optimizations with optional filters',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter by project slug' }),
          ),
          evaluation: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter by evaluation slug' }),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter by lifecycle status' }),
          ),
          algorithm: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter by algorithm' }),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Filter by tags' }),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/optimizations/:optimization_id',
    describeRoute({
      operationId: 'get_optimization_v1_observability_optimizations__optimization_id__get',
      summary: 'Get an optimization by id (with its anchored evaluation + project)',
      tags: ['beta.observability.evaluations.optimizations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OptimizationDetailSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get an optimization by id (with its anchored evaluation + project)',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ optimization_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/optimizations/:optimization_id/trials',
    describeRoute({
      operationId:
        'list_optimization_trials_v1_observability_optimizations__optimization_id__trials_get',
      summary: "List an optimization's trials with their observation runs (paginated)",
      tags: ['beta.observability.evaluations.optimizations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListOptimizationTrialsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: "List an optimization's trials with their observation runs (paginated)",
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ optimization_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/scorers',
    describeRoute({
      operationId: 'list_scorers_v1_observability_scorers_get',
      summary: 'List scorers',
      tags: ['beta.observability.evaluations.scorers'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListScorersResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'List scorers',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_by_me: Schema.String.check(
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
            .annotate({ description: 'Only return scorers created by the current user' }),
          ootb: Schema.String.check(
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
            .annotate({ description: 'Only return out-of-the-box scorers' }),
          q: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: 'Case-insensitive filter on scorer slug, name, or description',
            }),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/scorers',
    describeRoute({
      operationId: 'create_scorer_v1_observability_scorers_post',
      summary: 'Create a scorer',
      tags: ['beta.observability.evaluations.scorers'],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScorerSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Create a scorer',
    }),
    validator('json', Schema.toStandardSchemaV1(CreateScorerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/scorers/:scorer_slug',
    describeRoute({
      operationId: 'get_scorer_v1_observability_scorers__scorer_slug__get',
      summary: 'Get a scorer by slug',
      tags: ['beta.observability.evaluations.scorers'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScorerSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Get a scorer by slug',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scorer_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/observability/scorers/:scorer_slug',
    describeRoute({
      operationId: 'edit_scorer_v1_observability_scorers__scorer_slug__patch',
      summary: 'Edit a scorer',
      tags: ['beta.observability.evaluations.scorers'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScorerSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid request parameters or data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '408': {
          description: 'Request Timeout - Operation timed out',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict - Resource conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservabilityErrorSchema)),
            },
          },
        },
      },
      description: 'Edit a scorer',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scorer_slug: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(EditScorerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors',
    describeRoute({
      operationId: 'connector_list_v1',
      summary: 'List all connectors.',
      description: 'List all your custom connectors with keyset pagination and filters.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedConnectorsSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query_filters: Schema.Struct({
            supports_mcp: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Null),
                      ),
                    ]),
                  ),
                ),
              ).annotate({
                description:
                  'Filter connectors by whether they expose an MCP-compatible tool interface.',
              }),
            ),
          }).pipe(Schema.withDecodingDefaultType(Effect.succeed({}))),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors',
    describeRoute({
      operationId: 'connector_create_v1',
      summary: 'Create a new connector.',
      description:
        'Create a new MCP or HTTP connector. You can customize its visibility, URL, and auth type.',
      tags: ['beta.connectors'],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectorSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = CreateConnectorRequestSchema
            const M1 = Schema.Struct({ protocol: Schema.Literal('mcp') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = CreateHTTPConnectorRequestSchema
            const M1 = Schema.Struct({ protocol: Schema.Literal('http') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name/auth_url',
    describeRoute({
      operationId: 'connector_get_auth_url_v1',
      summary: 'Get the auth URL for a connector.',
      description:
        'Get the OAuth2 authorization URL for a connector to initiate user authentication.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthUrlResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_return_url: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          method_type: AuthenticationTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('oauth2')),
          ).annotate({
            description:
              "Auth method type to use for the authorization URL. Required when the connector supports multiple interactive auth methods; otherwise the sole method is selected automatically. Use this to pick a specific method (e.g. 'oauth2' vs 'github_app').",
          }),
          credentials_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,64}$/)),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          credentials_title: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          github_installation_link: Schema.String.check(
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
                "Only valid with method_type=oauth2. When true, returns a GitHub App installation URL (https://github.com/apps/&lt;slug&gt;/installations/new) if the connector has the proper configuration The Github application needs to have 'Request user authorization (OAuth) during installation' enabled to perform the proper auth loop.",
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connectors/:connector_id/share',
    describeRoute({
      operationId: 'connector_share_v1',
      summary: 'Share a private connector to the current workspace.',
      description:
        "Transfers ownership of a private user-owned connector to the current workspace, making it available to all workspace members. The creator can later revert this via the unshare endpoint. Any authentication flows that rely on the original owner's identity (e.g. OAuth on-behalf-of) will be affected and must be reconfigured after sharing. Only the connector's creator can call this endpoint. Requires the ShareConnectorToWorkspace workspace permission.",
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connectors/:connector_id/share',
    describeRoute({
      operationId: 'connector_unshare_v1',
      summary: 'Unshare a connector from the current workspace.',
      description:
        "Reverts a workspace-shared connector back to a private, creator-owned connector. Workspace-scoped connections and other members' connections are removed; the creator's own connection is preserved. Only the connector's creator can call this endpoint. Requires the ShareConnectorToWorkspace workspace permission.",
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connectors/:connector_id/organization/share',
    describeRoute({
      operationId: 'connector_share_to_organization_v1',
      summary: 'Share a connector to the current organization.',
      description:
        "Transfers ownership of a private user-owned connector to the current organization, making it available to all organization members. The creator can later revert this via the unshare endpoint. Any authentication flows that rely on the original owner's identity (e.g. OAuth on-behalf-of) will be affected and must be reconfigured after sharing. Requires the ShareConnectorToOrg organization permission.",
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connectors/:connector_id/organization/share',
    describeRoute({
      operationId: 'connector_unshare_from_organization_v1',
      summary: 'Unshare a connector from the current organization.',
      description:
        "Reverts an organization-shared connector back to a private, creator-owned connector. Organization-scoped connections and other members' connections are removed; the creator's own connection is preserved. Requires the ShareConnectorToOrg organization permission.",
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors/:connector_id/:consumer_scope/activate',
    describeRoute({
      operationId: 'connector_activate_for_consumer_v1',
      summary: 'Activate a connector for the given consumer (organization, workspace, user).',
      description: 'Enable a connector for the consumer.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: Schema.String.check(Schema.isUUID()),
          consumer_scope: Schema.Literals(['user', 'workspace', 'organization']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors/:connector_id/:consumer_scope/deactivate',
    describeRoute({
      operationId: 'connector_deactivate_for_consumer_v1',
      summary:
        'Deactivate a connector for the current consumer (at organization, workspace or user level).',
      description: 'Disable a connector for the calling consumer only.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: Schema.String.check(Schema.isUUID()),
          consumer_scope: Schema.Literals(['user', 'workspace', 'organization']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors/:connector_id_or_name/tools/:tool_name/call',
    describeRoute({
      operationId: 'connector_call_tool_v1',
      summary: 'Call Connector Tool',
      description: 'Call a tool on an MCP connector.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorToolCallResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      deprecated: true,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tool_name: Schema.String,
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credentials_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,64}$/)),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConnectorCallToolRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name/tools',
    describeRoute({
      operationId: 'connector_list_tools_v1',
      summary: 'List tools for a connector.',
      description: 'List all tools available for an MCP connector.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([Schema.Array(MCPToolSchema), Schema.Array(Schema.Unknown)]),
                ),
              ),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          refresh: Schema.String.check(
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
          pretty: Schema.String.check(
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
                'Return a simplified payload with only name, description, annotations, and a compact inputSchema.',
            }),
          credentials_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,64}$/)),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name/authentication_methods',
    describeRoute({
      operationId: 'connector_get_authentication_methods_v1',
      summary: 'Get authentication methods for a connector.',
      description:
        'Get the authentication schema for a connector. Returns the list of supported authentication methods and their required headers.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PublicAuthenticationMethodSchema)),
              ),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name/organization/credentials',
    describeRoute({
      operationId: 'connector_list_organization_credentials_v1',
      summary: 'List organization credentials for a connector.',
      description:
        'List all credentials configured at the organization level for a given connector.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CredentialsResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    AuthenticationTypeSchema,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          fetch_default: Schema.String.check(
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
  .get(
    '/v1/connectors/:connector_id_or_name/workspace/credentials',
    describeRoute({
      operationId: 'connector_list_workspace_credentials_v1',
      summary: 'List workspace credentials for a connector.',
      description: 'List all credentials configured at the workspace level for a given connector.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CredentialsResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    AuthenticationTypeSchema,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          fetch_default: Schema.String.check(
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
  .get(
    '/v1/connectors/:connector_id_or_name/user/credentials',
    describeRoute({
      operationId: 'connector_list_user_credentials_v1',
      summary: 'List user credentials for a connector.',
      description: 'List all credentials configured at the user level for a given connector.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CredentialsResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    AuthenticationTypeSchema,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          fetch_default: Schema.String.check(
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
  .delete(
    '/v1/connectors/:connector_id_or_name/user/credentials',
    describeRoute({
      operationId: 'connector_delete_all_user_credentials_v1',
      summary: 'Delete all user credentials for a connector.',
      description: 'Delete all credentials configured at the user level for a given connector.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials',
    describeRoute({
      operationId: 'connector_create_credentials_v1',
      summary: 'Create consumer credentials for a connector.',
      description:
        'Create consumer credentials for a given connector and consumer scope (workspace, user)',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
          consumer_scope: Schema.Literals(['user', 'workspace']),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CredentialsCreateOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials',
    describeRoute({
      operationId: 'connector_update_credentials',
      summary: 'Create or update consumer credentials for a connector.',
      description: 'Create or update consumer credentials for a given connector.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
          consumer_scope: Schema.Literals(['user', 'workspace', 'organization']),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CredentialsCreateOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials/:credentials_name',
    describeRoute({
      operationId: 'connector_delete_credentials',
      summary: 'Delete credentials for a consumer.',
      description: 'Delete connector credentials for a given consumer.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credentials_name: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,64}$/)),
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
          consumer_scope: Schema.Literals(['user', 'workspace', 'organization']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name#idOrName',
    describeRoute({
      operationId: 'connector_get_v1',
      summary: 'Get a connector.',
      description: 'Get a connector by its ID or name.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectorSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fetch_user_data: Schema.String.check(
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
                'Fetch the user-level data associated with the connector (e.g. connection credentials).',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connectors/:connector_id#id',
    describeRoute({
      operationId: 'connector_delete_v1',
      summary: 'Delete a connector.',
      description: 'Delete a connector by its ID.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/connectors/:connector_id#id',
    describeRoute({
      operationId: 'connector_update_v1',
      summary: 'Update a connector.',
      description: 'Update a connector by its ID.',
      tags: ['beta.connectors'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectorSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = ConnectorMCPPublicUpdateSchema
            const M1 = Schema.Struct({ protocol: Schema.Literal('mcp') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = UpdateHTTPConnectorRequestSchema
            const M1 = Schema.Struct({ protocol: Schema.Literal('http') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/voices',
    describeRoute({
      operationId: 'list_voices_v1_audio_voices_get',
      summary: 'List all voices',
      description:
        'Offset pagination will not be supported anymore. Use GET /v2/audio/voices instead.',
      tags: ['audio.voices'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VoiceListResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      deprecated: true,
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ description: 'Maximum number of voices to return' }),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ description: 'Offset for pagination' }),
          type: Schema.Literals(['all', 'custom', 'preset'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('all')))
            .annotate({ description: 'Filter the voices between customs and presets' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio/voices',
    describeRoute({
      operationId: 'create_voice_v1_audio_voices_post',
      summary: 'Create a new voice',
      description: 'Create a new voice with a base64-encoded audio sample',
      tags: ['audio.voices'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VoiceResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(VoiceCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/voices/:voice_id',
    describeRoute({
      operationId: 'get_voice_v1_audio_voices__voice_id__get',
      summary: 'Get voice details',
      description: 'Get voice details (excluding sample)',
      tags: ['audio.voices'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VoiceResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ voice_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audio/voices/:voice_id',
    describeRoute({
      operationId: 'delete_voice_v1_audio_voices__voice_id__delete',
      summary: 'Delete a custom voice',
      description: 'Delete a custom voice',
      tags: ['audio.voices'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VoiceResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ voice_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/audio/voices/:voice_id',
    describeRoute({
      operationId: 'update_voice_v1_audio_voices__voice_id__patch',
      summary: 'Update voice metadata',
      description: 'Update voice metadata (name, gender, languages, age, tags, retention notice).',
      tags: ['audio.voices'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VoiceResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ voice_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(VoiceUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/voices/:voice_id/sample',
    describeRoute({
      operationId: 'get_voice_sample_audio_v1_audio_voices__voice_id__sample_get',
      summary: 'Get voice sample audio',
      description: 'Get the audio sample for a voice',
      tags: ['audio.voices'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'audio/wav': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ voice_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio/sessions',
    describeRoute({
      operationId: 'create_session_v1_audio_sessions_post',
      summary: 'Create an agent session',
      description: 'Create a real-time audio agent session.',
      tags: ['audio.sessions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AudioSessionCreateResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AudioSessionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/sessions/:session_id',
    describeRoute({
      operationId: 'get_session_v1_audio_sessions__session_id__get',
      summary: 'Get session status',
      description: 'Retrieve an audio agent session with the transcript of its conversation.',
      tags: ['audio.sessions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AudioSessionResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ session_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audio/sessions/:session_id',
    describeRoute({
      operationId: 'delete_session_v1_audio_sessions__session_id__delete',
      summary: 'Stop an agent session',
      description: 'Stop an audio agent session and release its resources.',
      tags: ['audio.sessions'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ session_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/audio/sessions/:session_id',
    describeRoute({
      operationId: 'update_session_v1_audio_sessions__session_id__patch',
      summary: 'Update a live agent session',
      description:
        "Update the instructions, tools or turn handling of a live session.\n\nThe agent applies the update at its next turn boundary, so it is not yet\napplied when this returns.\nThe agent's `session_updated` and `session_update_failed` webhooks report\nthe outcome to your server.",
      tags: ['audio.sessions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AudioSessionUpdateResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ session_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AudioSessionUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/agents',
    describeRoute({
      operationId: 'list_agents_v1_audio_agents_get',
      summary: 'List audio agents',
      tags: ['audio.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AudioAgentListPageSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'List audio agents',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ description: 'Maximum number of agents to return' }),
          page_token: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Cursor returned as next_page_token by the previous page' }),
          ),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Substring match on the agent name' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio/agents',
    describeRoute({
      operationId: 'create_agent_v1_audio_agents_post',
      summary: 'Create an audio agent',
      tags: ['audio.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AudioAgentResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Create an audio agent',
    }),
    validator('json', Schema.toStandardSchemaV1(AudioAgentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/agents/:agent_id',
    describeRoute({
      operationId: 'get_agent_v1_audio_agents__agent_id__get',
      summary: 'Get an audio agent',
      tags: ['audio.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AudioAgentResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get an audio agent',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Version to return. Defaults to the latest version.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audio/agents/:agent_id',
    describeRoute({
      operationId: 'update_agent_v1_audio_agents__agent_id__put',
      summary: 'Update an audio agent',
      tags: ['audio.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AudioAgentResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Update an audio agent',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AudioAgentUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audio/agents/:agent_id',
    describeRoute({
      operationId: 'delete_agent_v1_audio_agents__agent_id__delete',
      summary: 'Delete an audio agent',
      tags: ['audio.agents'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Delete an audio agent',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/agents/:agent_id/versions',
    describeRoute({
      operationId: 'list_agent_versions_v1_audio_agents__agent_id__versions_get',
      summary: 'List audio agent versions',
      tags: ['audio.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AudioAgentListPageSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'List audio agent versions',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ description: 'Maximum number of versions to return' }),
          page_token: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Cursor returned as next_page_token by the previous page' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/agents/:agent_id/sessions',
    describeRoute({
      operationId: 'list_agent_sessions_v1_audio_agents__agent_id__sessions_get',
      summary: 'List audio agent sessions',
      tags: ['audio.agents'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AudioAgentSessionListPageSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'List audio agent sessions',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ description: 'Maximum number of sessions to return' }),
          page_token: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Cursor returned as next_page_token by the previous page' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id',
    describeRoute({
      operationId: 'get_workflow_execution_v1_workflows_executions__execution_id__get',
      summary: 'Get Workflow Execution',
      tags: ['workflows.executions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowExecutionResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Workflow Execution',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_search_keys: Schema.String.check(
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
              description: "Include the execution's search keys (metadata) in the response.",
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/history',
    describeRoute({
      operationId:
        'get_workflow_execution_history_v1_workflows_executions__execution_id__history_get',
      summary: 'Get Workflow Execution History',
      tags: ['workflows.executions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Workflow Execution History',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          decode_payloads: Schema.String.check(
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
    '/v1/workflows/executions/:execution_id/signals',
    describeRoute({
      operationId: 'signal_workflow_execution_v1_workflows_executions__execution_id__signals_post',
      summary: 'Signal Workflow Execution',
      tags: ['workflows.executions'],
      responses: {
        '202': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SignalWorkflowResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Signal Workflow Execution',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SignalInvocationBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/:execution_id/queries',
    describeRoute({
      operationId: 'query_workflow_execution_v1_workflows_executions__execution_id__queries_post',
      summary: 'Query Workflow Execution',
      tags: ['workflows.executions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryWorkflowResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Query Workflow Execution',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(QueryInvocationBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/:execution_id/terminate',
    describeRoute({
      operationId:
        'terminate_workflow_execution_v1_workflows_executions__execution_id__terminate_post',
      summary: 'Terminate Workflow Execution',
      tags: ['workflows.executions'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Terminate Workflow Execution',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/terminate',
    describeRoute({
      operationId: 'batch_terminate_workflow_executions_v1_workflows_executions_terminate_post',
      summary: 'Batch Terminate Workflow Executions',
      tags: ['workflows.executions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchExecutionResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Batch Terminate Workflow Executions',
    }),
    validator('json', Schema.toStandardSchemaV1(BatchExecutionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/:execution_id/cancel',
    describeRoute({
      operationId: 'cancel_workflow_execution_v1_workflows_executions__execution_id__cancel_post',
      summary: 'Cancel Workflow Execution',
      tags: ['workflows.executions'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Cancel Workflow Execution',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/cancel',
    describeRoute({
      operationId: 'batch_cancel_workflow_executions_v1_workflows_executions_cancel_post',
      summary: 'Batch Cancel Workflow Executions',
      tags: ['workflows.executions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchExecutionResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Batch Cancel Workflow Executions',
    }),
    validator('json', Schema.toStandardSchemaV1(BatchExecutionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/:execution_id/reset',
    describeRoute({
      operationId: 'reset_workflow_v1_workflows_executions__execution_id__reset_post',
      summary: 'Reset Workflow',
      tags: ['workflows.executions'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Reset Workflow',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ResetInvocationBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/:execution_id/updates',
    describeRoute({
      operationId: 'update_workflow_execution_v1_workflows_executions__execution_id__updates_post',
      summary: 'Update Workflow Execution',
      tags: ['workflows.executions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateWorkflowResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Update Workflow Execution',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateInvocationBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/info',
    describeRoute({
      operationId: 'get_workflow_execution_trace_info',
      summary: 'Get Workflow Execution Trace Info',
      tags: ['workflows.executions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExecutionTraceInfoResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Workflow Execution Trace Info',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/otel',
    describeRoute({
      operationId: 'get_workflow_execution_trace_otel',
      summary: 'Get Workflow Execution Trace Otel',
      tags: ['workflows.executions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowExecutionTraceOTelResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Workflow Execution Trace Otel',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/summary',
    describeRoute({
      operationId: 'get_workflow_execution_trace_summary',
      summary: 'Get Workflow Execution Trace Summary',
      tags: ['workflows.executions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WorkflowExecutionTraceSummaryResponseSchema),
              ),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Workflow Execution Trace Summary',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/events',
    describeRoute({
      operationId: 'get_workflow_execution_trace_events',
      summary: 'Get Workflow Execution Trace Events',
      tags: ['workflows.executions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WorkflowExecutionTraceEventsResponseSchema),
              ),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Workflow Execution Trace Events',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merge_same_id_events: Schema.String.check(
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
          include_internal_events: Schema.String.check(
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
  .get(
    '/v1/workflows/executions/:execution_id/stream',
    describeRoute({
      operationId: 'stream_v1_workflows_executions__execution_id__stream_get',
      summary: 'Stream',
      tags: ['workflows.executions'],
      responses: {
        '200': {
          description: 'Stream of Server-Sent Events (SSE)',
          content: {
            'text/event-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    event: Schema.optionalKey(Schema.String),
                    data: Schema.optionalKey(
                      Schema.Union([StreamEventSsePayloadSchema, StreamEventSseErrorDataSchema]),
                    ),
                    id: Schema.optionalKey(Schema.String),
                    retry: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Stream',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_source: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    EventSourceSchema,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          last_event_id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/logs',
    describeRoute({
      operationId: 'get_workflow_execution_logs',
      summary: 'Get Workflow Execution Logs',
      description:
        'Retrieve logs for a workflow execution.\n\nUse `after`/`before`/`order` on the first request to set the time range and sort order; for\nthe next pages pass the `cursor` from the previous response (it remembers the range and order).',
      tags: ['workflows.executions'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExecutionLogSearchResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isUUID()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter logs by workflow run ID' }),
          ),
          activity_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^\d+$/)),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter logs by activity ID' }),
          ),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Only return logs at or after this timestamp' }),
          ),
          before: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Only return logs before this timestamp' }),
          ),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({
              description:
                "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
            }),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
            }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ description: 'Maximum number of logs to return' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/logs/stream',
    describeRoute({
      operationId: 'stream_workflow_execution_logs',
      summary: 'Stream Workflow Execution Logs',
      description:
        'Stream logs for a workflow execution via SSE.\n\nResume cursor comes from the `Last-Event-ID` header or `last_event_id` query param (header wins)\nand takes precedence over `after`; omit all to tail from the execution start.',
      tags: ['workflows.executions'],
      responses: {
        '200': {
          description:
            'Stream of Server-Sent Events (SSE): `log` events carry an ExecutionLogRecord; `error` events carry a StreamError payload.',
          content: {
            'text/event-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    event: Schema.optionalKey(Schema.Literals(['log', 'error'])),
                    id: Schema.optionalKey(Schema.String),
                    data: Schema.optionalKey(
                      Schema.Union([ExecutionLogRecordSchema, StreamErrorSchema]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': { description: 'Execution not found' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '503': { description: 'Logs backend unavailable' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isUUID()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter logs by workflow run ID' }),
          ),
          activity_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^\d+$/)),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter logs by activity ID' }),
          ),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
            }),
          ),
          last_event_id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: "Resume from this cursor (a prior response's SSE id)" }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'last-event-id': Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                "Resume from this cursor (a prior response's SSE id). Takes precedence over the query parameter.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/:workflow_name/metrics',
    describeRoute({
      operationId: 'get_workflow_metrics_v1_workflows__workflow_name__metrics_get',
      summary: 'Get Workflow Metrics',
      description:
        'Get comprehensive metrics for a specific workflow.\n\nArgs:\n    workflow_name: The name of the workflow type to get metrics for\n    start_time: Optional start time filter (ISO 8601 format)\n    end_time: Optional end time filter (ISO 8601 format)\n\nReturns:\n    WorkflowMetrics: Dictionary containing metrics:\n        - execution_count: Total number of executions\n        - success_count: Number of successful executions\n        - error_count: Number of failed/terminated executions\n        - average_latency_ms: Average execution duration in milliseconds\n        - retry_rate: Deprecated, always -1. Never measured retries; use error_count instead\n        - latency_over_time: Time-series data of execution durations\n\nExample:\n    GET /v1/workflows/MyWorkflow/metrics\n    GET /v1/workflows/MyWorkflow/metrics?start_time=2025-01-01T00:00:00Z\n    GET /v1/workflows/MyWorkflow/metrics?start_time=2025-01-01T00:00:00Z&end_time=2025-12-31T23:59:59Z',
      tags: ['workflows.metrics'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowMetricsSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter workflows started after this time (ISO 8601)' }),
          ),
          end_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter workflows started before this time (ISO 8601)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/runs',
    describeRoute({
      operationId: 'list_runs_v1_workflows_runs_get',
      summary: 'List Runs',
      tags: ['workflows.runs'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowExecutionListResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'List Runs',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_identifier: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter by workflow name or id' }),
          ),
          root_execution_id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                'Filter by root execution id; returns the whole execution tree (the root and all its descendant sub-workflows).',
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Search by workflow name, display name, or ID' }),
          ),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    WorkflowExecutionStatusSchema,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(WorkflowExecutionStatusSchema)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Filter by workflow status' }),
          ),
          deployment_name: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter by deployment name' }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['start_time', 'end_time']),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Field to sort by' }),
          ),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ description: 'Sort direction' }),
          start_time_after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Include runs with start_time >= value' }),
          ),
          start_time_before: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Include runs with start_time &lt;= value' }),
          ),
          end_time_after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                'Include runs with end_time >= value. Running executions (no end_time) are excluded; use the status filter to include them.',
            }),
          ),
          end_time_before: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                'Include runs with end_time &lt;= value. Running executions (no end_time) are excluded; use the status filter to include them.',
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: "Filter by user id. Use 'current' to filter by the authenticated user",
            }),
          ),
          workflow_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description: 'Filter to runs of workflows tagged with all listed tags (AND).',
            }),
          ),
          exclude_workflow_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description: 'Exclude runs of workflows tagged with any of the listed tags.',
            }),
          ),
          include_internal: Schema.String.check(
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
              description: 'Include runs of internal/technical workflows (e.g. parallel-execution)',
            }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ description: 'Number of items per page' }),
          next_page_token: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Token for the next page of results' }),
          ),
          search_key: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.String.check(
                            Schema.isPattern(/^(?:[^:]+==:.+|[^:]+==|[^:]+:.+|[^:]+)$/),
                          ),
                        ).check(Schema.isMaxLength(3)),
                      ),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description:
                "Filter executions by search key as repeated entries (max 3, AND'd together). 'key:value' matches a similar value, 'key==:value' matches the exact value, a bare 'key' matches executions that have the key set at all, and 'key==' matches executions whose value for the key is null.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/runs/:run_id',
    describeRoute({
      operationId: 'get_run_v1_workflows_runs__run_id__get',
      summary: 'Get Run',
      tags: ['workflows.runs'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowExecutionResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Run',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/runs/:run_id/history',
    describeRoute({
      operationId: 'get_run_history_v1_workflows_runs__run_id__history_get',
      summary: 'Get Run History',
      tags: ['workflows.runs'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Run History',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          decode_payloads: Schema.String.check(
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
  .get(
    '/v1/workflows/schedules',
    describeRoute({
      operationId: 'get_schedules_v1_workflows_schedules_get',
      summary: 'Get Schedules',
      tags: ['workflows.schedules'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowScheduleListResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Schedules',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_name: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter by exact workflow name' }),
          ),
          user_id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                "Filter by user ID. Pass 'current' to resolve to the authenticated user's ID.",
            }),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['active', 'paused']),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: "Filter by schedule status: 'active' or 'paused'" }),
          ),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: 'Fuzzy search query for workflow name, display name, description, or ID',
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                      .check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(1000),
                      ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description:
                'Number of items per page. Omitting this parameter fetches all results at once (deprecated — pass page_size to use pagination).',
            }),
          ),
          next_page_token: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Token for the next page of results' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/schedules',
    describeRoute({
      operationId: 'schedule_workflow_v1_workflows_schedules_post',
      summary: 'Schedule Workflow',
      tags: ['workflows.schedules'],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowScheduleResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Schedule Workflow',
    }),
    validator('json', Schema.toStandardSchemaV1(WorkflowScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/schedules/:schedule_id',
    describeRoute({
      operationId: 'get_schedule_v1_workflows_schedules__schedule_id__get',
      summary: 'Get Schedule',
      tags: ['workflows.schedules'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScheduleDefinitionOutputSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Schedule',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workflows/schedules/:schedule_id',
    describeRoute({
      operationId: 'unschedule_workflow_v1_workflows_schedules__schedule_id__delete',
      summary: 'Unschedule Workflow',
      tags: ['workflows.schedules'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Unschedule Workflow',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workflows/schedules/:schedule_id',
    describeRoute({
      operationId: 'update_schedule_v1_workflows_schedules__schedule_id__patch',
      summary: 'Update Schedule',
      tags: ['workflows.schedules'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowScheduleResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Update Schedule',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(WorkflowScheduleUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/schedules/:schedule_id/pause',
    describeRoute({
      operationId: 'pause_schedule_v1_workflows_schedules__schedule_id__pause_post',
      summary: 'Pause Schedule',
      tags: ['workflows.schedules'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Pause Schedule',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Union([WorkflowSchedulePauseRequestSchema, Schema.Null])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/schedules/:schedule_id/resume',
    describeRoute({
      operationId: 'resume_schedule_v1_workflows_schedules__schedule_id__resume_post',
      summary: 'Resume Schedule',
      tags: ['workflows.schedules'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Resume Schedule',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Union([WorkflowSchedulePauseRequestSchema, Schema.Null])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/schedules/:schedule_id/trigger',
    describeRoute({
      operationId: 'trigger_schedule_v1_workflows_schedules__schedule_id__trigger_post',
      summary: 'Trigger Schedule',
      tags: ['workflows.schedules'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Trigger Schedule',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Union([WorkflowScheduleTriggerRequestSchema, Schema.Null])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/events/stream',
    describeRoute({
      operationId: 'get_stream_events_v1_workflows_events_stream_get',
      summary: 'Get Stream Events',
      description:
        'Stream workflow events as Server-Sent Events (SSE).\n\nOne of `root_workflow_exec_id`, `parent_workflow_exec_id` or `workflow_exec_id` is required.',
      tags: ['events', 'workflows.events'],
      responses: {
        '200': {
          description: 'Stream of Server-Sent Events (SSE)',
          content: {
            'text/event-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    event: Schema.optionalKey(Schema.String),
                    data: Schema.optionalKey(
                      Schema.Union([StreamEventSsePayloadSchema, StreamEventSseErrorDataSchema]),
                    ),
                    id: Schema.optionalKey(Schema.String),
                    retry: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'None of `root_workflow_exec_id`, `parent_workflow_exec_id` or `workflow_exec_id` was provided.',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.Literals(['activity', 'workflow', '*']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('*')),
          ),
          activity_name: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          activity_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          workflow_name: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          workflow_exec_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          root_workflow_exec_id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('*')),
          ),
          parent_workflow_exec_id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('*')),
          ),
          stream: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          start_seq: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          metadata_filters: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
          workflow_event_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(WorkflowEventTypeSchema)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'last-event-id': Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/events/list',
    describeRoute({
      operationId: 'get_workflow_events_v1_workflows_events_list_get',
      summary: 'Get Workflow Events',
      tags: ['events', 'workflows.events'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListWorkflowEventResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Workflow Events',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          root_workflow_exec_id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: 'Execution ID of the root workflow that initiated this execution chain.',
            }),
          ),
          workflow_exec_id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Execution ID of the workflow that emitted this event.' }),
          ),
          workflow_run_id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Run ID of the workflow that emitted this event.' }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ description: 'Maximum number of events to return.' }),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Cursor for pagination.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/:deployment_id/unharden',
    describeRoute({
      operationId: 'unharden_deployment_v1_workflows_deployments__deployment_id__unharden_post',
      summary: 'Unharden Deployment',
      tags: ['workflows.deployments'],
      responses: {
        '204': { description: 'Successful Response' },
        '403': { description: 'Deployment owner or workspace administrator required' },
        '404': { description: 'Deployment not found' },
        '409': { description: 'Deployment has an on-behalf-of workflow registration' },
        '422': { description: 'A workflow registration definition could not be validated' },
      },
      description: 'Unharden Deployment',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deployment_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isUUID()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                "Workspace ID to scope the request to. Defaults to the caller's context.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments',
    describeRoute({
      operationId: 'list_deployments_v1_workflows_deployments_get',
      summary: 'List Deployments',
      tags: ['workflows.deployments'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentListResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'List Deployments',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active_only: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          is_hardened: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Filter deployments by hardened status' }),
          ),
          workflow_name: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          created_by: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: "Filter deployments by creator's user id" }),
          ),
          owner: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: "Filter deployments by owner's user id" }),
          ),
          location_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(LocationTypeSchema)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description:
                'Filter deployments with at least one worker on any of these location types (OR)',
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter deployments by name or ID prefix' }),
          ),
          order_by: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['updated_at', 'created_at']),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                'Field to sort by. When omitted, active and managed deployments are grouped first, then sorted by created_at. When set, results are sorted purely by the specified field with no grouping.',
            }),
          ),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({
              description:
                'Sort direction. Applied to order_by when set, or within each activity group when omitted.',
            }),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ description: 'Maximum number of deployments to return' }),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Cursor from a previous response for pagination' }),
          ),
          workspace_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isUUID()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                "Workspace ID to scope the request to. Defaults to the caller's context.",
            }),
          ),
          repository_url: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: 'Filter managed deployments by source repository URL (exact match)',
            }),
          ),
          dockerfile_path: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: 'Filter managed deployments by Dockerfile path (exact match)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments',
    describeRoute({
      operationId: 'create_deployment_v1_workflows_deployments_post',
      summary: 'Create Deployment',
      tags: ['workflows.deployments'],
      responses: {
        '202': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManagedDeploymentResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Create Deployment',
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDeploymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments/:name',
    describeRoute({
      operationId: 'get_deployment_v1_workflows_deployments__name__get',
      summary: 'Get Deployment',
      tags: ['workflows.deployments'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentDetailResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Deployment',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_name: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Scope serving status to this workflow' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workflows/deployments/:name',
    describeRoute({
      operationId: 'delete_deployment_v1_workflows_deployments__name__delete',
      summary: 'Delete Deployment',
      tags: ['workflows.deployments'],
      responses: {
        '202': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManagedDeploymentResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Delete Deployment',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workflows/deployments/:name',
    describeRoute({
      operationId: 'update_deployment_v1_workflows_deployments__name__patch',
      summary: 'Update Deployment',
      tags: ['workflows.deployments'],
      responses: {
        '202': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManagedDeploymentResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Update Deployment',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateDeploymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/:name/stop',
    describeRoute({
      operationId: 'stop_deployment_v1_workflows_deployments__name__stop_post',
      summary: 'Stop Deployment',
      tags: ['workflows.deployments'],
      responses: {
        '202': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManagedDeploymentResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Stop Deployment',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/:name/start',
    describeRoute({
      operationId: 'start_deployment_v1_workflows_deployments__name__start_post',
      summary: 'Start Deployment',
      tags: ['workflows.deployments'],
      responses: {
        '202': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManagedDeploymentResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Start Deployment',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/:name/restart',
    describeRoute({
      operationId: 'restart_deployment_v1_workflows_deployments__name__restart_post',
      summary: 'Restart Deployment',
      tags: ['workflows.deployments'],
      responses: {
        '202': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManagedDeploymentResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Restart Deployment',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments/:name/workers',
    describeRoute({
      operationId: 'list_deployment_workers_v1_workflows_deployments__name__workers_get',
      summary: 'List Deployment Workers',
      tags: ['workflows.deployments'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentWorkerListResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'List Deployment Workers',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          worker_status: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['active', 'inactive']),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                'Filter by worker activity. active=only active, inactive=only inactive, None=no filter',
            }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ description: 'Maximum number of workers to return' }),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                "Cursor from a previous response's `next_cursor`. Resend `worker_status` unchanged alongside it.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments/:name/archive',
    describeRoute({
      operationId: 'get_deployment_archive_v1_workflows_deployments__name__archive_get',
      summary: 'Get Deployment Archive',
      description:
        'Get the archive a managed deployment builds from, with a signed URL to download it.\n\n`download_url` expires within 24 hours, and is null once Mistral Cloud has deleted the archive.\nA deployment that builds from a repository answers 404.',
      tags: ['workflows.deployments'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentArchiveResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/archives',
    describeRoute({
      operationId: 'create_deployment_archive_v1_workflows_deployments_archives_post',
      summary: 'Create Deployment Archive',
      description:
        'Create an empty archive, with a signed URL to upload the tarball a managed deployment builds from.\n\nPUT the gzipped tar to `upload_url` with `upload_headers`, then pass `archive_id` in the spec on create or update.',
      tags: ['workflows.deployments'],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentArchiveUploadResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDeploymentArchiveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments/:name/logs',
    describeRoute({
      operationId: 'get_deployment_logs',
      summary: 'Get Deployment Logs',
      description:
        "Retrieve logs for a deployment (across all of its workers).\n\nUse `after`/`before`/`order` on the first request to set the time range and sort order; for\nthe next pages pass the `cursor` from the previous response (it remembers the range and order).\n\n`log_type=build` serves the managed build pipeline's output instead. It pages the same way,\nand a null `next_cursor` means the window is drained.",
      tags: ['workflows.deployments'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentLogSearchResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          log_type: DeploymentLogTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('runtime')),
          ).annotate({
            description:
              "Which stream to read. 'runtime' is the workers' own logs; 'build' reads the image build output and requires a managed deployment.",
          }),
          worker_name: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter logs by worker name' }),
          ),
          workflow_name: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter logs by workflow name' }),
          ),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Only return logs at or after this timestamp' }),
          ),
          before: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Only return logs before this timestamp' }),
          ),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({
              description:
                "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
            }),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
            }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ description: 'Maximum number of logs to return' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments/:name/logs/stream',
    describeRoute({
      operationId: 'stream_deployment_logs',
      summary: 'Stream Deployment Logs',
      description:
        'Stream logs for a deployment (all of its workers) via SSE.\n\nResume cursor comes from the `Last-Event-ID` header or `last_event_id` query param (header wins)\nand takes precedence over `after`; omit all to tail from the deployment start.',
      tags: ['workflows.deployments'],
      responses: {
        '200': {
          description:
            'Stream of Server-Sent Events (SSE): `log` events carry a DeploymentLogRecord; `error` events carry a StreamError payload.',
          content: {
            'text/event-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    event: Schema.optionalKey(Schema.Literals(['log', 'error'])),
                    id: Schema.optionalKey(Schema.String),
                    data: Schema.optionalKey(
                      Schema.Union([DeploymentLogRecordSchema, StreamErrorSchema]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': { description: 'Deployment not found' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '503': { description: 'Logs backend unavailable' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          worker_name: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter logs by worker name' }),
          ),
          workflow_name: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter logs by workflow name' }),
          ),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
            }),
          ),
          last_event_id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: "Resume from this cursor (a prior response's SSE id)" }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'last-event-id': Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                "Resume from this cursor (a prior response's SSE id). Takes precedence over the query parameter.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows',
    describeRoute({
      operationId: 'get_workflows_v1_workflows_get',
      summary: 'Get Workflows',
      tags: ['workflows'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowListResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Workflows',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    WorkflowExecutionStatusSchema,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(WorkflowExecutionStatusSchema)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Filter by workflow status' }),
          ),
          include_shared: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ description: 'Whether to include shared workflows' }),
          available_in_chat_assistant: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description: 'Whether to only return workflows available in chat assistant',
            }),
          ),
          deployment_name: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Filter by deployment name(s)' }),
          ),
          deployment_status: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['active', 'inactive']),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                'Filter by deployment activity. active=only active, inactive=only inactive, None=no filter',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description:
                'Filter by archived state. False=exclude archived, True=only archived, None=include all',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Filter to workflows tagged with all listed tags (AND).' }),
          ),
          exclude_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Exclude workflows tagged with any of the listed tags.' }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('display_name'),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Field to sort by' }),
          ),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'Sort direction' }),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'The cursor for pagination' }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ description: 'The maximum number of workflows to return' }),
          active_only: Schema.String.check(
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
              description: 'Deprecated: use deployment_status instead',
              jsonSchemaDeprecated: true,
            }),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: 'Fuzzy search query for workflow name, display name, description, or ID',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/registrations',
    describeRoute({
      operationId: 'get_workflow_registrations_v1_workflows_registrations_get',
      summary: 'Get Workflow Registrations',
      tags: ['workflows'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowRegistrationListResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Workflow Registrations',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isUUID()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'The workflow ID to filter by' }),
          ),
          task_queue: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'The task queue to filter by' }),
          ),
          active_only: Schema.String.check(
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
            .annotate({ description: 'Whether to only return active workflows versions' }),
          include_shared: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ description: 'Whether to include shared workflow versions' }),
          workflow_name: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Exact workflow name to filter by' }),
          ),
          workflow_search: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'The workflow name to filter by' }),
          ),
          archived: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description:
                'Filter by archived state. False=exclude archived, True=only archived, None=include all',
            }),
          ),
          with_workflow: Schema.String.check(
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
            .annotate({ description: 'Whether to include the workflow definition' }),
          available_in_chat_assistant: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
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
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description: 'Whether to only return workflows available in chat assistant',
            }),
          ),
          exclude_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description: 'Exclude registrations of workflows tagged with any of the listed tags.',
            }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ description: 'The maximum number of workflows versions to return' }),
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'The cursor for pagination' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:workflow_identifier/execute',
    describeRoute({
      operationId: 'execute_workflow_v1_workflows__workflow_identifier__execute_post',
      summary: 'Execute Workflow',
      tags: ['workflows'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    WorkflowExecutionResponseSchema,
                    WorkflowExecutionSyncResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Execute Workflow',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workflow_identifier: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(WorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/registrations/:workflow_registration_id/execute',
    describeRoute({
      operationId:
        'execute_workflow_registration_v1_workflows_registrations__workflow_registration_id__execute_post',
      summary: 'Execute Workflow Registration',
      tags: ['workflows'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    WorkflowExecutionResponseSchema,
                    WorkflowExecutionSyncResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      deprecated: true,
      description: 'Execute Workflow Registration',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow_registration_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/:workflow_identifier',
    describeRoute({
      operationId: 'get_workflow_v1_workflows__workflow_identifier__get',
      summary: 'Get Workflow',
      tags: ['workflows'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowGetResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Workflow',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workflow_identifier: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_identifier',
    describeRoute({
      operationId: 'update_workflow_v1_workflows__workflow_identifier__put',
      summary: 'Update Workflow',
      tags: ['workflows'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowUpdateResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Update Workflow',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workflow_identifier: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(WorkflowUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/registrations/:workflow_registration_id',
    describeRoute({
      operationId:
        'get_workflow_registration_v1_workflows_registrations__workflow_registration_id__get',
      summary: 'Get Workflow Registration',
      tags: ['workflows'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowRegistrationGetResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Workflow Registration',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow_registration_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          with_workflow: Schema.String.check(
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
            .annotate({ description: 'Whether to include the workflow definition' }),
          include_shared: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ description: 'Whether to include shared workflow versions' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/archive',
    describeRoute({
      operationId: 'bulk_archive_workflows_v1_workflows_archive_put',
      summary: 'Bulk Archive Workflows',
      tags: ['workflows'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowBulkArchiveResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Bulk Archive Workflows',
    }),
    validator('json', Schema.toStandardSchemaV1(WorkflowBulkArchiveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/unarchive',
    describeRoute({
      operationId: 'bulk_unarchive_workflows_v1_workflows_unarchive_put',
      summary: 'Bulk Unarchive Workflows',
      tags: ['workflows'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowBulkUnarchiveResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Bulk Unarchive Workflows',
    }),
    validator('json', Schema.toStandardSchemaV1(WorkflowBulkUnarchiveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:workflow_identifier/tags',
    describeRoute({
      operationId: 'add_workflow_tags_v1_workflows__workflow_identifier__tags_post',
      summary: 'Add Workflow Tags',
      tags: ['workflows'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Add Workflow Tags',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workflow_identifier: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(WorkflowTagsAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_identifier/archive',
    describeRoute({
      operationId: 'archive_workflow_v1_workflows__workflow_identifier__archive_put',
      summary: 'Archive Workflow',
      tags: ['workflows'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowArchiveResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Archive Workflow',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workflow_identifier: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_identifier/unarchive',
    describeRoute({
      operationId: 'unarchive_workflow_v1_workflows__workflow_identifier__unarchive_put',
      summary: 'Unarchive Workflow',
      tags: ['workflows'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowUnarchiveResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Unarchive Workflow',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workflow_identifier: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rag/ingestion_pipeline_configurations',
    describeRoute({
      operationId: 'get_configs_v1_rag_ingestion_pipeline_configurations_get',
      summary: 'List ingestion pipeline configurations',
      description:
        'For the current workspace, lists all of the registered ingestion pipeline configurations.',
      tags: ['beta.rag.ingestion_pipeline_configurations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(IngestionPipelineConfigurationSchema)),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/rag/ingestion_pipeline_configurations',
    describeRoute({
      operationId: 'register_config_v1_rag_ingestion_pipeline_configurations_put',
      summary: 'Register Config',
      description: 'Register an ingestion configuration.',
      tags: ['beta.rag.ingestion_pipeline_configurations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IngestionPipelineConfigurationSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateIngestionPipelineConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/rag/ingestion_pipeline_configurations/:id/run_info',
    describeRoute({
      operationId: 'update_run_info_v1_rag_ingestion_pipeline_configurations__id__run_info_put',
      summary: 'Update Run Info',
      tags: ['beta.rag.ingestion_pipeline_configurations'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IngestionPipelineConfigurationSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Update Run Info',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateRunInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/context/search-indexes',
    describeRoute({
      operationId: 'list_indexes_v1_context_search_indexes_get',
      summary: 'List managed indexes',
      description: 'Lists all managed search indexes for the current workspace.',
      tags: ['beta.context.search_indexes'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListManagedIndexesResponseSchema)),
            },
          },
        },
        '403': { description: 'Permission denied' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Maximum number of indexes to return' }),
          page_token: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Cursor returned as next_page_token by the previous page' }),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Case-insensitive substring to match against index names' }),
          ),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    ManagedIndexStatusSchema,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Status to match' }),
          ),
          creator_id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Creator ID to match' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes',
    describeRoute({
      operationId: 'create_index_v1_context_search_indexes_post',
      summary: 'Create a managed index',
      description:
        'Reserves a managed search index and starts asynchronous backing-table provisioning. Poll the returned Location until status is ready or failed.',
      tags: ['beta.context.search_indexes'],
      responses: {
        '202': {
          description: 'Index reserved and queued for provisioning',
          headers: {
            Location: { description: 'Managed-index status resource', schema: { type: 'string' } },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManagedIndexResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The organization has reached its index limit, or permission denied',
        },
        '409': { description: 'An index with the same name already exists' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateManagedIndexRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/context/search-indexes/:index_name',
    describeRoute({
      operationId: 'get_index_v1_context_search_indexes__index_name__get',
      summary: 'Get a managed index',
      description: 'Returns the managed search index with the given name.',
      tags: ['beta.context.search_indexes'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManagedIndexResponseSchema)),
            },
          },
        },
        '403': { description: 'Permission denied' },
        '404': { description: 'Index not found' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/context/search-indexes/:index_name',
    describeRoute({
      operationId: 'update_index_v1_context_search_indexes__index_name__put',
      summary: 'Update a managed index schema',
      description:
        'Records a new schema for the managed search index and applies it asynchronously. The index keeps serving its current schema until the new one is on disk; poll it until status is ready. Additive only: the new schema must keep every field the current one has.',
      tags: ['beta.context.search_indexes'],
      responses: {
        '202': {
          description: 'Schema recorded and queued',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManagedIndexResponseSchema)),
            },
          },
        },
        '403': { description: 'Permission denied' },
        '404': { description: 'Index not found' },
        '409': { description: 'Index is not ready, or another update won the race' },
        '422': { description: 'The change cannot be applied to an existing index' },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateManagedIndexRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/context/search-indexes/:index_name',
    describeRoute({
      operationId: 'delete_index_v1_context_search_indexes__index_name__delete',
      summary: 'Delete a managed index',
      description:
        'Marks the managed search index for deletion and returns it with status deleting. The backing table is dropped asynchronously; poll the index until it returns 404.',
      tags: ['beta.context.search_indexes'],
      responses: {
        '202': {
          description: 'Index marked for deletion',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteManagedIndexResponseSchema)),
            },
          },
        },
        '403': { description: 'Permission denied' },
        '404': { description: 'Index not found' },
        '409': { description: 'Index is still provisioning' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/documents',
    describeRoute({
      operationId: 'ingest_documents_v1_context_search_indexes__index_name__documents_post',
      summary: 'Ingest documents into a managed index',
      description:
        'Validates and persists documents. Returns 200 with each document reported as accepted or rejected in the response body, or 403 once the index holds its limit of chunks.',
      tags: ['beta.context.search_indexes'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IngestDocumentsResponseSchema)),
            },
          },
        },
        '403': { description: 'Index has reached its chunk limit, or permission denied' },
        '404': { description: 'Index not found' },
        '409': { description: 'Index is not ready for ingestion' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(IngestDocumentsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/context/search-indexes/:index_name/documents',
    describeRoute({
      operationId: 'delete_documents_v1_context_search_indexes__index_name__documents_delete',
      summary: 'Delete documents from a managed index',
      description:
        'Deletes the given documents by id. Returns the ids actually removed and, in `missing`, any requested ids that were not present.',
      tags: ['beta.context.search_indexes'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteDocumentsResponseSchema)),
            },
          },
        },
        '403': { description: 'Permission denied' },
        '404': { description: 'Index not found' },
        '409': { description: 'Index is not ready for ingestion' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DeleteDocumentsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/search',
    describeRoute({
      operationId: 'search_index_v1_context_search_indexes__index_name__search_post',
      summary: 'Search a managed index',
      description:
        'Runs an approximate-nearest-neighbor vector search over the index and returns matching chunks, closest-first.',
      tags: ['beta.context.search_indexes'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid search query',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Union([
                      (() => {
                        const M0 = MissingFieldResponseSchema
                        const M1 = Schema.Struct({ type: Schema.Literal('missing_field') })
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })(),
                      (() => {
                        const M0 = MissingEmbeddingResponseSchema
                        const M1 = Schema.Struct({ type: Schema.Literal('missing_embedding') })
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })(),
                      (() => {
                        const M0 = IncorrectFieldTypeResponseSchema
                        const M1 = Schema.Struct({ type: Schema.Literal('incorrect_field_type') })
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })(),
                      (() => {
                        const M0 = EmbeddingMismatchResponseSchema
                        const M1 = Schema.Struct({ type: Schema.Literal('embedding_mismatch') })
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })(),
                      (() => {
                        const M0 = MaxCandidatesTooSmallResponseSchema
                        const M1 = Schema.Struct({
                          type: Schema.Literal('max_candidates_too_small'),
                        })
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })(),
                      (() => {
                        const M0 = TopKTooLargeResponseSchema
                        const M1 = Schema.Struct({ type: Schema.Literal('top_k_too_large') })
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })(),
                    ]),
                  ),
                ),
              ),
            },
          },
        },
        '402': { description: 'Query embedding payment required' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Index not found' },
        '409': { description: 'Index is not ready for search' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '429': { description: 'Query embedding rate limited' },
        '500': { description: 'Search execution failed' },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/navigate',
    describeRoute({
      operationId: 'navigate_index_v1_context_search_indexes__index_name__navigate_post',
      summary: 'Navigate to adjacent chunks',
      description:
        'Returns the chunks adjacent to a position within a source, in reading order. NEXT fetches chunks at or after the end offset; PREVIOUS fetches chunks before the start offset. A 200 with an empty list means the source exists but no chunk falls in the requested direction; a 404 means the source has no chunks at all.',
      tags: ['beta.context.search_indexes'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NavigationResponseSchema)),
            },
          },
        },
        '403': { description: 'Permission denied' },
        '404': { description: 'Index not found, or source/chunk does not exist in the index' },
        '409': { description: 'Index is not ready for search' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '500': { description: 'Navigation query failed during execution' },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(NavigateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/read',
    describeRoute({
      operationId: 'read_index_v1_context_search_indexes__index_name__read_post',
      summary: 'Read chunks within a span',
      description:
        'Returns the chunks of a source whose span falls within [start_offset, end_offset). Either bound may be omitted to leave that side open. A 200 with an empty list means the source exists but no chunk falls in the range; a 404 means the source has no chunks at all.',
      tags: ['beta.context.search_indexes'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NavigationResponseSchema)),
            },
          },
        },
        '403': { description: 'Permission denied' },
        '404': { description: 'Index not found, or source/chunk does not exist in the index' },
        '409': { description: 'Index is not ready for search' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '500': { description: 'Navigation query failed during execution' },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ReadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/grep',
    describeRoute({
      operationId: 'grep_index_v1_context_search_indexes__index_name__grep_post',
      summary: 'Grep for a pattern within a source',
      description:
        'Lexical substring match within a single source, in reading order. PHRASE mode matches the pattern literally (whitespace-sensitive, case-insensitive); TERM mode requires every whitespace-split token present in any order. A 200 with an empty list means the source exists but no chunk matched; a 404 means the source has no chunks at all.',
      tags: ['beta.context.search_indexes'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NavigationResponseSchema)),
            },
          },
        },
        '403': { description: 'Permission denied' },
        '404': { description: 'Index not found, or source/chunk does not exist in the index' },
        '409': { description: 'Index is not ready for search' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '500': { description: 'Navigation query failed during execution' },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GrepRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/context/search-indexes/:index_name/chunks/:chunk_id',
    describeRoute({
      operationId: 'get_chunk_index_v1_context_search_indexes__index_name__chunks__chunk_id__get',
      summary: 'Get a single chunk by id',
      description:
        'Returns a single chunk by its canonical id. A 404 means no chunk with that id exists in the index.',
      tags: ['beta.context.search_indexes'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NavigationResponseSchema)),
            },
          },
        },
        '403': { description: 'Permission denied' },
        '404': { description: 'Index not found, or source/chunk does not exist in the index' },
        '409': { description: 'Index is not ready for search' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '500': { description: 'Navigation query failed during execution' },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ index_name: Schema.String, chunk_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/context/search-indexes/:index_name/summary_field/:language',
    describeRoute({
      operationId:
        'get_managed_index_summary_v1_context_search_indexes__index_name__summary_field__language__get',
      summary: 'Get Managed Index Summary',
      description: 'Retrieve the summary field for a managed index if it exists',
      tags: ['beta.context.search_indexes'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSummaryResponseSummarySchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Unauthorized' },
        '404': { description: 'Index or the summary for the given language not found' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '500': { description: 'Internal server error' },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.Literals(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
          index_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/context/search-indexes/:index_name/summary_field/:language',
    describeRoute({
      operationId:
        'set_managed_index_summary_v1_context_search_indexes__index_name__summary_field__language__put',
      summary: 'Set Managed Index Summary',
      description: 'Update the summary field for a managed index',
      tags: ['beta.context.search_indexes'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Unauthorized' },
        '404': { description: 'Index not found' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '500': { description: 'Internal server error' },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.Literals(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
          index_name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateSummaryRequestSummarySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/summary_field/:language',
    describeRoute({
      operationId:
        'generate_managed_index_summary_post_v1_context_search_indexes__index_name__summary_field__language__post',
      summary: 'Generate a summary field for a managed index',
      description:
        "Streams a summary for the managed index in chunks of json.\n\nThe first chunk contains metadata for the summary, the following contain\nchunks of 'content' that should be joined together to form a full summary.\n\nIf force is true, regenerate the requested language even if a summary\nalready exists.",
      tags: ['beta.context.search_indexes'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/x-ndjson': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([SummaryMetadataSchema, SummaryChunkSchema, SummaryErrorSchema]),
                ),
              ),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Unauthorized' },
        '404': { description: 'Index not found' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
        '500': { description: 'Internal server error' },
        '503': { description: 'Temporarily unavailable; retry later' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.Literals(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
          index_name: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.String.check(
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
              description: 'Regenerate the summary even if one already exists for this language',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/triggers',
    describeRoute({
      operationId: 'list_triggers_v1_triggers_get',
      summary: 'List Triggers',
      tags: ['beta.triggers'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TriggerSchema))),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'List Triggers',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          handler: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    TriggerHandlerSchema,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Filter by handler type' }),
          ),
          primitive_id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter by primitive ID (workflow, agent, or app)' }),
          ),
          event_source_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isUUID()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Filter by event source ID (webhook id)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/triggers',
    describeRoute({
      operationId: 'create_trigger_v1_triggers_post',
      summary: 'Create Trigger',
      tags: ['beta.triggers'],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TriggerSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Create Trigger',
    }),
    validator('json', Schema.toStandardSchemaV1(CreateTriggerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/triggers/:trigger_id',
    describeRoute({
      operationId: 'get_trigger_v1_triggers__trigger_id__get',
      summary: 'Get Trigger',
      tags: ['beta.triggers'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TriggerSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Trigger',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ trigger_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/triggers/:trigger_id',
    describeRoute({
      operationId: 'delete_trigger_v1_triggers__trigger_id__delete',
      summary: 'Delete Trigger',
      tags: ['beta.triggers'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Delete Trigger',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ trigger_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/triggers/:trigger_id/events',
    describeRoute({
      operationId: 'list_trigger_events_v1_triggers__trigger_id__events_get',
      summary: 'List Trigger Events',
      tags: ['beta.triggers'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TriggerEventListSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'List Trigger Events',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ trigger_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ description: 'Maximum number of events to return' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    describeRoute({
      operationId: 'list_webhooks_v1_webhooks_get',
      summary: 'List Webhooks',
      tags: ['beta.webhooks'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WebhookSchema))),
            },
          },
        },
      },
      description: 'List Webhooks',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    describeRoute({
      operationId: 'create_webhook_v1_webhooks_post',
      summary: 'Create Webhook',
      tags: ['beta.webhooks'],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Create Webhook',
    }),
    validator('json', Schema.toStandardSchemaV1(CreateWebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:webhook_id',
    describeRoute({
      operationId: 'get_webhook_v1_webhooks__webhook_id__get',
      summary: 'Get Webhook',
      tags: ['beta.webhooks'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Webhook',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:webhook_id',
    describeRoute({
      operationId: 'delete_webhook_v1_webhooks__webhook_id__delete',
      summary: 'Delete Webhook',
      tags: ['beta.webhooks'],
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Delete Webhook',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:webhook_id/signing-secret',
    describeRoute({
      operationId: 'get_webhook_signing_secret_v1_webhooks__webhook_id__signing_secret_get',
      summary: 'Get Webhook Signing Secret',
      tags: ['beta.webhooks'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSigningSecretSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      description: 'Get Webhook Signing Secret',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/me',
    describeRoute({
      operationId: 'users_api_get_identity',
      summary: 'Get Identity',
      tags: ['beta.users'],
      security: [{ DashboardUserContextAuth: [] }, { BearerUserContextAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserIdentitySchema)) },
          },
        },
      },
      description: 'Get Identity',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/me/organizations',
    describeRoute({
      operationId: 'users_api_list_organizations',
      summary: 'List Organizations',
      description:
        'List every organization the authenticated user is a member of.\n\nIdentity-only: the caller need not have selected an organization, so this\nreads only the user and never scopes by the active org.',
      tags: ['beta.users'],
      security: [{ DashboardUserContextAuth: [] }, { BearerUserContextAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListOrganizationsResponseSchema)),
            },
          },
        },
      },
    }),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({
              description: 'Number of organizations to skip before returning results.',
              jsonSchemaExamples: [0],
            }),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({
              description: 'Maximum number of organizations to return.',
              jsonSchemaExamples: [100],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/me/workspaces',
    describeRoute({
      operationId: 'users_api_list_workspaces',
      summary: 'List Workspaces',
      description:
        'List every workspace the authenticated user is a member of, across all\ntheir organizations, each tagged with the organization it belongs to.',
      tags: ['beta.users'],
      security: [{ DashboardUserContextAuth: [] }, { BearerUserContextAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListWorkspacesResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isUUID()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: 'Return only workspaces belonging to this organization.',
              jsonSchemaExamples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
            }),
          ),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({
              description: 'Number of workspaces to skip before returning results.',
              jsonSchemaExamples: [0],
            }),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({
              description: 'Maximum number of workspaces to return.',
              jsonSchemaExamples: [100],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/whoami',
    describeRoute({
      operationId: 'users_api_whoami',
      summary: 'Whoami',
      description:
        "Return the authenticated caller's identity.\n\nPrincipal-agnostic: resolves both users and service accounts.",
      tags: ['beta.users'],
      security: [{ DashboardUserOrServiceAccountContextAuth: [] }, { BearerUserContextAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WhoamiResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/budget',
    describeRoute({
      operationId: 'billing_api_public_get_budget',
      summary: 'Get Budget',
      description:
        "Return the organization's API and Vibe budgets for the current billing period.\n\nRequires the `see_org_inference_usage` permission.",
      tags: ['beta.billing'],
      security: [{ DashboardContextAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBudgetResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/subscription',
    describeRoute({
      operationId: 'billing_api_public_get_subscription',
      summary: 'Get Subscription',
      description: "Return the organization's plan and whether pay-as-you-go is enabled.",
      tags: ['beta.billing'],
      security: [{ DashboardContextAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSubscriptionResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/usage/query',
    describeRoute({
      operationId: 'users_api_admin_usage_query_usage',
      summary: 'Detailed Usage Query',
      description:
        "Query the organization's detailed usage for a required time range.\n\nOptional filters, caller-selected grouping and time buckets, pagination, aggregates, and distinct API-call counts\nare supported. The response contains usage quantities only; it does not include prices, currency, or calculated\ncosts. For a fixed monthly report with pricing, use `GET /v1/admin/usage`.",
      tags: ['beta.admin.billing'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UsageQueryOUTSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UsageQueryINSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/spending-limits',
    describeRoute({
      operationId: 'admin_list_spending_limits',
      summary: 'List Spending Limits',
      description:
        "List the organization's spending limits, each with its usage in the current window.\n\nThese limits count all usage, the included usage too. The monthly cap on what the organization is billed beyond its\nincluded usage is a different limit: `/v1/admin/spend-limit`.",
      tags: ['beta.admin.billing'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitsOutSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    LimitScopeSchema,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description:
                'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
            }),
          ),
          subject_id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Needs a scope.' }),
          ),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'The page to return.' }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({ description: 'The most results on a page.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/spending-limits',
    describeRoute({
      operationId: 'admin_create_spending_limit',
      summary: 'Create Spending Limit',
      description:
        'Create a spending limit. A 409 names the limit the subject already has on that product and window.\n\nThese limits count all usage, the included usage too. The monthly cap on what the organization is billed beyond its\nincluded usage is a different limit: `/v1/admin/spend-limit`.',
      tags: ['beta.admin.billing'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitOutSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminLimitInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/spending-limits/applied',
    describeRoute({
      operationId: 'admin_get_applied_spending_limits',
      summary: 'Get Applied Spending Limits',
      description:
        "The spending limits that hold a user, as requests are checked against them, with the user's usage.",
      tags: ['beta.admin.billing'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AppliedLimitsOutSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The user.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/spending-limits/:limit_id',
    describeRoute({
      operationId: 'admin_get_spending_limit',
      summary: 'Get Spending Limit',
      description: 'Get a spending limit with its usage in the current window.',
      tags: ['beta.admin.billing'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitOutSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ limit_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/spending-limits/:limit_id',
    describeRoute({
      operationId: 'admin_delete_spending_limit',
      summary: 'Delete Spending Limit',
      description: 'Delete a spending limit.',
      tags: ['beta.admin.billing'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ limit_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/spending-limits/:limit_id',
    describeRoute({
      operationId: 'admin_update_spending_limit',
      summary: 'Update Spending Limit',
      description:
        "Change a spending limit's amount, or who gets its emails. To change its window, delete it and create another.",
      tags: ['beta.admin.billing'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitOutSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ limit_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AdminLimitUpdateInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/spending-limits/:limit_id/api-keys',
    describeRoute({
      operationId: 'admin_get_spending_limit_api_keys',
      summary: 'Get Spending Limit Api Keys',
      description: "Each API key's usage of the default every API key gets, largest first.",
      tags: ['beta.admin.billing'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminApiKeysUsageOutSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ limit_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Only these API keys.' }),
          ),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'The page to return.' }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({ description: 'The most results on a page.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/spending-limits/:limit_id/users',
    describeRoute({
      operationId: 'admin_get_spending_limit_users',
      summary: 'Get Spending Limit Users',
      description:
        "Each user's usage of the default every user gets, or of a group's allowance for each member, largest first.",
      tags: ['beta.admin.billing'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminUsersUsageOutSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminLimitErrorOutSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ limit_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Only these users.' }),
          ),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'The page to return.' }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({ description: 'The most results on a page.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/users',
    describeRoute({
      operationId: 'users_api_admin_users_get_users',
      summary: 'Get Users',
      description: 'List Organization members and pending invitations.',
      tags: ['beta.admin.users'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationAdminUsersOUTSchema)),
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
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1000000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'Page number to return.', jsonSchemaExamples: [1] }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({
              description: 'Maximum number of results per page.',
              jsonSchemaExamples: [25],
            }),
          email: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: 'Email address to filter users and invitations.',
              jsonSchemaExamples: ['alice.martin@example.com'],
            }),
          ),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description: 'Also return deactivated and blocked members.',
              jsonSchemaExamples: [true],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/users',
    describeRoute({
      operationId: 'users_api_admin_users_create_users',
      summary: 'Create Users',
      description: 'Create Organization members.',
      tags: ['beta.admin.users'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationUsersCreateOUTSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(OrganizationMemberCreateSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/users-invite',
    describeRoute({
      operationId: 'users_api_admin_users_get_invite',
      summary: 'Get Invite',
      description: 'List pending Organization invitations.',
      tags: ['beta.admin.users'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(OrganizationUserInviteOUTSchema)),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/users-invite',
    describeRoute({
      operationId: 'users_api_admin_users_invite_users',
      summary: 'Invite Users',
      description: 'Invite users to the Organization.',
      tags: ['beta.admin.users'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationInvitesCreateOUTSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationInviteINSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/users-invite/:invite_uuid',
    describeRoute({
      operationId: 'users_api_admin_users_delete_invite',
      summary: 'Delete Invite',
      tags: ['beta.admin.users'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeleteOUTSchema)) },
          },
        },
      },
      description: 'Delete Invite',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invite_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Organization invitation ID.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/users/:user_id',
    describeRoute({
      operationId: 'users_api_admin_users_get_user',
      summary: 'Get User',
      description:
        'Get details for an Organization member, including deactivated and blocked members.',
      tags: ['beta.admin.users'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AdminUserOUTSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'User ID.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/users/:user_id',
    describeRoute({
      operationId: 'users_api_admin_users_delete_user',
      summary: 'Delete User',
      description:
        "Remove a member from the Organization, whatever their account status.\n\nMembers whose email is on one of the Organization's verified domains cannot be removed: deactivate them instead.",
      tags: ['beta.admin.users'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeleteOUTSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'User ID.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/users/:user_id',
    describeRoute({
      operationId: 'users_api_admin_users_update_user',
      summary: 'Update User',
      description: "Update an Organization member's roles and product seats.",
      tags: ['beta.admin.users'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminOrganizationMemberOUTSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'User ID.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminOrganizationMemberUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/users/:user_id/deactivate',
    describeRoute({
      operationId: 'users_api_admin_users_deactivate_user',
      summary: 'Deactivate User',
      description:
        "Deactivate a user whose email address is on one of the Organization's verified domains: end their sessions,\ndelete their API keys and release their seats. Their memberships, groups and roles are kept, so that\n`POST /users/{user_id}/reactivate` can give their access back.",
      tags: ['beta.admin.users'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeactivateUserOUTSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'User ID.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/users/:user_id/reactivate',
    describeRoute({
      operationId: 'users_api_admin_users_reactivate_user',
      summary: 'Reactivate User',
      description:
        "Reactivate a deactivated user whose email address is on one of the Organization's verified domains: give\nthem their access back, with their seats when free ones remain.",
      tags: ['beta.admin.users'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReactivateUserOUTSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'User ID.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/users/:user_id/workspaces',
    describeRoute({
      operationId: 'users_api_admin_users_get_user_workspaces',
      summary: 'Get User Workspaces',
      description: 'List the Workspaces an Organization member belongs to, with their roles.',
      tags: ['beta.admin.users'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminUserWorkspacesOUTSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'User ID.' }),
        }),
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
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1000000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'Page number to return.', jsonSchemaExamples: [1] }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({
              description: 'Maximum number of results per page.',
              jsonSchemaExamples: [25],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/roles',
    describeRoute({
      operationId: 'users_api_admin_roles_get_roles',
      summary: 'Get Roles',
      description: 'List Organization and Workspace roles.',
      tags: ['beta.admin.users'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RolesOutSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/workspaces',
    describeRoute({
      operationId: 'users_api_admin_workspaces_get_workspaces',
      summary: 'Get Workspaces',
      description: 'List Workspaces in the Organization.',
      tags: ['beta.admin.workspaces'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspacesOutSchema)),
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
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1000000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'Page number to return.', jsonSchemaExamples: [1] }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({
              description: 'Maximum number of results per page.',
              jsonSchemaExamples: [25],
            }),
          is_archived: Schema.String.check(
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
            .annotate({ description: 'Whether to include archived Workspaces.' }),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: 'Search term to filter Workspaces by name.',
              jsonSchemaExamples: ['Product'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/workspaces',
    describeRoute({
      operationId: 'users_api_admin_workspaces_create_workspace',
      summary: 'Create Workspace',
      description: 'Create a Workspace.',
      tags: ['beta.admin.workspaces'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceEnrichedOUTSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminWorkspaceInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/workspaces/:workspace_uuid',
    describeRoute({
      operationId: 'users_api_admin_workspaces_delete_workspaces',
      summary: 'Delete Workspaces',
      description: 'Archive a Workspace.',
      tags: ['beta.admin.workspaces'],
      security: [{ AdminApiKey: [] }],
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/workspaces/:workspace_uuid',
    describeRoute({
      operationId: 'users_api_admin_workspaces_update_workspaces',
      summary: 'Update Workspaces',
      description: 'Update a Workspace.',
      tags: ['beta.admin.workspaces'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WorkspaceOUTSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateWorkspaceINSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/workspaces/:workspace_uuid/users',
    describeRoute({
      operationId: 'users_api_admin_workspaces_list_workspace_users',
      summary: 'List Workspace Users',
      description: 'List the members of a Workspace, direct or through a group, with their roles.',
      tags: ['beta.admin.workspaces'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminWorkspaceUsersOUTSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
        }),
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
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1000000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'Page number to return.', jsonSchemaExamples: [1] }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({
              description: 'Maximum number of results per page.',
              jsonSchemaExamples: [25],
            }),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description: 'Whether to include deactivated and blocked members.',
              jsonSchemaExamples: [false],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/workspaces/:workspace_uuid/users',
    describeRoute({
      operationId: 'users_api_admin_workspaces_add_or_update_users_workspaces',
      summary: 'Add Or Update Users Workspaces',
      description:
        'Add or update Workspace members.\n\nFor each member, either set its roles with `roles` or `role_names`, which replaces all the roles it has in\nthe Workspace, or change them with `add_roles`/`add_role_names` and `remove_roles`/`remove_role_names`,\nwhich keeps its other roles. Users who are not yet members are added with the given roles.',
      tags: ['beta.admin.workspaces'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddOrUpdateUsersToWorkspaceOUTSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminWorkspaceMemberUpsertINSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/workspaces/:workspace_uuid/add-users',
    describeRoute({
      operationId: 'users_api_admin_workspaces_add_users_workspaces',
      summary: 'Add Users Workspaces',
      description: 'Add members to a Workspace.',
      tags: ['beta.admin.workspaces'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddUsersToWorkspaceOUTSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminWorkspaceMemberINSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/workspaces/:workspace_uuid/remove-users',
    describeRoute({
      operationId: 'users_api_admin_workspaces_remove_users_workspaces',
      summary: 'Remove Users Workspaces',
      description: 'Remove members from a Workspace.',
      tags: ['beta.admin.workspaces'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoveWorkspaceMembersOUTSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RemoveWorkspaceMembersINSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/rate-limit',
    describeRoute({
      operationId: 'users_api_admin_rate_limits_get_rate_limits',
      summary: 'Get Rate Limits',
      tags: ['beta.admin.billing'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RateLimitsOUTSchema)),
            },
          },
        },
      },
      description: 'Get Rate Limits',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/spend-limit',
    describeRoute({
      operationId: 'users_api_admin_spend_limits_get_spend_limits',
      summary: 'Get Spend Limits',
      description:
        "Get the organization's monthly cap on what it is billed beyond its included usage, with this month's usage.\n\nThe spending limits on all usage (organization, workspace, user group, user, API key) are at\n`/v1/admin/spending-limits`.",
      tags: ['beta.admin.billing'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LimitsOUTSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/spend-limit',
    describeRoute({
      operationId: 'users_api_admin_spend_limits_update_spend_limits',
      summary: 'Update Spend Limits',
      description:
        "Set or remove the organization's monthly cap on what it is billed beyond its included usage.\n\nThe spending limits on all usage (organization, workspace, user group, user, API key) are at\n`/v1/admin/spending-limits`.",
      tags: ['beta.admin.billing'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LimitsOUTSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(NewUsageLimitINSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/usage',
    describeRoute({
      operationId: 'users_api_admin_usage_get_usage',
      summary: 'Monthly Usage and Pricing',
      description:
        "Return the organization's usage for a calendar month in a fixed, product-oriented format.\n\nThe response includes the applicable price catalog and currency. For custom time ranges, filters, grouping, and\npagination, use `POST /v1/admin/usage/query`.",
      tags: ['beta.admin.billing'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UsageOUTJSONSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Month to return usage for.' }),
          ),
          year: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Year to return usage for.' }),
          ),
          workspace_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isUUID()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Workspace ID to filter results.' }),
          ),
          api_zone: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    ApiZoneSchema,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Regional inference zone to filter results.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/audit-logs',
    describeRoute({
      operationId: 'users_api_admin_audit_logs_get_audit_logs',
      summary: 'Get Audit Logs',
      description: 'List audit log entries for the Organization.',
      tags: ['beta.admin.audit-logs'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AuditLogOutSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actor_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(ActorTypeSchema)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Actor types to include in the audit log results.' }),
          ),
          event_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(AuditLogEventTypeSchema)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Event types to include in the audit log results.' }),
          ),
          target_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(TargetTypeSchema)),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description: 'Target resource types to include in the audit log results.',
            }),
          ),
          actor_user_uuid: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: 'Filter logs by the UUID of the user who performed the action.',
            }),
          ),
          sort: Schema.Literals(['ascending', 'descending'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('descending')))
            .annotate({ description: 'Sort order for audit log entries.' }),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Return audit log entries after this time.' }),
          ),
          before: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Return audit log entries before this time.' }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Maximum number of results to return.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/user-groups',
    describeRoute({
      operationId: 'users_api_admin_user_groups_get_user_groups',
      summary: 'Get User Groups',
      description: 'Get all user groups across the organization.',
      tags: ['beta.admin.user-groups'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminUserGroupsOutSchema)),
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
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1000000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'Page number to return.', jsonSchemaExamples: [1] }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({
              description: 'Maximum number of results per page.',
              jsonSchemaExamples: [25],
            }),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: 'Search term used to filter user groups by name.',
              jsonSchemaExamples: ['Engineering'],
            }),
          ),
          workspace_uuid: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isUUID()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                'Filter groups to those assigned to this Workspace. Assignments to archived Workspaces never match.',
              jsonSchemaExamples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
            }),
          ),
          role: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ]),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                'Filter groups to those holding this role on a Workspace. When combined with workspace_uuid, the role must be held on that Workspace. Assignments to archived Workspaces never match.',
              jsonSchemaExamples: ['workspace_admin'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/user-groups',
    describeRoute({
      operationId: 'users_api_admin_user_groups_create_user_group',
      summary: 'Create User Group',
      description: 'Create a new user group.',
      tags: ['beta.admin.user-groups'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminUserGroupOutSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminUserGroupInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/user-groups/provision-workspace',
    describeRoute({
      operationId: 'users_api_admin_user_groups_provision_group_to_workspace',
      summary: 'Provision Group To Workspace',
      description:
        'Deprecated: provision all users from a user group to a workspace with a specific role.\n\nUse `POST /user-groups/{group_uuid}/workspaces` with `role_names` to assign the group to a workspace, and\n`PATCH /user-groups/{group_uuid}/workspaces/{workspace_uuid}` to change the roles of an existing assignment.',
      tags: ['beta.admin.user-groups'],
      security: [{ AdminApiKey: [] }],
      responses: { '204': { description: 'No Content' } },
      deprecated: true,
    }),
    validator('json', Schema.toStandardSchemaV1(AdminProvisionGroupToWorkspaceInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/user-groups/:group_uuid',
    describeRoute({
      operationId: 'users_api_admin_user_groups_get_user_group',
      summary: 'Get User Group',
      description: 'Get a specific user group.',
      tags: ['beta.admin.user-groups'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminUserGroupOutSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/user-groups/:group_uuid',
    describeRoute({
      operationId: 'users_api_admin_user_groups_delete_user_group',
      summary: 'Delete User Group',
      description: 'Delete a user group.',
      tags: ['beta.admin.user-groups'],
      security: [{ AdminApiKey: [] }],
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/user-groups/:group_uuid',
    describeRoute({
      operationId: 'users_api_admin_user_groups_update_user_group',
      summary: 'Update User Group',
      tags: ['beta.admin.user-groups'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminUserGroupOutSchema)),
            },
          },
        },
      },
      description: 'Update User Group',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminUpdateUserGroupInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/user-groups/:group_uuid/members',
    describeRoute({
      operationId: 'users_api_admin_user_groups_get_user_group_members',
      summary: 'Get User Group Members',
      description: 'Get members of a user group.',
      tags: ['beta.admin.user-groups'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminUserGroupMembersOutSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
        }),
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
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1000000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'Page number to return.', jsonSchemaExamples: [1] }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({
              description: 'Maximum number of results per page.',
              jsonSchemaExamples: [25],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/user-groups/:group_uuid/members',
    describeRoute({
      operationId: 'users_api_admin_user_groups_assign_users_to_group',
      summary: 'Assign Users To Group',
      description: 'Assign users to a user group.',
      tags: ['beta.admin.user-groups'],
      security: [{ AdminApiKey: [] }],
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminAssignUsersToGroupInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/user-groups/:group_uuid/members',
    describeRoute({
      operationId: 'users_api_admin_user_groups_remove_users_from_group',
      summary: 'Remove Users From Group',
      description: 'Remove users from a user group.',
      tags: ['beta.admin.user-groups'],
      security: [{ AdminApiKey: [] }],
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminAssignUsersToGroupInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/user-groups/:group_uuid/workspaces',
    describeRoute({
      operationId: 'users_admin_user_groups_get_group_workspace_assignments',
      summary: 'Get Group Workspace Assignments',
      description: 'List workspace assignments for a user group.',
      tags: ['beta.admin.user-groups'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupWorkspaceAssignmentsOutSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
        }),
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
            .check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'Page number to return.' }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({ description: 'Maximum number of results per page.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/user-groups/:group_uuid/workspaces',
    describeRoute({
      operationId: 'users_api_admin_user_groups_assign_group_to_workspace',
      summary: 'Assign Group To Workspace',
      description: 'Assign a user group to a workspace.',
      tags: ['beta.admin.user-groups'],
      security: [{ AdminApiKey: [] }],
      responses: { '201': { description: 'Created' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminAssignGroupToWorkspaceInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/user-groups/:group_uuid/workspaces/:workspace_uuid',
    describeRoute({
      operationId: 'users_admin_user_groups_remove_group_from_workspace',
      summary: 'Remove Group From Workspace',
      description: 'Remove a user group from a workspace.',
      tags: ['beta.admin.user-groups'],
      security: [{ AdminApiKey: [] }],
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/user-groups/:group_uuid/workspaces/:workspace_uuid',
    describeRoute({
      operationId: 'users_admin_user_groups_update_group_workspace_assignment',
      summary: 'Update Group Workspace Assignment',
      description:
        "Update the workspace role assignment for a user group.\n\nEither set the group's roles with `role_names` or `roles`, which replaces all the roles it has on the\nWorkspace, or change them with `add_role_names`/`add_roles` and `remove_role_names`/`remove_roles`, which\nkeeps its other roles.",
      tags: ['beta.admin.user-groups'],
      security: [{ AdminApiKey: [] }],
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminUpdateGroupWorkspaceAssignmentInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/user-groups/:group_uuid/organization-role',
    describeRoute({
      operationId: 'users_admin_user_groups_update_user_group_organization_role',
      summary: 'Update User Group Organization Role',
      description: 'Update the organization role for a user group.',
      tags: ['beta.admin.user-groups'],
      security: [{ AdminApiKey: [] }],
      responses: { '204': { description: 'No Content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminUpdateUserGroupOrganizationRoleInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/api-keys',
    describeRoute({
      operationId: 'users_api_admin_api_keys_get_api_keys',
      summary: 'Get Api Keys',
      description: 'List API keys for the Organization.',
      tags: ['beta.admin.api-keys'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIKeysExtendedOUTSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ description: 'Maximum number of results to return.' }),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ description: 'Number of results to skip before returning results.' }),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description:
                'Filter API keys by name substring or the last 4 characters of the key. Matching is case-insensitive and accent-insensitive.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/api-keys',
    describeRoute({
      operationId: 'users_api_admin_api_keys_create_api_key',
      summary: 'Create Api Key',
      description: 'Create a Workspace API key.',
      tags: ['beta.admin.api-keys'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIKeyOUTSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminCreateAPIKeyINSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/api-keys/:key_id',
    describeRoute({
      operationId: 'users_api_admin_api_keys_delete_api_key',
      summary: 'Delete Api Key',
      description: 'Delete an API key.',
      tags: ['beta.admin.api-keys'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteAPIKeyOUTSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'API key ID.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/scim/sync',
    describeRoute({
      operationId: 'users_api_admin_scim_sync_trigger_scim_sync',
      summary: 'Trigger Scim Sync',
      description:
        'Trigger an on-demand SCIM synchronization for the Organization.\n\nRequires SAML authentication to be enabled and the Organization to be in SCIM\nuser provisioning mode. A dry run previews every change without applying it;\na real run applies the categories selected in `sync_config`. Only one run may\nbe active at a time — a conflicting request returns the already-active run.',
      tags: ['beta.admin.scim'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '202': {
          description: 'Accepted',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminScimSyncTriggerOUTSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminScimSyncActiveRunOUTSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminScimSyncTriggerINSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/scim/sync/:run_id',
    describeRoute({
      operationId: 'users_api_admin_scim_sync_get_scim_sync_run',
      summary: 'Get Scim Sync Run',
      description:
        "Retrieve an on-demand SCIM synchronization run for the Organization.\n\nReturns the run's lifecycle status along with the preview or result summary\nonce the synchronization plan has been built.",
      tags: ['beta.admin.scim'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminScimSyncRunOUTSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier of the SCIM synchronization run.',
            jsonSchemaExamples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/work/usage/by_user_stats',
    describeRoute({
      operationId: 'get_by_user_stats_v1_admin_analytics_vibe_work_usage_by_user_stats',
      summary: 'Usage by user',
      description: 'Get Vibe Work usage by user for a time range.',
      tags: ['beta.admin.vibe-work-analytics'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VibeWorkByUserStatsOUTSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'Start of the queried window, as a Unix timestamp in seconds.',
              jsonSchemaExamples: [1764547200],
            }),
          end_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'End of the queried window, as a Unix timestamp in seconds.',
              jsonSchemaExamples: [1767225600],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/work/usage/by_agent_stats',
    describeRoute({
      operationId: 'get_by_agent_stats_v1_admin_analytics_vibe_work_usage_by_agent_stats',
      summary: 'Usage by agent',
      description: 'Get Vibe Work usage by agent for a time range.',
      tags: ['beta.admin.vibe-work-analytics'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VibeWorkByAgentStatsOUTSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'Start of the queried window, as a Unix timestamp in seconds.',
              jsonSchemaExamples: [1764547200],
            }),
          end_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'End of the queried window, as a Unix timestamp in seconds.',
              jsonSchemaExamples: [1767225600],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/work/usage/by_time_stats',
    describeRoute({
      operationId: 'get_by_time_stats_v1_admin_analytics_vibe_work_usage_by_time_stats',
      summary: 'Usage over time',
      description: 'Get Vibe Work usage over time.',
      tags: ['beta.admin.vibe-work-analytics'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VibeWorkByTimeStatsOUTSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'Start of the queried window, as a Unix timestamp in seconds.',
              jsonSchemaExamples: [1764547200],
            }),
          end_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'End of the queried window, as a Unix timestamp in seconds.',
              jsonSchemaExamples: [1767225600],
            }),
          granularity: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['hour', 'day', 'week', 'month']),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: 'Time interval used to group usage results.',
              jsonSchemaExamples: ['day'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/code/usage/by_workspace',
    describeRoute({
      operationId: 'get_workspace_stats_v1_admin_analytics_vibe_code_usage_by_workspace',
      summary: 'Usage by workspace',
      description: 'Get Vibe Code usage for a Workspace.',
      tags: ['beta.admin.vibe-code-analytics'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VibeWorkspaceStatsOUTSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'Start of the queried window, as a Unix timestamp in seconds.',
              jsonSchemaExamples: [1764547200],
            }),
          end_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'End of the queried window, as a Unix timestamp in seconds.',
              jsonSchemaExamples: [1767225600],
            }),
          workspace_id: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({
              description: 'Workspace ID to filter results.',
              jsonSchemaExamples: ['e2f0a7c4-1b6d-4a9e-8c3f-5d7b9a1c2e3f'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/code/usage/by_organization',
    describeRoute({
      operationId: 'get_organization_stats_v1_admin_analytics_vibe_code_usage_by_organization',
      summary: 'Usage by organization',
      description: 'Get Vibe Code usage for the Organization.',
      tags: ['beta.admin.vibe-code-analytics'],
      security: [{ AdminApiKey: [] }],
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VibeOrganizationStatsOUTSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'Start of the queried window, as a Unix timestamp in seconds.',
              jsonSchemaExamples: [1764547200],
            }),
          end_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'End of the queried window, as a Unix timestamp in seconds.',
              jsonSchemaExamples: [1767225600],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
