import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  SpeechRequestSchema,
  CountResponseInputTokensRequestSchema,
  CreateResponseRequestSchema,
  SortOrderSchema,
  ConversationAppendRequestSchema,
  ConversationRestartRequestSchema,
  RequestSourceSchema,
  ConversationRequestSchema,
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
  FileSchema,
  TimestampGranularitySchema,
  AgentsCompletionRequestSchema,
  ChatClassificationRequestSchema,
  SharingDeleteSchema,
  CreatePipelineRequestSchema,
  CreateScorerRequestSchema,
  EditScorerRequestSchema,
  EvaluationRunFilterInputSchema,
  EvaluationRunRecordFilterInputSchema,
  UpdatePipelineRequestSchema,
  AuthenticationTypeSchema,
  ConnectorMCPPublicUpdateSchema,
  CredentialsCreateOrUpdateSchema,
  AudioAgentCreateRequestSchema,
  AudioAgentUpdateRequestSchema,
  AudioSessionCreateRequestSchema,
  AudioSessionUpdateRequestSchema,
  VoiceCreateRequestSchema,
  VoiceUpdateRequestSchema,
  BatchExecutionBodySchema,
  CreateDeploymentArchiveRequestSchema,
  CreateDeploymentRequestSchema,
  DeploymentLogTypeSchema,
  EventSourceSchema,
  LocationTypeSchema,
  QueryInvocationBodySchema,
  ResetInvocationBodySchema,
  SignalInvocationBodySchema,
  UpdateDeploymentRequestSchema,
  UpdateInvocationBodySchema,
  WorkflowBulkArchiveRequestSchema,
  WorkflowBulkUnarchiveRequestSchema,
  WorkflowEventTypeSchema,
  WorkflowExecutionRequestSchema,
  WorkflowExecutionStatusSchema,
  WorkflowSchedulePauseRequestSchema,
  WorkflowScheduleRequestSchema,
  WorkflowScheduleTriggerRequestSchema,
  WorkflowScheduleUpdateRequestSchema,
  WorkflowTagsAddRequestSchema,
  WorkflowUpdateRequestSchema,
  CreateIngestionPipelineConfigurationRequestSchema,
  CreateManagedIndexRequestSchema,
  DeleteDocumentsRequestSchema,
  GrepRequestSchema,
  IngestDocumentsRequestSchema,
  ManagedIndexStatusSchema,
  NavigateRequestSchema,
  ReadRequestSchema,
  SearchRequestSchema,
  UpdateManagedIndexRequestSchema,
  UpdateRunInfoSchema,
  UpdateSummaryRequestSummarySchema,
  TriggerHandlerSchema,
  UsageQueryINSchema,
  ActorTypeSchema,
  AdminLimitInSchema,
  AdminLimitUpdateInSchema,
  LimitScopeSchema,
  OrganizationMemberCreateSchema,
  OrganizationInviteINSchema,
  AdminOrganizationMemberUpdateSchema,
  AdminWorkspaceInSchema,
  UpdateWorkspaceINSchema,
  AdminWorkspaceMemberUpsertINSchema,
  AdminWorkspaceMemberINSchema,
  RemoveWorkspaceMembersINSchema,
  NewUsageLimitINSchema,
  ApiZoneSchema,
  TargetTypeSchema,
  AdminUserGroupInSchema,
  AdminProvisionGroupToWorkspaceInSchema,
  AdminUpdateUserGroupInSchema,
  AdminAssignUsersToGroupInSchema,
  AdminAssignGroupToWorkspaceInSchema,
  AdminUpdateGroupWorkspaceAssignmentInSchema,
  AdminUpdateUserGroupOrganizationRoleInSchema,
  AdminCreateAPIKeyINSchema,
  AdminScimSyncTriggerINSchema,
  AuditLogEventTypeSchema,
  CreateRealtimeSessionRequestSchema,
  CreateServiceAccountRequestSchema,
  SetServiceAccountRolesRequestSchema,
  UpdateServiceAccountRequestSchema,
  CreateAgentRequestSchema,
  UpdateAgentRequestSchema,
  UpdateModelRequestSchema,
  CreateBatchJobRequestSchema,
  UpdateDocumentRequestSchema,
  CreateLibraryRequestSchema,
  UpdateLibraryRequestSchema,
  SharingRequestSchema,
  AggregationRequestSchema,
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
  CreateConnectorRequestSchema,
  CreateHTTPConnectorRequestSchema,
  UpdateHTTPConnectorRequestSchema,
  ConnectorCallToolRequestSchema,
  CreateTriggerSchema,
  CreateWebhookSchema,
} from '../components'

