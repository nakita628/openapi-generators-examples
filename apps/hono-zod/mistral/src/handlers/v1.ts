import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .post('/v1/audio/speech', sValidator('json', SpeechRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/models',
    sValidator(
      'query',
      z.object({
        provider: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        model: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/models/:model_id',
    sValidator(
      'param',
      z.object({
        model_id: z
          .string()
          .meta({
            description: 'The ID of the model to retrieve.',
            examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/models/:model_id',
    sValidator(
      'param',
      z.object({
        model_id: z
          .string()
          .meta({
            description: 'The ID of the model to delete.',
            examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/responses', sValidator('json', CreateResponseRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/responses/input_tokens',
    sValidator('json', CountResponseInputTokensRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/client/sessions',
    sValidator(
      'json',
      z.xor([
        z.intersection(
          CreateRealtimeSessionRequestSchema,
          z.object({ purpose: z.literal('realtime') }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service-accounts',
    sValidator(
      'query',
      z.object({
        workspace_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        include_deleted: z.stringbool().default(false).exactOptional(),
        q: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        order: SortOrderSchema.default('asc').exactOptional(),
        offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        ),
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0).max(500),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/service-accounts', sValidator('json', CreateServiceAccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/service-accounts/assignable-roles',
    sValidator('query', z.object({ workspace_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service-accounts/:service_account_id',
    sValidator('param', z.object({ service_account_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/service-accounts/:service_account_id',
    sValidator('param', z.object({ service_account_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/service-accounts/:service_account_id',
    sValidator('param', z.object({ service_account_id: z.uuid() })),
    sValidator('json', UpdateServiceAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service-accounts/:service_account_id/roles',
    sValidator('param', z.object({ service_account_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/service-accounts/:service_account_id/roles',
    sValidator('param', z.object({ service_account_id: z.uuid() })),
    sValidator('json', SetServiceAccountRolesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/conversations',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/conversations', sValidator('json', ConversationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/conversations/:conversation_id',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation from which we are fetching metadata.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/conversations/:conversation_id',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation to which we append entries.' }),
      }),
    ),
    sValidator('json', ConversationAppendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/conversations/:conversation_id',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation from which we are fetching metadata.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/conversations/:conversation_id/history',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation from which we are fetching entries.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/conversations/:conversation_id/messages',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation from which we are fetching messages.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/conversations/:conversation_id/restart',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the original conversation which is being restarted.' }),
      }),
    ),
    sValidator('json', ConversationRestartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({ description: 'Page number (0-indexed)' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .meta({ description: 'Number of agents per page' })
          .exactOptional(),
        deployment_chat: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(RequestSourceSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by agent name' })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Search agents by name or ID' })
          .exactOptional(),
        id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/agents', sValidator('json', CreateAgentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/agents/pages',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .meta({ description: 'Number of agents per page' })
          .exactOptional(),
        deployment_chat: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(RequestSourceSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by agent name' })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Search agents by name or ID' })
          .exactOptional(),
        id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Opaque cursor from a previous response's next_page_token. When set, results page forward from the cursor.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/:agent_id',
    sValidator('param', z.object({ agent_id: z.string() })),
    sValidator(
      'query',
      z.object({
        agent_version: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/agents/:agent_id',
    sValidator('param', z.object({ agent_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/agents/:agent_id',
    sValidator('param', z.object({ agent_id: z.string() })),
    sValidator('json', UpdateAgentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/agents/:agent_id/version',
    sValidator('param', z.object({ agent_id: z.string() })),
    sValidator(
      'query',
      z.object({
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/:agent_id/versions',
    sValidator('param', z.object({ agent_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({ description: 'Page number (0-indexed)' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Number of versions per page' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/:agent_id/versions/:version',
    sValidator('param', z.object({ agent_id: z.string(), version: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/:agent_id/aliases',
    sValidator('param', z.object({ agent_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/agents/:agent_id/aliases',
    sValidator('param', z.object({ agent_id: z.string() })),
    sValidator(
      'query',
      z.object({
        alias: z
          .string()
          .regex(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/)
          .min(1)
          .max(64),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/agents/:agent_id/aliases',
    sValidator('param', z.object({ agent_id: z.string() })),
    sValidator(
      'query',
      z.object({
        alias: z
          .string()
          .regex(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/)
          .min(1)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/conversations#stream', sValidator('json', ConversationStreamRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/conversations/:conversation_id#stream',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation to which we append entries.' }),
      }),
    ),
    sValidator('json', ConversationAppendStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/conversations/:conversation_id/restart#stream',
    sValidator(
      'param',
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the original conversation which is being restarted.' }),
      }),
    ),
    sValidator('json', ConversationRestartStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        include_total: z.stringbool().default(true).exactOptional(),
        sample_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(SampleTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        source: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(SourceSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        purpose: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                FilePurposeSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        mimetypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files',
    sValidator(
      'form',
      z.object({
        expiry: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        visibility: z.enum(['workspace', 'user']).default('workspace').exactOptional(),
        purpose: FilePurposeSchema.exactOptional(),
        file: FileSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/files/:file_id', sValidator('param', z.object({ file_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/v1/files/:file_id', sValidator('param', z.object({ file_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/files/:file_id/content',
    sValidator('param', z.object({ file_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_id/url',
    sValidator('param', z.object({ file_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        expiry: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .meta({
            description:
              'Number of hours before the URL becomes invalid. Defaults to 24h. Must be between 1h and 168h.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/fine_tuning/models/:model_id',
    sValidator(
      'param',
      z.object({
        model_id: z
          .string()
          .meta({
            description: 'The ID of the model to update.',
            examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
      }),
    ),
    sValidator('json', UpdateModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/fine_tuning/models/:model_id/archive',
    sValidator(
      'param',
      z.object({
        model_id: z
          .string()
          .meta({
            description: 'The ID of the model to archive.',
            examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/fine_tuning/models/:model_id/archive',
    sValidator(
      'param',
      z.object({
        model_id: z
          .string()
          .meta({
            description: 'The ID of the model to unarchive.',
            examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batch/jobs',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        model: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([z.any(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
              .nullable(),
          )
          .exactOptional(),
        created_after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        created_by_me: z.stringbool().default(false).exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(BatchJobStatusSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        order_by: z.enum(['created', '-created']).default('-created').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/batch/jobs', sValidator('json', CreateBatchJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/batch/jobs/:job_id',
    sValidator('param', z.object({ job_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        inline: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/batch/jobs/:job_id', sValidator('param', z.object({ job_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/batch/jobs/:job_id/cancel',
    sValidator('param', z.object({ job_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/chat/completions', sValidator('json', ChatCompletionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/fim/completions', sValidator('json', FIMCompletionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/agents/completions', sValidator('json', AgentsCompletionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/embeddings', sValidator('json', EmbeddingRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/moderations', sValidator('json', ModerationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/chat/moderations', sValidator('json', ChatModerationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/ocr', sValidator('json', OCRRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/classifications', sValidator('json', ClassificationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/chat/classifications', sValidator('json', ChatClassificationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/audio/transcriptions',
    sValidator(
      'form',
      z.object({
        model: z
          .string()
          .meta({
            description: 'ID of the model to be used.',
            examples: ['voxtral-mini-latest', 'voxtral-mini-2507'],
          }),
        file: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([FileSchema, z.preprocess((val) => (val === 'null' ? null : val), z.null())])
              .default(null)
              .nullable(),
          )
          .exactOptional(),
        file_url: z
          .union([
            z.url().min(1).max(2083),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(null)
          .meta({ description: 'Url of a file to be transcribed' })
          .exactOptional(),
        file_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default(null)
          .meta({ description: 'ID of a file uploaded to /v1/files' })
          .exactOptional(),
        language: z
          .union([
            z.string().regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(null)
          .meta({
            description:
              "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
          })
          .exactOptional(),
        temperature: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(null)
              .nullable(),
          )
          .exactOptional(),
        stream: z.stringbool().pipe(z.literal(false)).default(false).exactOptional(),
        diarize: z.stringbool().default(false).exactOptional(),
        context_bias: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        speaker_references: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
          })
          .exactOptional(),
        timestamp_granularities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TimestampGranularitySchema),
          )
          .meta({ description: 'Granularities of timestamps to include in the response.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audio/transcriptions#stream',
    sValidator(
      'form',
      z.object({
        model: z.string(),
        file: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([FileSchema, z.preprocess((val) => (val === 'null' ? null : val), z.null())])
              .default(null)
              .nullable(),
          )
          .exactOptional(),
        file_url: z
          .union([
            z.url().min(1).max(2083),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(null)
          .meta({ description: 'Url of a file to be transcribed' })
          .exactOptional(),
        file_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default(null)
          .meta({ description: 'ID of a file uploaded to /v1/files' })
          .exactOptional(),
        language: z
          .union([
            z.string().regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(null)
          .meta({
            description:
              "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
          })
          .exactOptional(),
        temperature: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(null)
              .nullable(),
          )
          .exactOptional(),
        stream: z.stringbool().pipe(z.literal(true)).default(true).exactOptional(),
        diarize: z.stringbool().default(false).exactOptional(),
        context_bias: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        speaker_references: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
          })
          .exactOptional(),
        timestamp_granularities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TimestampGranularitySchema),
          )
          .meta({ description: 'Granularities of timestamps to include in the response.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Continuation token from a previous response's next_page_token. Preferred over `page`.",
          })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({
            description:
              'Deprecated: use page_token. Offset paging re-scans earlier pages and is being phased out.',
            deprecated: true,
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Case-insensitive search on the library name.' })
          .exactOptional(),
        filter_owned_by_me: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Deprecated: this parameter will be removed in a future version.',
                deprecated: true,
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/libraries', sValidator('json', CreateLibraryRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/libraries/:library_id',
    sValidator('param', z.object({ library_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/libraries/:library_id',
    sValidator('param', z.object({ library_id: z.uuid() })),
    sValidator('json', UpdateLibraryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/libraries/:library_id',
    sValidator('param', z.object({ library_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/libraries/:library_id',
    sValidator('param', z.object({ library_id: z.uuid() })),
    sValidator('json', UpdateLibraryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents',
    sValidator('param', z.object({ library_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filters_attributes: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Deprecated: this parameter will be removed in a future version.',
            deprecated: true,
          })
          .exactOptional(),
        sort_by: z.string().default('created_at').exactOptional(),
        sort_order: z.string().default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/libraries/:library_id/documents',
    sValidator('param', z.object({ library_id: z.uuid() })),
    sValidator('form', z.object({ file: FileSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id',
    sValidator('param', z.object({ library_id: z.uuid(), document_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/libraries/:library_id/documents/:document_id',
    sValidator('param', z.object({ library_id: z.uuid(), document_id: z.uuid() })),
    sValidator('json', UpdateDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/libraries/:library_id/documents/:document_id',
    sValidator('param', z.object({ library_id: z.uuid(), document_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/libraries/:library_id/documents/:document_id',
    sValidator('param', z.object({ library_id: z.uuid(), document_id: z.uuid() })),
    sValidator('json', UpdateDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/text_content',
    sValidator('param', z.object({ library_id: z.uuid(), document_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page_start: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        page_end: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/status',
    sValidator('param', z.object({ library_id: z.uuid(), document_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/signed-url',
    sValidator('param', z.object({ library_id: z.uuid(), document_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/documents/:document_id/extracted-text-signed-url',
    sValidator('param', z.object({ library_id: z.uuid(), document_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/libraries/:library_id/documents/:document_id/reprocess',
    sValidator('param', z.object({ library_id: z.uuid(), document_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/libraries/:library_id/share',
    sValidator('param', z.object({ library_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/libraries/:library_id/share',
    sValidator('param', z.object({ library_id: z.uuid() })),
    sValidator('json', SharingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/libraries/:library_id/share',
    sValidator('param', z.object({ library_id: z.uuid() })),
    sValidator('json', SharingDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        q: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/observability/datasets', sValidator('json', CreateDatasetRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/observability/datasets/:dataset_id',
    sValidator(
      'param',
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/observability/datasets/:dataset_id',
    sValidator(
      'param',
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/observability/datasets/:dataset_id',
    sValidator(
      'param',
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
      }),
    ),
    sValidator('json', UpdateDatasetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets/:dataset_id/records',
    sValidator(
      'param',
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        split: z
          .union([
            z.string().min(1).max(256),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Only the records of this split: those whose label at `split_path` equals it, as text.',
          })
          .exactOptional(),
        split_path: z
          .string()
          .max(512)
          .default('properties.split')
          .meta({
            description:
              'Where the split label is read in each record: `payload` or `properties`, then the nested keys, separated by dots. Only used with `split`.',
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/records',
    sValidator(
      'param',
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
      }),
    ),
    sValidator('json', CreateDatasetRecordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/records/bulk',
    sValidator(
      'param',
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
      }),
    ),
    sValidator('json', CreateDatasetRecordsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/imports/from-file',
    sValidator(
      'param',
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
      }),
    ),
    sValidator('json', ImportDatasetFromFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/imports/from-spans',
    sValidator(
      'param',
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
      }),
    ),
    sValidator('json', ImportDatasetFromSpansRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/datasets/:dataset_id/imports/from-dataset',
    sValidator(
      'param',
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
      }),
    ),
    sValidator('json', ImportDatasetFromDatasetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets/:dataset_id/exports/to-jsonl',
    sValidator(
      'param',
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets/:dataset_id/tasks/:task_id',
    sValidator(
      'param',
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        task_id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/datasets/:dataset_id/tasks',
    sValidator(
      'param',
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/dataset-records/:dataset_record_id',
    sValidator('param', z.object({ dataset_record_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/observability/dataset-records/:dataset_record_id',
    sValidator('param', z.object({ dataset_record_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/dataset-records/bulk-delete',
    sValidator('json', DeleteDatasetRecordsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/observability/dataset-records/:dataset_record_id/payload',
    sValidator('param', z.object({ dataset_record_id: z.uuid() })),
    sValidator('json', UpdateDatasetRecordPayloadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/observability/dataset-records/:dataset_record_id/properties',
    sValidator('param', z.object({ dataset_record_id: z.uuid() })),
    sValidator('json', UpdateDatasetRecordPropertiesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/pipelines',
    sValidator(
      'query',
      z.object({
        enabled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        q: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/observability/pipelines', sValidator('json', CreatePipelineRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/observability/pipelines/:pipeline_id',
    sValidator('param', z.object({ pipeline_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/observability/pipelines/:pipeline_id',
    sValidator('param', z.object({ pipeline_id: z.uuid() })),
    sValidator('json', UpdatePipelineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/observability/pipelines/:pipeline_id',
    sValidator('param', z.object({ pipeline_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/logs/search',
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    sValidator('json', LogsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/traces/search',
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    sValidator('json', TracesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/traces/aggregate',
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    ),
    sValidator('json', AggregationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/search',
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    sValidator('json', SpansRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/aggregate',
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    ),
    sValidator('json', AggregationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/evaluations/aggregate',
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    ),
    sValidator('json', AggregationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/evaluations/search',
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    sValidator('json', SpanEvaluationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/spans/evaluations/search/latest',
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    sValidator('json', SpanEvaluationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/pipeline-results/search',
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    sValidator('json', PipelineResultsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/pipelines/:pipeline_id/results/fields',
    sValidator('param', z.object({ pipeline_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/observability/traces/fields', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/observability/traces/:trace_id',
    sValidator('param', z.object({ trace_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/traces/:trace_id/spans',
    sValidator('param', z.object({ trace_id: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/observability/logs/fields', (c) => { throw new Error('Not implemented') })
  .get('/v1/observability/spans/fields', (c) => { throw new Error('Not implemented') })
  .get('/v1/observability/spans/evaluations/fields', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/observability/traces/fields/:field_name/options',
    sValidator('param', z.object({ field_name: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/logs/fields/:field_name/options',
    sValidator('param', z.object({ field_name: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/spans/fields/:field_name/options',
    sValidator('param', z.object({ field_name: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/spans/evaluations/fields/:field_name/options',
    sValidator('param', z.object({ field_name: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/traces/:trace_id/spans/:span_id',
    sValidator('param', z.object({ trace_id: z.string(), span_id: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/projects',
    sValidator(
      'query',
      z.object({
        q: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Case-insensitive filter on project name/slug.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/projects/:project_slug',
    sValidator('param', z.object({ project_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/projects/:project_slug/evaluations_v2',
    sValidator('param', z.object({ project_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/evaluations_v2/:evaluation_slug',
    sValidator('param', z.object({ evaluation_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/evaluations_v2/:evaluation_slug/runs/search',
    sValidator('param', z.object({ evaluation_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    sValidator('json', z.union([EvaluationRunFilterInputSchema, z.null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/evaluation-runs_v2/search',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    sValidator('json', z.union([EvaluationRunFilterInputSchema, z.null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/evaluation-runs_v2/:run_id',
    sValidator('param', z.object({ run_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/evaluation-runs_v2/:run_id/statistics',
    sValidator('param', z.object({ run_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/evaluation-runs_v2/:run_id/statistics/compute',
    sValidator('param', z.object({ run_id: z.uuid() })),
    sValidator('json', z.union([EvaluationRunRecordFilterInputSchema, z.null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/evaluation-runs_v2/:run_id/records/:record_id',
    sValidator('param', z.object({ run_id: z.uuid(), record_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/observability/evaluation-runs_v2/:run_id/records/search',
    sValidator('param', z.object({ run_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    sValidator('json', z.union([EvaluationRunRecordFilterInputSchema, z.null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/optimizations',
    sValidator(
      'query',
      z.object({
        project: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by project slug' })
          .exactOptional(),
        evaluation: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by evaluation slug' })
          .exactOptional(),
        status: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by lifecycle status' })
          .exactOptional(),
        algorithm: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by algorithm' })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by tags' })
              .nullable(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/optimizations/:optimization_id',
    sValidator('param', z.object({ optimization_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/optimizations/:optimization_id/trials',
    sValidator('param', z.object({ optimization_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/scorers',
    sValidator(
      'query',
      z.object({
        created_by_me: z
          .stringbool()
          .default(false)
          .meta({ description: 'Only return scorers created by the current user' })
          .exactOptional(),
        ootb: z
          .stringbool()
          .default(false)
          .meta({ description: 'Only return out-of-the-box scorers' })
          .exactOptional(),
        q: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Case-insensitive filter on scorer slug, name, or description' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/observability/scorers', sValidator('json', CreateScorerRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/observability/scorers/:scorer_slug',
    sValidator('param', z.object({ scorer_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/observability/scorers/:scorer_slug',
    sValidator('param', z.object({ scorer_slug: z.string() })),
    sValidator('json', EditScorerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors',
    sValidator(
      'query',
      z.object({
        query_filters: z
          .object({
            supports_mcp: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .union([
                    z.stringbool(),
                    z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                  ])
                  .meta({
                    description:
                      'Filter connectors by whether they expose an MCP-compatible tool interface.',
                  })
                  .nullable(),
              )
              .exactOptional(),
          })
          .default({})
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors',
    sValidator(
      'json',
      z.xor([
        z.intersection(CreateConnectorRequestSchema, z.object({ protocol: z.literal('mcp') })),
        z.intersection(CreateHTTPConnectorRequestSchema, z.object({ protocol: z.literal('http') })),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name/auth_url',
    sValidator('param', z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) })),
    sValidator(
      'query',
      z.object({
        app_return_url: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        method_type: AuthenticationTypeSchema.default('oauth2')
          .meta({
            description:
              "Auth method type to use for the authorization URL. Required when the connector supports multiple interactive auth methods; otherwise the sole method is selected automatically. Use this to pick a specific method (e.g. 'oauth2' vs 'github_app').",
          })
          .exactOptional(),
        credentials_name: z
          .union([
            z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        credentials_title: z
          .union([
            z.string().max(255),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        github_installation_link: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Only valid with method_type=oauth2. When true, returns a GitHub App installation URL (https://github.com/apps/&lt;slug&gt;/installations/new) if the connector has the proper configuration The Github application needs to have 'Request user authorization (OAuth) during installation' enabled to perform the proper auth loop.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connectors/:connector_id/share',
    sValidator('param', z.object({ connector_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connectors/:connector_id/share',
    sValidator('param', z.object({ connector_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connectors/:connector_id/organization/share',
    sValidator('param', z.object({ connector_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connectors/:connector_id/organization/share',
    sValidator('param', z.object({ connector_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors/:connector_id/:consumer_scope/activate',
    sValidator(
      'param',
      z.object({
        connector_id: z.uuid(),
        consumer_scope: z.enum(['user', 'workspace', 'organization']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors/:connector_id/:consumer_scope/deactivate',
    sValidator(
      'param',
      z.object({
        connector_id: z.uuid(),
        consumer_scope: z.enum(['user', 'workspace', 'organization']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors/:connector_id_or_name/tools/:tool_name/call',
    sValidator(
      'param',
      z.object({ tool_name: z.string(), connector_id_or_name: z.union([z.uuid(), z.string()]) }),
    ),
    sValidator(
      'query',
      z.object({
        credentials_name: z
          .union([
            z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    ),
    sValidator('json', ConnectorCallToolRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name/tools',
    sValidator('param', z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        refresh: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Return a simplified payload with only name, description, annotations, and a compact inputSchema.',
          })
          .exactOptional(),
        credentials_name: z
          .union([
            z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name/authentication_methods',
    sValidator('param', z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name/organization/credentials',
    sValidator('param', z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) })),
    sValidator(
      'query',
      z.object({
        auth_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                AuthenticationTypeSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        fetch_default: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name/workspace/credentials',
    sValidator('param', z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) })),
    sValidator(
      'query',
      z.object({
        auth_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                AuthenticationTypeSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        fetch_default: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name/user/credentials',
    sValidator('param', z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) })),
    sValidator(
      'query',
      z.object({
        auth_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                AuthenticationTypeSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        fetch_default: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connectors/:connector_id_or_name/user/credentials',
    sValidator('param', z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials',
    sValidator(
      'param',
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        consumer_scope: z.enum(['user', 'workspace']),
      }),
    ),
    sValidator('json', CredentialsCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials',
    sValidator(
      'param',
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        consumer_scope: z.enum(['user', 'workspace', 'organization']),
      }),
    ),
    sValidator('json', CredentialsCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connectors/:connector_id_or_name/:consumer_scope/credentials/:credentials_name',
    sValidator(
      'param',
      z.object({
        credentials_name: z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/),
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        consumer_scope: z.enum(['user', 'workspace', 'organization']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:connector_id_or_name#idOrName',
    sValidator('param', z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) })),
    sValidator(
      'query',
      z.object({
        fetch_user_data: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Fetch the user-level data associated with the connector (e.g. connection credentials).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connectors/:connector_id#id',
    sValidator('param', z.object({ connector_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/connectors/:connector_id#id',
    sValidator('param', z.object({ connector_id: z.uuid() })),
    sValidator(
      'json',
      z.xor([
        z.intersection(ConnectorMCPPublicUpdateSchema, z.object({ protocol: z.literal('mcp') })),
        z.intersection(UpdateHTTPConnectorRequestSchema, z.object({ protocol: z.literal('http') })),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/voices',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ description: 'Maximum number of voices to return' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({ description: 'Offset for pagination' })
          .exactOptional(),
        type: z
          .enum(['all', 'custom', 'preset'])
          .default('all')
          .meta({ description: 'Filter the voices between customs and presets' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/audio/voices', sValidator('json', VoiceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audio/voices/:voice_id',
    sValidator('param', z.object({ voice_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audio/voices/:voice_id',
    sValidator('param', z.object({ voice_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/audio/voices/:voice_id',
    sValidator('param', z.object({ voice_id: z.uuid() })),
    sValidator('json', VoiceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/voices/:voice_id/sample',
    sValidator('param', z.object({ voice_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/audio/sessions', sValidator('json', AudioSessionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audio/sessions/:session_id',
    sValidator('param', z.object({ session_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audio/sessions/:session_id',
    sValidator('param', z.object({ session_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/audio/sessions/:session_id',
    sValidator('param', z.object({ session_id: z.uuid() })),
    sValidator('json', AudioSessionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/agents',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ description: 'Maximum number of agents to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Substring match on the agent name' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/audio/agents', sValidator('json', AudioAgentCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audio/agents/:agent_id',
    sValidator('param', z.object({ agent_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        version: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Version to return. Defaults to the latest version.' })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audio/agents/:agent_id',
    sValidator('param', z.object({ agent_id: z.uuid() })),
    sValidator('json', AudioAgentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audio/agents/:agent_id',
    sValidator('param', z.object({ agent_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/agents/:agent_id/versions',
    sValidator('param', z.object({ agent_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ description: 'Maximum number of versions to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audio/agents/:agent_id/sessions',
    sValidator('param', z.object({ agent_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ description: 'Maximum number of sessions to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id',
    sValidator('param', z.object({ execution_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_search_keys: z
          .stringbool()
          .default(false)
          .meta({ description: "Include the execution's search keys (metadata) in the response." })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/history',
    sValidator('param', z.object({ execution_id: z.string() })),
    sValidator(
      'query',
      z.object({ decode_payloads: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/:execution_id/signals',
    sValidator('param', z.object({ execution_id: z.string() })),
    sValidator('json', SignalInvocationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/:execution_id/queries',
    sValidator('param', z.object({ execution_id: z.string() })),
    sValidator('json', QueryInvocationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/:execution_id/terminate',
    sValidator('param', z.object({ execution_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/terminate',
    sValidator('json', BatchExecutionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/:execution_id/cancel',
    sValidator('param', z.object({ execution_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workflows/executions/cancel', sValidator('json', BatchExecutionBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workflows/executions/:execution_id/reset',
    sValidator('param', z.object({ execution_id: z.string() })),
    sValidator('json', ResetInvocationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/executions/:execution_id/updates',
    sValidator('param', z.object({ execution_id: z.string() })),
    sValidator('json', UpdateInvocationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/info',
    sValidator('param', z.object({ execution_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/otel',
    sValidator('param', z.object({ execution_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/summary',
    sValidator('param', z.object({ execution_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/trace/events',
    sValidator('param', z.object({ execution_id: z.string() })),
    sValidator(
      'query',
      z.object({
        merge_same_id_events: z.stringbool().default(false).exactOptional(),
        include_internal_events: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/stream',
    sValidator('param', z.object({ execution_id: z.string() })),
    sValidator(
      'query',
      z.object({
        event_source: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                EventSourceSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        last_event_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/logs',
    sValidator('param', z.object({ execution_id: z.string() })),
    sValidator(
      'query',
      z.object({
        run_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter logs by workflow run ID' })
          .exactOptional(),
        activity_id: z
          .union([
            z.string().regex(/^\d+$/),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter logs by activity ID' })
          .exactOptional(),
        after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Only return logs at or after this timestamp' })
          .exactOptional(),
        before: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Only return logs before this timestamp' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({
            description:
              "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'Maximum number of logs to return' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/executions/:execution_id/logs/stream',
    sValidator('param', z.object({ execution_id: z.string() })),
    sValidator(
      'query',
      z.object({
        run_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter logs by workflow run ID' })
          .exactOptional(),
        activity_id: z
          .union([
            z.string().regex(/^\d+$/),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter logs by activity ID' })
          .exactOptional(),
        after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
          })
          .exactOptional(),
        last_event_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: "Resume from this cursor (a prior response's SSE id)" })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'last-event-id': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Resume from this cursor (a prior response's SSE id). Takes precedence over the query parameter.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/:workflow_name/metrics',
    sValidator('param', z.object({ workflow_name: z.string() })),
    sValidator(
      'query',
      z.object({
        start_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter workflows started after this time (ISO 8601)' })
          .exactOptional(),
        end_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter workflows started before this time (ISO 8601)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/runs',
    sValidator(
      'query',
      z.object({
        workflow_identifier: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by workflow name or id' })
          .exactOptional(),
        root_execution_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter by root execution id; returns the whole execution tree (the root and all its descendant sub-workflows).',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Search by workflow name, display name, or ID' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                WorkflowExecutionStatusSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(WorkflowExecutionStatusSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by workflow status' })
              .nullable(),
          )
          .exactOptional(),
        deployment_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by deployment name' })
          .exactOptional(),
        sort_by: z
          .union([
            z.enum(['start_time', 'end_time']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Field to sort by' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: 'Sort direction' })
          .exactOptional(),
        start_time_after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Include runs with start_time >= value' })
          .exactOptional(),
        start_time_before: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Include runs with start_time &lt;= value' })
          .exactOptional(),
        end_time_after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Include runs with end_time >= value. Running executions (no end_time) are excluded; use the status filter to include them.',
          })
          .exactOptional(),
        end_time_before: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Include runs with end_time &lt;= value. Running executions (no end_time) are excluded; use the status filter to include them.',
          })
          .exactOptional(),
        user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: "Filter by user id. Use 'current' to filter by the authenticated user",
          })
          .exactOptional(),
        workflow_tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(20),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Filter to runs of workflows tagged with all listed tags (AND).',
              })
              .nullable(),
          )
          .exactOptional(),
        exclude_workflow_tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(20),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Exclude runs of workflows tagged with any of the listed tags.',
              })
              .nullable(),
          )
          .exactOptional(),
        include_internal: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Include runs of internal/technical workflows (e.g. parallel-execution)',
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .meta({ description: 'Number of items per page' })
          .exactOptional(),
        next_page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Token for the next page of results' })
          .exactOptional(),
        search_key: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().regex(/^(?:[^:]+==:.+|[^:]+==|[^:]+:.+|[^:]+)$/)).max(3),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  "Filter executions by search key as repeated entries (max 3, AND'd together). 'key:value' matches a similar value, 'key==:value' matches the exact value, a bare 'key' matches executions that have the key set at all, and 'key==' matches executions whose value for the key is null.",
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/workflows/runs/:run_id', sValidator('param', z.object({ run_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/workflows/runs/:run_id/history',
    sValidator('param', z.object({ run_id: z.uuid() })),
    sValidator(
      'query',
      z.object({ decode_payloads: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/schedules',
    sValidator(
      'query',
      z.object({
        workflow_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by exact workflow name' })
          .exactOptional(),
        user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Filter by user ID. Pass 'current' to resolve to the authenticated user's ID.",
          })
          .exactOptional(),
        status: z
          .union([
            z.enum(['active', 'paused']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: "Filter by schedule status: 'active' or 'paused'" })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Fuzzy search query for workflow name, display name, description, or ID',
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(1000),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Number of items per page. Omitting this parameter fetches all results at once (deprecated — pass page_size to use pagination).',
              })
              .nullable(),
          )
          .exactOptional(),
        next_page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Token for the next page of results' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workflows/schedules', sValidator('json', WorkflowScheduleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/workflows/schedules/:schedule_id',
    sValidator('param', z.object({ schedule_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workflows/schedules/:schedule_id',
    sValidator('param', z.object({ schedule_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workflows/schedules/:schedule_id',
    sValidator('param', z.object({ schedule_id: z.string() })),
    sValidator('json', WorkflowScheduleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/schedules/:schedule_id/pause',
    sValidator('param', z.object({ schedule_id: z.string() })),
    sValidator('json', z.union([WorkflowSchedulePauseRequestSchema, z.null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/schedules/:schedule_id/resume',
    sValidator('param', z.object({ schedule_id: z.string() })),
    sValidator('json', z.union([WorkflowSchedulePauseRequestSchema, z.null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/schedules/:schedule_id/trigger',
    sValidator('param', z.object({ schedule_id: z.string() })),
    sValidator('json', z.union([WorkflowScheduleTriggerRequestSchema, z.null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/events/stream',
    sValidator(
      'query',
      z.object({
        scope: z.enum(['activity', 'workflow', '*']).default('*').exactOptional(),
        activity_name: z.string().default('*').exactOptional(),
        activity_id: z.string().default('*').exactOptional(),
        workflow_name: z.string().default('*').exactOptional(),
        workflow_exec_id: z.string().default('*').exactOptional(),
        root_workflow_exec_id: z.string().default('*').exactOptional(),
        parent_workflow_exec_id: z.string().default('*').exactOptional(),
        stream: z.string().default('*').exactOptional(),
        start_seq: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        metadata_filters: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([z.any(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
              .nullable(),
          )
          .exactOptional(),
        workflow_event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(WorkflowEventTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'last-event-id': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/events/list',
    sValidator(
      'query',
      z.object({
        root_workflow_exec_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Execution ID of the root workflow that initiated this execution chain.',
          })
          .exactOptional(),
        workflow_exec_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Execution ID of the workflow that emitted this event.' })
          .exactOptional(),
        workflow_run_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Run ID of the workflow that emitted this event.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .meta({ description: 'Maximum number of events to return.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/:deployment_id/unharden',
    sValidator('param', z.object({ deployment_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        workspace_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: "Workspace ID to scope the request to. Defaults to the caller's context.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments',
    sValidator(
      'query',
      z.object({
        active_only: z.stringbool().default(true).exactOptional(),
        is_hardened: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter deployments by hardened status' })
              .nullable(),
          )
          .exactOptional(),
        workflow_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        created_by: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: "Filter deployments by creator's user id" })
          .exactOptional(),
        owner: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: "Filter deployments by owner's user id" })
          .exactOptional(),
        location_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(LocationTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter deployments with at least one worker on any of these location types (OR)',
              })
              .nullable(),
          )
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter deployments by name or ID prefix' })
          .exactOptional(),
        order_by: z
          .union([
            z.enum(['updated_at', 'created_at']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Field to sort by. When omitted, active and managed deployments are grouped first, then sorted by created_at. When set, results are sorted purely by the specified field with no grouping.',
          })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({
            description:
              'Sort direction. Applied to order_by when set, or within each activity group when omitted.',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(100)
          .meta({ description: 'Maximum number of deployments to return' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor from a previous response for pagination' })
          .exactOptional(),
        workspace_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: "Workspace ID to scope the request to. Defaults to the caller's context.",
          })
          .exactOptional(),
        repository_url: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Filter managed deployments by source repository URL (exact match)',
          })
          .exactOptional(),
        dockerfile_path: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter managed deployments by Dockerfile path (exact match)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/workflows/deployments', sValidator('json', CreateDeploymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/workflows/deployments/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        workflow_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Scope serving status to this workflow' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workflows/deployments/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workflows/deployments/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', UpdateDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/:name/stop',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/:name/start',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/:name/restart',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments/:name/workers',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        worker_status: z
          .union([
            z.enum(['active', 'inactive']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Filter by worker activity. active=only active, inactive=only inactive, None=no filter',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'Maximum number of workers to return' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Cursor from a previous response's `next_cursor`. Resend `worker_status` unchanged alongside it.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments/:name/archive',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/deployments/archives',
    sValidator('json', CreateDeploymentArchiveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments/:name/logs',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        log_type: DeploymentLogTypeSchema.default('runtime')
          .meta({
            description:
              "Which stream to read. 'runtime' is the workers' own logs; 'build' reads the image build output and requires a managed deployment.",
          })
          .exactOptional(),
        worker_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter logs by worker name' })
          .exactOptional(),
        workflow_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter logs by workflow name' })
          .exactOptional(),
        after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Only return logs at or after this timestamp' })
          .exactOptional(),
        before: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Only return logs before this timestamp' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({
            description:
              "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'Maximum number of logs to return' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/deployments/:name/logs/stream',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        worker_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter logs by worker name' })
          .exactOptional(),
        workflow_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter logs by workflow name' })
          .exactOptional(),
        after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
          })
          .exactOptional(),
        last_event_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: "Resume from this cursor (a prior response's SSE id)" })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'last-event-id': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Resume from this cursor (a prior response's SSE id). Takes precedence over the query parameter.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows',
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                WorkflowExecutionStatusSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(WorkflowExecutionStatusSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by workflow status' })
              .nullable(),
          )
          .exactOptional(),
        include_shared: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether to include shared workflows' })
          .exactOptional(),
        available_in_chat_assistant: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Whether to only return workflows available in chat assistant' })
              .nullable(),
          )
          .exactOptional(),
        deployment_name: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by deployment name(s)' })
              .nullable(),
          )
          .exactOptional(),
        deployment_status: z
          .union([
            z.enum(['active', 'inactive']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Filter by deployment activity. active=only active, inactive=only inactive, None=no filter',
          })
          .exactOptional(),
        archived: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter by archived state. False=exclude archived, True=only archived, None=include all',
              })
              .nullable(),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter to workflows tagged with all listed tags (AND).' })
              .nullable(),
          )
          .exactOptional(),
        exclude_tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Exclude workflows tagged with any of the listed tags.' })
              .nullable(),
          )
          .exactOptional(),
        sort_by: z
          .union([
            z.literal('display_name'),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Field to sort by' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ description: 'Sort direction' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The cursor for pagination' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .meta({ description: 'The maximum number of workflows to return' })
          .exactOptional(),
        active_only: z
          .stringbool()
          .default(false)
          .meta({ description: 'Deprecated: use deployment_status instead', deprecated: true })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Fuzzy search query for workflow name, display name, description, or ID',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/registrations',
    sValidator(
      'query',
      z.object({
        workflow_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The workflow ID to filter by' })
          .exactOptional(),
        task_queue: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The task queue to filter by' })
          .exactOptional(),
        active_only: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to only return active workflows versions' })
          .exactOptional(),
        include_shared: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether to include shared workflow versions' })
          .exactOptional(),
        workflow_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Exact workflow name to filter by' })
          .exactOptional(),
        workflow_search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The workflow name to filter by' })
          .exactOptional(),
        archived: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter by archived state. False=exclude archived, True=only archived, None=include all',
              })
              .nullable(),
          )
          .exactOptional(),
        with_workflow: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to include the workflow definition' })
          .exactOptional(),
        available_in_chat_assistant: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Whether to only return workflows available in chat assistant' })
              .nullable(),
          )
          .exactOptional(),
        exclude_tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Exclude registrations of workflows tagged with any of the listed tags.',
              })
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .meta({ description: 'The maximum number of workflows versions to return' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The cursor for pagination' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:workflow_identifier/execute',
    sValidator('param', z.object({ workflow_identifier: z.string() })),
    sValidator('json', WorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/registrations/:workflow_registration_id/execute',
    sValidator('param', z.object({ workflow_registration_id: z.uuid() })),
    sValidator('json', WorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/:workflow_identifier',
    sValidator('param', z.object({ workflow_identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_identifier',
    sValidator('param', z.object({ workflow_identifier: z.string() })),
    sValidator('json', WorkflowUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/registrations/:workflow_registration_id',
    sValidator('param', z.object({ workflow_registration_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        with_workflow: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to include the workflow definition' })
          .exactOptional(),
        include_shared: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether to include shared workflow versions' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/workflows/archive', sValidator('json', WorkflowBulkArchiveRequestSchema), (c) => { throw new Error('Not implemented') })
  .put('/v1/workflows/unarchive', sValidator('json', WorkflowBulkUnarchiveRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/workflows/:workflow_identifier/tags',
    sValidator('param', z.object({ workflow_identifier: z.string() })),
    sValidator('json', WorkflowTagsAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_identifier/archive',
    sValidator('param', z.object({ workflow_identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_identifier/unarchive',
    sValidator('param', z.object({ workflow_identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/rag/ingestion_pipeline_configurations', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/rag/ingestion_pipeline_configurations',
    sValidator('json', CreateIngestionPipelineConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/rag/ingestion_pipeline_configurations/:id/run_info',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', UpdateRunInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/context/search-indexes',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Maximum number of indexes to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
        name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Case-insensitive substring to match against index names' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                ManagedIndexStatusSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Status to match' })
              .nullable(),
          )
          .exactOptional(),
        creator_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Creator ID to match' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes',
    sValidator('json', CreateManagedIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/context/search-indexes/:index_name',
    sValidator('param', z.object({ index_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/context/search-indexes/:index_name',
    sValidator('param', z.object({ index_name: z.string() })),
    sValidator('json', UpdateManagedIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/context/search-indexes/:index_name',
    sValidator('param', z.object({ index_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/documents',
    sValidator('param', z.object({ index_name: z.string() })),
    sValidator('json', IngestDocumentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/context/search-indexes/:index_name/documents',
    sValidator('param', z.object({ index_name: z.string() })),
    sValidator('json', DeleteDocumentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/search',
    sValidator('param', z.object({ index_name: z.string() })),
    sValidator('json', SearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/navigate',
    sValidator('param', z.object({ index_name: z.string() })),
    sValidator('json', NavigateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/read',
    sValidator('param', z.object({ index_name: z.string() })),
    sValidator('json', ReadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/grep',
    sValidator('param', z.object({ index_name: z.string() })),
    sValidator('json', GrepRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/context/search-indexes/:index_name/chunks/:chunk_id',
    sValidator('param', z.object({ index_name: z.string(), chunk_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/context/search-indexes/:index_name/summary_field/:language',
    sValidator(
      'param',
      z.object({
        language: z.enum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/context/search-indexes/:index_name/summary_field/:language',
    sValidator(
      'param',
      z.object({
        language: z.enum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: z.string(),
      }),
    ),
    sValidator('json', UpdateSummaryRequestSummarySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/context/search-indexes/:index_name/summary_field/:language',
    sValidator(
      'param',
      z.object({
        language: z.enum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        force: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Regenerate the summary even if one already exists for this language',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/triggers',
    sValidator(
      'query',
      z.object({
        handler: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                TriggerHandlerSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by handler type' })
              .nullable(),
          )
          .exactOptional(),
        primitive_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by primitive ID (workflow, agent, or app)' })
          .exactOptional(),
        event_source_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by event source ID (webhook id)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/triggers', sValidator('json', CreateTriggerSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/triggers/:trigger_id',
    sValidator('param', z.object({ trigger_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/triggers/:trigger_id',
    sValidator('param', z.object({ trigger_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/triggers/:trigger_id/events',
    sValidator('param', z.object({ trigger_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(10)
          .meta({ description: 'Maximum number of events to return' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/webhooks', (c) => { throw new Error('Not implemented') })
  .post('/v1/webhooks', sValidator('json', CreateWebhookSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:webhook_id/signing-secret',
    sValidator('param', z.object({ webhook_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/me/organizations',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({
            description: 'Number of organizations to skip before returning results.',
            examples: [0],
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ description: 'Maximum number of organizations to return.', examples: [100] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/me/workspaces',
    sValidator(
      'query',
      z.object({
        organization_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Return only workspaces belonging to this organization.',
            examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({
            description: 'Number of workspaces to skip before returning results.',
            examples: [0],
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ description: 'Maximum number of workspaces to return.', examples: [100] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/whoami', (c) => { throw new Error('Not implemented') })
  .get('/v1/billing/budget', (c) => { throw new Error('Not implemented') })
  .get('/v1/billing/subscription', (c) => { throw new Error('Not implemented') })
  .post('/v1/admin/usage/query', sValidator('json', UsageQueryINSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/admin/spending-limits',
    sValidator(
      'query',
      z.object({
        scope: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                LimitScopeSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
              })
              .nullable(),
          )
          .exactOptional(),
        subject_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Needs a scope.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .meta({ description: 'The page to return.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .meta({ description: 'The most results on a page.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/admin/spending-limits', sValidator('json', AdminLimitInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/admin/spending-limits/applied',
    sValidator(
      'query',
      z.object({ user_id: z.string().min(1).meta({ description: 'The user.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/spending-limits/:limit_id',
    sValidator('param', z.object({ limit_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/spending-limits/:limit_id',
    sValidator('param', z.object({ limit_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/spending-limits/:limit_id',
    sValidator('param', z.object({ limit_id: z.string() })),
    sValidator('json', AdminLimitUpdateInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/spending-limits/:limit_id/api-keys',
    sValidator('param', z.object({ limit_id: z.string() })),
    sValidator(
      'query',
      z.object({
        api_key_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(100),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only these API keys.' })
              .nullable(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .meta({ description: 'The page to return.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .meta({ description: 'The most results on a page.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/spending-limits/:limit_id/users',
    sValidator('param', z.object({ limit_id: z.string() })),
    sValidator(
      'query',
      z.object({
        user_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(100),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only these users.' })
              .nullable(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .meta({ description: 'The page to return.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .meta({ description: 'The most results on a page.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/users',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000000),
          )
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
        email: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Email address to filter users and invitations.',
            examples: ['alice.martin@example.com'],
          })
          .exactOptional(),
        include_inactive: z
          .stringbool()
          .default(false)
          .meta({ description: 'Also return deactivated and blocked members.', examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/admin/users', sValidator('json', z.array(OrganizationMemberCreateSchema)), (c) => { throw new Error('Not implemented') })
  .get('/v1/admin/users-invite', (c) => { throw new Error('Not implemented') })
  .post('/v1/admin/users-invite', sValidator('json', OrganizationInviteINSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/admin/users-invite/:invite_uuid',
    sValidator(
      'param',
      z.object({ invite_uuid: z.uuid().meta({ description: 'Organization invitation ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/users/:user_id',
    sValidator('param', z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/users/:user_id',
    sValidator('param', z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/users/:user_id',
    sValidator('param', z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) })),
    sValidator('json', AdminOrganizationMemberUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/users/:user_id/deactivate',
    sValidator('param', z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/users/:user_id/reactivate',
    sValidator('param', z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/users/:user_id/workspaces',
    sValidator('param', z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000000),
          )
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/admin/roles', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/admin/workspaces',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000000),
          )
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
        is_archived: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to include archived Workspaces.' })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Search term to filter Workspaces by name.', examples: ['Product'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/admin/workspaces', sValidator('json', AdminWorkspaceInSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/admin/workspaces/:workspace_uuid',
    sValidator(
      'param',
      z.object({ workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/workspaces/:workspace_uuid',
    sValidator(
      'param',
      z.object({ workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }) }),
    ),
    sValidator('json', UpdateWorkspaceINSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/workspaces/:workspace_uuid/users',
    sValidator(
      'param',
      z.object({ workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000000),
          )
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
        include_inactive: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Whether to include deactivated and blocked members.',
            examples: [false],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/workspaces/:workspace_uuid/users',
    sValidator(
      'param',
      z.object({ workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }) }),
    ),
    sValidator('json', AdminWorkspaceMemberUpsertINSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/workspaces/:workspace_uuid/add-users',
    sValidator(
      'param',
      z.object({ workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }) }),
    ),
    sValidator('json', AdminWorkspaceMemberINSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/workspaces/:workspace_uuid/remove-users',
    sValidator(
      'param',
      z.object({ workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }) }),
    ),
    sValidator('json', RemoveWorkspaceMembersINSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/admin/rate-limit', (c) => { throw new Error('Not implemented') })
  .get('/v1/admin/spend-limit', (c) => { throw new Error('Not implemented') })
  .post('/v1/admin/spend-limit', sValidator('json', NewUsageLimitINSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/admin/usage',
    sValidator(
      'query',
      z.object({
        month: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Month to return usage for.' })
          .exactOptional(),
        year: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Year to return usage for.' })
          .exactOptional(),
        workspace_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Workspace ID to filter results.' })
          .exactOptional(),
        api_zone: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                ApiZoneSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Regional inference zone to filter results.' })
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/audit-logs',
    sValidator(
      'query',
      z.object({
        actor_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(ActorTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Actor types to include in the audit log results.' })
              .nullable(),
          )
          .exactOptional(),
        event_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AuditLogEventTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Event types to include in the audit log results.' })
              .nullable(),
          )
          .exactOptional(),
        target_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(TargetTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Target resource types to include in the audit log results.' })
              .nullable(),
          )
          .exactOptional(),
        actor_user_uuid: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter logs by the UUID of the user who performed the action.' })
          .exactOptional(),
        sort: z
          .enum(['ascending', 'descending'])
          .default('descending')
          .meta({ description: 'Sort order for audit log entries.' })
          .exactOptional(),
        after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Return audit log entries after this time.' })
          .exactOptional(),
        before: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Return audit log entries before this time.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .meta({ description: 'Maximum number of results to return.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/user-groups',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000000),
          )
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Search term used to filter user groups by name.',
            examples: ['Engineering'],
          })
          .exactOptional(),
        workspace_uuid: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter groups to those assigned to this Workspace. Assignments to archived Workspaces never match.',
            examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
          })
          .exactOptional(),
        role: z
          .union([
            z.enum([
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ]),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Filter groups to those holding this role on a Workspace. When combined with workspace_uuid, the role must be held on that Workspace. Assignments to archived Workspaces never match.',
            examples: ['workspace_admin'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/admin/user-groups', sValidator('json', AdminUserGroupInSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/admin/user-groups/provision-workspace',
    sValidator('json', AdminProvisionGroupToWorkspaceInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/user-groups/:group_uuid',
    sValidator('param', z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/user-groups/:group_uuid',
    sValidator('param', z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/user-groups/:group_uuid',
    sValidator('param', z.object({ group_uuid: z.uuid() })),
    sValidator('json', AdminUpdateUserGroupInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/user-groups/:group_uuid/members',
    sValidator('param', z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000000),
          )
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/user-groups/:group_uuid/members',
    sValidator('param', z.object({ group_uuid: z.uuid() })),
    sValidator('json', AdminAssignUsersToGroupInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/user-groups/:group_uuid/members',
    sValidator('param', z.object({ group_uuid: z.uuid() })),
    sValidator('json', AdminAssignUsersToGroupInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/user-groups/:group_uuid/workspaces',
    sValidator('param', z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(1)
          .meta({ description: 'Page number to return.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(25)
          .meta({ description: 'Maximum number of results per page.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/admin/user-groups/:group_uuid/workspaces',
    sValidator('param', z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) })),
    sValidator('json', AdminAssignGroupToWorkspaceInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/admin/user-groups/:group_uuid/workspaces/:workspace_uuid',
    sValidator(
      'param',
      z.object({
        group_uuid: z.uuid().meta({ description: 'User group ID.' }),
        workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/user-groups/:group_uuid/workspaces/:workspace_uuid',
    sValidator(
      'param',
      z.object({
        group_uuid: z.uuid().meta({ description: 'User group ID.' }),
        workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
      }),
    ),
    sValidator('json', AdminUpdateGroupWorkspaceAssignmentInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/admin/user-groups/:group_uuid/organization-role',
    sValidator('param', z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) })),
    sValidator('json', AdminUpdateUserGroupOrganizationRoleInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/api-keys',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .meta({ description: 'Maximum number of results to return.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ description: 'Number of results to skip before returning results.' })
          .exactOptional(),
        name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter API keys by name substring or the last 4 characters of the key. Matching is case-insensitive and accent-insensitive.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/admin/api-keys', sValidator('json', AdminCreateAPIKeyINSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/admin/api-keys/:key_id',
    sValidator('param', z.object({ key_id: z.uuid().meta({ description: 'API key ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/admin/scim/sync', sValidator('json', AdminScimSyncTriggerINSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/admin/scim/sync/:run_id',
    sValidator(
      'param',
      z.object({
        run_id: z
          .uuid()
          .meta({
            description: 'Identifier of the SCIM synchronization run.',
            examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/work/usage/by_user_stats',
    sValidator(
      'query',
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/work/usage/by_agent_stats',
    sValidator(
      'query',
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/work/usage/by_time_stats',
    sValidator(
      'query',
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
        granularity: z
          .union([
            z.enum(['hour', 'day', 'week', 'month']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Time interval used to group usage results.', examples: ['day'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/code/usage/by_workspace',
    sValidator(
      'query',
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
        workspace_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Workspace ID to filter results.',
            examples: ['e2f0a7c4-1b6d-4a9e-8c3f-5d7b9a1c2e3f'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/admin/analytics/vibe/code/usage/by_organization',
    sValidator(
      'query',
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
