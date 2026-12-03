import { t, type UnwrapSchema } from 'elysia'
import {
  AgentSchema,
  AgentAliasResponseSchema,
  AgentConversationSchema,
  AuditLogOutSchema,
  BaseModelCardSchema,
  ClassifierFineTunedModelSchema,
  CompletionFineTunedModelSchema,
  ConnectorsQueryFiltersSchema,
  CreateConnectorRequestSchema,
  CreateHTTPConnectorRequestSchema,
  CreateRealtimeSessionRequestSchema,
  EmbeddingMismatchResponseSchema,
  EvaluationRunFilterInputSchema,
  EvaluationRunRecordFilterInputSchema,
  FTModelCardSchema,
  IncorrectFieldTypeResponseSchema,
  IngestionPipelineConfigurationSchema,
  MCPToolSchema,
  MaxCandidatesTooSmallResponseSchema,
  MissingEmbeddingResponseSchema,
  MissingFieldResponseSchema,
  ModelConversationSchema,
  OrganizationMemberCreateSchema,
  OrganizationUserInviteOUTSchema,
  PublicAuthenticationMethodSchema,
  TopKTooLargeResponseSchema,
  TriggerSchema,
  WebhookSchema,
  WorkflowExecutionResponseSchema,
  WorkflowExecutionSyncResponseSchema,
  WorkflowSchedulePauseRequestSchema,
  WorkflowScheduleTriggerRequestSchema,
} from '../../components/schemas'