export const v1Handler = new Hono()
  .post('/v1/audio/speech', tbValidator('json', SpeechRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/models',
    tbValidator(
      'query',
      Type.Object({
        provider: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/models/:model_id',
    tbValidator(
      'param',
      Type.Object({
        model_id: Type.String({
          description: 'The ID of the model to retrieve.',
          examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/models/:model_id',
    tbValidator(
      'param',
      Type.Object({
        model_id: Type.String({
          description: 'The ID of the model to delete.',
          examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/responses', tbValidator('json', CreateResponseRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/responses/input_tokens',
    tbValidator('json', CountResponseInputTokensRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/client/sessions',
    tbValidator(
      'json',
      Type.Union([
        Type.Intersect([
          CreateRealtimeSessionRequestSchema,
          Type.Object({ purpose: Type.Literal('realtime') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service-accounts',
    tbValidator(
      'query',
      Type.Object({
        workspace_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
        include_deleted: Type.Optional(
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
        q: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'asc' })),
        offset: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 9223372036854776000,
            () => 'must be <= 9223372036854776000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        limit: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
            (value) => Number(value) <= 500,
            () => 'must be <= 500',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/service-accounts', tbValidator('json', CreateServiceAccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/service-accounts/assignable-roles',
    tbValidator('query', Type.Object({ workspace_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service-accounts/:service_account_id',
    tbValidator('param', Type.Object({ service_account_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/service-accounts/:service_account_id',
    tbValidator('param', Type.Object({ service_account_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/service-accounts/:service_account_id',
    tbValidator('param', Type.Object({ service_account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateServiceAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service-accounts/:service_account_id/roles',
    tbValidator('param', Type.Object({ service_account_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/service-accounts/:service_account_id/roles',
    tbValidator('param', Type.Object({ service_account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', SetServiceAccountRolesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/conversations',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
  .post('/v1/conversations', tbValidator('json', ConversationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/conversations/:conversation_id',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: 'ID of the conversation from which we are fetching metadata.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/conversations/:conversation_id',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: 'ID of the conversation to which we append entries.',
        }),
      }),
    ),
    tbValidator('json', ConversationAppendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/conversations/:conversation_id',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: 'ID of the conversation from which we are fetching metadata.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/conversations/:conversation_id/history',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: 'ID of the conversation from which we are fetching entries.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/conversations/:conversation_id/messages',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: 'ID of the conversation from which we are fetching messages.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/conversations/:conversation_id/restart',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: 'ID of the original conversation which is being restarted.',
        }),
      }),
    ),
    tbValidator('json', ConversationRestartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents',
    tbValidator(
      'query',
      Type.Object({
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
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        deployment_chat: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        sources: Type.Optional(Type.Union([Type.Array(RequestSourceSchema), Type.Null()])),
        name: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by agent name' }),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Search agents by name or ID' }),
        ),
        id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/agents', tbValidator('json', CreateAgentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/agents/pages',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        deployment_chat: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        sources: Type.Optional(Type.Union([Type.Array(RequestSourceSchema), Type.Null()])),
        name: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by agent name' }),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Search agents by name or ID' }),
        ),
        id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        page_token: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Opaque cursor from a previous response's next_page_token. When set, results page forward from the cursor.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/:agent_id',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        agent_version: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.String(),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/agents/:agent_id',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/agents/:agent_id',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    tbValidator('json', UpdateAgentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/agents/:agent_id/version',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/:agent_id/versions',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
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
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
    '/v1/agents/:agent_id/versions/:version',
    tbValidator('param', Type.Object({ agent_id: Type.String(), version: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/:agent_id/aliases',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/agents/:agent_id/aliases',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        alias: Type.String({
          pattern: '^[a-z]([a-z0-9_-]*[a-z0-9])?$',
          minLength: 1,
          maxLength: 64,
        }),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/agents/:agent_id/aliases',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        alias: Type.String({
          pattern: '^[a-z]([a-z0-9_-]*[a-z0-9])?$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/conversations#stream', tbValidator('json', ConversationStreamRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/conversations/:conversation_id#stream',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: 'ID of the conversation to which we append entries.',
        }),
      }),
    ),
    tbValidator('json', ConversationAppendStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/conversations/:conversation_id/restart#stream',
    tbValidator(
      'param',
      Type.Object({
        conversation_id: Type.String({
          description: 'ID of the original conversation which is being restarted.',
        }),
      }),
    ),
    tbValidator('json', ConversationRestartStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include_total: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sample_type: Type.Optional(Type.Union([Type.Array(SampleTypeSchema), Type.Null()])),
        source: Type.Optional(Type.Union([Type.Array(SourceSchema), Type.Null()])),
        search: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        purpose: Type.Optional(Type.Union([FilePurposeSchema, Type.Null()])),
        mimetypes: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files',
    tbValidator(
      'form',
      Type.Object({
        expiry: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        visibility: Type.Optional(
          Type.Intersect([Type.Union([Type.Literal('workspace'), Type.Literal('user')])], {
            default: 'workspace',
          }),
        ),
        purpose: Type.Optional(FilePurposeSchema),
        file: FileSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_id',
    tbValidator('param', Type.Object({ file_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_id',
    tbValidator('param', Type.Object({ file_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_id/content',
    tbValidator('param', Type.Object({ file_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_id/url',
    tbValidator('param', Type.Object({ file_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        expiry: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '24' }),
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
  .patch(
    '/v1/fine_tuning/models/:model_id',
    tbValidator(
      'param',
      Type.Object({
        model_id: Type.String({
          description: 'The ID of the model to update.',
          examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
        }),
      }),
    ),
    tbValidator('json', UpdateModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/fine_tuning/models/:model_id/archive',
    tbValidator(
      'param',
      Type.Object({
        model_id: Type.String({
          description: 'The ID of the model to archive.',
          examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/fine_tuning/models/:model_id/archive',
    tbValidator(
      'param',
      Type.Object({
        model_id: Type.String({
          description: 'The ID of the model to unarchive.',
          examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batch/jobs',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        agent_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
        created_after: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        created_by_me: Type.Optional(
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
        status: Type.Optional(Type.Union([Type.Array(BatchJobStatusSchema), Type.Null()])),
        order_by: Type.Optional(
          Type.Union([Type.Literal('created'), Type.Literal('-created')], { default: '-created' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/batch/jobs', tbValidator('json', CreateBatchJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/batch/jobs/:job_id',
    tbValidator('param', Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        inline: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batch/jobs/:job_id',
    tbValidator('param', Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batch/jobs/:job_id/cancel',
    tbValidator('param', Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/chat/completions', tbValidator('json', ChatCompletionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/fim/completions', tbValidator('json', FIMCompletionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/agents/completions', tbValidator('json', AgentsCompletionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/embeddings', tbValidator('json', EmbeddingRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/moderations', tbValidator('json', ModerationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/chat/moderations', tbValidator('json', ChatModerationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/ocr', tbValidator('json', OCRRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/classifications', tbValidator('json', ClassificationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/chat/classifications', tbValidator('json', ChatClassificationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/audio/transcriptions',
    tbValidator(
      'form',
      Type.Object({
        model: Type.String({
          description: 'ID of the model to be used.',
          examples: ['voxtral-mini-latest', 'voxtral-mini-2507'],
        }),
        file: Type.Optional(Type.Union([FileSchema, Type.Null()], { default: null })),
        file_url: Type.Optional(
          Type.Union([Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }), Type.Null()], {
            description: 'Url of a file to be transcribed',
            default: null,
          }),
        ),
        file_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'ID of a file uploaded to /v1/files',
            default: null,
          }),
        ),
        language: Type.Optional(
          Type.Union(
            [Type.String({ pattern: '^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$' }), Type.Null()],
            {
              description:
                "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
              default: null,
            },
          ),
        ),
        temperature: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { default: null },
          ),
        ),
        stream: Type.Optional(Type.Literal(false, { default: false })),
        diarize: Type.Optional(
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
        context_bias: Type.Optional(Type.Array(Type.String(), { default: [] })),
        speaker_references: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
          }),
        ),
        timestamp_granularities: Type.Optional(
          Type.Array(TimestampGranularitySchema, {
            description: 'Granularities of timestamps to include in the response.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio/transcriptions#stream',
    tbValidator(
      'form',
      Type.Object({
        model: Type.String(),
        file: Type.Optional(Type.Union([FileSchema, Type.Null()], { default: null })),
        file_url: Type.Optional(
          Type.Union([Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }), Type.Null()], {
            description: 'Url of a file to be transcribed',
            default: null,
          }),
        ),
        file_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'ID of a file uploaded to /v1/files',
            default: null,
          }),
        ),
        language: Type.Optional(
          Type.Union(
            [Type.String({ pattern: '^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$' }), Type.Null()],
            {
              description:
                "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
              default: null,
            },
          ),
        ),
        temperature: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { default: null },
          ),
        ),
        stream: Type.Optional(Type.Literal(true, { default: true })),
        diarize: Type.Optional(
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
        context_bias: Type.Optional(Type.Array(Type.String(), { default: [] })),
        speaker_references: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
          }),
        ),
        timestamp_granularities: Type.Optional(
          Type.Array(TimestampGranularitySchema, {
            description: 'Granularities of timestamps to include in the response.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        page_token: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Continuation token from a previous response's next_page_token. Preferred over `page`.",
          }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Case-insensitive search on the library name.',
          }),
        ),
        filter_owned_by_me: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            {
              description: 'Deprecated: this parameter will be removed in a future version.',
              deprecated: true,
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/libraries', tbValidator('json', CreateLibraryRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/libraries/:library_id',
    tbValidator('param', Type.Object({ library_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/libraries/:library_id',
    tbValidator('param', Type.Object({ library_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateLibraryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/libraries/:library_id',
    tbValidator('param', Type.Object({ library_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/libraries/:library_id',
    tbValidator('param', Type.Object({ library_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateLibraryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents',
    tbValidator('param', Type.Object({ library_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        filters_attributes: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Deprecated: this parameter will be removed in a future version.',
            deprecated: true,
          }),
        ),
        sort_by: Type.Optional(Type.String({ default: 'created_at' })),
        sort_order: Type.Optional(Type.String({ default: 'desc' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/libraries/:library_id/documents',
    tbValidator('param', Type.Object({ library_id: Type.String({ format: 'uuid' }) })),
    tbValidator('form', Type.Object({ file: FileSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id',
    tbValidator(
      'param',
      Type.Object({
        library_id: Type.String({ format: 'uuid' }),
        document_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/libraries/:library_id/documents/:document_id',
    tbValidator(
      'param',
      Type.Object({
        library_id: Type.String({ format: 'uuid' }),
        document_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', UpdateDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/libraries/:library_id/documents/:document_id',
    tbValidator(
      'param',
      Type.Object({
        library_id: Type.String({ format: 'uuid' }),
        document_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/libraries/:library_id/documents/:document_id',
    tbValidator(
      'param',
      Type.Object({
        library_id: Type.String({ format: 'uuid' }),
        document_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', UpdateDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/text_content',
    tbValidator(
      'param',
      Type.Object({
        library_id: Type.String({ format: 'uuid' }),
        document_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page_start: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        page_end: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/status',
    tbValidator(
      'param',
      Type.Object({
        library_id: Type.String({ format: 'uuid' }),
        document_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/signed-url',
    tbValidator(
      'param',
      Type.Object({
        library_id: Type.String({ format: 'uuid' }),
        document_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/extracted-text-signed-url',
    tbValidator(
      'param',
      Type.Object({
        library_id: Type.String({ format: 'uuid' }),
        document_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/libraries/:library_id/documents/:document_id/reprocess',
    tbValidator(
      'param',
      Type.Object({
        library_id: Type.String({ format: 'uuid' }),
        document_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/share',
    tbValidator('param', Type.Object({ library_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/libraries/:library_id/share',
    tbValidator('param', Type.Object({ library_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', SharingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/libraries/:library_id/share',
    tbValidator('param', Type.Object({ library_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', SharingDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
        q: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/observability/datasets', tbValidator('json', CreateDatasetRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/observability/datasets/:dataset_id',
    tbValidator(
      'param',
      Type.Object({
        dataset_id: Type.String({
          description:
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/observability/datasets/:dataset_id',
    tbValidator(
      'param',
      Type.Object({
        dataset_id: Type.String({
          description:
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/observability/datasets/:dataset_id',
    tbValidator(
      'param',
      Type.Object({
        dataset_id: Type.String({
          description:
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        }),
      }),
    ),
    tbValidator('json', UpdateDatasetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets/:dataset_id/records',
    tbValidator(
      'param',
      Type.Object({
        dataset_id: Type.String({
          description:
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        split: Type.Optional(
          Type.Union([Type.String({ minLength: 1, maxLength: 256 }), Type.Null()], {
            description:
              'Only the records of this split: those whose label at `split_path` equals it, as text.',
          }),
        ),
        split_path: Type.Optional(
          Type.String({
            maxLength: 512,
            description:
              'Where the split label is read in each record: `payload` or `properties`, then the nested keys, separated by dots. Only used with `split`.',
            default: 'properties.split',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/records',
    tbValidator(
      'param',
      Type.Object({
        dataset_id: Type.String({
          description:
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        }),
      }),
    ),
    tbValidator('json', CreateDatasetRecordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/records/bulk',
    tbValidator(
      'param',
      Type.Object({
        dataset_id: Type.String({
          description:
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        }),
      }),
    ),
    tbValidator('json', CreateDatasetRecordsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/imports/from-file',
    tbValidator(
      'param',
      Type.Object({
        dataset_id: Type.String({
          description:
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        }),
      }),
    ),
    tbValidator('json', ImportDatasetFromFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/imports/from-spans',
    tbValidator(
      'param',
      Type.Object({
        dataset_id: Type.String({
          description:
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        }),
      }),
    ),
    tbValidator('json', ImportDatasetFromSpansRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/imports/from-dataset',
    tbValidator(
      'param',
      Type.Object({
        dataset_id: Type.String({
          description:
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        }),
      }),
    ),
    tbValidator('json', ImportDatasetFromDatasetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets/:dataset_id/exports/to-jsonl',
    tbValidator(
      'param',
      Type.Object({
        dataset_id: Type.String({
          description:
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets/:dataset_id/tasks/:task_id',
    tbValidator(
      'param',
      Type.Object({
        dataset_id: Type.String({
          description:
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        }),
        task_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets/:dataset_id/tasks',
    tbValidator(
      'param',
      Type.Object({
        dataset_id: Type.String({
          description:
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/dataset-records/:dataset_record_id',
    tbValidator('param', Type.Object({ dataset_record_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/observability/dataset-records/:dataset_record_id',
    tbValidator('param', Type.Object({ dataset_record_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/dataset-records/bulk-delete',
    tbValidator('json', DeleteDatasetRecordsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/observability/dataset-records/:dataset_record_id/payload',
    tbValidator('param', Type.Object({ dataset_record_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateDatasetRecordPayloadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/observability/dataset-records/:dataset_record_id/properties',
    tbValidator('param', Type.Object({ dataset_record_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateDatasetRecordPropertiesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/pipelines',
    tbValidator(
      'query',
      Type.Object({
        enabled: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
        q: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/observability/pipelines', tbValidator('json', CreatePipelineRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/observability/pipelines/:pipeline_id',
    tbValidator('param', Type.Object({ pipeline_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/observability/pipelines/:pipeline_id',
    tbValidator('param', Type.Object({ pipeline_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdatePipelineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/observability/pipelines/:pipeline_id',
    tbValidator('param', Type.Object({ pipeline_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/logs/search',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    tbValidator('json', LogsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/traces/search',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    tbValidator('json', TracesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/traces/aggregate',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    tbValidator('json', AggregationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/search',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    tbValidator('json', SpansRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/aggregate',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    tbValidator('json', AggregationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/evaluations/aggregate',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    tbValidator('json', AggregationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/evaluations/search',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    tbValidator('json', SpanEvaluationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/evaluations/search/latest',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    tbValidator('json', SpanEvaluationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/pipeline-results/search',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    tbValidator('json', PipelineResultsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/pipelines/:pipeline_id/results/fields',
    tbValidator('param', Type.Object({ pipeline_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/observability/traces/fields', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/observability/traces/:trace_id',
    tbValidator('param', Type.Object({ trace_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/traces/:trace_id/spans',
    tbValidator('param', Type.Object({ trace_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/observability/logs/fields', (c) => { throw new Error('Not implemented') })
  .get('/v1/observability/spans/fields', (c) => { throw new Error('Not implemented') })
  .get('/v1/observability/spans/evaluations/fields', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/observability/traces/fields/:field_name/options',
    tbValidator('param', Type.Object({ field_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/logs/fields/:field_name/options',
    tbValidator('param', Type.Object({ field_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/spans/fields/:field_name/options',
    tbValidator('param', Type.Object({ field_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/spans/evaluations/fields/:field_name/options',
    tbValidator('param', Type.Object({ field_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/traces/:trace_id/spans/:span_id',
    tbValidator('param', Type.Object({ trace_id: Type.String(), span_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        to: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/projects',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Case-insensitive filter on project name/slug.',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/projects/:project_slug',
    tbValidator('param', Type.Object({ project_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/projects/:project_slug/evaluations_v2',
    tbValidator('param', Type.Object({ project_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/evaluations_v2/:evaluation_slug',
    tbValidator('param', Type.Object({ evaluation_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/evaluations_v2/:evaluation_slug/runs/search',
    tbValidator('param', Type.Object({ evaluation_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
      }),
    ),
    tbValidator('json', Type.Union([EvaluationRunFilterInputSchema, Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/evaluation-runs_v2/search',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
      }),
    ),
    tbValidator('json', Type.Union([EvaluationRunFilterInputSchema, Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/evaluation-runs_v2/:run_id',
    tbValidator('param', Type.Object({ run_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/evaluation-runs_v2/:run_id/statistics',
    tbValidator('param', Type.Object({ run_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/evaluation-runs_v2/:run_id/statistics/compute',
    tbValidator('param', Type.Object({ run_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', Type.Union([EvaluationRunRecordFilterInputSchema, Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/evaluation-runs_v2/:run_id/records/:record_id',
    tbValidator(
      'param',
      Type.Object({
        run_id: Type.String({ format: 'uuid' }),
        record_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/evaluation-runs_v2/:run_id/records/search',
    tbValidator('param', Type.Object({ run_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
      }),
    ),
    tbValidator('json', Type.Union([EvaluationRunRecordFilterInputSchema, Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/optimizations',
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by project slug' }),
        ),
        evaluation: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by evaluation slug' }),
        ),
        status: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by lifecycle status' }),
        ),
        algorithm: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by algorithm' }),
        ),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], { description: 'Filter by tags' }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/optimizations/:optimization_id',
    tbValidator('param', Type.Object({ optimization_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/optimizations/:optimization_id/trials',
    tbValidator('param', Type.Object({ optimization_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/scorers',
    tbValidator(
      'query',
      Type.Object({
        created_by_me: Type.Optional(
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
        ootb: Type.Optional(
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
        q: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Case-insensitive filter on scorer slug, name, or description',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/observability/scorers', tbValidator('json', CreateScorerRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/observability/scorers/:scorer_slug',
    tbValidator('param', Type.Object({ scorer_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/observability/scorers/:scorer_slug',
    tbValidator('param', Type.Object({ scorer_slug: Type.String() })),
    tbValidator('json', EditScorerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors',
    tbValidator(
      'query',
      Type.Object({
        query_filters: Type.Optional(
          Type.Object(
            {
              supports_mcp: Type.Optional(
                Type.Union(
                  [
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Null(),
                  ],
                  {
                    description:
                      'Filter connectors by whether they expose an MCP-compatible tool interface.',
                  },
                ),
              ),
            },
            { default: {} },
          ),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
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
    '/v1/connectors',
    tbValidator(
      'json',
      Type.Union([
        Type.Intersect([
          CreateConnectorRequestSchema,
          Type.Object({ protocol: Type.Literal('mcp') }),
        ]),
        Type.Intersect([
          CreateHTTPConnectorRequestSchema,
          Type.Object({ protocol: Type.Literal('http') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name/auth_url',
    tbValidator(
      'param',
      Type.Object({
        connector_id_or_name: Type.Union([Type.String({ format: 'uuid' }), Type.String()]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        app_return_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        method_type: Type.Optional(
          Type.Intersect([AuthenticationTypeSchema], { default: 'oauth2' }),
        ),
        credentials_name: Type.Optional(
          Type.Union([Type.String({ pattern: '^[a-zA-Z0-9_-]{1,64}$' }), Type.Null()]),
        ),
        credentials_title: Type.Optional(
          Type.Union([Type.String({ maxLength: 255 }), Type.Null()]),
        ),
        github_installation_link: Type.Optional(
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
  .put(
    '/v1/connectors/:connector_id/share',
    tbValidator('param', Type.Object({ connector_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connectors/:connector_id/share',
    tbValidator('param', Type.Object({ connector_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connectors/:connector_id/organization/share',
    tbValidator('param', Type.Object({ connector_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connectors/:connector_id/organization/share',
    tbValidator('param', Type.Object({ connector_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors/:connector_id/:consumer_scope/activate',
    tbValidator(
      'param',
      Type.Object({
        connector_id: Type.String({ format: 'uuid' }),
        consumer_scope: Type.Union([
          Type.Literal('user'),
          Type.Literal('workspace'),
          Type.Literal('organization'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors/:connector_id/:consumer_scope/deactivate',
    tbValidator(
      'param',
      Type.Object({
        connector_id: Type.String({ format: 'uuid' }),
        consumer_scope: Type.Union([
          Type.Literal('user'),
          Type.Literal('workspace'),
          Type.Literal('organization'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors/:connector_id_or_name/tools/:tool_name/call',
    tbValidator(
      'param',
      Type.Object({
        tool_name: Type.String(),
        connector_id_or_name: Type.Union([Type.String({ format: 'uuid' }), Type.String()]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        credentials_name: Type.Optional(
          Type.Union([Type.String({ pattern: '^[a-zA-Z0-9_-]{1,64}$' }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', ConnectorCallToolRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name/tools',
    tbValidator(
      'param',
      Type.Object({
        connector_id_or_name: Type.Union([Type.String({ format: 'uuid' }), Type.String()]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        refresh: Type.Optional(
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
        pretty: Type.Optional(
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
        credentials_name: Type.Optional(
          Type.Union([Type.String({ pattern: '^[a-zA-Z0-9_-]{1,64}$' }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name/authentication_methods',
    tbValidator(
      'param',
      Type.Object({
        connector_id_or_name: Type.Union([Type.String({ format: 'uuid' }), Type.String()]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name/organization/credentials',
    tbValidator(
      'param',
      Type.Object({
        connector_id_or_name: Type.Union([Type.String({ format: 'uuid' }), Type.String()]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        auth_type: Type.Optional(Type.Union([AuthenticationTypeSchema, Type.Null()])),
        fetch_default: Type.Optional(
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
    '/v1/connectors/:connector_id_or_name/workspace/credentials',
    tbValidator(
      'param',
      Type.Object({
        connector_id_or_name: Type.Union([Type.String({ format: 'uuid' }), Type.String()]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        auth_type: Type.Optional(Type.Union([AuthenticationTypeSchema, Type.Null()])),
        fetch_default: Type.Optional(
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
    '/v1/connectors/:connector_id_or_name/user/credentials',
    tbValidator(
      'param',
      Type.Object({
        connector_id_or_name: Type.Union([Type.String({ format: 'uuid' }), Type.String()]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        auth_type: Type.Optional(Type.Union([AuthenticationTypeSchema, Type.Null()])),
        fetch_default: Type.Optional(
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
    '/v1/connectors/:connector_id_or_name/user/credentials',
    tbValidator(
      'param',
      Type.Object({
        connector_id_or_name: Type.Union([Type.String({ format: 'uuid' }), Type.String()]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials',
    tbValidator(
      'param',
      Type.Object({
        connector_id_or_name: Type.Union([Type.String({ format: 'uuid' }), Type.String()]),
        consumer_scope: Type.Union([Type.Literal('user'), Type.Literal('workspace')]),
      }),
    ),
    tbValidator('json', CredentialsCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials',
    tbValidator(
      'param',
      Type.Object({
        connector_id_or_name: Type.Union([Type.String({ format: 'uuid' }), Type.String()]),
        consumer_scope: Type.Union([
          Type.Literal('user'),
          Type.Literal('workspace'),
          Type.Literal('organization'),
        ]),
      }),
    ),
    tbValidator('json', CredentialsCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials/:credentials_name',
    tbValidator(
      'param',
      Type.Object({
        credentials_name: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,64}$' }),
        connector_id_or_name: Type.Union([Type.String({ format: 'uuid' }), Type.String()]),
        consumer_scope: Type.Union([
          Type.Literal('user'),
          Type.Literal('workspace'),
          Type.Literal('organization'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name#idOrName',
    tbValidator(
      'param',
      Type.Object({
        connector_id_or_name: Type.Union([Type.String({ format: 'uuid' }), Type.String()]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fetch_user_data: Type.Optional(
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
    '/v1/connectors/:connector_id#id',
    tbValidator('param', Type.Object({ connector_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/connectors/:connector_id#id',
    tbValidator('param', Type.Object({ connector_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Union([
        Type.Intersect([
          ConnectorMCPPublicUpdateSchema,
          Type.Object({ protocol: Type.Literal('mcp') }),
        ]),
        Type.Intersect([
          UpdateHTTPConnectorRequestSchema,
          Type.Object({ protocol: Type.Literal('http') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/voices',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        type: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('custom'), Type.Literal('preset')], {
            description: 'Filter the voices between customs and presets',
            default: 'all',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/audio/voices', tbValidator('json', VoiceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audio/voices/:voice_id',
    tbValidator('param', Type.Object({ voice_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audio/voices/:voice_id',
    tbValidator('param', Type.Object({ voice_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/audio/voices/:voice_id',
    tbValidator('param', Type.Object({ voice_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', VoiceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/voices/:voice_id/sample',
    tbValidator('param', Type.Object({ voice_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/audio/sessions', tbValidator('json', AudioSessionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audio/sessions/:session_id',
    tbValidator('param', Type.Object({ session_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audio/sessions/:session_id',
    tbValidator('param', Type.Object({ session_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/audio/sessions/:session_id',
    tbValidator('param', Type.Object({ session_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AudioSessionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/agents',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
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
        page_token: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Cursor returned as next_page_token by the previous page',
          }),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Substring match on the agent name',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/audio/agents', tbValidator('json', AudioAgentCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audio/agents/:agent_id',
    tbValidator('param', Type.Object({ agent_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Type.Union(
            [
              Codec(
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
              Type.Null(),
            ],
            { description: 'Version to return. Defaults to the latest version.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audio/agents/:agent_id',
    tbValidator('param', Type.Object({ agent_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AudioAgentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audio/agents/:agent_id',
    tbValidator('param', Type.Object({ agent_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/agents/:agent_id/versions',
    tbValidator('param', Type.Object({ agent_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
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
        page_token: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Cursor returned as next_page_token by the previous page',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/agents/:agent_id/sessions',
    tbValidator('param', Type.Object({ agent_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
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
        page_token: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Cursor returned as next_page_token by the previous page',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_search_keys: Type.Optional(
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
    '/v1/workflows/executions/:execution_id/history',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        decode_payloads: Type.Optional(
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
    '/v1/workflows/executions/:execution_id/signals',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    tbValidator('json', SignalInvocationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/:execution_id/queries',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    tbValidator('json', QueryInvocationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/:execution_id/terminate',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/terminate',
    tbValidator('json', BatchExecutionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/:execution_id/cancel',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workflows/executions/cancel', tbValidator('json', BatchExecutionBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workflows/executions/:execution_id/reset',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    tbValidator('json', ResetInvocationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/:execution_id/updates',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    tbValidator('json', UpdateInvocationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/info',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/otel',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/summary',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/events',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        merge_same_id_events: Type.Optional(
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
        include_internal_events: Type.Optional(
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
    '/v1/workflows/executions/:execution_id/stream',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        event_source: Type.Optional(Type.Union([EventSourceSchema, Type.Null()])),
        last_event_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/logs',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        run_id: Type.Optional(
          Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
            description: 'Filter logs by workflow run ID',
          }),
        ),
        activity_id: Type.Optional(
          Type.Union([Type.String({ pattern: '^\\d+$' }), Type.Null()], {
            description: 'Filter logs by activity ID',
          }),
        ),
        after: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description: 'Only return logs at or after this timestamp',
          }),
        ),
        before: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description: 'Only return logs before this timestamp',
          }),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description:
              "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
            default: 'asc',
          }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
    '/v1/workflows/executions/:execution_id/logs/stream',
    tbValidator('param', Type.Object({ execution_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        run_id: Type.Optional(
          Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
            description: 'Filter logs by workflow run ID',
          }),
        ),
        activity_id: Type.Optional(
          Type.Union([Type.String({ pattern: '^\\d+$' }), Type.Null()], {
            description: 'Filter logs by activity ID',
          }),
        ),
        after: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description:
              'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
          }),
        ),
        last_event_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: "Resume from this cursor (a prior response's SSE id)",
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'last-event-id': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Resume from this cursor (a prior response's SSE id). Takes precedence over the query parameter.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/:workflow_name/metrics',
    tbValidator('param', Type.Object({ workflow_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_time: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description: 'Filter workflows started after this time (ISO 8601)',
          }),
        ),
        end_time: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description: 'Filter workflows started before this time (ISO 8601)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/runs',
    tbValidator(
      'query',
      Type.Object({
        workflow_identifier: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter by workflow name or id',
          }),
        ),
        root_execution_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Filter by root execution id; returns the whole execution tree (the root and all its descendant sub-workflows).',
          }),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Search by workflow name, display name, or ID',
          }),
        ),
        status: Type.Optional(
          Type.Union(
            [WorkflowExecutionStatusSchema, Type.Array(WorkflowExecutionStatusSchema), Type.Null()],
            { description: 'Filter by workflow status' },
          ),
        ),
        deployment_name: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter by deployment name' }),
        ),
        sort_by: Type.Optional(
          Type.Union(
            [Type.Union([Type.Literal('start_time'), Type.Literal('end_time')]), Type.Null()],
            { description: 'Field to sort by' },
          ),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description: 'Sort direction',
            default: 'desc',
          }),
        ),
        start_time_after: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description: 'Include runs with start_time >= value',
          }),
        ),
        start_time_before: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description: 'Include runs with start_time &lt;= value',
          }),
        ),
        end_time_after: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description:
              'Include runs with end_time >= value. Running executions (no end_time) are excluded; use the status filter to include them.',
          }),
        ),
        end_time_before: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description:
              'Include runs with end_time &lt;= value. Running executions (no end_time) are excluded; use the status filter to include them.',
          }),
        ),
        user_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: "Filter by user id. Use 'current' to filter by the authenticated user",
          }),
        ),
        workflow_tags: Type.Optional(
          Type.Union([Type.Array(Type.String(), { maxItems: 20 }), Type.Null()], {
            description: 'Filter to runs of workflows tagged with all listed tags (AND).',
          }),
        ),
        exclude_workflow_tags: Type.Optional(
          Type.Union([Type.Array(Type.String(), { maxItems: 20 }), Type.Null()], {
            description: 'Exclude runs of workflows tagged with any of the listed tags.',
          }),
        ),
        include_internal: Type.Optional(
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
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_page_token: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Token for the next page of results',
          }),
        ),
        search_key: Type.Optional(
          Type.Union(
            [
              Type.Array(Type.String({ pattern: '^(?:[^:]+==:.+|[^:]+==|[^:]+:.+|[^:]+)$' }), {
                maxItems: 3,
              }),
              Type.Null(),
            ],
            {
              description:
                "Filter executions by search key as repeated entries (max 3, AND'd together). 'key:value' matches a similar value, 'key==:value' matches the exact value, a bare 'key' matches executions that have the key set at all, and 'key==' matches executions whose value for the key is null.",
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/runs/:run_id',
    tbValidator('param', Type.Object({ run_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/runs/:run_id/history',
    tbValidator('param', Type.Object({ run_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        decode_payloads: Type.Optional(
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
    '/v1/workflows/schedules',
    tbValidator(
      'query',
      Type.Object({
        workflow_name: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter by exact workflow name',
          }),
        ),
        user_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Filter by user ID. Pass 'current' to resolve to the authenticated user's ID.",
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Union([Type.Literal('active'), Type.Literal('paused')]), Type.Null()], {
            description: "Filter by schedule status: 'active' or 'paused'",
          }),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Fuzzy search query for workflow name, display name, description, or ID',
          }),
        ),
        page_size: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 1000,
                  () => 'must be <= 1000',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Number of items per page. Omitting this parameter fetches all results at once (deprecated — pass page_size to use pagination).',
            },
          ),
        ),
        next_page_token: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Token for the next page of results',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workflows/schedules', tbValidator('json', WorkflowScheduleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/workflows/schedules/:schedule_id',
    tbValidator('param', Type.Object({ schedule_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workflows/schedules/:schedule_id',
    tbValidator('param', Type.Object({ schedule_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workflows/schedules/:schedule_id',
    tbValidator('param', Type.Object({ schedule_id: Type.String() })),
    tbValidator('json', WorkflowScheduleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/schedules/:schedule_id/pause',
    tbValidator('param', Type.Object({ schedule_id: Type.String() })),
    tbValidator('json', Type.Union([WorkflowSchedulePauseRequestSchema, Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/schedules/:schedule_id/resume',
    tbValidator('param', Type.Object({ schedule_id: Type.String() })),
    tbValidator('json', Type.Union([WorkflowSchedulePauseRequestSchema, Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/schedules/:schedule_id/trigger',
    tbValidator('param', Type.Object({ schedule_id: Type.String() })),
    tbValidator('json', Type.Union([WorkflowScheduleTriggerRequestSchema, Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/events/stream',
    tbValidator(
      'query',
      Type.Object({
        scope: Type.Optional(
          Type.Union([Type.Literal('activity'), Type.Literal('workflow'), Type.Literal('*')], {
            default: '*',
          }),
        ),
        activity_name: Type.Optional(Type.String({ default: '*' })),
        activity_id: Type.Optional(Type.String({ default: '*' })),
        workflow_name: Type.Optional(Type.String({ default: '*' })),
        workflow_exec_id: Type.Optional(Type.String({ default: '*' })),
        root_workflow_exec_id: Type.Optional(Type.String({ default: '*' })),
        parent_workflow_exec_id: Type.Optional(Type.String({ default: '*' })),
        stream: Type.Optional(Type.String({ default: '*' })),
        start_seq: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        metadata_filters: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
        workflow_event_types: Type.Optional(
          Type.Union([Type.Array(WorkflowEventTypeSchema), Type.Null()]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'last-event-id': Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/events/list',
    tbValidator(
      'query',
      Type.Object({
        root_workflow_exec_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Execution ID of the root workflow that initiated this execution chain.',
          }),
        ),
        workflow_exec_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Execution ID of the workflow that emitted this event.',
          }),
        ),
        workflow_run_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Run ID of the workflow that emitted this event.',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Cursor for pagination.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/:deployment_id/unharden',
    tbValidator('param', Type.Object({ deployment_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        workspace_id: Type.Optional(
          Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
            description: "Workspace ID to scope the request to. Defaults to the caller's context.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments',
    tbValidator(
      'query',
      Type.Object({
        active_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_hardened: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            { description: 'Filter deployments by hardened status' },
          ),
        ),
        workflow_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        created_by: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: "Filter deployments by creator's user id",
          }),
        ),
        owner: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: "Filter deployments by owner's user id",
          }),
        ),
        location_types: Type.Optional(
          Type.Union([Type.Array(LocationTypeSchema), Type.Null()], {
            description:
              'Filter deployments with at least one worker on any of these location types (OR)',
          }),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter deployments by name or ID prefix',
          }),
        ),
        order_by: Type.Optional(
          Type.Union(
            [Type.Union([Type.Literal('updated_at'), Type.Literal('created_at')]), Type.Null()],
            {
              description:
                'Field to sort by. When omitted, active and managed deployments are grouped first, then sorted by created_at. When set, results are sorted purely by the specified field with no grouping.',
            },
          ),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description:
              'Sort direction. Applied to order_by when set, or within each activity group when omitted.',
            default: 'desc',
          }),
        ),
        limit: Type.Optional(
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
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Cursor from a previous response for pagination',
          }),
        ),
        workspace_id: Type.Optional(
          Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
            description: "Workspace ID to scope the request to. Defaults to the caller's context.",
          }),
        ),
        repository_url: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter managed deployments by source repository URL (exact match)',
          }),
        ),
        dockerfile_path: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter managed deployments by Dockerfile path (exact match)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workflows/deployments', tbValidator('json', CreateDeploymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/workflows/deployments/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        workflow_name: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Scope serving status to this workflow',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workflows/deployments/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workflows/deployments/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', UpdateDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/:name/stop',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/:name/start',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/:name/restart',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments/:name/workers',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        worker_status: Type.Optional(
          Type.Union(
            [Type.Union([Type.Literal('active'), Type.Literal('inactive')]), Type.Null()],
            {
              description:
                'Filter by worker activity. active=only active, inactive=only inactive, None=no filter',
            },
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Cursor from a previous response's `next_cursor`. Resend `worker_status` unchanged alongside it.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments/:name/archive',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/archives',
    tbValidator('json', CreateDeploymentArchiveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments/:name/logs',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        log_type: Type.Optional(Type.Intersect([DeploymentLogTypeSchema], { default: 'runtime' })),
        worker_name: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter logs by worker name' }),
        ),
        workflow_name: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter logs by workflow name' }),
        ),
        after: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description: 'Only return logs at or after this timestamp',
          }),
        ),
        before: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description: 'Only return logs before this timestamp',
          }),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description:
              "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
            default: 'asc',
          }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
    '/v1/workflows/deployments/:name/logs/stream',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        worker_name: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter logs by worker name' }),
        ),
        workflow_name: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Filter logs by workflow name' }),
        ),
        after: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description:
              'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
          }),
        ),
        last_event_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: "Resume from this cursor (a prior response's SSE id)",
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'last-event-id': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Resume from this cursor (a prior response's SSE id). Takes precedence over the query parameter.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union(
            [WorkflowExecutionStatusSchema, Type.Array(WorkflowExecutionStatusSchema), Type.Null()],
            { description: 'Filter by workflow status' },
          ),
        ),
        include_shared: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        available_in_chat_assistant: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            { description: 'Whether to only return workflows available in chat assistant' },
          ),
        ),
        deployment_name: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter by deployment name(s)',
          }),
        ),
        deployment_status: Type.Optional(
          Type.Union(
            [Type.Union([Type.Literal('active'), Type.Literal('inactive')]), Type.Null()],
            {
              description:
                'Filter by deployment activity. active=only active, inactive=only inactive, None=no filter',
            },
          ),
        ),
        archived: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            {
              description:
                'Filter by archived state. False=exclude archived, True=only archived, None=include all',
            },
          ),
        ),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Filter to workflows tagged with all listed tags (AND).',
          }),
        ),
        exclude_tags: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Exclude workflows tagged with any of the listed tags.',
          }),
        ),
        sort_by: Type.Optional(
          Type.Union([Type.Literal('display_name'), Type.Null()], {
            description: 'Field to sort by',
          }),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description: 'Sort direction',
            default: 'asc',
          }),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'The cursor for pagination' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        active_only: Type.Optional(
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
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Fuzzy search query for workflow name, display name, description, or ID',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/registrations',
    tbValidator(
      'query',
      Type.Object({
        workflow_id: Type.Optional(
          Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
            description: 'The workflow ID to filter by',
          }),
        ),
        task_queue: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'The task queue to filter by' }),
        ),
        active_only: Type.Optional(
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
        include_shared: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        workflow_name: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Exact workflow name to filter by',
          }),
        ),
        workflow_search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'The workflow name to filter by',
          }),
        ),
        archived: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            {
              description:
                'Filter by archived state. False=exclude archived, True=only archived, None=include all',
            },
          ),
        ),
        with_workflow: Type.Optional(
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
        available_in_chat_assistant: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            { description: 'Whether to only return workflows available in chat assistant' },
          ),
        ),
        exclude_tags: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Exclude registrations of workflows tagged with any of the listed tags.',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'The cursor for pagination' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:workflow_identifier/execute',
    tbValidator('param', Type.Object({ workflow_identifier: Type.String() })),
    tbValidator('json', WorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/registrations/:workflow_registration_id/execute',
    tbValidator(
      'param',
      Type.Object({ workflow_registration_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', WorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/:workflow_identifier',
    tbValidator('param', Type.Object({ workflow_identifier: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_identifier',
    tbValidator('param', Type.Object({ workflow_identifier: Type.String() })),
    tbValidator('json', WorkflowUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/registrations/:workflow_registration_id',
    tbValidator(
      'param',
      Type.Object({ workflow_registration_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        with_workflow: Type.Optional(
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
        include_shared: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/workflows/archive', tbValidator('json', WorkflowBulkArchiveRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/workflows/unarchive',
    tbValidator('json', WorkflowBulkUnarchiveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:workflow_identifier/tags',
    tbValidator('param', Type.Object({ workflow_identifier: Type.String() })),
    tbValidator('json', WorkflowTagsAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_identifier/archive',
    tbValidator('param', Type.Object({ workflow_identifier: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_identifier/unarchive',
    tbValidator('param', Type.Object({ workflow_identifier: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/rag/ingestion_pipeline_configurations', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/rag/ingestion_pipeline_configurations',
    tbValidator('json', CreateIngestionPipelineConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/rag/ingestion_pipeline_configurations/:id/run_info',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateRunInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/context/search-indexes',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
        page_token: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Cursor returned as next_page_token by the previous page',
          }),
        ),
        name: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Case-insensitive substring to match against index names',
          }),
        ),
        status: Type.Optional(
          Type.Union([ManagedIndexStatusSchema, Type.Null()], { description: 'Status to match' }),
        ),
        creator_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Creator ID to match' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes',
    tbValidator('json', CreateManagedIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/context/search-indexes/:index_name',
    tbValidator('param', Type.Object({ index_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/context/search-indexes/:index_name',
    tbValidator('param', Type.Object({ index_name: Type.String() })),
    tbValidator('json', UpdateManagedIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/context/search-indexes/:index_name',
    tbValidator('param', Type.Object({ index_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/documents',
    tbValidator('param', Type.Object({ index_name: Type.String() })),
    tbValidator('json', IngestDocumentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/context/search-indexes/:index_name/documents',
    tbValidator('param', Type.Object({ index_name: Type.String() })),
    tbValidator('json', DeleteDocumentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/search',
    tbValidator('param', Type.Object({ index_name: Type.String() })),
    tbValidator('json', SearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/navigate',
    tbValidator('param', Type.Object({ index_name: Type.String() })),
    tbValidator('json', NavigateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/read',
    tbValidator('param', Type.Object({ index_name: Type.String() })),
    tbValidator('json', ReadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/grep',
    tbValidator('param', Type.Object({ index_name: Type.String() })),
    tbValidator('json', GrepRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/context/search-indexes/:index_name/chunks/:chunk_id',
    tbValidator('param', Type.Object({ index_name: Type.String(), chunk_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/context/search-indexes/:index_name/summary_field/:language',
    tbValidator(
      'param',
      Type.Object({
        language: Type.Union([
          Type.Literal('en'),
          Type.Literal('fr'),
          Type.Literal('es'),
          Type.Literal('de'),
          Type.Literal('it'),
          Type.Literal('pt_br'),
          Type.Literal('pl'),
          Type.Literal('ar'),
          Type.Literal('nl'),
        ]),
        index_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/context/search-indexes/:index_name/summary_field/:language',
    tbValidator(
      'param',
      Type.Object({
        language: Type.Union([
          Type.Literal('en'),
          Type.Literal('fr'),
          Type.Literal('es'),
          Type.Literal('de'),
          Type.Literal('it'),
          Type.Literal('pt_br'),
          Type.Literal('pl'),
          Type.Literal('ar'),
          Type.Literal('nl'),
        ]),
        index_name: Type.String(),
      }),
    ),
    tbValidator('json', UpdateSummaryRequestSummarySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/summary_field/:language',
    tbValidator(
      'param',
      Type.Object({
        language: Type.Union([
          Type.Literal('en'),
          Type.Literal('fr'),
          Type.Literal('es'),
          Type.Literal('de'),
          Type.Literal('it'),
          Type.Literal('pt_br'),
          Type.Literal('pl'),
          Type.Literal('ar'),
          Type.Literal('nl'),
        ]),
        index_name: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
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
    '/v1/triggers',
    tbValidator(
      'query',
      Type.Object({
        handler: Type.Optional(
          Type.Union([TriggerHandlerSchema, Type.Null()], {
            description: 'Filter by handler type',
          }),
        ),
        primitive_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter by primitive ID (workflow, agent, or app)',
          }),
        ),
        event_source_id: Type.Optional(
          Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
            description: 'Filter by event source ID (webhook id)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/triggers', tbValidator('json', CreateTriggerSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/triggers/:trigger_id',
    tbValidator('param', Type.Object({ trigger_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/triggers/:trigger_id',
    tbValidator('param', Type.Object({ trigger_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/triggers/:trigger_id/events',
    tbValidator('param', Type.Object({ trigger_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/webhooks', (c) => { throw new Error('Not implemented') })
  .post('/v1/webhooks', tbValidator('json', CreateWebhookSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:webhook_id/signing-secret',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/me/organizations',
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
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
    '/v1/users/me/workspaces',
    tbValidator(
      'query',
      Type.Object({
        organization_id: Type.Optional(
          Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
            description: 'Return only workspaces belonging to this organization.',
            examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
          }),
        ),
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
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
  .get('/v1/whoami', (c) => { throw new Error('Not implemented') })
  .get('/v1/billing/budget', (c) => { throw new Error('Not implemented') })
  .get('/v1/billing/subscription', (c) => { throw new Error('Not implemented') })
  .post('/v1/admin/usage/query', tbValidator('json', UsageQueryINSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/admin/spending-limits',
    tbValidator(
      'query',
      Type.Object({
        scope: Type.Optional(
          Type.Union([LimitScopeSchema, Type.Null()], {
            description:
              'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
          }),
        ),
        subject_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Needs a scope.' }),
        ),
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
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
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
  .post('/v1/admin/spending-limits', tbValidator('json', AdminLimitInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/admin/spending-limits/applied',
    tbValidator(
      'query',
      Type.Object({ user_id: Type.String({ minLength: 1, description: 'The user.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/spending-limits/:limit_id',
    tbValidator('param', Type.Object({ limit_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/spending-limits/:limit_id',
    tbValidator('param', Type.Object({ limit_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/spending-limits/:limit_id',
    tbValidator('param', Type.Object({ limit_id: Type.String() })),
    tbValidator('json', AdminLimitUpdateInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/spending-limits/:limit_id/api-keys',
    tbValidator('param', Type.Object({ limit_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        api_key_id: Type.Optional(
          Type.Union([Type.Array(Type.String(), { maxItems: 100 }), Type.Null()], {
            description: 'Only these API keys.',
          }),
        ),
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
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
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
    '/v1/admin/spending-limits/:limit_id/users',
    tbValidator('param', Type.Object({ limit_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        user_id: Type.Optional(
          Type.Union([Type.Array(Type.String(), { maxItems: 100 }), Type.Null()], {
            description: 'Only these users.',
          }),
        ),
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
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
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
    '/v1/admin/users',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 1000000,
              () => 'must be <= 1000000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        email: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Email address to filter users and invitations.',
            examples: ['alice.martin@example.com'],
          }),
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
  .post(
    '/v1/admin/users',
    tbValidator('json', Type.Array(OrganizationMemberCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/admin/users-invite', (c) => { throw new Error('Not implemented') })
  .post('/v1/admin/users-invite', tbValidator('json', OrganizationInviteINSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/admin/users-invite/:invite_uuid',
    tbValidator(
      'param',
      Type.Object({
        invite_uuid: Type.String({ format: 'uuid', description: 'Organization invitation ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/users/:user_id',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String({ format: 'uuid', description: 'User ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/users/:user_id',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String({ format: 'uuid', description: 'User ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/users/:user_id',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String({ format: 'uuid', description: 'User ID.' }) }),
    ),
    tbValidator('json', AdminOrganizationMemberUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/users/:user_id/deactivate',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String({ format: 'uuid', description: 'User ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/users/:user_id/reactivate',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String({ format: 'uuid', description: 'User ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/users/:user_id/workspaces',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String({ format: 'uuid', description: 'User ID.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 1000000,
              () => 'must be <= 1000000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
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
  .get('/v1/admin/roles', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/admin/workspaces',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 1000000,
              () => 'must be <= 1000000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        is_archived: Type.Optional(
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
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Search term to filter Workspaces by name.',
            examples: ['Product'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/admin/workspaces', tbValidator('json', AdminWorkspaceInSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/admin/workspaces/:workspace_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace_uuid: Type.String({ format: 'uuid', description: 'Workspace ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/workspaces/:workspace_uuid',
    tbValidator(
      'param',
      Type.Object({
        workspace_uuid: Type.String({ format: 'uuid', description: 'Workspace ID.' }),
      }),
    ),
    tbValidator('json', UpdateWorkspaceINSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/workspaces/:workspace_uuid/users',
    tbValidator(
      'param',
      Type.Object({
        workspace_uuid: Type.String({ format: 'uuid', description: 'Workspace ID.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 1000000,
              () => 'must be <= 1000000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
  .patch(
    '/v1/admin/workspaces/:workspace_uuid/users',
    tbValidator(
      'param',
      Type.Object({
        workspace_uuid: Type.String({ format: 'uuid', description: 'Workspace ID.' }),
      }),
    ),
    tbValidator('json', AdminWorkspaceMemberUpsertINSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/workspaces/:workspace_uuid/add-users',
    tbValidator(
      'param',
      Type.Object({
        workspace_uuid: Type.String({ format: 'uuid', description: 'Workspace ID.' }),
      }),
    ),
    tbValidator('json', AdminWorkspaceMemberINSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/workspaces/:workspace_uuid/remove-users',
    tbValidator(
      'param',
      Type.Object({
        workspace_uuid: Type.String({ format: 'uuid', description: 'Workspace ID.' }),
      }),
    ),
    tbValidator('json', RemoveWorkspaceMembersINSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/admin/rate-limit', (c) => { throw new Error('Not implemented') })
  .get('/v1/admin/spend-limit', (c) => { throw new Error('Not implemented') })
  .post('/v1/admin/spend-limit', tbValidator('json', NewUsageLimitINSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/admin/usage',
    tbValidator(
      'query',
      Type.Object({
        month: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Month to return usage for.' }),
        ),
        year: Type.Optional(
          Type.Union([Type.String(), Type.Null()], { description: 'Year to return usage for.' }),
        ),
        workspace_id: Type.Optional(
          Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
            description: 'Workspace ID to filter results.',
          }),
        ),
        api_zone: Type.Optional(
          Type.Union([ApiZoneSchema, Type.Null()], {
            description: 'Regional inference zone to filter results.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/audit-logs',
    tbValidator(
      'query',
      Type.Object({
        actor_type: Type.Optional(
          Type.Union([Type.Array(ActorTypeSchema), Type.Null()], {
            description: 'Actor types to include in the audit log results.',
          }),
        ),
        event_type: Type.Optional(
          Type.Union([Type.Array(AuditLogEventTypeSchema), Type.Null()], {
            description: 'Event types to include in the audit log results.',
          }),
        ),
        target_type: Type.Optional(
          Type.Union([Type.Array(TargetTypeSchema), Type.Null()], {
            description: 'Target resource types to include in the audit log results.',
          }),
        ),
        actor_user_uuid: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Filter logs by the UUID of the user who performed the action.',
          }),
        ),
        sort: Type.Optional(
          Type.Intersect([Type.Union([Type.Literal('ascending'), Type.Literal('descending')])], {
            default: 'descending',
            description: 'Sort order for audit log entries.',
          }),
        ),
        after: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description: 'Return audit log entries after this time.',
          }),
        ),
        before: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
            description: 'Return audit log entries before this time.',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
    '/v1/admin/user-groups',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 1000000,
              () => 'must be <= 1000000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Search term used to filter user groups by name.',
            examples: ['Engineering'],
          }),
        ),
        workspace_uuid: Type.Optional(
          Type.Union([Type.String({ format: 'uuid' }), Type.Null()], {
            description:
              'Filter groups to those assigned to this Workspace. Assignments to archived Workspaces never match.',
            examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
          }),
        ),
        role: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Literal('user'),
                Type.Literal('dev'),
                Type.Literal('mistral_code_user'),
                Type.Literal('cloud_user'),
                Type.Literal('workspace_contributor'),
                Type.Literal('workspace_admin'),
              ]),
              Type.Null(),
            ],
            {
              description:
                'Filter groups to those holding this role on a Workspace. When combined with workspace_uuid, the role must be held on that Workspace. Assignments to archived Workspaces never match.',
              examples: ['workspace_admin'],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/admin/user-groups', tbValidator('json', AdminUserGroupInSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/admin/user-groups/provision-workspace',
    tbValidator('json', AdminProvisionGroupToWorkspaceInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/user-groups/:group_uuid',
    tbValidator(
      'param',
      Type.Object({ group_uuid: Type.String({ format: 'uuid', description: 'User group ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/user-groups/:group_uuid',
    tbValidator(
      'param',
      Type.Object({ group_uuid: Type.String({ format: 'uuid', description: 'User group ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/user-groups/:group_uuid',
    tbValidator('param', Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AdminUpdateUserGroupInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/user-groups/:group_uuid/members',
    tbValidator(
      'param',
      Type.Object({ group_uuid: Type.String({ format: 'uuid', description: 'User group ID.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 1000000,
              () => 'must be <= 1000000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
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
    '/v1/admin/user-groups/:group_uuid/members',
    tbValidator('param', Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AdminAssignUsersToGroupInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/user-groups/:group_uuid/members',
    tbValidator('param', Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AdminAssignUsersToGroupInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/user-groups/:group_uuid/workspaces',
    tbValidator(
      'param',
      Type.Object({ group_uuid: Type.String({ format: 'uuid', description: 'User group ID.' }) }),
    ),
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
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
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
    '/v1/admin/user-groups/:group_uuid/workspaces',
    tbValidator(
      'param',
      Type.Object({ group_uuid: Type.String({ format: 'uuid', description: 'User group ID.' }) }),
    ),
    tbValidator('json', AdminAssignGroupToWorkspaceInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/user-groups/:group_uuid/workspaces/:workspace_uuid',
    tbValidator(
      'param',
      Type.Object({
        group_uuid: Type.String({ format: 'uuid', description: 'User group ID.' }),
        workspace_uuid: Type.String({ format: 'uuid', description: 'Workspace ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/user-groups/:group_uuid/workspaces/:workspace_uuid',
    tbValidator(
      'param',
      Type.Object({
        group_uuid: Type.String({ format: 'uuid', description: 'User group ID.' }),
        workspace_uuid: Type.String({ format: 'uuid', description: 'Workspace ID.' }),
      }),
    ),
    tbValidator('json', AdminUpdateGroupWorkspaceAssignmentInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/user-groups/:group_uuid/organization-role',
    tbValidator(
      'param',
      Type.Object({ group_uuid: Type.String({ format: 'uuid', description: 'User group ID.' }) }),
    ),
    tbValidator('json', AdminUpdateUserGroupOrganizationRoleInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/api-keys',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Filter API keys by name substring or the last 4 characters of the key. Matching is case-insensitive and accent-insensitive.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/admin/api-keys', tbValidator('json', AdminCreateAPIKeyINSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/admin/api-keys/:key_id',
    tbValidator(
      'param',
      Type.Object({ key_id: Type.String({ format: 'uuid', description: 'API key ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/admin/scim/sync', tbValidator('json', AdminScimSyncTriggerINSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/admin/scim/sync/:run_id',
    tbValidator(
      'param',
      Type.Object({
        run_id: Type.String({
          format: 'uuid',
          description: 'Identifier of the SCIM synchronization run.',
          examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/work/usage/by_user_stats',
    tbValidator(
      'query',
      Type.Object({
        start_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        end_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/work/usage/by_agent_stats',
    tbValidator(
      'query',
      Type.Object({
        start_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        end_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/work/usage/by_time_stats',
    tbValidator(
      'query',
      Type.Object({
        start_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        end_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        granularity: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Literal('hour'),
                Type.Literal('day'),
                Type.Literal('week'),
                Type.Literal('month'),
              ]),
              Type.Null(),
            ],
            { description: 'Time interval used to group usage results.', examples: ['day'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/code/usage/by_workspace',
    tbValidator(
      'query',
      Type.Object({
        start_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        end_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        workspace_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Workspace ID to filter results.',
            examples: ['e2f0a7c4-1b6d-4a9e-8c3f-5d7b9a1c2e3f'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/code/usage/by_organization',
    tbValidator(
      'query',
      Type.Object({
        start_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        end_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