export const V1Model = {
  speech_v1_audio_speech_postResponse200: t.Object(
    { audio_data: t.String({ title: 'Audio Data', description: 'Base64 encoded audio data' }) },
    { additionalProperties: false, title: 'SpeechResponse' },
  ),
  list_models_v1_models_getQuery: t.Object({
    provider: t.Optional(t.Union([t.String(), t.Null()], { title: 'Provider' })),
    model: t.Optional(t.Union([t.String(), t.Null()], { title: 'Model' })),
  }),
  retrieve_model_v1_models__model_id__getParams: t.Object({
    model_id: t.String({
      examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
      title: 'Model Id',
      description: 'The ID of the model to retrieve.',
    }),
  }),
  retrieve_model_v1_models__model_id__getResponse200: t.Union(
    [BaseModelCardSchema, FTModelCardSchema],
    { title: 'Response Retrieve Model V1 Models  Model Id  Get' },
  ),
  delete_model_v1_models__model_id__deleteParams: t.Object({
    model_id: t.String({
      examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
      title: 'Model Id',
      description: 'The ID of the model to delete.',
    }),
  }),
  create_client_session_v1_client_sessions_postBody: CreateRealtimeSessionRequestSchema,
  list_service_accounts_v1_service_accounts_getQuery: t.Object({
    workspace_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Workspace Id' }),
    ),
    include_deleted: t.Optional(t.Boolean({ title: 'Include Deleted', default: false })),
    q: t.Optional(t.Union([t.String(), t.Null()], { title: 'Q' })),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'SortOrder',
        description: 'Direction to sort a service-account listing by creation time.',
        default: 'asc',
      }),
    ),
    offset: t.Integer({ minimum: 0, maximum: 9223372036854776000, title: 'Offset' }),
    limit: t.Integer({ maximum: 500, exclusiveMinimum: 0, title: 'Limit' }),
  }),
  list_assignable_service_account_roles_v1_service_accounts_assignable_roles_getQuery: t.Object({
    workspace_id: t.String({ format: 'uuid', title: 'Workspace Id' }),
  }),
  get_service_account_v1_service_accounts__service_account_id__getParams: t.Object({
    service_account_id: t.String({ format: 'uuid', title: 'Service Account Id' }),
  }),
  delete_service_account_v1_service_accounts__service_account_id__deleteParams: t.Object({
    service_account_id: t.String({ format: 'uuid', title: 'Service Account Id' }),
  }),
  update_service_account_v1_service_accounts__service_account_id__patchParams: t.Object({
    service_account_id: t.String({ format: 'uuid', title: 'Service Account Id' }),
  }),
  list_service_account_roles_v1_service_accounts__service_account_id__roles_getParams: t.Object({
    service_account_id: t.String({ format: 'uuid', title: 'Service Account Id' }),
  }),
  set_service_account_roles_v1_service_accounts__service_account_id__roles_putParams: t.Object({
    service_account_id: t.String({ format: 'uuid', title: 'Service Account Id' }),
  }),
  agents_api_v1_conversations_listQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 0 })),
    page_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Page Size', default: 100 }),
    ),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Metadata' })),
  }),
  agents_api_v1_conversations_listResponse200: t.Array(
    t.Union([ModelConversationSchema, AgentConversationSchema]),
    { title: 'Response V1 Conversations List' },
  ),
  agents_api_v1_conversations_getParams: t.Object({
    conversation_id: t.String({
      title: 'Conversation Id',
      description: 'ID of the conversation from which we are fetching metadata.',
    }),
  }),
  agents_api_v1_conversations_getResponse200: t.Union(
    [ModelConversationSchema, AgentConversationSchema],
    { title: 'Response V1 Conversations Get' },
  ),
  agents_api_v1_conversations_appendParams: t.Object({
    conversation_id: t.String({
      title: 'Conversation Id',
      description: 'ID of the conversation to which we append entries.',
    }),
  }),
  agents_api_v1_conversations_deleteParams: t.Object({
    conversation_id: t.String({
      title: 'Conversation Id',
      description: 'ID of the conversation from which we are fetching metadata.',
    }),
  }),
  agents_api_v1_conversations_historyParams: t.Object({
    conversation_id: t.String({
      title: 'Conversation Id',
      description: 'ID of the conversation from which we are fetching entries.',
    }),
  }),
  agents_api_v1_conversations_messagesParams: t.Object({
    conversation_id: t.String({
      title: 'Conversation Id',
      description: 'ID of the conversation from which we are fetching messages.',
    }),
  }),
  agents_api_v1_conversations_restartParams: t.Object({
    conversation_id: t.String({
      title: 'Conversation Id',
      description: 'ID of the original conversation which is being restarted.',
    }),
  }),
  agents_api_v1_agents_listQuery: t.Object({
    page: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        title: 'Page',
        description: 'Page number (0-indexed)',
        default: 0,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        title: 'Page Size',
        description: 'Number of agents per page',
        default: 20,
      }),
    ),
    deployment_chat: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Deployment Chat' })),
    sources: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['api', 'playground', 'agent_builder_v1'], {
              title: 'RequestSource',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        { title: 'Sources' },
      ),
    ),
    name: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Name', description: 'Filter by agent name' }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'Search agents by name or ID',
      }),
    ),
    id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Id' })),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Metadata' })),
  }),
  agents_api_v1_agents_listResponse200: t.Array(AgentSchema, { title: 'Response V1 Agents List' }),
  agents_api_v1_agents_list_pagesQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        title: 'Page Size',
        description: 'Number of agents per page',
        default: 20,
      }),
    ),
    deployment_chat: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Deployment Chat' })),
    sources: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['api', 'playground', 'agent_builder_v1'], {
              title: 'RequestSource',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        { title: 'Sources' },
      ),
    ),
    name: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Name', description: 'Filter by agent name' }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'Search agents by name or ID',
      }),
    ),
    id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Id' })),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Metadata' })),
    page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Page Token',
        description:
          "Opaque cursor from a previous response's next_page_token. When set, results page forward from the cursor.",
      }),
    ),
  }),
  agents_api_v1_agents_getParams: t.Object({ agent_id: t.String({ title: 'Agent Id' }) }),
  agents_api_v1_agents_getQuery: t.Object({
    agent_version: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.String(), t.Null()], {
        title: 'Agent Version',
      }),
    ),
  }),
  agents_api_v1_agents_deleteParams: t.Object({ agent_id: t.String({ title: 'Agent Id' }) }),
  agents_api_v1_agents_updateParams: t.Object({ agent_id: t.String({ title: 'Agent Id' }) }),
  agents_api_v1_agents_update_versionParams: t.Object({
    agent_id: t.String({ title: 'Agent Id' }),
  }),
  agents_api_v1_agents_update_versionQuery: t.Object({
    version: t.Integer({ maximum: 9007199254740991, title: 'Version' }),
  }),
  agents_api_v1_agents_list_versionsParams: t.Object({ agent_id: t.String({ title: 'Agent Id' }) }),
  agents_api_v1_agents_list_versionsQuery: t.Object({
    page: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        title: 'Page',
        description: 'Page number (0-indexed)',
        default: 0,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Number of versions per page',
        default: 20,
      }),
    ),
  }),
  agents_api_v1_agents_list_versionsResponse200: t.Array(AgentSchema, {
    title: 'Response V1 Agents List Versions',
  }),
  agents_api_v1_agents_get_versionParams: t.Object({
    agent_id: t.String({ title: 'Agent Id' }),
    version: t.String({ title: 'Version' }),
  }),
  agents_api_v1_agents_list_version_aliasesParams: t.Object({
    agent_id: t.String({ title: 'Agent Id' }),
  }),
  agents_api_v1_agents_list_version_aliasesResponse200: t.Array(AgentAliasResponseSchema, {
    title: 'Response V1 Agents List Version Aliases',
  }),
  agents_api_v1_agents_create_or_update_aliasParams: t.Object({
    agent_id: t.String({ title: 'Agent Id' }),
  }),
  agents_api_v1_agents_create_or_update_aliasQuery: t.Object({
    alias: t.String({
      pattern: '^[a-z]([a-z0-9_-]*[a-z0-9])?$',
      minLength: 1,
      maxLength: 64,
      title: 'Alias',
    }),
    version: t.Integer({ maximum: 9007199254740991, title: 'Version' }),
  }),
  agents_api_v1_agents_delete_aliasParams: t.Object({ agent_id: t.String({ title: 'Agent Id' }) }),
  agents_api_v1_agents_delete_aliasQuery: t.Object({
    alias: t.String({
      pattern: '^[a-z]([a-z0-9_-]*[a-z0-9])?$',
      minLength: 1,
      maxLength: 64,
      title: 'Alias',
    }),
  }),
  agents_api_v1_conversations_restart_streamParams: t.Object({
    conversation_id: t.String({
      title: 'Conversation Id',
      description: 'ID of the original conversation which is being restarted.',
    }),
  }),
  files_api_routes_list_filesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 0 })),
    page_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Page Size', default: 100 }),
    ),
    include_total: t.Optional(t.Boolean({ title: 'Include Total', default: true })),
    sample_type: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['pretrain', 'instruct', 'batch_request', 'batch_result', 'batch_error'], {
              title: 'SampleType',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        { title: 'Sample Type' },
      ),
    ),
    source: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['upload', 'repository', 'mistral'], {
              title: 'Source',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        { title: 'Source' },
      ),
    ),
    search: t.Optional(t.Union([t.String(), t.Null()], { title: 'Search' })),
    purpose: t.Optional(
      t.Union([
        t.UnionEnum(['fine-tune', 'batch', 'ocr', 'agentic_safety'], {
          title: 'FilePurpose',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    mimetypes: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Mimetypes' })),
  }),
  files_api_routes_upload_fileBody: t.Form(
    {
      expiry: t.Optional(
        t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Expiry' }),
      ),
      visibility: t.Optional(
        t.UnionEnum(['workspace', 'user'], { title: 'FileVisibility', default: undefined }),
      ),
      purpose: t.Optional(
        t.UnionEnum(['fine-tune', 'batch', 'ocr', 'agentic_safety'], {
          title: 'FilePurpose',
          default: undefined,
        }),
      ),
      file: t.File({
        title: 'File',
        description:
          'The File object (not file name) to be uploaded.\n To upload a file and specify a custom file name you should format your request as such:\n ```bash\n file=@path/to/your/file.jsonl;filename=custom_name.jsonl\n ```\n Otherwise, you can just keep the original file name:\n ```bash\n file=@path/to/your/file.jsonl\n ```',
      }),
    },
    { title: 'MultiPartBodyParams' },
  ),
  files_api_routes_retrieve_fileParams: t.Object({
    file_id: t.String({ format: 'uuid', title: 'File Id' }),
  }),
  files_api_routes_delete_fileParams: t.Object({
    file_id: t.String({ format: 'uuid', title: 'File Id' }),
  }),
  files_api_routes_download_fileParams: t.Object({
    file_id: t.String({ format: 'uuid', title: 'File Id' }),
  }),
  files_api_routes_get_signed_urlParams: t.Object({
    file_id: t.String({ format: 'uuid', title: 'File Id' }),
  }),
  files_api_routes_get_signed_urlQuery: t.Object({
    expiry: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Expiry',
        description:
          'Number of hours before the URL becomes invalid. Defaults to 24h. Must be between 1h and 168h.',
        default: 24,
      }),
    ),
  }),
  jobs_api_routes_fine_tuning_update_fine_tuned_modelParams: t.Object({
    model_id: t.String({
      example: 'ft:open-mistral-7b:587a6b29:20240514:7e773925',
      title: 'Model Id',
      description: 'The ID of the model to update.',
    }),
  }),
  jobs_api_routes_fine_tuning_update_fine_tuned_modelResponse200: t.Union(
    [CompletionFineTunedModelSchema, ClassifierFineTunedModelSchema],
    { title: 'Response' },
  ),
  jobs_api_routes_fine_tuning_archive_fine_tuned_modelParams: t.Object({
    model_id: t.String({
      example: 'ft:open-mistral-7b:587a6b29:20240514:7e773925',
      title: 'Model Id',
      description: 'The ID of the model to archive.',
    }),
  }),
  jobs_api_routes_fine_tuning_unarchive_fine_tuned_modelParams: t.Object({
    model_id: t.String({
      example: 'ft:open-mistral-7b:587a6b29:20240514:7e773925',
      title: 'Model Id',
      description: 'The ID of the model to unarchive.',
    }),
  }),
  jobs_api_routes_batch_get_batch_jobsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 0 })),
    page_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Page Size', default: 100 }),
    ),
    model: t.Optional(t.Union([t.String(), t.Null()], { title: 'Model' })),
    agent_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Agent Id' })),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Metadata' })),
    created_after: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Created After' })),
    created_by_me: t.Optional(t.Boolean({ title: 'Created By Me', default: false })),
    status: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'QUEUED',
                'RUNNING',
                'SUCCESS',
                'FAILED',
                'TIMEOUT_EXCEEDED',
                'CANCELLATION_REQUESTED',
                'CANCELLED',
              ],
              { title: 'BatchJobStatus', default: undefined },
            ),
          ),
          t.Null(),
        ],
        { title: 'Status' },
      ),
    ),
    order_by: t.Optional(
      t.UnionEnum(['created', '-created'], { title: 'Order By', default: '-created' }),
    ),
  }),
  jobs_api_routes_batch_get_batch_jobParams: t.Object({
    job_id: t.String({ format: 'uuid', title: 'Job Id' }),
  }),
  jobs_api_routes_batch_get_batch_jobQuery: t.Object({
    inline: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Inline' })),
  }),
  jobs_api_routes_batch_delete_batch_jobParams: t.Object({
    job_id: t.String({ format: 'uuid', title: 'Job Id' }),
  }),
  jobs_api_routes_batch_cancel_batch_jobParams: t.Object({
    job_id: t.String({ format: 'uuid', title: 'Job Id' }),
  }),
  audio_api_v1_transcriptions_postBody: t.Form(
    {
      model: t.String({
        examples: ['voxtral-mini-latest', 'voxtral-mini-2507'],
        title: 'Model',
        description: 'ID of the model to be used.',
      }),
      file: t.Optional(
        t.Union(
          [
            t.File({
              title: 'File',
              description:
                'The File object (not file name) to be uploaded.\n To upload a file and specify a custom file name you should format your request as such:\n ```bash\n file=@path/to/your/file.jsonl;filename=custom_name.jsonl\n ```\n Otherwise, you can just keep the original file name:\n ```bash\n file=@path/to/your/file.jsonl\n ```',
            }),
            t.Null(),
          ],
          { title: 'File', default: null },
        ),
      ),
      file_url: t.Optional(
        t.Union([t.String({ format: 'uri', minLength: 1, maxLength: 2083 }), t.Null()], {
          title: 'File Url',
          description: 'Url of a file to be transcribed',
          default: null,
        }),
      ),
      file_id: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'File Id',
          description: 'ID of a file uploaded to /v1/files',
          default: null,
        }),
      ),
      language: t.Optional(
        t.Union([t.String({ pattern: '^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$' }), t.Null()], {
          title: 'Language',
          description:
            "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
          default: null,
        }),
      ),
      temperature: t.Optional(
        t.Union([t.Number(), t.Null()], { title: 'Temperature', default: null }),
      ),
      stream: t.Optional(
        t
          .Transform(
            t.Union([t.Literal('false'), t.Literal(false, { title: 'Stream', default: false })]),
          )
          .Decode((v): false => (typeof v === 'string' ? JSON.parse(v) : v))
          .Encode((v) => v),
      ),
      diarize: t.Optional(t.BooleanString({ title: 'Diarize', default: false })),
      context_bias: t.Optional(t.ArrayQuery(t.String(), { title: 'Context Bias', default: [] })),
      speaker_references: t.Optional(
        t.Record(t.String(), t.String(), {
          title: 'Speaker References',
          description:
            'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
        }),
      ),
      timestamp_granularities: t.Optional(
        t.ArrayQuery(
          t.UnionEnum(['segment', 'word'], { title: 'TimestampGranularity', default: undefined }),
          {
            title: 'Timestamp Granularities',
            description: 'Granularities of timestamps to include in the response.',
          },
        ),
      ),
    },
    { title: 'AudioTranscriptionRequest' },
  ),
  audio_api_v1_transcriptions_post_streamBody: t.Form(
    {
      model: t.String({ title: 'Model' }),
      file: t.Optional(
        t.Union(
          [
            t.File({
              title: 'File',
              description:
                'The File object (not file name) to be uploaded.\n To upload a file and specify a custom file name you should format your request as such:\n ```bash\n file=@path/to/your/file.jsonl;filename=custom_name.jsonl\n ```\n Otherwise, you can just keep the original file name:\n ```bash\n file=@path/to/your/file.jsonl\n ```',
            }),
            t.Null(),
          ],
          { title: 'File', default: null },
        ),
      ),
      file_url: t.Optional(
        t.Union([t.String({ format: 'uri', minLength: 1, maxLength: 2083 }), t.Null()], {
          title: 'File Url',
          description: 'Url of a file to be transcribed',
          default: null,
        }),
      ),
      file_id: t.Optional(
        t.Union([t.String(), t.Null()], {
          title: 'File Id',
          description: 'ID of a file uploaded to /v1/files',
          default: null,
        }),
      ),
      language: t.Optional(
        t.Union([t.String({ pattern: '^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$' }), t.Null()], {
          title: 'Language',
          description:
            "Language of the audio, e.g. 'en'. Providing the language can boost accuracy.",
          default: null,
        }),
      ),
      temperature: t.Optional(
        t.Union([t.Number(), t.Null()], { title: 'Temperature', default: null }),
      ),
      stream: t.Optional(
        t
          .Transform(
            t.Union([t.Literal('true'), t.Literal(true, { title: 'Stream', default: true })]),
          )
          .Decode((v): true => (typeof v === 'string' ? JSON.parse(v) : v))
          .Encode((v) => v),
      ),
      diarize: t.Optional(t.BooleanString({ title: 'Diarize', default: false })),
      context_bias: t.Optional(t.ArrayQuery(t.String(), { title: 'Context Bias', default: [] })),
      speaker_references: t.Optional(
        t.Record(t.String(), t.String(), {
          title: 'Speaker References',
          description:
            'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
        }),
      ),
      timestamp_granularities: t.Optional(
        t.ArrayQuery(
          t.UnionEnum(['segment', 'word'], { title: 'TimestampGranularity', default: undefined }),
          {
            title: 'Timestamp Granularities',
            description: 'Granularities of timestamps to include in the response.',
          },
        ),
      ),
    },
    { title: 'AudioTranscriptionRequestStream' },
  ),
  libraries_list_v1Query: t.Object({
    page_size: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, title: 'Page Size', default: 100 }),
    ),
    page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Page Token',
        description:
          "Continuation token from a previous response's next_page_token. Preferred over `page`.",
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page',
        description:
          'Deprecated: use page_token. Offset paging re-scans earlier pages and is being phased out.',
        default: 0,
        deprecated: true,
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'Case-insensitive search on the library name.',
      }),
    ),
    filter_owned_by_me: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Filter Owned By Me',
        description: 'Deprecated: this parameter will be removed in a future version.',
        deprecated: true,
      }),
    ),
  }),
  libraries_get_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
  }),
  libraries_update_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
  }),
  libraries_delete_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
  }),
  libraries_patch_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
  }),
  libraries_documents_list_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
  }),
  libraries_documents_list_v1Query: t.Object({
    search: t.Optional(t.Union([t.String(), t.Null()], { title: 'Search' })),
    page_size: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, title: 'Page Size', default: 100 }),
    ),
    page: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Page', default: 0 }),
    ),
    filters_attributes: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Filters Attributes',
        description: 'Deprecated: this parameter will be removed in a future version.',
        deprecated: true,
      }),
    ),
    sort_by: t.Optional(t.String({ title: 'Sort By', default: 'created_at' })),
    sort_order: t.Optional(t.String({ title: 'Sort Order', default: 'desc' })),
  }),
  libraries_documents_upload_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
  }),
  libraries_documents_upload_v1Body: t.Form(
    {
      file: t.File({
        title: 'File',
        description:
          'The File object (not file name) to be uploaded.\n To upload a file and specify a custom file name you should format your request as such:\n ```bash\n file=@path/to/your/file.jsonl;filename=custom_name.jsonl\n ```\n Otherwise, you can just keep the original file name:\n ```bash\n file=@path/to/your/file.jsonl\n ```',
      }),
    },
    { title: 'DocumentUpload' },
  ),
  libraries_documents_get_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
    document_id: t.String({ format: 'uuid', title: 'Document Id' }),
  }),
  libraries_documents_update_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
    document_id: t.String({ format: 'uuid', title: 'Document Id' }),
  }),
  libraries_documents_delete_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
    document_id: t.String({ format: 'uuid', title: 'Document Id' }),
  }),
  libraries_documents_patch_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
    document_id: t.String({ format: 'uuid', title: 'Document Id' }),
  }),
  libraries_documents_get_text_content_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
    document_id: t.String({ format: 'uuid', title: 'Document Id' }),
  }),
  libraries_documents_get_text_content_v1Query: t.Object({
    page_start: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Page Start' }),
    ),
    page_end: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Page End' }),
    ),
  }),
  libraries_documents_get_status_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
    document_id: t.String({ format: 'uuid', title: 'Document Id' }),
  }),
  libraries_documents_get_signed_url_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
    document_id: t.String({ format: 'uuid', title: 'Document Id' }),
  }),
  libraries_documents_get_signed_url_v1Response200: t.String({
    title: 'Response Libraries Documents Get Signed Url V1',
  }),
  libraries_documents_get_extracted_text_signed_url_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
    document_id: t.String({ format: 'uuid', title: 'Document Id' }),
  }),
  libraries_documents_get_extracted_text_signed_url_v1Response200: t.String({
    title: 'Response Libraries Documents Get Extracted Text Signed Url V1',
  }),
  libraries_documents_reprocess_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
    document_id: t.String({ format: 'uuid', title: 'Document Id' }),
  }),
  libraries_share_list_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
  }),
  libraries_share_create_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
  }),
  libraries_share_delete_v1Params: t.Object({
    library_id: t.String({ format: 'uuid', title: 'Library Id' }),
  }),
  get_datasets_v1_observability_datasets_getQuery: t.Object({
    page_size: t.Optional(t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 })),
    page: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Page', default: 1 }),
    ),
    q: t.Optional(t.Union([t.String(), t.Null()], { title: 'Q' })),
  }),
  get_dataset_by_id_v1_observability_datasets__dataset_id__getParams: t.Object({
    dataset_id: t.String({
      title: 'Dataset Id',
      description:
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
    }),
  }),
  delete_dataset_v1_observability_datasets__dataset_id__deleteParams: t.Object({
    dataset_id: t.String({
      title: 'Dataset Id',
      description:
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
    }),
  }),
  update_dataset_v1_observability_datasets__dataset_id__patchParams: t.Object({
    dataset_id: t.String({
      title: 'Dataset Id',
      description:
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
    }),
  }),
  get_dataset_records_v1_observability_datasets__dataset_id__records_getParams: t.Object({
    dataset_id: t.String({
      title: 'Dataset Id',
      description:
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
    }),
  }),
  get_dataset_records_v1_observability_datasets__dataset_id__records_getQuery: t.Object({
    split: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 256 }), t.Null()], {
        title: 'Split',
        description:
          'Only the records of this split: those whose label at `split_path` equals it, as text.',
      }),
    ),
    split_path: t.Optional(
      t.String({
        maxLength: 512,
        title: 'Split Path',
        description:
          'Where the split label is read in each record: `payload` or `properties`, then the nested keys, separated by dots. Only used with `split`.',
        default: 'properties.split',
      }),
    ),
    page_size: t.Optional(t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 })),
    page: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Page', default: 1 }),
    ),
  }),
  create_dataset_record_v1_observability_datasets__dataset_id__records_postParams: t.Object({
    dataset_id: t.String({
      title: 'Dataset Id',
      description:
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
    }),
  }),
  create_dataset_records_v1_observability_datasets__dataset_id__records_bulk_postParams: t.Object({
    dataset_id: t.String({
      title: 'Dataset Id',
      description:
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
    }),
  }),
  post_dataset_records_from_file_v1_observability_datasets__dataset_id__imports_from_file_postParams:
    t.Object({
      dataset_id: t.String({
        title: 'Dataset Id',
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
    }),
  post_dataset_records_from_spans_v1_observability_datasets__dataset_id__imports_from_spans_postParams:
    t.Object({
      dataset_id: t.String({
        title: 'Dataset Id',
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
    }),
  post_dataset_records_from_dataset_v1_observability_datasets__dataset_id__imports_from_dataset_postParams:
    t.Object({
      dataset_id: t.String({
        title: 'Dataset Id',
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
    }),
  export_dataset_to_jsonl_v1_observability_datasets__dataset_id__exports_to_jsonl_getParams:
    t.Object({
      dataset_id: t.String({
        title: 'Dataset Id',
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
    }),
  get_dataset_import_task_v1_observability_datasets__dataset_id__tasks__task_id__getParams:
    t.Object({
      dataset_id: t.String({
        title: 'Dataset Id',
        description:
          'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      }),
      task_id: t.String({ format: 'uuid', title: 'Task Id' }),
    }),
  get_dataset_import_tasks_v1_observability_datasets__dataset_id__tasks_getParams: t.Object({
    dataset_id: t.String({
      title: 'Dataset Id',
      description:
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
    }),
  }),
  get_dataset_import_tasks_v1_observability_datasets__dataset_id__tasks_getQuery: t.Object({
    page_size: t.Optional(t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 })),
    page: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Page', default: 1 }),
    ),
  }),
  get_dataset_record_v1_observability_dataset_records__dataset_record_id__getParams: t.Object({
    dataset_record_id: t.String({ format: 'uuid', title: 'Dataset Record Id' }),
  }),
  delete_dataset_record_v1_observability_dataset_records__dataset_record_id__deleteParams: t.Object(
    { dataset_record_id: t.String({ format: 'uuid', title: 'Dataset Record Id' }) },
  ),
  update_dataset_record_payload_v1_observability_dataset_records__dataset_record_id__payload_putParams:
    t.Object({ dataset_record_id: t.String({ format: 'uuid', title: 'Dataset Record Id' }) }),
  update_dataset_record_properties_v1_observability_dataset_records__dataset_record_id__properties_putParams:
    t.Object({ dataset_record_id: t.String({ format: 'uuid', title: 'Dataset Record Id' }) }),
  list_pipelines_v1_observability_pipelines_getQuery: t.Object({
    enabled: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Enabled' })),
    from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
    to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
    page_size: t.Optional(t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 })),
    page: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Page', default: 1 }),
    ),
    q: t.Optional(t.Union([t.String(), t.Null()], { title: 'Q' })),
  }),
  get_pipeline_v1_observability_pipelines__pipeline_id__getParams: t.Object({
    pipeline_id: t.String({ format: 'uuid', title: 'Pipeline Id' }),
  }),
  update_pipeline_v1_observability_pipelines__pipeline_id__putParams: t.Object({
    pipeline_id: t.String({ format: 'uuid', title: 'Pipeline Id' }),
  }),
  delete_pipeline_v1_observability_pipelines__pipeline_id__deleteParams: t.Object({
    pipeline_id: t.String({ format: 'uuid', title: 'Pipeline Id' }),
  }),
  search_logs_v1_observability_logs_search_postQuery: t.Object({
    from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
    to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
    page_size: t.Optional(t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 })),
    cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cursor' })),
  }),
  search_traces_v1_observability_traces_search_postQuery: t.Object({
    from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
    to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
    page_size: t.Optional(t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 })),
    cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cursor' })),
  }),
  aggregate_traces_v1_observability_traces_aggregate_postQuery: t.Object({
    from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
    to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
  }),
  search_spans_v1_observability_spans_search_postQuery: t.Object({
    from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
    to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
    page_size: t.Optional(t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 })),
    cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cursor' })),
  }),
  aggregate_spans_v1_observability_spans_aggregate_postQuery: t.Object({
    from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
    to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
  }),
  aggregate_span_evaluations_v1_observability_spans_evaluations_aggregate_postQuery: t.Object({
    from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
    to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
  }),
  search_span_evaluations_v1_observability_spans_evaluations_search_postQuery: t.Object({
    from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
    to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
    page_size: t.Optional(t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 })),
    cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cursor' })),
  }),
  search_latest_span_evaluations_v1_observability_spans_evaluations_search_latest_postQuery:
    t.Object({
      from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
      to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
      page_size: t.Optional(
        t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 }),
      ),
      cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cursor' })),
    }),
  search_pipeline_results_v1_observability_pipeline_results_search_postQuery: t.Object({
    from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
    to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
    page_size: t.Optional(t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 })),
    cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cursor' })),
  }),
  get_pipeline_result_fields_v1_observability_pipelines__pipeline_id__results_fields_getParams:
    t.Object({ pipeline_id: t.String({ format: 'uuid', title: 'Pipeline Id' }) }),
  get_trace_by_id_v1_observability_traces__trace_id__getParams: t.Object({
    trace_id: t.String({ title: 'Trace Id' }),
  }),
  get_trace_spans_v1_observability_traces__trace_id__spans_getParams: t.Object({
    trace_id: t.String({ title: 'Trace Id' }),
  }),
  get_trace_spans_v1_observability_traces__trace_id__spans_getQuery: t.Object({
    from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
    to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
    page_size: t.Optional(t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 })),
    cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cursor' })),
  }),
  get_trace_field_options_v1_observability_traces_fields__field_name__options_getParams: t.Object({
    field_name: t.String({ title: 'Field Name' }),
  }),
  get_trace_field_options_v1_observability_traces_fields__field_name__options_getQuery: t.Object({
    from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
    to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
  }),
  get_log_field_options_v1_observability_logs_fields__field_name__options_getParams: t.Object({
    field_name: t.String({ title: 'Field Name' }),
  }),
  get_log_field_options_v1_observability_logs_fields__field_name__options_getQuery: t.Object({
    from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
    to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
  }),
  get_span_field_options_v1_observability_spans_fields__field_name__options_getParams: t.Object({
    field_name: t.String({ title: 'Field Name' }),
  }),
  get_span_field_options_v1_observability_spans_fields__field_name__options_getQuery: t.Object({
    from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
    to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
  }),
  get_span_evaluation_field_options_v1_observability_spans_evaluations_fields__field_name__options_getParams:
    t.Object({ field_name: t.String({ title: 'Field Name' }) }),
  get_span_evaluation_field_options_v1_observability_spans_evaluations_fields__field_name__options_getQuery:
    t.Object({
      from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
      to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
    }),
  get_span_by_id_v1_observability_traces__trace_id__spans__span_id__getParams: t.Object({
    trace_id: t.String({ title: 'Trace Id' }),
    span_id: t.String({ title: 'Span Id' }),
  }),
  get_span_by_id_v1_observability_traces__trace_id__spans__span_id__getQuery: t.Object({
    from: t.Optional(t.Union([t.Date(), t.Null()], { title: 'From' })),
    to: t.Optional(t.Union([t.Date(), t.Null()], { title: 'To' })),
  }),
  get_projects_v1_observability_projects_getQuery: t.Object({
    q: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Q',
        description: 'Case-insensitive filter on project name/slug.',
      }),
    ),
    page_size: t.Optional(t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 })),
    page: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Page', default: 1 }),
    ),
  }),
  get_project_v1_observability_projects__project_slug__getParams: t.Object({
    project_slug: t.String({ title: 'Project Slug' }),
  }),
  get_project_evaluations_v2_v1_observability_projects__project_slug__evaluations_v2_getParams:
    t.Object({ project_slug: t.String({ title: 'Project Slug' }) }),
  get_project_evaluations_v2_v1_observability_projects__project_slug__evaluations_v2_getQuery:
    t.Object({
      page_size: t.Optional(
        t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 }),
      ),
      page: t.Optional(
        t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Page', default: 1 }),
      ),
    }),
  get_evaluation_v2_v1_observability_evaluations_v2__evaluation_slug__getParams: t.Object({
    evaluation_slug: t.String({ title: 'Evaluation Slug' }),
  }),
  search_evaluation_runs_v2_v1_observability_evaluations_v2__evaluation_slug__runs_search_postParams:
    t.Object({ evaluation_slug: t.String({ title: 'Evaluation Slug' }) }),
  search_evaluation_runs_v2_v1_observability_evaluations_v2__evaluation_slug__runs_search_postQuery:
    t.Object({
      page_size: t.Optional(
        t.Integer({ minimum: 0, maximum: 1000, title: 'Page Size', default: 50 }),
      ),
      page: t.Optional(
        t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Page', default: 1 }),
      ),
    }),
  search_evaluation_runs_v2_v1_observability_evaluations_v2__evaluation_slug__runs_search_postBody:
    t.Union([EvaluationRunFilterInputSchema, t.Null()], { title: 'Filters' }),
  search_all_evaluation_runs_v2_v1_observability_evaluation_runs_v2_search_postQuery: t.Object({
    page_size: t.Optional(
      t.Integer({ minimum: 0, maximum: 1000, title: 'Page Size', default: 50 }),
    ),
    page: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Page', default: 1 }),
    ),
  }),
  search_all_evaluation_runs_v2_v1_observability_evaluation_runs_v2_search_postBody: t.Union(
    [EvaluationRunFilterInputSchema, t.Null()],
    { title: 'Filters' },
  ),
  get_evaluation_run_v2_v1_observability_evaluation_runs_v2__run_id__getParams: t.Object({
    run_id: t.String({ format: 'uuid', title: 'Run Id' }),
  }),
  get_single_evaluation_run_statistics_v2_v1_observability_evaluation_runs_v2__run_id__statistics_getParams:
    t.Object({ run_id: t.String({ format: 'uuid', title: 'Run Id' }) }),
  compute_filtered_run_statistics_v2_v1_observability_evaluation_runs_v2__run_id__statistics_compute_postParams:
    t.Object({ run_id: t.String({ format: 'uuid', title: 'Run Id' }) }),
  compute_filtered_run_statistics_v2_v1_observability_evaluation_runs_v2__run_id__statistics_compute_postBody:
    t.Union([EvaluationRunRecordFilterInputSchema, t.Null()], { title: 'Filters' }),
  get_evaluation_run_record_v2_v1_observability_evaluation_runs_v2__run_id__records__record_id__getParams:
    t.Object({
      run_id: t.String({ format: 'uuid', title: 'Run Id' }),
      record_id: t.String({ format: 'uuid', title: 'Record Id' }),
    }),
  search_evaluation_run_records_v2_v1_observability_evaluation_runs_v2__run_id__records_search_postParams:
    t.Object({ run_id: t.String({ format: 'uuid', title: 'Run Id' }) }),
  search_evaluation_run_records_v2_v1_observability_evaluation_runs_v2__run_id__records_search_postQuery:
    t.Object({
      page_size: t.Optional(
        t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 }),
      ),
      page: t.Optional(
        t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Page', default: 1 }),
      ),
    }),
  search_evaluation_run_records_v2_v1_observability_evaluation_runs_v2__run_id__records_search_postBody:
    t.Union([EvaluationRunRecordFilterInputSchema, t.Null()], { title: 'Filters' }),
  list_optimizations_v1_observability_optimizations_getQuery: t.Object({
    project: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Project', description: 'Filter by project slug' }),
    ),
    evaluation: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Evaluation',
        description: 'Filter by evaluation slug',
      }),
    ),
    status: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Status',
        description: 'Filter by lifecycle status',
      }),
    ),
    algorithm: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Algorithm', description: 'Filter by algorithm' }),
    ),
    tags: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Tags', description: 'Filter by tags' }),
    ),
    page_size: t.Optional(t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 })),
    page: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Page', default: 1 }),
    ),
  }),
  get_optimization_v1_observability_optimizations__optimization_id__getParams: t.Object({
    optimization_id: t.String({ format: 'uuid', title: 'Optimization Id' }),
  }),
  list_optimization_trials_v1_observability_optimizations__optimization_id__trials_getParams:
    t.Object({ optimization_id: t.String({ format: 'uuid', title: 'Optimization Id' }) }),
  list_optimization_trials_v1_observability_optimizations__optimization_id__trials_getQuery:
    t.Object({
      page_size: t.Optional(
        t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 }),
      ),
      page: t.Optional(
        t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Page', default: 1 }),
      ),
    }),
  list_scorers_v1_observability_scorers_getQuery: t.Object({
    created_by_me: t.Optional(
      t.Boolean({
        title: 'Created By Me',
        description: 'Only return scorers created by the current user',
        default: false,
      }),
    ),
    ootb: t.Optional(
      t.Boolean({
        title: 'Ootb',
        description: 'Only return out-of-the-box scorers',
        default: false,
      }),
    ),
    q: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Q',
        description: 'Case-insensitive filter on scorer slug, name, or description',
      }),
    ),
    page_size: t.Optional(t.Integer({ minimum: 0, maximum: 100, title: 'Page Size', default: 50 })),
    page: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Page', default: 1 }),
    ),
  }),
  get_scorer_v1_observability_scorers__scorer_slug__getParams: t.Object({
    scorer_slug: t.String({ title: 'Scorer Slug' }),
  }),
  edit_scorer_v1_observability_scorers__scorer_slug__patchParams: t.Object({
    scorer_slug: t.String({ title: 'Scorer Slug' }),
  }),
  connector_list_v1Query: t.Object({
    query_filters: t.Optional(ConnectorsQueryFiltersSchema),
    cursor: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cursor' })),
    page_size: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, title: 'Page Size', default: 100 }),
    ),
  }),
  connector_create_v1Body: t.Union(
    [CreateConnectorRequestSchema, CreateHTTPConnectorRequestSchema],
    { title: 'Payload' },
  ),
  connector_get_auth_url_v1Params: t.Object({
    connector_id_or_name: t.Union([t.String({ format: 'uuid' }), t.String()], {
      title: 'Connector Id Or Name',
    }),
  }),
  connector_get_auth_url_v1Query: t.Object({
    app_return_url: t.Optional(t.Union([t.String(), t.Null()], { title: 'App Return Url' })),
    method_type: t.Optional(
      t.UnionEnum(['oauth2', 'bearer', 'none', 'github_app', 'slack_app'], {
        title: 'AuthenticationType',
        description:
          "Auth method type to use for the authorization URL. Required when the connector supports multiple interactive auth methods; otherwise the sole method is selected automatically. Use this to pick a specific method (e.g. 'oauth2' vs 'github_app').",
        default: 'oauth2',
      }),
    ),
    credentials_name: t.Optional(
      t.Union([t.String({ pattern: '^[a-zA-Z0-9_-]{1,64}$' }), t.Null()], {
        title: 'Credentials Name',
      }),
    ),
    credentials_title: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Null()], { title: 'Credentials Title' }),
    ),
    github_installation_link: t.Optional(
      t.Boolean({
        title: 'Github Installation Link',
        description:
          "Only valid with method_type=oauth2. When true, returns a GitHub App installation URL (https://github.com/apps/&lt;slug&gt;/installations/new) if the connector has the proper configuration The Github application needs to have 'Request user authorization (OAuth) during installation' enabled to perform the proper auth loop.",
        default: false,
      }),
    ),
  }),
  connector_share_v1Params: t.Object({
    connector_id_or_name: t.String({ format: 'uuid', title: 'Connector Id' }),
  }),
  connector_unshare_v1Params: t.Object({
    connector_id_or_name: t.String({ format: 'uuid', title: 'Connector Id' }),
  }),
  connector_share_to_organization_v1Params: t.Object({
    connector_id_or_name: t.String({ format: 'uuid', title: 'Connector Id' }),
  }),
  connector_unshare_from_organization_v1Params: t.Object({
    connector_id_or_name: t.String({ format: 'uuid', title: 'Connector Id' }),
  }),
  connector_activate_for_consumer_v1Params: t.Object({
    connector_id_or_name: t.String({ format: 'uuid', title: 'Connector Id' }),
    consumer_scope: t.UnionEnum(['user', 'workspace', 'organization'], {
      title: 'Consumer Scope',
      default: undefined,
    }),
  }),
  connector_deactivate_for_consumer_v1Params: t.Object({
    connector_id_or_name: t.String({ format: 'uuid', title: 'Connector Id' }),
    consumer_scope: t.UnionEnum(['user', 'workspace', 'organization'], {
      title: 'Consumer Scope',
      default: undefined,
    }),
  }),
  connector_call_tool_v1Params: t.Object({
    tool_name: t.String({ title: 'Tool Name' }),
    connector_id_or_name: t.Union([t.String({ format: 'uuid' }), t.String()], {
      title: 'Connector Id Or Name',
    }),
  }),
  connector_call_tool_v1Query: t.Object({
    credentials_name: t.Optional(
      t.Union([t.String({ pattern: '^[a-zA-Z0-9_-]{1,64}$' }), t.Null()], {
        title: 'Credentials Name',
      }),
    ),
  }),
  connector_list_tools_v1Params: t.Object({
    connector_id_or_name: t.Union([t.String({ format: 'uuid' }), t.String()], {
      title: 'Connector Id Or Name',
    }),
  }),
  connector_list_tools_v1Query: t.Object({
    page_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Page Size', default: 100 }),
    ),
    refresh: t.Optional(t.Boolean({ title: 'Refresh', default: false })),
    pretty: t.Optional(
      t.Boolean({
        title: 'Pretty',
        description:
          'Return a simplified payload with only name, description, annotations, and a compact inputSchema.',
        default: false,
      }),
    ),
    credentials_name: t.Optional(
      t.Union([t.String({ pattern: '^[a-zA-Z0-9_-]{1,64}$' }), t.Null()], {
        title: 'Credentials Name',
      }),
    ),
  }),
  connector_list_tools_v1Response200: t.Union([t.Array(MCPToolSchema), t.Array(t.Object({}))], {
    title: 'Response Connector List Tools V1',
  }),
  connector_get_authentication_methods_v1Params: t.Object({
    connector_id_or_name: t.Union([t.String({ format: 'uuid' }), t.String()], {
      title: 'Connector Id Or Name',
    }),
  }),
  connector_get_authentication_methods_v1Response200: t.Array(PublicAuthenticationMethodSchema, {
    title: 'Response Connector Get Authentication Methods V1',
  }),
  connector_list_organization_credentials_v1Params: t.Object({
    connector_id_or_name: t.Union([t.String({ format: 'uuid' }), t.String()], {
      title: 'Connector Id Or Name',
    }),
  }),
  connector_list_organization_credentials_v1Query: t.Object({
    auth_type: t.Optional(
      t.Union(
        [
          t.UnionEnum(['oauth2', 'bearer', 'none', 'github_app', 'slack_app'], {
            title: 'AuthenticationType',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Auth Type' },
      ),
    ),
    fetch_default: t.Optional(t.Boolean({ title: 'Fetch Default', default: false })),
  }),
  connector_list_workspace_credentials_v1Params: t.Object({
    connector_id_or_name: t.Union([t.String({ format: 'uuid' }), t.String()], {
      title: 'Connector Id Or Name',
    }),
  }),
  connector_list_workspace_credentials_v1Query: t.Object({
    auth_type: t.Optional(
      t.Union(
        [
          t.UnionEnum(['oauth2', 'bearer', 'none', 'github_app', 'slack_app'], {
            title: 'AuthenticationType',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Auth Type' },
      ),
    ),
    fetch_default: t.Optional(t.Boolean({ title: 'Fetch Default', default: false })),
  }),
  connector_list_user_credentials_v1Params: t.Object({
    connector_id_or_name: t.Union([t.String({ format: 'uuid' }), t.String()], {
      title: 'Connector Id Or Name',
    }),
  }),
  connector_list_user_credentials_v1Query: t.Object({
    auth_type: t.Optional(
      t.Union(
        [
          t.UnionEnum(['oauth2', 'bearer', 'none', 'github_app', 'slack_app'], {
            title: 'AuthenticationType',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Auth Type' },
      ),
    ),
    fetch_default: t.Optional(t.Boolean({ title: 'Fetch Default', default: false })),
  }),
  connector_delete_all_user_credentials_v1Params: t.Object({
    connector_id_or_name: t.Union([t.String({ format: 'uuid' }), t.String()], {
      title: 'Connector Id Or Name',
    }),
  }),
  connector_create_credentials_v1Params: t.Object({
    connector_id_or_name: t.Union([t.String({ format: 'uuid' }), t.String()], {
      title: 'Connector Id Or Name',
    }),
    consumer_scope: t.UnionEnum(['user', 'workspace'], {
      title: 'Consumer Scope',
      default: undefined,
    }),
  }),
  connector_update_credentialsParams: t.Object({
    connector_id_or_name: t.Union([t.String({ format: 'uuid' }), t.String()], {
      title: 'Connector Id Or Name',
    }),
    consumer_scope: t.UnionEnum(['user', 'workspace', 'organization'], {
      title: 'Consumer Scope',
      default: undefined,
    }),
  }),
  connector_delete_credentialsParams: t.Object({
    credentials_name: t.String({ pattern: '^[a-zA-Z0-9_-]{1,64}$', title: 'Credentials Name' }),
    connector_id_or_name: t.Union([t.String({ format: 'uuid' }), t.String()], {
      title: 'Connector Id Or Name',
    }),
    consumer_scope: t.UnionEnum(['user', 'workspace', 'organization'], {
      title: 'Consumer Scope',
      default: undefined,
    }),
  }),
  list_voices_v1_audio_voices_getQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Limit',
        description: 'Maximum number of voices to return',
        default: 10,
      }),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        title: 'Offset',
        description: 'Offset for pagination',
        default: 0,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['all', 'custom', 'preset'], {
        title: 'Type',
        description: 'Filter the voices between customs and presets',
        default: 'all',
      }),
    ),
  }),
  get_voice_v1_audio_voices__voice_id__getParams: t.Object({
    voice_id: t.String({ title: 'Voice Id' }),
  }),
  delete_voice_v1_audio_voices__voice_id__deleteParams: t.Object({
    voice_id: t.String({ format: 'uuid', title: 'Voice Id' }),
  }),
  update_voice_v1_audio_voices__voice_id__patchParams: t.Object({
    voice_id: t.String({ format: 'uuid', title: 'Voice Id' }),
  }),
  get_voice_sample_audio_v1_audio_voices__voice_id__sample_getParams: t.Object({
    voice_id: t.String({ title: 'Voice Id' }),
  }),
  get_session_v1_audio_sessions__session_id__getParams: t.Object({
    session_id: t.String({ format: 'uuid', title: 'Session Id' }),
  }),
  delete_session_v1_audio_sessions__session_id__deleteParams: t.Object({
    session_id: t.String({ format: 'uuid', title: 'Session Id' }),
  }),
  update_session_v1_audio_sessions__session_id__patchParams: t.Object({
    session_id: t.String({ format: 'uuid', title: 'Session Id' }),
  }),
  list_agents_v1_audio_agents_getQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Maximum number of agents to return',
        default: 10,
      }),
    ),
    page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Page Token',
        description: 'Cursor returned as next_page_token by the previous page',
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'Substring match on the agent name',
      }),
    ),
  }),
  get_agent_v1_audio_agents__agent_id__getParams: t.Object({
    agent_id: t.String({ format: 'uuid', title: 'Agent Id' }),
  }),
  get_agent_v1_audio_agents__agent_id__getQuery: t.Object({
    version: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Version',
        description: 'Version to return. Defaults to the latest version.',
      }),
    ),
  }),
  update_agent_v1_audio_agents__agent_id__putParams: t.Object({
    agent_id: t.String({ format: 'uuid', title: 'Agent Id' }),
  }),
  delete_agent_v1_audio_agents__agent_id__deleteParams: t.Object({
    agent_id: t.String({ format: 'uuid', title: 'Agent Id' }),
  }),
  list_agent_versions_v1_audio_agents__agent_id__versions_getParams: t.Object({
    agent_id: t.String({ format: 'uuid', title: 'Agent Id' }),
  }),
  list_agent_versions_v1_audio_agents__agent_id__versions_getQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Maximum number of versions to return',
        default: 10,
      }),
    ),
    page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Page Token',
        description: 'Cursor returned as next_page_token by the previous page',
      }),
    ),
  }),
  list_agent_sessions_v1_audio_agents__agent_id__sessions_getParams: t.Object({
    agent_id: t.String({ format: 'uuid', title: 'Agent Id' }),
  }),
  list_agent_sessions_v1_audio_agents__agent_id__sessions_getQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Maximum number of sessions to return',
        default: 10,
      }),
    ),
    page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Page Token',
        description: 'Cursor returned as next_page_token by the previous page',
      }),
    ),
  }),
  get_workflow_execution_v1_workflows_executions__execution_id__getParams: t.Object({
    execution_id: t.String({ title: 'Execution Id' }),
  }),
  get_workflow_execution_v1_workflows_executions__execution_id__getQuery: t.Object({
    include_search_keys: t.Optional(
      t.Boolean({
        title: 'Include Search Keys',
        description: "Include the execution's search keys (metadata) in the response.",
        default: false,
      }),
    ),
  }),
  get_workflow_execution_history_v1_workflows_executions__execution_id__history_getParams: t.Object(
    { execution_id: t.String({ title: 'Execution Id' }) },
  ),
  get_workflow_execution_history_v1_workflows_executions__execution_id__history_getQuery: t.Object({
    decode_payloads: t.Optional(t.Boolean({ title: 'Decode Payloads', default: false })),
  }),
  get_workflow_execution_history_v1_workflows_executions__execution_id__history_getResponse200:
    t.Unknown(),
  signal_workflow_execution_v1_workflows_executions__execution_id__signals_postParams: t.Object({
    execution_id: t.String({ title: 'Execution Id' }),
  }),
  query_workflow_execution_v1_workflows_executions__execution_id__queries_postParams: t.Object({
    execution_id: t.String({ title: 'Execution Id' }),
  }),
  terminate_workflow_execution_v1_workflows_executions__execution_id__terminate_postParams:
    t.Object({ execution_id: t.String({ title: 'Execution Id' }) }),
  cancel_workflow_execution_v1_workflows_executions__execution_id__cancel_postParams: t.Object({
    execution_id: t.String({ title: 'Execution Id' }),
  }),
  reset_workflow_v1_workflows_executions__execution_id__reset_postParams: t.Object({
    execution_id: t.String({ title: 'Execution Id' }),
  }),
  update_workflow_execution_v1_workflows_executions__execution_id__updates_postParams: t.Object({
    execution_id: t.String({ title: 'Execution Id' }),
  }),
  get_workflow_execution_trace_infoParams: t.Object({
    execution_id: t.String({ title: 'Execution Id' }),
  }),
  get_workflow_execution_trace_otelParams: t.Object({
    execution_id: t.String({ title: 'Execution Id' }),
  }),
  get_workflow_execution_trace_summaryParams: t.Object({
    execution_id: t.String({ title: 'Execution Id' }),
  }),
  get_workflow_execution_trace_eventsParams: t.Object({
    execution_id: t.String({ title: 'Execution Id' }),
  }),
  get_workflow_execution_trace_eventsQuery: t.Object({
    merge_same_id_events: t.Optional(t.Boolean({ title: 'Merge Same Id Events', default: false })),
    include_internal_events: t.Optional(
      t.Boolean({ title: 'Include Internal Events', default: false }),
    ),
  }),
  stream_v1_workflows_executions__execution_id__stream_getParams: t.Object({
    execution_id: t.String({ title: 'Execution Id' }),
  }),
  stream_v1_workflows_executions__execution_id__stream_getQuery: t.Object({
    event_source: t.Optional(
      t.Union(
        [
          t.UnionEnum(['DATABASE', 'LIVE', 'HYBRID'], { title: 'EventSource', default: undefined }),
          t.Null(),
        ],
        { title: 'Event Source' },
      ),
    ),
    last_event_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Last Event Id' })),
  }),
  get_workflow_execution_logsParams: t.Object({
    execution_id: t.String({ title: 'Execution Id' }),
  }),
  get_workflow_execution_logsQuery: t.Object({
    run_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Run Id',
        description: 'Filter logs by workflow run ID',
      }),
    ),
    activity_id: t.Optional(
      t.Union([t.String({ pattern: '^\\d+$' }), t.Null()], {
        title: 'Activity Id',
        description: 'Filter logs by activity ID',
      }),
    ),
    after: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'After',
        description: 'Only return logs at or after this timestamp',
      }),
    ),
    before: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Before',
        description: 'Only return logs before this timestamp',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Order',
        description:
          "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
        default: 'asc',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description:
          "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
      }),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Limit',
        description: 'Maximum number of logs to return',
        default: 50,
      }),
    ),
  }),
  stream_workflow_execution_logsParams: t.Object({
    execution_id: t.String({ title: 'Execution Id' }),
  }),
  stream_workflow_execution_logsQuery: t.Object({
    run_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Run Id',
        description: 'Filter logs by workflow run ID',
      }),
    ),
    activity_id: t.Optional(
      t.Union([t.String({ pattern: '^\\d+$' }), t.Null()], {
        title: 'Activity Id',
        description: 'Filter logs by activity ID',
      }),
    ),
    after: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'After',
        description:
          'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
      }),
    ),
    last_event_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Last Event Id',
        description: "Resume from this cursor (a prior response's SSE id)",
      }),
    ),
  }),
  stream_workflow_execution_logsHeaders: t.Object({
    'last-event-id': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Last-Event-Id',
        description:
          "Resume from this cursor (a prior response's SSE id). Takes precedence over the query parameter.",
      }),
    ),
  }),
  get_workflow_metrics_v1_workflows__workflow_name__metrics_getParams: t.Object({
    workflow_identifier: t.String({ title: 'Workflow Name' }),
  }),
  get_workflow_metrics_v1_workflows__workflow_name__metrics_getQuery: t.Object({
    start_time: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Start Time',
        description: 'Filter workflows started after this time (ISO 8601)',
      }),
    ),
    end_time: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'End Time',
        description: 'Filter workflows started before this time (ISO 8601)',
      }),
    ),
  }),
  list_runs_v1_workflows_runs_getQuery: t.Object({
    workflow_identifier: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Workflow Identifier',
        description: 'Filter by workflow name or id',
      }),
    ),
    root_execution_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Root Execution Id',
        description:
          'Filter by root execution id; returns the whole execution tree (the root and all its descendant sub-workflows).',
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'Search by workflow name, display name, or ID',
      }),
    ),
    status: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'RUNNING',
              'COMPLETED',
              'FAILED',
              'CANCELED',
              'TERMINATED',
              'CONTINUED_AS_NEW',
              'TIMED_OUT',
              'RETRYING_AFTER_ERROR',
            ],
            { title: 'WorkflowExecutionStatus', default: undefined },
          ),
          t.Array(
            t.UnionEnum(
              [
                'RUNNING',
                'COMPLETED',
                'FAILED',
                'CANCELED',
                'TERMINATED',
                'CONTINUED_AS_NEW',
                'TIMED_OUT',
                'RETRYING_AFTER_ERROR',
              ],
              { title: 'WorkflowExecutionStatus', default: undefined },
            ),
          ),
          t.Null(),
        ],
        { title: 'Status', description: 'Filter by workflow status' },
      ),
    ),
    deployment_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Deployment Name',
        description: 'Filter by deployment name',
      }),
    ),
    sort_by: t.Optional(
      t.Union([t.UnionEnum(['start_time', 'end_time'], { default: undefined }), t.Null()], {
        title: 'Sort By',
        description: 'Field to sort by',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Order',
        description: 'Sort direction',
        default: 'desc',
      }),
    ),
    start_time_after: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Start Time After',
        description: 'Include runs with start_time >= value',
      }),
    ),
    start_time_before: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Start Time Before',
        description: 'Include runs with start_time &lt;= value',
      }),
    ),
    end_time_after: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'End Time After',
        description:
          'Include runs with end_time >= value. Running executions (no end_time) are excluded; use the status filter to include them.',
      }),
    ),
    end_time_before: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'End Time Before',
        description:
          'Include runs with end_time &lt;= value. Running executions (no end_time) are excluded; use the status filter to include them.',
      }),
    ),
    user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'User Id',
        description: "Filter by user id. Use 'current' to filter by the authenticated user",
      }),
    ),
    workflow_tags: t.Optional(
      t.Union([t.Array(t.String(), { maxItems: 20 }), t.Null()], {
        title: 'Workflow Tags',
        description: 'Filter to runs of workflows tagged with all listed tags (AND).',
      }),
    ),
    exclude_workflow_tags: t.Optional(
      t.Union([t.Array(t.String(), { maxItems: 20 }), t.Null()], {
        title: 'Exclude Workflow Tags',
        description: 'Exclude runs of workflows tagged with any of the listed tags.',
      }),
    ),
    include_internal: t.Optional(
      t.Boolean({
        title: 'Include Internal',
        description: 'Include runs of internal/technical workflows (e.g. parallel-execution)',
        default: false,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        title: 'Page Size',
        description: 'Number of items per page',
        default: 50,
      }),
    ),
    next_page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Next Page Token',
        description: 'Token for the next page of results',
      }),
    ),
    search_key: t.Optional(
      t.Union(
        [
          t.Array(t.String({ pattern: '^(?:[^:]+==:.+|[^:]+==|[^:]+:.+|[^:]+)$' }), {
            maxItems: 3,
          }),
          t.Null(),
        ],
        {
          title: 'Search Key',
          description:
            "Filter executions by search key as repeated entries (max 3, AND'd together). 'key:value' matches a similar value, 'key==:value' matches the exact value, a bare 'key' matches executions that have the key set at all, and 'key==' matches executions whose value for the key is null.",
        },
      ),
    ),
  }),
  get_run_v1_workflows_runs__run_id__getParams: t.Object({
    run_id: t.String({ format: 'uuid', title: 'Run Id' }),
  }),
  get_run_history_v1_workflows_runs__run_id__history_getParams: t.Object({
    run_id: t.String({ format: 'uuid', title: 'Run Id' }),
  }),
  get_run_history_v1_workflows_runs__run_id__history_getQuery: t.Object({
    decode_payloads: t.Optional(t.Boolean({ title: 'Decode Payloads', default: false })),
  }),
  get_run_history_v1_workflows_runs__run_id__history_getResponse200: t.Unknown(),
  get_schedules_v1_workflows_schedules_getQuery: t.Object({
    workflow_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Workflow Name',
        description: 'Filter by exact workflow name',
      }),
    ),
    user_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'User Id',
        description: "Filter by user ID. Pass 'current' to resolve to the authenticated user's ID.",
      }),
    ),
    status: t.Optional(
      t.Union([t.UnionEnum(['active', 'paused'], { default: undefined }), t.Null()], {
        title: 'Status',
        description: "Filter by schedule status: 'active' or 'paused'",
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'Fuzzy search query for workflow name, display name, description, or ID',
      }),
    ),
    page_size: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 1000 }), t.Null()], {
        title: 'Page Size',
        description:
          'Number of items per page. Omitting this parameter fetches all results at once (deprecated — pass page_size to use pagination).',
      }),
    ),
    next_page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Next Page Token',
        description: 'Token for the next page of results',
      }),
    ),
  }),
  get_schedule_v1_workflows_schedules__schedule_id__getParams: t.Object({
    schedule_id: t.String({ title: 'Schedule Id' }),
  }),
  unschedule_workflow_v1_workflows_schedules__schedule_id__deleteParams: t.Object({
    schedule_id: t.String({ title: 'Schedule Id' }),
  }),
  update_schedule_v1_workflows_schedules__schedule_id__patchParams: t.Object({
    schedule_id: t.String({ title: 'Schedule Id' }),
  }),
  pause_schedule_v1_workflows_schedules__schedule_id__pause_postParams: t.Object({
    schedule_id: t.String({ title: 'Schedule Id' }),
  }),
  pause_schedule_v1_workflows_schedules__schedule_id__pause_postBody: t.Union(
    [WorkflowSchedulePauseRequestSchema, t.Null()],
    { title: 'Schedule State Request' },
  ),
  resume_schedule_v1_workflows_schedules__schedule_id__resume_postParams: t.Object({
    schedule_id: t.String({ title: 'Schedule Id' }),
  }),
  resume_schedule_v1_workflows_schedules__schedule_id__resume_postBody: t.Union(
    [WorkflowSchedulePauseRequestSchema, t.Null()],
    { title: 'Schedule State Request' },
  ),
  trigger_schedule_v1_workflows_schedules__schedule_id__trigger_postParams: t.Object({
    schedule_id: t.String({ title: 'Schedule Id' }),
  }),
  trigger_schedule_v1_workflows_schedules__schedule_id__trigger_postBody: t.Union(
    [WorkflowScheduleTriggerRequestSchema, t.Null()],
    { title: 'Trigger Request' },
  ),
  get_stream_events_v1_workflows_events_stream_getQuery: t.Object({
    scope: t.Optional(t.UnionEnum(['activity', 'workflow', '*'], { title: 'Scope', default: '*' })),
    activity_name: t.Optional(t.String({ title: 'Activity Name', default: '*' })),
    activity_id: t.Optional(t.String({ title: 'Activity Id', default: '*' })),
    workflow_name: t.Optional(t.String({ title: 'Workflow Name', default: '*' })),
    workflow_exec_id: t.Optional(t.String({ title: 'Workflow Exec Id', default: '*' })),
    root_workflow_exec_id: t.Optional(t.String({ title: 'Root Workflow Exec Id', default: '*' })),
    parent_workflow_exec_id: t.Optional(
      t.String({ title: 'Parent Workflow Exec Id', default: '*' }),
    ),
    stream: t.Optional(t.String({ title: 'Stream', default: '*' })),
    start_seq: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Start Seq', default: 0 })),
    metadata_filters: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Metadata Filters' })),
    workflow_event_types: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'WORKFLOW_EXECUTION_STARTED',
                'WORKFLOW_EXECUTION_COMPLETED',
                'WORKFLOW_EXECUTION_FAILED',
                'WORKFLOW_EXECUTION_CANCELED',
                'WORKFLOW_EXECUTION_CONTINUED_AS_NEW',
                'WORKFLOW_TASK_TIMED_OUT',
                'WORKFLOW_TASK_FAILED',
                'CUSTOM_TASK_STARTED',
                'CUSTOM_TASK_IN_PROGRESS',
                'CUSTOM_TASK_COMPLETED',
                'CUSTOM_TASK_FAILED',
                'CUSTOM_TASK_TIMED_OUT',
                'CUSTOM_TASK_CANCELED',
                'ACTIVITY_TASK_STARTED',
                'ACTIVITY_TASK_COMPLETED',
                'ACTIVITY_TASK_RETRYING',
                'ACTIVITY_TASK_FAILED',
              ],
              { title: 'WorkflowEventType', default: undefined },
            ),
          ),
          t.Null(),
        ],
        { title: 'Workflow Event Types' },
      ),
    ),
  }),
  get_stream_events_v1_workflows_events_stream_getHeaders: t.Object({
    'last-event-id': t.Optional(t.Union([t.String(), t.Null()], { title: 'Last-Event-Id' })),
  }),
  get_workflow_events_v1_workflows_events_list_getQuery: t.Object({
    root_workflow_exec_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Root Workflow Exec Id',
        description: 'Execution ID of the root workflow that initiated this execution chain.',
      }),
    ),
    workflow_exec_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Workflow Exec Id',
        description: 'Execution ID of the workflow that emitted this event.',
      }),
    ),
    workflow_run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Workflow Run Id',
        description: 'Run ID of the workflow that emitted this event.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        title: 'Limit',
        description: 'Maximum number of events to return.',
        default: 100,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Cursor', description: 'Cursor for pagination.' }),
    ),
  }),
  unharden_deployment_v1_workflows_deployments__deployment_id__unharden_postParams: t.Object({
    deployment_id: t.String({ format: 'uuid', title: 'Deployment Id' }),
  }),
  unharden_deployment_v1_workflows_deployments__deployment_id__unharden_postQuery: t.Object({
    workspace_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Workspace Id',
        description: "Workspace ID to scope the request to. Defaults to the caller's context.",
      }),
    ),
  }),
  list_deployments_v1_workflows_deployments_getQuery: t.Object({
    active_only: t.Optional(t.Boolean({ title: 'Active Only', default: true })),
    is_hardened: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Is Hardened',
        description: 'Filter deployments by hardened status',
      }),
    ),
    workflow_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Workflow Name' })),
    created_by: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Created By',
        description: "Filter deployments by creator's user id",
      }),
    ),
    owner: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Owner',
        description: "Filter deployments by owner's user id",
      }),
    ),
    location_types: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['local', 'k8s', 'managed'], { title: 'LocationType', default: undefined }),
          ),
          t.Null(),
        ],
        {
          title: 'Location Types',
          description:
            'Filter deployments with at least one worker on any of these location types (OR)',
        },
      ),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'Filter deployments by name or ID prefix',
      }),
    ),
    order_by: t.Optional(
      t.Union([t.UnionEnum(['updated_at', 'created_at'], { default: undefined }), t.Null()], {
        title: 'Order By',
        description:
          'Field to sort by. When omitted, active and managed deployments are grouped first, then sorted by created_at. When set, results are sorted purely by the specified field with no grouping.',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Order',
        description:
          'Sort direction. Applied to order_by when set, or within each activity group when omitted.',
        default: 'desc',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        title: 'Limit',
        description: 'Maximum number of deployments to return',
        default: 100,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'Cursor from a previous response for pagination',
      }),
    ),
    workspace_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Workspace Id',
        description: "Workspace ID to scope the request to. Defaults to the caller's context.",
      }),
    ),
    repository_url: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Repository Url',
        description: 'Filter managed deployments by source repository URL (exact match)',
      }),
    ),
    dockerfile_path: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dockerfile Path',
        description: 'Filter managed deployments by Dockerfile path (exact match)',
      }),
    ),
  }),
  get_deployment_v1_workflows_deployments__name__getParams: t.Object({
    deployment_id: t.String({ title: 'Name' }),
  }),
  get_deployment_v1_workflows_deployments__name__getQuery: t.Object({
    workflow_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Workflow Name',
        description: 'Scope serving status to this workflow',
      }),
    ),
  }),
  delete_deployment_v1_workflows_deployments__name__deleteParams: t.Object({
    deployment_id: t.String({ title: 'Name' }),
  }),
  update_deployment_v1_workflows_deployments__name__patchParams: t.Object({
    deployment_id: t.String({ title: 'Name' }),
  }),
  stop_deployment_v1_workflows_deployments__name__stop_postParams: t.Object({
    deployment_id: t.String({ title: 'Name' }),
  }),
  start_deployment_v1_workflows_deployments__name__start_postParams: t.Object({
    deployment_id: t.String({ title: 'Name' }),
  }),
  restart_deployment_v1_workflows_deployments__name__restart_postParams: t.Object({
    deployment_id: t.String({ title: 'Name' }),
  }),
  list_deployment_workers_v1_workflows_deployments__name__workers_getParams: t.Object({
    deployment_id: t.String({ title: 'Name' }),
  }),
  list_deployment_workers_v1_workflows_deployments__name__workers_getQuery: t.Object({
    worker_status: t.Optional(
      t.Union([t.UnionEnum(['active', 'inactive'], { default: undefined }), t.Null()], {
        title: 'Worker Status',
        description:
          'Filter by worker activity. active=only active, inactive=only inactive, None=no filter',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Limit',
        description: 'Maximum number of workers to return',
        default: 50,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description:
          "Cursor from a previous response's `next_cursor`. Resend `worker_status` unchanged alongside it.",
      }),
    ),
  }),
  get_deployment_archive_v1_workflows_deployments__name__archive_getParams: t.Object({
    deployment_id: t.String({ title: 'Name' }),
  }),
  get_deployment_logsParams: t.Object({ deployment_id: t.String({ title: 'Name' }) }),
  get_deployment_logsQuery: t.Object({
    log_type: t.Optional(
      t.UnionEnum(['build', 'runtime'], {
        title: 'DeploymentLogType',
        description:
          "Which stream to read. 'runtime' is the workers' own logs; 'build' reads the image build output and requires a managed deployment.",
        default: 'runtime',
      }),
    ),
    worker_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Worker Name',
        description: 'Filter logs by worker name',
      }),
    ),
    workflow_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Workflow Name',
        description: 'Filter logs by workflow name',
      }),
    ),
    after: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'After',
        description: 'Only return logs at or after this timestamp',
      }),
    ),
    before: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Before',
        description: 'Only return logs before this timestamp',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Order',
        description:
          "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
        default: 'asc',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description:
          "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
      }),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Limit',
        description: 'Maximum number of logs to return',
        default: 50,
      }),
    ),
  }),
  stream_deployment_logsParams: t.Object({ deployment_id: t.String({ title: 'Name' }) }),
  stream_deployment_logsQuery: t.Object({
    worker_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Worker Name',
        description: 'Filter logs by worker name',
      }),
    ),
    workflow_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Workflow Name',
        description: 'Filter logs by workflow name',
      }),
    ),
    after: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'After',
        description:
          'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
      }),
    ),
    last_event_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Last Event Id',
        description: "Resume from this cursor (a prior response's SSE id)",
      }),
    ),
  }),
  stream_deployment_logsHeaders: t.Object({
    'last-event-id': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Last-Event-Id',
        description:
          "Resume from this cursor (a prior response's SSE id). Takes precedence over the query parameter.",
      }),
    ),
  }),
  get_workflows_v1_workflows_getQuery: t.Object({
    status: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'RUNNING',
              'COMPLETED',
              'FAILED',
              'CANCELED',
              'TERMINATED',
              'CONTINUED_AS_NEW',
              'TIMED_OUT',
              'RETRYING_AFTER_ERROR',
            ],
            { title: 'WorkflowExecutionStatus', default: undefined },
          ),
          t.Array(
            t.UnionEnum(
              [
                'RUNNING',
                'COMPLETED',
                'FAILED',
                'CANCELED',
                'TERMINATED',
                'CONTINUED_AS_NEW',
                'TIMED_OUT',
                'RETRYING_AFTER_ERROR',
              ],
              { title: 'WorkflowExecutionStatus', default: undefined },
            ),
          ),
          t.Null(),
        ],
        { title: 'Status', description: 'Filter by workflow status' },
      ),
    ),
    include_shared: t.Optional(
      t.Boolean({
        title: 'Include Shared',
        description: 'Whether to include shared workflows',
        default: true,
      }),
    ),
    available_in_chat_assistant: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Available In Chat Assistant',
        description: 'Whether to only return workflows available in chat assistant',
      }),
    ),
    deployment_name: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Deployment Name',
        description: 'Filter by deployment name(s)',
      }),
    ),
    deployment_status: t.Optional(
      t.Union([t.UnionEnum(['active', 'inactive'], { default: undefined }), t.Null()], {
        title: 'Deployment Status',
        description:
          'Filter by deployment activity. active=only active, inactive=only inactive, None=no filter',
      }),
    ),
    archived: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Archived',
        description:
          'Filter by archived state. False=exclude archived, True=only archived, None=include all',
      }),
    ),
    tags: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Tags',
        description: 'Filter to workflows tagged with all listed tags (AND).',
      }),
    ),
    exclude_tags: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Exclude Tags',
        description: 'Exclude workflows tagged with any of the listed tags.',
      }),
    ),
    sort_by: t.Optional(
      t.Union([t.Literal('display_name'), t.Null()], {
        title: 'Sort By',
        description: 'Field to sort by',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Order',
        description: 'Sort direction',
        default: 'asc',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'The cursor for pagination',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        title: 'Limit',
        description: 'The maximum number of workflows to return',
        default: 50,
      }),
    ),
    active_only: t.Optional(
      t.Boolean({
        title: 'Active Only',
        description: 'Deprecated: use deployment_status instead',
        default: false,
        deprecated: true,
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description: 'Fuzzy search query for workflow name, display name, description, or ID',
      }),
    ),
  }),
  get_workflow_registrations_v1_workflows_registrations_getQuery: t.Object({
    workflow_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Workflow Id',
        description: 'The workflow ID to filter by',
      }),
    ),
    task_queue: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Task Queue',
        description: 'The task queue to filter by',
      }),
    ),
    active_only: t.Optional(
      t.Boolean({
        title: 'Active Only',
        description: 'Whether to only return active workflows versions',
        default: false,
      }),
    ),
    include_shared: t.Optional(
      t.Boolean({
        title: 'Include Shared',
        description: 'Whether to include shared workflow versions',
        default: true,
      }),
    ),
    workflow_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Workflow Name',
        description: 'Exact workflow name to filter by',
      }),
    ),
    workflow_search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Workflow Search',
        description: 'The workflow name to filter by',
      }),
    ),
    archived: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Archived',
        description:
          'Filter by archived state. False=exclude archived, True=only archived, None=include all',
      }),
    ),
    with_workflow: t.Optional(
      t.Boolean({
        title: 'With Workflow',
        description: 'Whether to include the workflow definition',
        default: false,
      }),
    ),
    available_in_chat_assistant: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Available In Chat Assistant',
        description: 'Whether to only return workflows available in chat assistant',
      }),
    ),
    exclude_tags: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Exclude Tags',
        description: 'Exclude registrations of workflows tagged with any of the listed tags.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        title: 'Limit',
        description: 'The maximum number of workflows versions to return',
        default: 50,
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description: 'The cursor for pagination',
      }),
    ),
  }),
  execute_workflow_v1_workflows__workflow_identifier__execute_postParams: t.Object({
    workflow_identifier: t.String({ title: 'Workflow Identifier' }),
  }),
  execute_workflow_v1_workflows__workflow_identifier__execute_postResponse200: t.Union(
    [WorkflowExecutionResponseSchema, WorkflowExecutionSyncResponseSchema],
    { title: 'Response Execute Workflow V1 Workflows  Workflow Identifier  Execute Post' },
  ),
  execute_workflow_registration_v1_workflows_registrations__workflow_registration_id__execute_postParams:
    t.Object({
      workflow_registration_id: t.String({ format: 'uuid', title: 'Workflow Registration Id' }),
    }),
  execute_workflow_registration_v1_workflows_registrations__workflow_registration_id__execute_postResponse200:
    t.Union([WorkflowExecutionResponseSchema, WorkflowExecutionSyncResponseSchema], {
      title:
        'Response Execute Workflow Registration V1 Workflows Registrations  Workflow Registration Id  Execute Post',
    }),
  get_workflow_v1_workflows__workflow_identifier__getParams: t.Object({
    workflow_identifier: t.String({ title: 'Workflow Identifier' }),
  }),
  update_workflow_v1_workflows__workflow_identifier__putParams: t.Object({
    workflow_identifier: t.String({ title: 'Workflow Identifier' }),
  }),
  get_workflow_registration_v1_workflows_registrations__workflow_registration_id__getParams:
    t.Object({
      workflow_registration_id: t.String({ format: 'uuid', title: 'Workflow Registration Id' }),
    }),
  get_workflow_registration_v1_workflows_registrations__workflow_registration_id__getQuery:
    t.Object({
      with_workflow: t.Optional(
        t.Boolean({
          title: 'With Workflow',
          description: 'Whether to include the workflow definition',
          default: false,
        }),
      ),
      include_shared: t.Optional(
        t.Boolean({
          title: 'Include Shared',
          description: 'Whether to include shared workflow versions',
          default: true,
        }),
      ),
    }),
  add_workflow_tags_v1_workflows__workflow_identifier__tags_postParams: t.Object({
    workflow_identifier: t.String({ title: 'Workflow Identifier' }),
  }),
  archive_workflow_v1_workflows__workflow_identifier__archive_putParams: t.Object({
    workflow_identifier: t.String({ title: 'Workflow Identifier' }),
  }),
  unarchive_workflow_v1_workflows__workflow_identifier__unarchive_putParams: t.Object({
    workflow_identifier: t.String({ title: 'Workflow Identifier' }),
  }),
  get_configs_v1_rag_ingestion_pipeline_configurations_getResponse200: t.Array(
    IngestionPipelineConfigurationSchema,
    { title: 'Response Get Configs V1 Rag Ingestion Pipeline Configurations Get' },
  ),
  update_run_info_v1_rag_ingestion_pipeline_configurations__id__run_info_putParams: t.Object({
    id: t.String({ format: 'uuid', title: 'Id' }),
  }),
  list_indexes_v1_context_search_indexes_getQuery: t.Object({
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Maximum number of indexes to return',
        default: 20,
      }),
    ),
    page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Page Token',
        description: 'Cursor returned as next_page_token by the previous page',
      }),
    ),
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name',
        description: 'Case-insensitive substring to match against index names',
      }),
    ),
    status: t.Optional(
      t.Union(
        [
          t.UnionEnum(['provisioning', 'ready', 'failed', 'deleting'], {
            title: 'ManagedIndexStatus',
            description:
              'Lifecycle of an index. Derived, not stored -- see ``managed_index_from_row``.',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Status', description: 'Status to match' },
      ),
    ),
    creator_id: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Creator Id', description: 'Creator ID to match' }),
    ),
  }),
  get_index_v1_context_search_indexes__index_name__getParams: t.Object({
    index_name: t.String({ title: 'Index Name' }),
  }),
  update_index_v1_context_search_indexes__index_name__putParams: t.Object({
    index_name: t.String({ title: 'Index Name' }),
  }),
  delete_index_v1_context_search_indexes__index_name__deleteParams: t.Object({
    index_name: t.String({ title: 'Index Name' }),
  }),
  ingest_documents_v1_context_search_indexes__index_name__documents_postParams: t.Object({
    index_name: t.String({ title: 'Index Name' }),
  }),
  delete_documents_v1_context_search_indexes__index_name__documents_deleteParams: t.Object({
    index_name: t.String({ title: 'Index Name' }),
  }),
  search_index_v1_context_search_indexes__index_name__search_postParams: t.Object({
    index_name: t.String({ title: 'Index Name' }),
  }),
  search_index_v1_context_search_indexes__index_name__search_postResponse400: t.Array(
    t.Union([
      MissingFieldResponseSchema,
      MissingEmbeddingResponseSchema,
      IncorrectFieldTypeResponseSchema,
      EmbeddingMismatchResponseSchema,
      MaxCandidatesTooSmallResponseSchema,
      TopKTooLargeResponseSchema,
    ]),
    { title: 'Response 400 Search Index V1 Context Search Indexes  Index Name  Search Post' },
  ),
  navigate_index_v1_context_search_indexes__index_name__navigate_postParams: t.Object({
    index_name: t.String({ title: 'Index Name' }),
  }),
  read_index_v1_context_search_indexes__index_name__read_postParams: t.Object({
    index_name: t.String({ title: 'Index Name' }),
  }),
  grep_index_v1_context_search_indexes__index_name__grep_postParams: t.Object({
    index_name: t.String({ title: 'Index Name' }),
  }),
  get_chunk_index_v1_context_search_indexes__index_name__chunks__chunk_id__getParams: t.Object({
    index_name: t.String({ title: 'Index Name' }),
    chunk_id: t.String({ title: 'Chunk Id' }),
  }),
  get_managed_index_summary_v1_context_search_indexes__index_name__summary_field__language__getParams:
    t.Object({
      language: t.UnionEnum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl'], {
        title: 'Language',
        default: undefined,
      }),
      index_name: t.String({ title: 'Index Name' }),
    }),
  set_managed_index_summary_v1_context_search_indexes__index_name__summary_field__language__putParams:
    t.Object({
      language: t.UnionEnum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl'], {
        title: 'Language',
        default: undefined,
      }),
      index_name: t.String({ title: 'Index Name' }),
    }),
  set_managed_index_summary_v1_context_search_indexes__index_name__summary_field__language__putResponse200:
    t.Unknown(),
  generate_managed_index_summary_post_v1_context_search_indexes__index_name__summary_field__language__postParams:
    t.Object({
      language: t.UnionEnum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl'], {
        title: 'Language',
        default: undefined,
      }),
      index_name: t.String({ title: 'Index Name' }),
    }),
  generate_managed_index_summary_post_v1_context_search_indexes__index_name__summary_field__language__postQuery:
    t.Object({
      force: t.Optional(
        t.Boolean({
          title: 'Force',
          description: 'Regenerate the summary even if one already exists for this language',
          default: false,
        }),
      ),
    }),
  list_triggers_v1_triggers_getQuery: t.Object({
    handler: t.Optional(
      t.Union(
        [
          t.UnionEnum(['workflows', 'agents', 'spaces'], {
            title: 'TriggerHandler',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Handler', description: 'Filter by handler type' },
      ),
    ),
    primitive_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Primitive Id',
        description: 'Filter by primitive ID (workflow, agent, or app)',
      }),
    ),
    event_source_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Event Source Id',
        description: 'Filter by event source ID (webhook id)',
      }),
    ),
  }),
  list_triggers_v1_triggers_getResponse200: t.Array(TriggerSchema, {
    title: 'Response List Triggers V1 Triggers Get',
  }),
  get_trigger_v1_triggers__trigger_id__getParams: t.Object({
    trigger_id: t.String({ format: 'uuid', title: 'Trigger Id' }),
  }),
  delete_trigger_v1_triggers__trigger_id__deleteParams: t.Object({
    trigger_id: t.String({ format: 'uuid', title: 'Trigger Id' }),
  }),
  list_trigger_events_v1_triggers__trigger_id__events_getParams: t.Object({
    trigger_id: t.String({ format: 'uuid', title: 'Trigger Id' }),
  }),
  list_trigger_events_v1_triggers__trigger_id__events_getQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        title: 'Limit',
        description: 'Maximum number of events to return',
        default: 10,
      }),
    ),
  }),
  list_webhooks_v1_webhooks_getResponse200: t.Array(WebhookSchema, {
    title: 'Response List Webhooks V1 Webhooks Get',
  }),
  get_webhook_v1_webhooks__webhook_id__getParams: t.Object({
    webhook_id: t.String({ format: 'uuid', title: 'Webhook Id' }),
  }),
  delete_webhook_v1_webhooks__webhook_id__deleteParams: t.Object({
    webhook_id: t.String({ format: 'uuid', title: 'Webhook Id' }),
  }),
  get_webhook_signing_secret_v1_webhooks__webhook_id__signing_secret_getParams: t.Object({
    webhook_id: t.String({ format: 'uuid', title: 'Webhook Id' }),
  }),
  users_api_list_organizationsQuery: t.Object({
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        examples: [0],
        title: 'Offset',
        description: 'Number of organizations to skip before returning results.',
        default: 0,
      }),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        examples: [100],
        title: 'Limit',
        description: 'Maximum number of organizations to return.',
        default: 100,
      }),
    ),
  }),
  users_api_list_workspacesQuery: t.Object({
    organization_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
        title: 'Organization Id',
        description: 'Return only workspaces belonging to this organization.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        examples: [0],
        title: 'Offset',
        description: 'Number of workspaces to skip before returning results.',
        default: 0,
      }),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        examples: [100],
        title: 'Limit',
        description: 'Maximum number of workspaces to return.',
        default: 100,
      }),
    ),
  }),
  admin_list_spending_limitsQuery: t.Object({
    scope: t.Optional(
      t.Union(
        [
          t.UnionEnum(['org', 'workspace', 'user_group', 'user', 'api_key'], {
            title: 'LimitScope',
            default: undefined,
          }),
          t.Null(),
        ],
        {
          title: 'Scope',
          description:
            'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
        },
      ),
    ),
    subject_id: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Subject Id', description: 'Needs a scope.' }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        title: 'Page',
        description: 'The page to return.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'The most results on a page.',
        default: 25,
      }),
    ),
  }),
  admin_get_applied_spending_limitsQuery: t.Object({
    user_id: t.String({ minLength: 1, title: 'User Id', description: 'The user.' }),
  }),
  admin_get_spending_limitParams: t.Object({ limit_id: t.String({ title: 'Limit Id' }) }),
  admin_delete_spending_limitParams: t.Object({ limit_id: t.String({ title: 'Limit Id' }) }),
  admin_update_spending_limitParams: t.Object({ limit_id: t.String({ title: 'Limit Id' }) }),
  admin_get_spending_limit_api_keysParams: t.Object({ limit_id: t.String({ title: 'Limit Id' }) }),
  admin_get_spending_limit_api_keysQuery: t.Object({
    api_key_id: t.Optional(
      t.Union([t.Array(t.String(), { maxItems: 100 }), t.Null()], {
        title: 'Api Key Id',
        description: 'Only these API keys.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        title: 'Page',
        description: 'The page to return.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'The most results on a page.',
        default: 25,
      }),
    ),
  }),
  admin_get_spending_limit_usersParams: t.Object({ limit_id: t.String({ title: 'Limit Id' }) }),
  admin_get_spending_limit_usersQuery: t.Object({
    user_id: t.Optional(
      t.Union([t.Array(t.String(), { maxItems: 100 }), t.Null()], {
        title: 'User Id',
        description: 'Only these users.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        title: 'Page',
        description: 'The page to return.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'The most results on a page.',
        default: 25,
      }),
    ),
  }),
  users_api_admin_users_get_usersQuery: t.Object({
    page: t.Optional(
      t.Integer({
        maximum: 1000000,
        exclusiveMinimum: 0,
        examples: [1],
        title: 'Page',
        description: 'Page number to return.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        exclusiveMinimum: 0,
        examples: [25],
        title: 'Page Size',
        description: 'Maximum number of results per page.',
        default: 25,
      }),
    ),
    email: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['alice.martin@example.com'],
        title: 'Email',
        description: 'Email address to filter users and invitations.',
      }),
    ),
    include_inactive: t.Optional(
      t.Boolean({
        examples: [true],
        title: 'Include Inactive',
        description: 'Also return deactivated and blocked members.',
        default: false,
      }),
    ),
  }),
  users_api_admin_users_create_usersBody: t.Array(OrganizationMemberCreateSchema, {
    title: 'Body',
  }),
  users_api_admin_users_get_inviteResponse200: t.Array(OrganizationUserInviteOUTSchema, {
    title: 'Response',
  }),
  users_api_admin_users_delete_inviteParams: t.Object({
    invite_uuid: t.String({
      format: 'uuid',
      title: 'Invite Uuid',
      description: 'Organization invitation ID.',
    }),
  }),
  users_api_admin_users_get_userParams: t.Object({
    user_id: t.String({ format: 'uuid', title: 'User Id', description: 'User ID.' }),
  }),
  users_api_admin_users_delete_userParams: t.Object({
    user_id: t.String({ format: 'uuid', title: 'User Id', description: 'User ID.' }),
  }),
  users_api_admin_users_update_userParams: t.Object({
    user_id: t.String({ format: 'uuid', title: 'User Id', description: 'User ID.' }),
  }),
  users_api_admin_users_deactivate_userParams: t.Object({
    user_id: t.String({ format: 'uuid', title: 'User Id', description: 'User ID.' }),
  }),
  users_api_admin_users_reactivate_userParams: t.Object({
    user_id: t.String({ format: 'uuid', title: 'User Id', description: 'User ID.' }),
  }),
  users_api_admin_users_get_user_workspacesParams: t.Object({
    user_id: t.String({ format: 'uuid', title: 'User Id', description: 'User ID.' }),
  }),
  users_api_admin_users_get_user_workspacesQuery: t.Object({
    page: t.Optional(
      t.Integer({
        maximum: 1000000,
        exclusiveMinimum: 0,
        examples: [1],
        title: 'Page',
        description: 'Page number to return.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        exclusiveMinimum: 0,
        examples: [25],
        title: 'Page Size',
        description: 'Maximum number of results per page.',
        default: 25,
      }),
    ),
  }),
  users_api_admin_workspaces_get_workspacesQuery: t.Object({
    page: t.Optional(
      t.Integer({
        maximum: 1000000,
        exclusiveMinimum: 0,
        examples: [1],
        title: 'Page',
        description: 'Page number to return.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        exclusiveMinimum: 0,
        examples: [25],
        title: 'Page Size',
        description: 'Maximum number of results per page.',
        default: 25,
      }),
    ),
    is_archived: t.Optional(
      t.Boolean({
        title: 'Is Archived',
        description: 'Whether to include archived Workspaces.',
        default: false,
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['Product'],
        title: 'Search',
        description: 'Search term to filter Workspaces by name.',
      }),
    ),
  }),
  users_api_admin_workspaces_delete_workspacesParams: t.Object({
    workspace_uuid: t.String({
      format: 'uuid',
      title: 'Workspace Uuid',
      description: 'Workspace ID.',
    }),
  }),
  users_api_admin_workspaces_update_workspacesParams: t.Object({
    workspace_uuid: t.String({
      format: 'uuid',
      title: 'Workspace Uuid',
      description: 'Workspace ID.',
    }),
  }),
  users_api_admin_workspaces_list_workspace_usersParams: t.Object({
    workspace_uuid: t.String({
      format: 'uuid',
      title: 'Workspace Uuid',
      description: 'Workspace ID.',
    }),
  }),
  users_api_admin_workspaces_list_workspace_usersQuery: t.Object({
    page: t.Optional(
      t.Integer({
        maximum: 1000000,
        exclusiveMinimum: 0,
        examples: [1],
        title: 'Page',
        description: 'Page number to return.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        exclusiveMinimum: 0,
        examples: [25],
        title: 'Page Size',
        description: 'Maximum number of results per page.',
        default: 25,
      }),
    ),
    include_inactive: t.Optional(
      t.Boolean({
        examples: [false],
        title: 'Include Inactive',
        description: 'Whether to include deactivated and blocked members.',
        default: false,
      }),
    ),
  }),
  users_api_admin_workspaces_add_or_update_users_workspacesParams: t.Object({
    workspace_uuid: t.String({
      format: 'uuid',
      title: 'Workspace Uuid',
      description: 'Workspace ID.',
    }),
  }),
  users_api_admin_workspaces_add_users_workspacesParams: t.Object({
    workspace_uuid: t.String({
      format: 'uuid',
      title: 'Workspace Uuid',
      description: 'Workspace ID.',
    }),
  }),
  users_api_admin_workspaces_remove_users_workspacesParams: t.Object({
    workspace_uuid: t.String({
      format: 'uuid',
      title: 'Workspace Uuid',
      description: 'Workspace ID.',
    }),
  }),
  users_api_admin_usage_get_usageQuery: t.Object({
    month: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Month',
        description: 'Month to return usage for.',
      }),
    ),
    year: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Year', description: 'Year to return usage for.' }),
    ),
    workspace_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        title: 'Workspace Id',
        description: 'Workspace ID to filter results.',
      }),
    ),
    api_zone: t.Optional(
      t.Union(
        [t.UnionEnum(['global', 'us', 'eu'], { title: 'ApiZone', default: undefined }), t.Null()],
        { description: 'Regional inference zone to filter results.' },
      ),
    ),
  }),
  users_api_admin_audit_logs_get_audit_logsQuery: t.Object({
    actor_type: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(['HUMAN', 'API_KEY', 'ADMIN_API_KEY', 'SERVICE_ACCOUNT', 'OTHER'], {
              title: 'ActorType',
              default: undefined,
            }),
          ),
          t.Null(),
        ],
        { title: 'Actor Type', description: 'Actor types to include in the audit log results.' },
      ),
    ),
    event_type: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'user.create',
                'user.delete',
                'user.log_in',
                'user.info.update',
                'user.password.update',
                'user.phone_number.verify',
                'user.deactivate',
                'user.reactivate',
                'user.organization.leave',
                'user.organization.role.update',
                'user.organization.delete',
                'user.organization.join',
                'organization.create',
                'organization.delete',
                'organization.update',
                'organization.members.export',
                'organization.invite.send',
                'organization.invite.resend',
                'organization.invite.accepted',
                'organization.invite.revoked',
                'organization.join_by_email_domain',
                'organization.domain_verification.disable',
                'organization.domain_verification.enable',
                'organization.email_domain_authentication.enable',
                'organization.email_domain_authentication.disable',
                'organization.saml_authentication.enable',
                'organization.saml_authentication.disable',
                'organization.saml_authentication.sso_user_provisioning.update',
                'organization.scim_sync.trigger',
                'organization.scim.secret.rotate',
                'organization.seat_auto_assign.enable',
                'organization.seat_auto_assign.disable',
                'organization.kind.update',
                'organization.sso_seat_auto_assign.enable',
                'organization.sso_seat_auto_assign.disable',
                'workspace.create',
                'workspace.update',
                'workspace.delete',
                'workspace.members.export',
                'workspace.member.add',
                'workspace.member.remove',
                'workspace.member.role.update',
                'user_group.create',
                'user_group.update',
                'user_group.delete',
                'user_group.member.add',
                'user_group.member.remove',
                'user_group.workspace.provision',
                'user_group.workspace.deprovision',
                'user_group.workspace.update',
                'enterprise_account.user.added',
                'enterprise_account.user.removed',
                'billing.information.updated',
                'billing.payment_method.added',
                'billing.payment_method.removed',
                'billing.payment_method.default_changed',
                'billing.invoice.retried',
                'billing.subscription.subscribe',
                'billing.subscription.unsubscribe',
                'billing.subscription.cancel_unsubscribe',
                'billing.subscription.add_seats',
                'billing.subscription.remove_seats',
                'billing.subscription.termination_date.updated',
                'billing.credits.added',
                'billing.gift_code.used',
                'billing.credit_coupon.used',
                'billing.subscription_coupon.used',
                'billing.monthly_limit.updated',
                'billing.workspace_monthly_limit.updated',
                'billing.shared_budget_override.updated',
                'billing.spending_limit.created',
                'billing.spending_limit.updated',
                'billing.spending_limit.deleted',
                'billing.auto_recharge.updated',
                'billing.seat.grant',
                'billing.seat.revoke',
                'billing.priority_service_tier.updated',
                'billing.priority_service_tier.removed',
                'le_chat.conversation.created',
                'le_chat.temporary_conversation.created',
                'le_chat.temporary_conversation.converted',
                'le_chat.conversation.deleted',
                'le_chat.conversation_batch.deleted',
                'le_chat.conversation.public_sharing.enabled',
                'le_chat.conversation.public_sharing.disabled',
                'le_chat.flash_answers.enabled',
                'le_chat.flash_answers.disabled',
                'le_chat.localisation_sharing.enabled',
                'le_chat.localisation_sharing.disabled',
                'le_chat.memories.enabled',
                'le_chat.memories.disabled',
                'le_chat.data.training_enabled',
                'le_chat.data.training_disabled',
                'le_chat.actions.external_link',
                'admin_api_key.created',
                'admin_api_key.delete',
                'api_key.create',
                'api_key.rotate',
                'api_key.delete',
                'api_key.expiration.update',
                'api_key_policy.update',
                'secret_store.entry.create',
                'secret_store.entry.update',
                'secret_store.entry.delete',
                'service_account.create',
                'service_account.update',
                'service_account.delete',
                'service_account.client_secret.create',
                'service_account.client_secret.delete',
                'service_account.roles.set',
                'workload_identity.credential_registration.create',
                'workload_identity.credential.create',
                'trusted_issuer.create',
                'trusted_issuer.update',
                'trusted_issuer.delete',
                'agent.create',
                'agent.delete',
                'agent.update',
                'skill.create',
                'skill.delete',
                'skill.enable',
                'skill.disable',
                'skill.update',
                'skill.share',
                'skill.unshare',
                'skill.load',
                'skill.force_load',
                'skill.version.create',
                'plugin.create',
                'plugin.update',
                'plugin.delete',
                'prompt.create',
                'prompt.delete',
                'prompt.update',
                'prompt.version.create',
                'knowledge_base.create',
                'knowledge_base.delete',
                'knowledge_base.update',
                'knowledge_base.load',
                'knowledge_base.version.create',
                'custom_voice.create',
                'custom_voice.update',
                'custom_voice.delete',
                'capability_registry.create',
                'capability_registry.default_workspace_access.enable',
                'capability_registry.default_workspace_access.disable',
                'capability_registry.workspace_access.enable',
                'capability_registry.workspace_access.disable',
                'capability_registry.workspace_access.remove',
                'capability.version.create',
                'capability.version.disable',
                'capability.version.enable',
                'capability.disable',
                'capability.enable',
                'feature_permission.override.created',
                'feature_permission.override.deleted',
                'resource.share',
                'resource.unshare',
                'la_plateforme.training.enabled',
                'la_plateforme.training.disabled',
                'cloud_runtime.app.created',
                'cloud_runtime.app.updated',
                'cloud_runtime.app.deleted',
                'cloud_runtime.app.paused',
                'cloud_runtime.app.resumed',
                'cloud_runtime.deployment.created',
                'cloud_runtime.deployment.succeeded',
                'cloud_runtime.deployment.canceled',
                'cloud_runtime.deployment.stopped',
                'cloud_runtime.deployment.failed',
                'cloud_runtime.deployment.autoscaled',
                'cloud_runtime.domain.created',
                'cloud_runtime.domain.updated',
                'cloud_runtime.domain.deleted',
                'cloud_runtime.secret.created',
                'cloud_runtime.secret.updated',
                'cloud_runtime.secret.deleted',
                'cloud_runtime.service.created',
                'cloud_runtime.service.paused',
                'cloud_runtime.service.resumed',
                'cloud_runtime.service.deleted',
                'cloud_runtime.service.manually_scaled',
                'cloud_runtime.service.manual_scaling_deleted',
                'cloud_runtime.persistent_volume.created',
                'cloud_runtime.persistent_volume.deleted',
                'cloud_runtime.persistent_volume.attached',
                'cloud_runtime.persistent_volume.detached',
                'fine_tuning_job.create',
                'fine_tuning_job.cancel',
                'batch_job.create',
                'batch_job.cancel',
                'batch_job.delete',
                'data_capture.extract_job.create',
                'data_capture.extract_job.cancel',
                'dataset.create',
                'dataset.delete',
                'library.create',
                'library.delete',
                'library.update',
                'library.share',
                'library.unshare',
                'library.document.create',
                'library.document.delete',
                'library.document.bulk_delete',
                'library.document.update',
                'library.document.reprocess',
                'integration.connected',
                'integration.disconnected',
                'indexing.workflow.completed',
                'indexing.deleted',
                'connection.admin.setup_index',
                'connection.admin.deleted',
                'integration.activated_for_org',
                'integration.deactivated_for_org',
                'integration.activated_for_workspace',
                'integration.deactivated_for_workspace',
                'integration.activated_for_user',
                'integration.deactivated_for_user',
                'integration.created',
                'integration.updated',
                'integration.deleted',
                'integration.tool_called',
                'integration.tool_activated',
                'integration.tool_deactivated',
                'integration.credentials.created_or_updated',
                'integration.credentials.deleted',
                'integration.credentials.revoked',
                'integration.credentials.revocation_failed',
                'integration.preferences.created_or_updated',
                'integration.preferences.deleted',
                'integration.authentication_method.created_or_updated',
                'integration.connection.created',
                'integration.shared',
                'integration.unshared',
                'connectors_gateway.tool_called',
                'connectors_debugger.tool_called',
                'crawler.config.create',
                'crawler.config.update',
                'crawler.config.delete',
                'crawler.run.create',
                'crawler.run.cancel',
                'web_search.filter_config.update',
                'web_search.filter_domain.add',
                'web_search.filter_domain.remove',
                'web_filters.config.update',
                'web_filters.domain.add',
                'web_filters.domain.remove',
                'secrets_manager.secret.created',
                'secrets_manager.secret.updated',
                'secrets_manager.secret.revealed',
                'secrets_manager.secret.metadata_updated',
                'secrets_manager.secret.deleted',
                'secrets_manager.secret.destroyed',
                'secrets_manager.secret.version.deleted',
                'secrets_manager.secret.version.restored',
                'rate_limit.rule.create',
                'rate_limit.rule.update',
                'rate_limit.rule.delete',
                'workflow.execution.started',
                'workflow.execution.canceled',
                'workflow.execution.terminated',
                'workflow.execution.completed',
                'workflow.execution.failed',
                'workflow.execution.signal',
                'workflow.execution.query',
                'workflow.execution.update',
                'workflow.worker.registered',
                'workflow.schedule.created',
                'workflow.schedule.updated',
                'workflow.schedule.paused',
                'workflow.schedule.resumed',
                'workflow.schedule.deleted',
                'workflow.schedule.triggered',
                'workflow.archived',
                'workflow.unarchived',
                'workflow.deployment.authorized_credential.granted',
                'workflow.deployment.authorized_credential.revoked',
                'workflow.managed_deployment.created',
                'workflow.managed_deployment.updated',
                'workflow.managed_deployment.stopped',
                'workflow.managed_deployment.started',
                'workflow.managed_deployment.restarted',
                'workflow.managed_deployment.deleted',
                'workflow.managed_deployment.credential.provisioned',
                'workflow.managed_deployment.credential.revoked',
                'workflow.managed_deployment.status.changed',
                'observability.destination.created',
                'observability.destination.updated',
                'observability.destination.deleted',
              ],
              { title: 'AuditLogEventType', default: undefined },
            ),
          ),
          t.Null(),
        ],
        { title: 'Event Type', description: 'Event types to include in the audit log results.' },
      ),
    ),
    target_type: t.Optional(
      t.Union(
        [
          t.Array(
            t.UnionEnum(
              [
                'USER',
                'USER_GROUP',
                'ORGANIZATION',
                'ENTERPRISE_ACCOUNT',
                'WORKSPACE',
                'API_KEY',
                'ADMIN_API_KEY',
                'API_KEY_POLICY',
                'SERVICE_ACCOUNT',
                'AGENT',
                'SKILL',
                'PLUGIN',
                'PROMPT',
                'KNOWLEDGE_BASE',
                'CUSTOM_VOICE',
                'CAPABILITY_REGISTRY',
                'CAPABILITY',
                'DATASET',
                'FINE_TUNING_JOB',
                'BATCH_JOB',
                'DATA_CAPTURE_EXTRACT_JOB',
                'LE_CHAT_CONVERSATION',
                'LE_CHAT_MEMORIES',
                'LE_CHAT_FLASH_ANSWERS',
                'LE_CHAT_LOCALISATION',
                'LE_CHAT_DATA',
                'INVOICE',
                'WALLET',
                'MONTHLY_LIMIT',
                'WORKSPACE_MONTHLY_LIMIT',
                'SPENDING_LIMIT',
                'SHARED_BUDGET',
                'AUTO_RECHARGE',
                'PAYMENT_METHOD',
                'SUBSCRIPTION',
                'BILLING_INFO',
                'LIBRARY',
                'LIBRARY_DOCUMENT',
                'INTEGRATION',
                'CONNECTORS_GATEWAY',
                'CONNECTORS_DEBUGGER',
                'FEATURE_PERMISSION',
                'SECRET_STORE_ENTRY',
                'CRAWLER_CONFIG',
                'WEB_SEARCH_FILTER',
                'WEB_FILTERS',
                'SHARED_RESOURCE',
                'RATE_LIMIT_RULE',
                'APP',
                'DEPLOYMENT',
                'DOMAIN',
                'PERSISTENT_VOLUME',
                'SECRET',
                'SERVICE',
                'TRUSTED_ISSUER',
                'WORKFLOW',
                'SCHEDULE',
                'OBSERVABILITY_DESTINATION',
              ],
              { title: 'TargetType', default: undefined },
            ),
          ),
          t.Null(),
        ],
        {
          title: 'Target Type',
          description: 'Target resource types to include in the audit log results.',
        },
      ),
    ),
    actor_user_uuid: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Actor User Uuid',
        description: 'Filter logs by the UUID of the user who performed the action.',
      }),
    ),
    sort: t.Optional(
      t.UnionEnum(['ascending', 'descending'], { title: 'AuditLogsSorting', default: undefined }),
    ),
    after: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'After',
        description: 'Return audit log entries after this time.',
      }),
    ),
    before: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Before',
        description: 'Return audit log entries before this time.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Limit',
        description: 'Maximum number of results to return.',
        default: 20,
      }),
    ),
  }),
  users_api_admin_audit_logs_get_audit_logsResponse200: t.Array(AuditLogOutSchema, {
    title: 'Response',
  }),
  users_api_admin_user_groups_get_user_groupsQuery: t.Object({
    page: t.Optional(
      t.Integer({
        maximum: 1000000,
        exclusiveMinimum: 0,
        examples: [1],
        title: 'Page',
        description: 'Page number to return.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        exclusiveMinimum: 0,
        examples: [25],
        title: 'Page Size',
        description: 'Maximum number of results per page.',
        default: 25,
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['Engineering'],
        title: 'Search',
        description: 'Search term used to filter user groups by name.',
      }),
    ),
    workspace_uuid: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], {
        examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
        title: 'Workspace Uuid',
        description:
          'Filter groups to those assigned to this Workspace. Assignments to archived Workspaces never match.',
      }),
    ),
    role: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ],
            { default: undefined },
          ),
          t.Null(),
        ],
        {
          examples: ['workspace_admin'],
          title: 'Role',
          description:
            'Filter groups to those holding this role on a Workspace. When combined with workspace_uuid, the role must be held on that Workspace. Assignments to archived Workspaces never match.',
        },
      ),
    ),
  }),
  users_api_admin_user_groups_get_user_groupParams: t.Object({
    group_uuid: t.String({ format: 'uuid', title: 'Group Uuid', description: 'User group ID.' }),
  }),
  users_api_admin_user_groups_delete_user_groupParams: t.Object({
    group_uuid: t.String({ format: 'uuid', title: 'Group Uuid', description: 'User group ID.' }),
  }),
  users_api_admin_user_groups_update_user_groupParams: t.Object({
    group_uuid: t.String({ format: 'uuid', title: 'Group Uuid' }),
  }),
  users_api_admin_user_groups_get_user_group_membersParams: t.Object({
    group_uuid: t.String({ format: 'uuid', title: 'Group Uuid', description: 'User group ID.' }),
  }),
  users_api_admin_user_groups_get_user_group_membersQuery: t.Object({
    page: t.Optional(
      t.Integer({
        maximum: 1000000,
        exclusiveMinimum: 0,
        examples: [1],
        title: 'Page',
        description: 'Page number to return.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        exclusiveMinimum: 0,
        examples: [25],
        title: 'Page Size',
        description: 'Maximum number of results per page.',
        default: 25,
      }),
    ),
  }),
  users_api_admin_user_groups_assign_users_to_groupParams: t.Object({
    group_uuid: t.String({ format: 'uuid', title: 'Group Uuid' }),
  }),
  users_api_admin_user_groups_remove_users_from_groupParams: t.Object({
    group_uuid: t.String({ format: 'uuid', title: 'Group Uuid' }),
  }),
  users_admin_user_groups_get_group_workspace_assignmentsParams: t.Object({
    group_uuid: t.String({ format: 'uuid', title: 'Group Uuid', description: 'User group ID.' }),
  }),
  users_admin_user_groups_get_group_workspace_assignmentsQuery: t.Object({
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Page',
        description: 'Page number to return.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        exclusiveMinimum: 0,
        title: 'Page Size',
        description: 'Maximum number of results per page.',
        default: 25,
      }),
    ),
  }),
  users_api_admin_user_groups_assign_group_to_workspaceParams: t.Object({
    group_uuid: t.String({ format: 'uuid', title: 'Group Uuid', description: 'User group ID.' }),
  }),
  users_admin_user_groups_remove_group_from_workspaceParams: t.Object({
    group_uuid: t.String({ format: 'uuid', title: 'Group Uuid', description: 'User group ID.' }),
    workspace_uuid: t.String({
      format: 'uuid',
      title: 'Workspace Uuid',
      description: 'Workspace ID.',
    }),
  }),
  users_admin_user_groups_update_group_workspace_assignmentParams: t.Object({
    group_uuid: t.String({ format: 'uuid', title: 'Group Uuid', description: 'User group ID.' }),
    workspace_uuid: t.String({
      format: 'uuid',
      title: 'Workspace Uuid',
      description: 'Workspace ID.',
    }),
  }),
  users_admin_user_groups_update_user_group_organization_roleParams: t.Object({
    group_uuid: t.String({ format: 'uuid', title: 'Group Uuid', description: 'User group ID.' }),
  }),
  users_api_admin_api_keys_get_api_keysQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Limit',
        description: 'Maximum number of results to return.',
        default: 100,
      }),
    ),
    offset: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Offset',
        description: 'Number of results to skip before returning results.',
        default: 0,
      }),
    ),
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name',
        description:
          'Filter API keys by name substring or the last 4 characters of the key. Matching is case-insensitive and accent-insensitive.',
      }),
    ),
  }),
  users_api_admin_api_keys_delete_api_keyParams: t.Object({
    key_id: t.String({ format: 'uuid', title: 'Key Id', description: 'API key ID.' }),
  }),
  users_api_admin_scim_sync_get_scim_sync_runParams: t.Object({
    run_id: t.String({
      format: 'uuid',
      examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
      title: 'Run Id',
      description: 'Identifier of the SCIM synchronization run.',
    }),
  }),
  get_by_user_stats_v1_admin_analytics_vibe_work_usage_by_user_statsQuery: t.Object({
    start_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1764547200],
      title: 'Start Time',
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
    }),
    end_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1767225600],
      title: 'End Time',
      description: 'End of the queried window, as a Unix timestamp in seconds.',
    }),
  }),
  get_by_agent_stats_v1_admin_analytics_vibe_work_usage_by_agent_statsQuery: t.Object({
    start_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1764547200],
      title: 'Start Time',
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
    }),
    end_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1767225600],
      title: 'End Time',
      description: 'End of the queried window, as a Unix timestamp in seconds.',
    }),
  }),
  get_by_time_stats_v1_admin_analytics_vibe_work_usage_by_time_statsQuery: t.Object({
    start_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1764547200],
      title: 'Start Time',
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
    }),
    end_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1767225600],
      title: 'End Time',
      description: 'End of the queried window, as a Unix timestamp in seconds.',
    }),
    granularity: t.Optional(
      t.Union([t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }), t.Null()], {
        examples: ['day'],
        title: 'Granularity',
        description: 'Time interval used to group usage results.',
      }),
    ),
  }),
  get_workspace_stats_v1_admin_analytics_vibe_code_usage_by_workspaceQuery: t.Object({
    start_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1764547200],
      title: 'Start Time',
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
    }),
    end_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1767225600],
      title: 'End Time',
      description: 'End of the queried window, as a Unix timestamp in seconds.',
    }),
    workspace_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['e2f0a7c4-1b6d-4a9e-8c3f-5d7b9a1c2e3f'],
        title: 'Workspace Id',
        description: 'Workspace ID to filter results.',
      }),
    ),
  }),
  get_organization_stats_v1_admin_analytics_vibe_code_usage_by_organizationQuery: t.Object({
    start_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1764547200],
      title: 'Start Time',
      description: 'Start of the queried window, as a Unix timestamp in seconds.',
    }),
    end_time: t.Integer({
      maximum: 9007199254740991,
      examples: [1767225600],
      title: 'End Time',
      description: 'End of the queried window, as a Unix timestamp in seconds.',
    }),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
