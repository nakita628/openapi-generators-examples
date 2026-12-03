import { t } from 'elysia'

export const DatasetLabelSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    name: t.String({ title: 'Name' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    color: t.String({ title: 'Color' }),
  },
  { title: 'DatasetLabel' },
)

export const AddDatasetLabelToDatasetResponseBodySchema = t.Object(
  { data: DatasetLabelSchema },
  { title: 'AddDatasetLabelToDatasetResponseBody' },
)

export const CustomProviderModelSelectionSchema = t.Object(
  {
    providerType: t.Literal('custom', { title: 'Providertype' }),
    providerId: t.String({ title: 'Providerid' }),
    modelName: t.String({ title: 'Modelname' }),
  },
  {
    title: 'CustomProviderModelSelection',
    description: 'Chat against a stored custom provider record.',
  },
)

export const ModelProviderSchema = t.UnionEnum(
  [
    'OPENAI',
    'AZURE_OPENAI',
    'ANTHROPIC',
    'GOOGLE',
    'DEEPSEEK',
    'XAI',
    'OLLAMA',
    'AWS',
    'CEREBRAS',
    'FIREWORKS',
    'GROQ',
    'MOONSHOT',
    'MINIMAX',
    'PERPLEXITY',
    'TOGETHER',
    'ZAI',
    'META',
  ],
  { title: 'ModelProvider', default: undefined },
)

export const BuiltInProviderModelSelectionSchema = t.Object(
  {
    providerType: t.Literal('builtin', { title: 'Providertype' }),
    provider: ModelProviderSchema,
    modelName: t.String({ title: 'Modelname' }),
  },
  {
    title: 'BuiltInProviderModelSelection',
    description:
      'Chat against a Phoenix built-in provider.\n\nCredentials and connection details (base URL, Azure endpoint, AWS\nregion) are resolved from the secret store first and the process\nenvironment second.',
  },
)

export const AgentModelSelectionSchema = t.Union([
  CustomProviderModelSelectionSchema,
  BuiltInProviderModelSelectionSchema,
])

export const AgentSessionConflictErrorSchema = t.Object(
  {
    code: t.UnionEnum(
      [
        'agent_session_busy',
        'agent_session_model_stale',
        'agent_session_messages_stale',
        'agent_session_tool_outputs_conflict',
        'agent_session_tool_approvals_conflict',
        'agent_session_already_compact',
        'agent_session_compaction_conflict',
      ],
      {
        title: 'Code',
        description: 'Machine-readable reason the request conflicted.',
        default: undefined,
      },
    ),
    message: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Message',
        description: 'Optional human-readable elaboration on the conflict.',
      }),
    ),
  },
  {
    title: 'AgentSessionConflictError',
    description:
      "Body of every HTTP 409 returned by the agent session routes.\n\n- ``agent_session_busy``: another turn holds the session's turn lock.\n- ``agent_session_model_stale``: the request asserted a model the session\n  is no longer set to; refetch the session before retrying.\n- ``agent_session_messages_stale``: the send's ``lastMessageId`` no longer\n  matches the persisted transcript — another client appended; refetch the\n  transcript and retry.\n- ``agent_session_tool_outputs_conflict``: the submitted ``toolOutputs`` do\n  not match the transcript's trailing assistant message (no trailing\n  assistant message to continue, an unknown ``toolCallId``, or a tool-name\n  mismatch). Unlike ``agent_session_messages_stale`` this is not a\n  concurrent-writer race but an inconsistent request; fix the client\n  rather than retrying.\n- ``agent_session_tool_approvals_conflict``: the submitted ``toolApprovals``\n  do not match the transcript's trailing assistant message (no trailing\n  assistant message to answer, an unknown ``toolCallId``, a call that is\n  not awaiting approval, or a reversal of an already-persisted answer).\n  Like the tool-output conflict this is an inconsistent request rather than\n  a concurrent-writer race; fix the client rather than retrying.\n- ``agent_session_already_compact``: there are no complete turns to\n  compact — either nothing new has finished since the transcript's latest\n  checkpoint, or a concurrent request's checkpoint already covers them.\n  Not retryable; the conversation is as compact as it can get.\n- ``agent_session_compaction_conflict``: the conversation changed while it\n  was being compacted; retry.",
  },
)

export const AgentSessionDataSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    title: t.String({ title: 'Title' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    is_ephemeral: t.Boolean({ title: 'Is Ephemeral' }),
    model: AgentModelSelectionSchema,
    is_active: t.Boolean({
      title: 'Is Active',
      description:
        'Whether a response is currently streaming on this session, i.e. its lock has a live (non-stale) heartbeat.',
    }),
    last_message_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Last Message Id',
        description:
          'The message ID of the most recently persisted transcript message, or null for an empty transcript.',
      }),
    ),
  },
  { title: 'AgentSessionData' },
)

export const AgentSessionSummarySchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    title: t.String({ title: 'Title' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    is_ephemeral: t.Boolean({ title: 'Is Ephemeral' }),
  },
  { title: 'AgentSessionSummary' },
)

export const AnnotationResultSchema = t.Object(
  {
    label: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Label',
        description: 'The label assigned by the annotation',
      }),
    ),
    score: t.Optional(
      t.Union([t.Number(), t.Null()], {
        title: 'Score',
        description: 'The score assigned by the annotation',
      }),
    ),
    explanation: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Explanation',
        description: 'Explanation of the annotation result',
      }),
    ),
  },
  { title: 'AnnotationResult' },
)

export const SessionAnnotationDataSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'The name of the annotation' }),
    annotator_kind: t.UnionEnum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'], {
      title: 'Annotator Kind',
      description: 'The kind of annotator used for the annotation',
      default: undefined,
    }),
    result: t.Optional(
      t.Union([AnnotationResultSchema, t.Null()], { description: 'The result of the annotation' }),
    ),
    metadata: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Metadata',
        description: 'Metadata for the annotation',
      }),
    ),
    identifier: t.Optional(
      t.String({
        title: 'Identifier',
        description:
          'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
        default: '',
      }),
    ),
    session_id: t.String({ title: 'Session Id', description: 'Session ID' }),
  },
  { title: 'SessionAnnotationData' },
)

export const AnnotateSessionsRequestBodySchema = t.Object(
  { data: t.Array(SessionAnnotationDataSchema, { title: 'Data' }) },
  { title: 'AnnotateSessionsRequestBody' },
)

export const InsertedSessionAnnotationSchema = t.Object(
  { id: t.String({ title: 'Id', description: 'The ID of the inserted session annotation' }) },
  { title: 'InsertedSessionAnnotation' },
)

export const AnnotateSessionsResponseBodySchema = t.Object(
  { data: t.Array(InsertedSessionAnnotationSchema, { title: 'Data' }) },
  { title: 'AnnotateSessionsResponseBody' },
)

export const SpanDocumentAnnotationDataSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'The name of the annotation' }),
    annotator_kind: t.UnionEnum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'], {
      title: 'Annotator Kind',
      description: 'The kind of annotator used for the annotation',
      default: undefined,
    }),
    result: t.Optional(
      t.Union([AnnotationResultSchema, t.Null()], { description: 'The result of the annotation' }),
    ),
    metadata: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Metadata',
        description: 'Metadata for the annotation',
      }),
    ),
    identifier: t.Optional(
      t.String({
        title: 'Identifier',
        description:
          'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
        default: '',
      }),
    ),
    span_id: t.String({
      title: 'Span Id',
      description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)',
    }),
    document_position: t.Integer({
      maximum: 9007199254740991,
      title: 'Document Position',
      description: 'A 0 based index of the document. E.x. the first document during retrieval is 0',
    }),
  },
  { title: 'SpanDocumentAnnotationData' },
)

export const AnnotateSpanDocumentsRequestBodySchema = t.Object(
  { data: t.Array(SpanDocumentAnnotationDataSchema, { title: 'Data' }) },
  { title: 'AnnotateSpanDocumentsRequestBody' },
)

export const InsertedSpanDocumentAnnotationSchema = t.Object(
  { id: t.String({ title: 'Id', description: 'The ID of the inserted span document annotation' }) },
  { title: 'InsertedSpanDocumentAnnotation' },
)

export const AnnotateSpanDocumentsResponseBodySchema = t.Object(
  { data: t.Array(InsertedSpanDocumentAnnotationSchema, { title: 'Data' }) },
  { title: 'AnnotateSpanDocumentsResponseBody' },
)

export const SpanAnnotationDataSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'The name of the annotation' }),
    annotator_kind: t.UnionEnum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'], {
      title: 'Annotator Kind',
      description: 'The kind of annotator used for the annotation',
      default: undefined,
    }),
    result: t.Optional(
      t.Union([AnnotationResultSchema, t.Null()], { description: 'The result of the annotation' }),
    ),
    metadata: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Metadata',
        description: 'Metadata for the annotation',
      }),
    ),
    identifier: t.Optional(
      t.String({
        title: 'Identifier',
        description:
          'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
        default: '',
      }),
    ),
    span_id: t.String({
      title: 'Span Id',
      description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)',
    }),
  },
  { title: 'SpanAnnotationData' },
)

export const AnnotateSpansRequestBodySchema = t.Object(
  { data: t.Array(SpanAnnotationDataSchema, { title: 'Data' }) },
  { title: 'AnnotateSpansRequestBody' },
)

export const InsertedSpanAnnotationSchema = t.Object(
  { id: t.String({ title: 'Id', description: 'The ID of the inserted span annotation' }) },
  { title: 'InsertedSpanAnnotation' },
)

export const AnnotateSpansResponseBodySchema = t.Object(
  { data: t.Array(InsertedSpanAnnotationSchema, { title: 'Data' }) },
  { title: 'AnnotateSpansResponseBody' },
)

export const TraceAnnotationDataSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'The name of the annotation' }),
    annotator_kind: t.UnionEnum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'], {
      title: 'Annotator Kind',
      description: 'The kind of annotator used for the annotation',
      default: undefined,
    }),
    result: t.Optional(
      t.Union([AnnotationResultSchema, t.Null()], { description: 'The result of the annotation' }),
    ),
    metadata: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Metadata',
        description: 'Metadata for the annotation',
      }),
    ),
    identifier: t.Optional(
      t.String({
        title: 'Identifier',
        description:
          'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
        default: '',
      }),
    ),
    trace_id: t.String({
      title: 'Trace Id',
      description: 'OpenTelemetry Trace ID (hex format w/o 0x prefix)',
    }),
  },
  { title: 'TraceAnnotationData' },
)

export const AnnotateTracesRequestBodySchema = t.Object(
  {
    data: t.Array(TraceAnnotationDataSchema, {
      title: 'Data',
      description: 'The trace annotations to be upserted',
    }),
  },
  { title: 'AnnotateTracesRequestBody' },
)

export const InsertedTraceAnnotationSchema = t.Object(
  { id: t.String({ title: 'Id', description: 'The ID of the inserted trace annotation' }) },
  { title: 'InsertedTraceAnnotation' },
)

export const AnnotateTracesResponseBodySchema = t.Object(
  { data: t.Array(InsertedTraceAnnotationSchema, { title: 'Data' }) },
  { title: 'AnnotateTracesResponseBody' },
)

export const AnonymousUserSchema = t.Object(
  { auth_method: t.Literal('ANONYMOUS', { title: 'Auth Method' }) },
  { title: 'AnonymousUser' },
)

export const ApiKeySchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    name: t.String({ title: 'Name' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    created_at: t.Date({ title: 'Created At' }),
    expires_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Expires At' })),
  },
  { title: 'ApiKey' },
)

export const ApiKeyDataSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'A human-readable name for the API key.' }),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'An optional description of what the API key is for.',
      }),
    ),
    expires_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Expires At',
        description: 'When the API key expires. The key never expires when omitted.',
      }),
    ),
  },
  { title: 'ApiKeyData' },
)

export const ApiKeyUserSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    username: t.String({ title: 'Username' }),
    email: t.Union([t.String(), t.Null()], { title: 'Email' }),
  },
  { title: 'ApiKeyUser' },
)

export const AppContextSchema = t.Object(
  {
    type: t.Literal('app', { title: 'Type' }),
    currentDateTime: t.String({ title: 'Currentdatetime' }),
    timeZone: t.String({ title: 'Timezone' }),
  },
  {
    additionalProperties: false,
    title: 'AppContext',
    description: 'Per-turn browser clock context for resolving relative time requests.',
  },
)

export const OptimizationDirectionSchema = t.UnionEnum(['MINIMIZE', 'MAXIMIZE', 'NONE'], {
  title: 'OptimizationDirection',
  default: undefined,
})

export const CategoricalAnnotationValueSchema = t.Object(
  {
    label: t.String({ title: 'Label' }),
    score: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Score' })),
  },
  { title: 'CategoricalAnnotationValue' },
)

export const CategoricalAnnotationConfigSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    type: t.Literal('CATEGORICAL', { title: 'Type' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    optimization_direction: OptimizationDirectionSchema,
    values: t.Array(CategoricalAnnotationValueSchema, { title: 'Values' }),
    id: t.String({ title: 'Id' }),
  },
  { title: 'CategoricalAnnotationConfig' },
)

export const ContinuousAnnotationConfigSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    type: t.Literal('CONTINUOUS', { title: 'Type' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    optimization_direction: OptimizationDirectionSchema,
    lower_bound: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Lower Bound' })),
    upper_bound: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Upper Bound' })),
    id: t.String({ title: 'Id' }),
  },
  { title: 'ContinuousAnnotationConfig' },
)

export const FreeformAnnotationConfigSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    type: t.Literal('FREEFORM', { title: 'Type' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    optimization_direction: t.Optional(t.Union([OptimizationDirectionSchema, t.Null()])),
    threshold: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Threshold' })),
    lower_bound: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Lower Bound' })),
    upper_bound: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Upper Bound' })),
    id: t.String({ title: 'Id' }),
  },
  { title: 'FreeformAnnotationConfig' },
)

export const AssignAnnotationConfigToProjectResponseBodySchema = t.Object(
  {
    data: t.Union(
      [
        CategoricalAnnotationConfigSchema,
        ContinuousAnnotationConfigSchema,
        FreeformAnnotationConfigSchema,
      ],
      { title: 'Data' },
    ),
  },
  { title: 'AssignAnnotationConfigToProjectResponseBody' },
)

export const AssistantMessageMetadataUsageTokensSchema = t.Object(
  {
    prompt: t.Integer({ maximum: 9007199254740991, title: 'Prompt' }),
    completion: t.Integer({ maximum: 9007199254740991, title: 'Completion' }),
    total: t.Integer({ maximum: 9007199254740991, title: 'Total' }),
  },
  { additionalProperties: false, title: 'AssistantMessageMetadataUsageTokens' },
)

export const AssistantMessageMetadataUsageCacheTokenDetailsSchema = t.Object(
  {
    cacheRead: t.Integer({ maximum: 9007199254740991, title: 'Cacheread' }),
    cacheWrite: t.Integer({ maximum: 9007199254740991, title: 'Cachewrite' }),
  },
  {
    additionalProperties: false,
    title: 'AssistantMessageMetadataUsageCacheTokenDetails',
    description:
      "Prompt-cache token counts, mounted as the usage payload's\n``prompt_details`` because cached tokens are a breakdown of the prompt.",
  },
)

export const AssistantMessageMetadataUsageSchema = t.Object(
  {
    tokens: AssistantMessageMetadataUsageTokensSchema,
    promptDetails: t.Optional(
      t.Union([AssistantMessageMetadataUsageCacheTokenDetailsSchema, t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'AssistantMessageMetadataUsage' },
)

export const BuiltInModelProviderSchema = t.Object(
  {
    provider: ModelProviderSchema,
    name: t.String({
      title: 'Name',
      description: "The human-readable name of the provider family (e.g. 'OpenAI').",
    }),
  },
  { title: 'BuiltInModelProvider' },
)

export const CategoricalAnnotationConfigDataSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    type: t.Literal('CATEGORICAL', { title: 'Type' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    optimization_direction: OptimizationDirectionSchema,
    values: t.Array(CategoricalAnnotationValueSchema, { title: 'Values' }),
  },
  { title: 'CategoricalAnnotationConfigData' },
)

export const ChatCompletionMessageSchema = t.Object(
  {
    role: t.Optional(t.Literal('assistant', { title: 'Role', default: 'assistant' })),
    content: t.String({ title: 'Content' }),
  },
  { title: 'ChatCompletionMessage' },
)

export const ChatCompletionChoiceSchema = t.Object(
  {
    index: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Index', default: 0 })),
    message: ChatCompletionMessageSchema,
    finish_reason: t.String({ title: 'Finish Reason' }),
  },
  { title: 'ChatCompletionChoice' },
)

export const ChatCompletionUsagePromptTokensDetailsSchema = t.Object(
  { cached_tokens: t.Integer({ maximum: 9007199254740991, title: 'Cached Tokens' }) },
  { title: 'ChatCompletionUsagePromptTokensDetails' },
)

export const ChatCompletionUsageSchema = t.Object(
  {
    prompt_tokens: t.Integer({ maximum: 9007199254740991, title: 'Prompt Tokens' }),
    completion_tokens: t.Integer({ maximum: 9007199254740991, title: 'Completion Tokens' }),
    total_tokens: t.Integer({ maximum: 9007199254740991, title: 'Total Tokens' }),
    prompt_tokens_details: t.Optional(
      t.Union([ChatCompletionUsagePromptTokensDetailsSchema, t.Null()]),
    ),
  },
  { title: 'ChatCompletionUsage' },
)

export const ChatCompletionSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    object: t.Optional(
      t.Literal('chat.completion', { title: 'Object', default: 'chat.completion' }),
    ),
    created: t.Integer({ maximum: 9007199254740991, title: 'Created' }),
    model: t.String({ title: 'Model' }),
    choices: t.Array(ChatCompletionChoiceSchema, { title: 'Choices' }),
    usage: ChatCompletionUsageSchema,
  },
  { title: 'ChatCompletion' },
)

export const ChatCompletionErrorDetailSchema = t.Object(
  {
    message: t.String({ title: 'Message' }),
    type: t.String({ title: 'Type' }),
    param: t.Optional(t.Union([t.String(), t.Null()], { title: 'Param' })),
    code: t.Optional(t.Union([t.String(), t.Null()], { title: 'Code' })),
  },
  { title: 'ChatCompletionErrorDetail' },
)

export const ChatCompletionErrorResponseSchema = t.Object(
  { error: ChatCompletionErrorDetailSchema },
  { title: 'ChatCompletionErrorResponse' },
)

export const ChatCompletionTextPartSchema = t.Object(
  { type: t.Literal('text', { title: 'Type' }), text: t.String({ title: 'Text' }) },
  { title: 'ChatCompletionTextPart' },
)

export const ChatCompletionRequestMessageSchema = t.Object(
  {
    role: t.UnionEnum(['system', 'developer', 'user', 'assistant'], {
      title: 'Role',
      default: undefined,
    }),
    content: t.Union([t.String(), t.Array(ChatCompletionTextPartSchema)], { title: 'Content' }),
  },
  { title: 'ChatCompletionRequestMessage' },
)

export const ChatCompletionStreamOptionsSchema = t.Object(
  { include_usage: t.Optional(t.Boolean({ title: 'Include Usage', default: false })) },
  { title: 'ChatCompletionStreamOptions' },
)

export const ProjectUIContextSchema = t.Object(
  {
    type: t.Literal('project', { title: 'Type' }),
    projectNodeId: t.String({ title: 'Projectnodeid' }),
    spanFilter: t.Optional(t.Union([t.String(), t.Null()], { title: 'Spanfilter' })),
  },
  { additionalProperties: false, title: 'ProjectUIContext' },
)

export const TraceUIContextSchema = t.Object(
  {
    type: t.Literal('trace', { title: 'Type' }),
    projectNodeId: t.String({ title: 'Projectnodeid' }),
    otelTraceId: t.String({ pattern: '^[0-9a-f]{32}$', title: 'Oteltraceid' }),
  },
  { additionalProperties: false, title: 'TraceUIContext' },
)

export const SessionUIContextSchema = t.Object(
  {
    type: t.Literal('session', { title: 'Type' }),
    projectNodeId: t.String({ title: 'Projectnodeid' }),
    sessionNodeId: t.String({ title: 'Sessionnodeid' }),
  },
  { additionalProperties: false, title: 'SessionUIContext' },
)

export const PromptUIContextSchema = t.Object(
  {
    type: t.Literal('prompt', { title: 'Type' }),
    promptNodeId: t.String({ title: 'Promptnodeid' }),
  },
  { additionalProperties: false, title: 'PromptUIContext' },
)

export const PromptVersionUIContextSchema = t.Object(
  {
    type: t.Literal('prompt_version', { title: 'Type' }),
    promptNodeId: t.String({ title: 'Promptnodeid' }),
    promptVersionNodeId: t.String({ title: 'Promptversionnodeid' }),
  },
  { additionalProperties: false, title: 'PromptVersionUIContext' },
)

export const SpanUIContextSchema = t.Object(
  {
    type: t.Literal('span', { title: 'Type' }),
    projectNodeId: t.Optional(t.Union([t.String(), t.Null()], { title: 'Projectnodeid' })),
    spanNodeId: t.Optional(t.Union([t.String(), t.Null()], { title: 'Spannodeid' })),
    otelSpanId: t.Optional(
      t.Union([t.String({ pattern: '^[0-9a-f]{16}$' }), t.Null()], { title: 'Otelspanid' }),
    ),
  },
  { additionalProperties: false, title: 'SpanUIContext' },
)

export const PlaygroundExperimentScaffoldUIContextSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    hasMetadata: t.Optional(t.Boolean({ title: 'Hasmetadata', default: false })),
  },
  { additionalProperties: false, title: 'PlaygroundExperimentScaffoldUIContext' },
)

export const PlaygroundBuiltinModelUIContextSchema = t.Object(
  {
    type: t.Optional(t.Literal('builtin', { title: 'Type', default: 'builtin' })),
    provider: t.String({ title: 'Provider' }),
    modelName: t.String({ title: 'Modelname' }),
  },
  { additionalProperties: false, title: 'PlaygroundBuiltinModelUIContext' },
)

export const PlaygroundCustomProviderModelUIContextSchema = t.Object(
  {
    type: t.Optional(t.Literal('custom', { title: 'Type', default: 'custom' })),
    customProviderId: t.String({ title: 'Customproviderid' }),
    customProviderName: t.String({ title: 'Customprovidername' }),
    provider: t.String({ title: 'Provider' }),
    modelName: t.String({ title: 'Modelname' }),
  },
  { additionalProperties: false, title: 'PlaygroundCustomProviderModelUIContext' },
)

export const PlaygroundInstanceUIContextSchema = t.Object(
  {
    instanceId: t.Integer({ maximum: 9007199254740991, title: 'Instanceid' }),
    model: t.Optional(
      t.Union(
        [
          t.Union([
            PlaygroundBuiltinModelUIContextSchema,
            PlaygroundCustomProviderModelUIContextSchema,
          ]),
          t.Null(),
        ],
        { title: 'Model' },
      ),
    ),
    experimentId: t.Optional(t.Union([t.String(), t.Null()], { title: 'Experimentid' })),
  },
  { additionalProperties: false, title: 'PlaygroundInstanceUIContext' },
)

export const PlaygroundEvaluatorUIContextSchema = t.Object(
  {
    datasetEvaluatorId: t.String({ title: 'Datasetevaluatorid' }),
    name: t.String({ title: 'Name' }),
    kind: t.UnionEnum(['LLM', 'CODE', 'BUILTIN'], { title: 'Kind', default: undefined }),
    isBuiltin: t.Boolean({ title: 'Isbuiltin' }),
    isApplied: t.Boolean({ title: 'Isapplied' }),
  },
  { additionalProperties: false, title: 'PlaygroundEvaluatorUIContext' },
)

export const PlaygroundUIContextSchema = t.Object(
  {
    type: t.Literal('playground', { title: 'Type' }),
    recordExperiments: t.Optional(t.Boolean({ title: 'Recordexperiments', default: true })),
    repetitions: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Repetitions', default: 1 }),
    ),
    nextExperimentScaffold: t.Optional(
      t.Union([PlaygroundExperimentScaffoldUIContextSchema, t.Null()]),
    ),
    instances: t.Optional(t.Array(PlaygroundInstanceUIContextSchema, { title: 'Instances' })),
    evaluators: t.Optional(t.Array(PlaygroundEvaluatorUIContextSchema, { title: 'Evaluators' })),
  },
  { additionalProperties: false, title: 'PlaygroundUIContext' },
)

export const CodeEvaluatorUIContextSchema = t.Object(
  {
    type: t.Literal('code_evaluator', { title: 'Type' }),
    evaluatorNodeId: t.Optional(t.Union([t.String(), t.Null()], { title: 'Evaluatornodeid' })),
  },
  { additionalProperties: false, title: 'CodeEvaluatorUIContext' },
)

export const LlmEvaluatorUIContextSchema = t.Object(
  {
    type: t.Literal('llm_evaluator', { title: 'Type' }),
    evaluatorNodeId: t.Optional(t.Union([t.String(), t.Null()], { title: 'Evaluatornodeid' })),
  },
  { additionalProperties: false, title: 'LlmEvaluatorUIContext' },
)

export const DatasetUIContextSchema = t.Object(
  {
    type: t.Literal('dataset', { title: 'Type' }),
    datasetNodeId: t.String({ title: 'Datasetnodeid' }),
    datasetVersionNodeId: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Datasetversionnodeid' }),
    ),
  },
  { additionalProperties: false, title: 'DatasetUIContext' },
)

export const GraphQLContextSchema = t.Object(
  {
    type: t.Literal('graphql', { title: 'Type' }),
    mutationsEnabled: t.Boolean({ title: 'Mutationsenabled' }),
  },
  {
    additionalProperties: false,
    title: 'GraphQLContext',
    description: 'Deprecated GraphQL mutations opt-in.',
    deprecated: true,
  },
)

export const WebAccessContextSchema = t.Object(
  { type: t.Literal('web_access', { title: 'Type' }), enabled: t.Boolean({ title: 'Enabled' }) },
  {
    additionalProperties: false,
    title: 'WebAccessContext',
    description: "User's per-turn request to expose web search / fetch tools.",
  },
)

export const SubagentsContextSchema = t.Object(
  { type: t.Literal('subagents', { title: 'Type' }), enabled: t.Boolean({ title: 'Enabled' }) },
  {
    additionalProperties: false,
    title: 'SubagentsContext',
    description: "User's per-turn request to expose the subagent-spawning tool.",
  },
)

export const ChatContextSchema = t.Union(
  [
    AppContextSchema,
    ProjectUIContextSchema,
    TraceUIContextSchema,
    SessionUIContextSchema,
    PromptUIContextSchema,
    PromptVersionUIContextSchema,
    SpanUIContextSchema,
    PlaygroundUIContextSchema,
    CodeEvaluatorUIContextSchema,
    LlmEvaluatorUIContextSchema,
    DatasetUIContextSchema,
    GraphQLContextSchema,
    WebAccessContextSchema,
    SubagentsContextSchema,
  ],
  {
    title: 'ChatContext',
    description: 'Discriminated union of every UI-state context the agent understands.',
  },
)

export const TurnTraceContextSchema = t.Object(
  {
    traceId: t.String({ pattern: '^[0-9a-f]{32}$', title: 'Traceid' }),
    rootSpanId: t.String({ pattern: '^[0-9a-f]{16}$', title: 'Rootspanid' }),
    startedAt: t.Date({ title: 'Startedat' }),
  },
  {
    additionalProperties: false,
    title: 'TurnTraceContext',
    description: "The trace identity a turn's spans are parented to.",
  },
)

export const PhoenixAssistantMessageMetadataSchema = t.Object(
  {
    type: t.Literal('assistant', { title: 'Type' }),
    sessionId: t.String({ title: 'Sessionid' }),
    turnTraceContext: t.Optional(t.Union([TurnTraceContextSchema, t.Null()])),
    usage: t.Optional(t.Union([AssistantMessageMetadataUsageSchema, t.Null()])),
    interrupted: t.Optional(t.Boolean({ title: 'Interrupted', default: false })),
  },
  {
    additionalProperties: false,
    title: 'PhoenixAssistantMessageMetadata',
    description: 'The ``phoenix`` metadata namespace of an assistant message.',
  },
)

export const UIContextsSchema = t.Object(
  {
    project: t.Optional(t.Union([ProjectUIContextSchema, t.Null()])),
    trace: t.Optional(t.Union([TraceUIContextSchema, t.Null()])),
    session: t.Optional(t.Union([SessionUIContextSchema, t.Null()])),
    span: t.Optional(t.Union([SpanUIContextSchema, t.Null()])),
    prompt: t.Optional(t.Union([PromptUIContextSchema, t.Null()])),
    promptVersion: t.Optional(t.Union([PromptVersionUIContextSchema, t.Null()])),
    dataset: t.Optional(t.Union([DatasetUIContextSchema, t.Null()])),
    playground: t.Optional(t.Union([PlaygroundUIContextSchema, t.Null()])),
    codeEvaluator: t.Optional(t.Union([CodeEvaluatorUIContextSchema, t.Null()])),
    llmEvaluator: t.Optional(t.Union([LlmEvaluatorUIContextSchema, t.Null()])),
  },
  { additionalProperties: false, title: 'UIContexts' },
)

export const PhoenixUserMessageMetadataSchema = t.Object(
  {
    type: t.Literal('user', { title: 'Type' }),
    currentDateTime: t.String({ maxLength: 128, title: 'Currentdatetime' }),
    timeZone: t.String({ maxLength: 128, title: 'Timezone' }),
    isCompactionMessage: t.Optional(t.Boolean({ title: 'Iscompactionmessage', default: false })),
    uiContexts: t.Optional(t.Union([UIContextsSchema, t.Null()])),
    editPermission: t.Optional(
      t.UnionEnum(['manual', 'bypass'], { title: 'Editpermission', default: 'manual' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'PhoenixUserMessageMetadata',
    description:
      'The ``phoenix`` metadata namespace the browser attaches to outgoing\nuser messages.',
  },
)

export const PydanticAIMessageMetadataSchema = t.Object(
  { timestamp: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Timestamp' })) },
  {
    additionalProperties: false,
    title: 'PydanticAIMessageMetadata',
    description:
      "Local pin of pydantic-ai's message-level ``pydantic_ai`` metadata\nnamespace (its private ``_PydanticAIMessageMetadata``), merged into the\nassistant metadata by the stream's metadata chunk.",
  },
)

export const MessageMetadataSchema = t.Object(
  {
    phoenix: t.Optional(
      t.Union(
        [
          t.Union([PhoenixAssistantMessageMetadataSchema, PhoenixUserMessageMetadataSchema]),
          t.Null(),
        ],
        { title: 'Phoenix' },
      ),
    ),
    pydantic_ai: t.Optional(t.Union([PydanticAIMessageMetadataSchema, t.Null()])),
  },
  {
    additionalProperties: false,
    title: 'MessageMetadata',
    description: '``UIMessage.metadata`` as a registry of namespaces.',
  },
)

export const TextUIPartSchema = t.Object(
  {
    type: t.Optional(t.Literal('text', { title: 'Type', default: 'text' })),
    text: t.String({ title: 'Text' }),
    state: t.Optional(
      t.Union([t.UnionEnum(['streaming', 'done'], { default: undefined }), t.Null()], {
        title: 'State',
      }),
    ),
    providerMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Providermetadata' }),
    ),
  },
  { additionalProperties: false, title: 'TextUIPart', description: 'A text part of a message.' },
)

export const ReasoningUIPartSchema = t.Object(
  {
    type: t.Optional(t.Literal('reasoning', { title: 'Type', default: 'reasoning' })),
    id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Id' })),
    text: t.String({ title: 'Text' }),
    state: t.Optional(
      t.Union([t.UnionEnum(['streaming', 'done'], { default: undefined }), t.Null()], {
        title: 'State',
      }),
    ),
    providerMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Providermetadata' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ReasoningUIPart',
    description: 'A reasoning part of a message.',
  },
)

export const ToolApprovalRequestedSchema = t.Object(
  { id: t.String({ title: 'Id' }) },
  {
    additionalProperties: false,
    title: 'ToolApprovalRequested',
    description: 'Tool approval in requested state (awaiting user response).',
  },
)

export const ToolApprovalRespondedSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    approved: t.Boolean({ title: 'Approved' }),
    reason: t.Optional(t.Union([t.String(), t.Null()], { title: 'Reason' })),
  },
  {
    additionalProperties: false,
    title: 'ToolApprovalResponded',
    description: 'Tool approval in responded state (user has approved or denied).',
  },
)

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema = t.Object(
  {
    type: t.String({ pattern: '^tool-', title: 'Type' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(t.Literal('input-streaming', { title: 'State', default: 'input-streaming' })),
    input: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Input' })),
    rawInput: t.Optional(t.Union([t.String(), t.Null()], { title: 'Rawinput' })),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ToolInputStreamingPart',
    description: 'Tool part in input-streaming state.',
  },
)

export const ToolInputAvailablePartSchema = t.Object(
  {
    type: t.String({ pattern: '^tool-', title: 'Type' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(t.Literal('input-available', { title: 'State', default: 'input-available' })),
    input: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Input' })),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ToolInputAvailablePart',
    description: 'Tool part in input-available state.',
  },
)

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema = t.Object(
  {
    type: t.String({ pattern: '^tool-', title: 'Type' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(
      t.Literal('output-available', { title: 'State', default: 'output-available' }),
    ),
    input: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Input' })),
    output: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Output' })),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    resultProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Resultprovidermetadata' }),
    ),
    preliminary: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Preliminary' })),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ToolOutputAvailablePart',
    description: 'Tool part in output-available state.',
  },
)

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema = t.Object(
  {
    type: t.String({ pattern: '^tool-', title: 'Type' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(t.Literal('output-error', { title: 'State', default: 'output-error' })),
    input: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Input' })),
    rawInput: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Rawinput' })),
    errorText: t.String({ title: 'Errortext' }),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    resultProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Resultprovidermetadata' }),
    ),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ToolOutputErrorPart',
    description: 'Tool part in output-error state.',
  },
)

export const ToolApprovalRequestedPartSchema = t.Object(
  {
    type: t.String({ pattern: '^tool-', title: 'Type' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(
      t.Literal('approval-requested', { title: 'State', default: 'approval-requested' }),
    ),
    input: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Input' })),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ToolApprovalRequestedPart',
    description: 'Tool part in approval-requested state (awaiting user decision).',
  },
)

export const ToolApprovalRespondedPartSchema = t.Object(
  {
    type: t.String({ pattern: '^tool-', title: 'Type' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(
      t.Literal('approval-responded', { title: 'State', default: 'approval-responded' }),
    ),
    input: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Input' })),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ToolApprovalRespondedPart',
    description: 'Tool part in approval-responded state (user approved/denied, execution pending).',
  },
)

export const ToolOutputDeniedPartSchema = t.Object(
  {
    type: t.String({ pattern: '^tool-', title: 'Type' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(t.Literal('output-denied', { title: 'State', default: 'output-denied' })),
    input: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Input' })),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ToolOutputDeniedPart',
    description: 'Tool part in output-denied state (tool was denied, terminal state).',
  },
)

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema =
  t.Object(
    {
      type: t.Optional(t.Literal('dynamic-tool', { title: 'Type', default: 'dynamic-tool' })),
      toolName: t.String({ title: 'Toolname' }),
      toolCallId: t.String({ title: 'Toolcallid' }),
      title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
      state: t.Optional(
        t.Literal('input-streaming', { title: 'State', default: 'input-streaming' }),
      ),
      input: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Input' })),
      rawInput: t.Optional(t.Union([t.String(), t.Null()], { title: 'Rawinput' })),
      providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
      callProviderMetadata: t.Optional(
        t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
      ),
      approval: t.Optional(
        t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
          title: 'Approval',
        }),
      ),
    },
    {
      additionalProperties: false,
      title: 'DynamicToolInputStreamingPart',
      description: 'Dynamic tool part in input-streaming state.',
    },
  )

export const DynamicToolInputAvailablePartSchema = t.Object(
  {
    type: t.Optional(t.Literal('dynamic-tool', { title: 'Type', default: 'dynamic-tool' })),
    toolName: t.String({ title: 'Toolname' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(t.Literal('input-available', { title: 'State', default: 'input-available' })),
    input: t.Unknown(),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'DynamicToolInputAvailablePart',
    description: 'Dynamic tool part in input-available state.',
  },
)

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema =
  t.Object(
    {
      type: t.Optional(t.Literal('dynamic-tool', { title: 'Type', default: 'dynamic-tool' })),
      toolName: t.String({ title: 'Toolname' }),
      toolCallId: t.String({ title: 'Toolcallid' }),
      title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
      state: t.Optional(
        t.Literal('output-available', { title: 'State', default: 'output-available' }),
      ),
      input: t.Unknown(),
      output: t.Unknown(),
      providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
      callProviderMetadata: t.Optional(
        t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
      ),
      resultProviderMetadata: t.Optional(
        t.Union([t.Record(t.String(), t.Object({})), t.Null()], {
          title: 'Resultprovidermetadata',
        }),
      ),
      preliminary: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Preliminary' })),
      approval: t.Optional(
        t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
          title: 'Approval',
        }),
      ),
    },
    {
      additionalProperties: false,
      title: 'DynamicToolOutputAvailablePart',
      description: 'Dynamic tool part in output-available state.',
    },
  )

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema =
  t.Object(
    {
      type: t.Optional(t.Literal('dynamic-tool', { title: 'Type', default: 'dynamic-tool' })),
      toolName: t.String({ title: 'Toolname' }),
      toolCallId: t.String({ title: 'Toolcallid' }),
      title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
      state: t.Optional(t.Literal('output-error', { title: 'State', default: 'output-error' })),
      input: t.Unknown(),
      errorText: t.String({ title: 'Errortext' }),
      providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
      callProviderMetadata: t.Optional(
        t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
      ),
      resultProviderMetadata: t.Optional(
        t.Union([t.Record(t.String(), t.Object({})), t.Null()], {
          title: 'Resultprovidermetadata',
        }),
      ),
      approval: t.Optional(
        t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
          title: 'Approval',
        }),
      ),
    },
    {
      additionalProperties: false,
      title: 'DynamicToolOutputErrorPart',
      description: 'Dynamic tool part in output-error state.',
    },
  )

export const DynamicToolApprovalRequestedPartSchema = t.Object(
  {
    type: t.Optional(t.Literal('dynamic-tool', { title: 'Type', default: 'dynamic-tool' })),
    toolName: t.String({ title: 'Toolname' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(
      t.Literal('approval-requested', { title: 'State', default: 'approval-requested' }),
    ),
    input: t.Unknown(),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'DynamicToolApprovalRequestedPart',
    description: 'Dynamic tool part in approval-requested state (awaiting user decision).',
  },
)

export const DynamicToolApprovalRespondedPartSchema = t.Object(
  {
    type: t.Optional(t.Literal('dynamic-tool', { title: 'Type', default: 'dynamic-tool' })),
    toolName: t.String({ title: 'Toolname' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(
      t.Literal('approval-responded', { title: 'State', default: 'approval-responded' }),
    ),
    input: t.Unknown(),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'DynamicToolApprovalRespondedPart',
    description:
      'Dynamic tool part in approval-responded state (user approved/denied, execution pending).',
  },
)

export const DynamicToolOutputDeniedPartSchema = t.Object(
  {
    type: t.Optional(t.Literal('dynamic-tool', { title: 'Type', default: 'dynamic-tool' })),
    toolName: t.String({ title: 'Toolname' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(t.Literal('output-denied', { title: 'State', default: 'output-denied' })),
    input: t.Unknown(),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'DynamicToolOutputDeniedPart',
    description: 'Dynamic tool part in output-denied state (tool was denied, terminal state).',
  },
)

export const SourceUrlUIPartSchema = t.Object(
  {
    type: t.Optional(t.Literal('source-url', { title: 'Type', default: 'source-url' })),
    sourceId: t.String({ title: 'Sourceid' }),
    url: t.String({ title: 'Url' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    providerMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Providermetadata' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'SourceUrlUIPart',
    description: 'A source part of a message.',
  },
)

export const SourceDocumentUIPartSchema = t.Object(
  {
    type: t.Optional(t.Literal('source-document', { title: 'Type', default: 'source-document' })),
    sourceId: t.String({ title: 'Sourceid' }),
    mediaType: t.String({ title: 'Mediatype' }),
    title: t.String({ title: 'Title' }),
    filename: t.Optional(t.Union([t.String(), t.Null()], { title: 'Filename' })),
    providerMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Providermetadata' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'SourceDocumentUIPart',
    description: 'A document source part of a message.',
  },
)

export const FileUIPartSchema = t.Object(
  {
    type: t.Optional(t.Literal('file', { title: 'Type', default: 'file' })),
    mediaType: t.String({ title: 'Mediatype' }),
    filename: t.Optional(t.Union([t.String(), t.Null()], { title: 'Filename' })),
    url: t.String({ title: 'Url' }),
    providerMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Providermetadata' }),
    ),
  },
  { additionalProperties: false, title: 'FileUIPart', description: 'A file part of a message.' },
)

export const DataUIPartSchema = t.Object(
  {
    type: t.String({ pattern: '^data-', title: 'Type' }),
    id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Id' })),
    data: t.Unknown(),
  },
  {
    additionalProperties: false,
    title: 'DataUIPart',
    description: 'Data part with dynamic type based on data name.',
  },
)

export const StepStartUIPartSchema = t.Object(
  { type: t.Optional(t.Literal('step-start', { title: 'Type', default: 'step-start' })) },
  {
    additionalProperties: false,
    title: 'StepStartUIPart',
    description: 'A step boundary part of a message.',
  },
)

export const PhoenixUIMessageSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    role: t.UnionEnum(['system', 'user', 'assistant'], { title: 'Role', default: undefined }),
    metadata: t.Optional(t.Union([MessageMetadataSchema, t.Null()])),
    parts: t.Array(
      t.Union([
        TextUIPartSchema,
        ReasoningUIPartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema,
        ToolInputAvailablePartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
        ToolApprovalRequestedPartSchema,
        ToolApprovalRespondedPartSchema,
        ToolOutputDeniedPartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema,
        DynamicToolInputAvailablePartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
        DynamicToolApprovalRequestedPartSchema,
        DynamicToolApprovalRespondedPartSchema,
        DynamicToolOutputDeniedPartSchema,
        SourceUrlUIPartSchema,
        SourceDocumentUIPartSchema,
        FileUIPartSchema,
        DataUIPartSchema,
        StepStartUIPartSchema,
      ]),
      { title: 'Parts' },
    ),
  },
  {
    additionalProperties: false,
    title: 'PhoenixUIMessage',
    description: '``UIMessage`` with metadata narrowed to the Phoenix wire shapes.',
  },
)

export const ToolApprovalSchema = t.Object(
  {
    toolCallId: t.String({ title: 'Toolcallid' }),
    approved: t.Boolean({
      title: 'Approved',
      description: 'Whether the user approved the tool call.',
    }),
  },
  { title: 'ToolApproval', description: "A user's response to a tool call awaiting approval." },
)

export const ChatRequestCredentialSchema = t.Object(
  {
    key: t.Literal('GITHUB_PERSONAL_ACCESS_TOKEN', {
      title: 'Key',
      description: "The credential's secret-key name.",
    }),
    value: t.String({ title: 'Value', writeOnly: true }),
  },
  {
    title: 'ChatRequestCredential',
    description:
      'One client-held credential riding the request for the duration of a turn.\n\nThe value is ephemeral: it is injected server-side as transport auth for\nthe matching integration and is never persisted, traced, or echoed. It is\ntop-level on the request body — never part of the message — so it cannot\nreach the session transcript.',
  },
)

export const ChatRequestBodySchema = t.Object(
  {
    headless: t.Boolean({
      title: 'Headless',
      description:
        'Whether a headless client (terminal or scripted) is driving the turn, as opposed to the browser assistant. Selects the agent configuration the turn runs on.',
    }),
    contexts: t.Optional(t.Array(ChatContextSchema, { title: 'Contexts' })),
    editPermission: t.Optional(
      t.UnionEnum(['manual', 'bypass'], { title: 'Editpermission', default: 'manual' }),
    ),
    requestedSkills: t.Optional(
      t.Array(t.String(), {
        title: 'Requestedskills',
        description:
          "Skills the user explicitly requested via the prompt's slash-command affordance. The server force-loads each available skill by injecting a synthetic load_skill tool call/result at the tail of the message history. Unknown or context-unavailable names are ignored.",
      }),
    ),
    model: AgentModelSelectionSchema,
    trigger: t.Optional(
      t.Literal('submit-message', { title: 'Trigger', default: 'submit-message' }),
    ),
    id: t.String({ title: 'Id' }),
    message: t.Optional(
      t.Union([PhoenixUIMessageSchema, t.Null()], {
        description:
          "The turn's new user message to append. May be omitted for client-tool continuation, where ``toolOutputs`` resolve the trailing assistant message's pending tool calls instead.",
      }),
    ),
    toolOutputs: t.Optional(
      t.Array(
        t.Union([
          PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
          PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
          PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
          PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
        ]),
        {
          title: 'Tooloutputs',
          description:
            "Client-executed tool results for pending tool calls on the transcript's trailing assistant message, matched by ``toolCallId``. Submitted alone they continue the assistant turn; submitted with ``message`` they resolve dangling tool calls before the new user turn runs.",
        },
      ),
    ),
    toolApprovals: t.Optional(
      t.Array(ToolApprovalSchema, {
        title: 'Toolapprovals',
        description:
          'Responses to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Cannot be combined with ``message``.',
      }),
    ),
    lastMessageId: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Lastmessageid',
        description:
          'The id of the last transcript message the client has rendered, used for optimistic concurrency. Omit when the session has no messages; required (and validated against the persisted transcript) once it does. On mismatch the server rejects the send with HTTP 409 and code ``agent_session_messages_stale`` — the client should refetch the session before retrying.',
      }),
    ),
    credentials: t.Optional(
      t.Array(ChatRequestCredentialSchema, {
        title: 'Credentials',
        description:
          "Client-held credentials for optional integrations (e.g. the user's own GitHub personal access token under the key ``GITHUB_PERSONAL_ACCESS_TOKEN``), used only for the duration of the turn and never persisted. Unknown keys are rejected.",
      }),
    ),
    recordLocalTraces: t.Optional(t.Boolean({ title: 'Recordlocaltraces', default: false })),
    exportRemoteTraces: t.Optional(t.Boolean({ title: 'Exportremotetraces', default: false })),
    instrumentUserId: t.Optional(
      t.Boolean({
        title: 'Instrumentuserid',
        description:
          "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
        default: false,
      }),
    ),
  },
  { title: 'ChatRequestBody', description: 'Assistant chat submit request payload.' },
)

export const CompactAgentSessionRequestBodySchema = t.Object(
  { model: AgentModelSelectionSchema },
  {
    title: 'CompactAgentSessionRequestBody',
    description: 'Request a model-generated checkpoint for a persisted conversation.',
  },
)

export const CompactAgentSessionResponseBodySchema = t.Object(
  { data: PhoenixUIMessageSchema },
  {
    title: 'CompactAgentSessionResponseBody',
    description:
      "The checkpoint message this request created. A 200 always means a new\ncheckpoint was persisted; every other outcome is an HTTP 409 whose body's\n``code`` says why (see ``AgentSessionConflictError``).",
  },
)

export const ContinuousAnnotationConfigDataSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    type: t.Literal('CONTINUOUS', { title: 'Type' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    optimization_direction: OptimizationDirectionSchema,
    lower_bound: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Lower Bound' })),
    upper_bound: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Upper Bound' })),
  },
  { title: 'ContinuousAnnotationConfigData' },
)

export const CreateAgentSessionRequestBodySchema = t.Object(
  {
    model: AgentModelSelectionSchema,
    title: t.Optional(
      t.String({
        maxLength: 100,
        title: 'Title',
        description: 'Optional initial title.',
        default: '',
      }),
    ),
    is_ephemeral: t.Optional(
      t.Boolean({
        title: 'Is Ephemeral',
        description: 'Whether the session should expire after a period of inactivity.',
        default: false,
      }),
    ),
  },
  {
    title: 'CreateAgentSessionRequestBody',
    description: 'Request body for creating a persisted agent session.',
  },
)

export const CreatedAgentSessionSchema = t.Object(
  {
    id: t.String({
      title: 'Id',
      description: "The session's GlobalID — the ``session_id`` the chat route expects.",
    }),
  },
  { title: 'CreatedAgentSession' },
)

export const CreateAgentSessionResponseBodySchema = t.Object(
  { data: CreatedAgentSessionSchema },
  { title: 'CreateAgentSessionResponseBody' },
)

export const FreeformAnnotationConfigDataSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    type: t.Literal('FREEFORM', { title: 'Type' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    optimization_direction: t.Optional(t.Union([OptimizationDirectionSchema, t.Null()])),
    threshold: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Threshold' })),
    lower_bound: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Lower Bound' })),
    upper_bound: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Upper Bound' })),
  },
  { title: 'FreeformAnnotationConfigData' },
)

export const CreateAnnotationConfigDataSchema = t.Union(
  [
    CategoricalAnnotationConfigDataSchema,
    ContinuousAnnotationConfigDataSchema,
    FreeformAnnotationConfigDataSchema,
  ],
  { title: 'CreateAnnotationConfigData' },
)

export const CreateAnnotationConfigResponseBodySchema = t.Object(
  {
    data: t.Union(
      [
        CategoricalAnnotationConfigSchema,
        ContinuousAnnotationConfigSchema,
        FreeformAnnotationConfigSchema,
      ],
      { title: 'Data' },
    ),
  },
  { title: 'CreateAnnotationConfigResponseBody' },
)

export const CreateApiKeyRequestBodySchema = t.Object(
  { data: ApiKeyDataSchema },
  { title: 'CreateApiKeyRequestBody' },
)

export const CreatedApiKeySchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    name: t.String({ title: 'Name' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    created_at: t.Date({ title: 'Created At' }),
    expires_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Expires At' })),
    key: t.String({
      title: 'Key',
      description:
        'The API key. This is the only time it is returned; it cannot be recovered from the listing endpoints.',
    }),
  },
  { title: 'CreatedApiKey' },
)

export const CreateApiKeyResponseBodySchema = t.Object(
  { data: CreatedApiKeySchema },
  { title: 'CreateApiKeyResponseBody' },
)

export const CreateChatCompletionRequestBodySchema = t.Object(
  {
    model: t.String({
      title: 'Model',
      description:
        "Model must be '{provider}:{model_name}' for a built-in provider (one of anthropic, aws, azure_openai, cerebras, deepseek, fireworks, google, groq, meta, minimax, moonshot, ollama, openai, perplexity, together, xai, zai) or 'custom:{provider_id}:{model_name}' for a stored custom provider, e.g. 'openai:gpt-4o' or 'anthropic:claude-sonnet-4-5'.",
    }),
    messages: t.Array(ChatCompletionRequestMessageSchema, { minItems: 1, title: 'Messages' }),
    stream: t.Optional(t.Boolean({ title: 'Stream', default: false })),
    temperature: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Temperature' })),
    top_p: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Top P' })),
    max_tokens: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Max Tokens' }),
    ),
    max_completion_tokens: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Max Completion Tokens',
      }),
    ),
    stop: t.Optional(t.Union([t.String(), t.Array(t.String()), t.Null()], { title: 'Stop' })),
    frequency_penalty: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Frequency Penalty' })),
    presence_penalty: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Presence Penalty' })),
    seed: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Seed' }),
    ),
    n: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'N' })),
    stream_options: t.Optional(t.Union([ChatCompletionStreamOptionsSchema, t.Null()])),
    tools: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()], { title: 'Tools' })),
    tool_choice: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Tool Choice' })),
    response_format: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Response Format' })),
  },
  {
    examples: [
      {
        messages: [
          { content: 'You are a helpful assistant.', role: 'system' },
          { content: 'Say hello.', role: 'user' },
        ],
        model: 'openai:gpt-4o',
      },
    ],
    title: 'CreateChatCompletionRequestBody',
  },
)

export const CreateDatasetLabelRequestBodySchema = t.Object(
  {
    name: t.String({ minLength: 1, title: 'Name', description: 'The name of the dataset label' }),
    color: t.String({
      pattern: '^#([0-9a-f]{6})$',
      title: 'Color',
      description: "A lowercase hex color code (e.g. '#00cc88') used to display the label",
    }),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'An optional description of the dataset label',
      }),
    ),
  },
  { title: 'CreateDatasetLabelRequestBody' },
)

export const CreateDatasetLabelResponseBodySchema = t.Object(
  { data: DatasetLabelSchema },
  { title: 'CreateDatasetLabelResponseBody' },
)

export const CreateDatasetSplitRequestBodySchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'A unique name for the split.' }),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'An optional description of the split.',
      }),
    ),
    color: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Color',
        description: 'An optional hex color for the split (e.g. #33c5e8). Omit for a default.',
      }),
    ),
    metadata: t.Optional(
      t.Object({}, { title: 'Metadata', description: 'Arbitrary JSON metadata for the split.' }),
    ),
    example_ids: t.Optional(
      t.Array(t.String(), {
        title: 'Example Ids',
        description:
          'Optional dataset example identifiers (GlobalIDs or user-provided IDs) to seed the split with. Each example must belong to this dataset. Omit to create an empty split.',
      }),
    ),
  },
  { title: 'CreateDatasetSplitRequestBody' },
)

export const DatasetSplitSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    name: t.String({ title: 'Name' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    color: t.String({ title: 'Color' }),
    metadata: t.Object({}, { title: 'Metadata' }),
    example_count: t.Integer({ maximum: 9007199254740991, title: 'Example Count' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
  },
  { title: 'DatasetSplit' },
)

export const CreateDatasetSplitResponseBodySchema = t.Object(
  { data: DatasetSplitSchema },
  { title: 'CreateDatasetSplitResponseBody' },
)

export const CreateExperimentRequestBodySchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name',
        description: 'Name of the experiment (if omitted, a random name will be generated)',
      }),
    ),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'An optional description of the experiment',
      }),
    ),
    metadata: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Metadata',
        description: 'Metadata for the experiment',
      }),
    ),
    version_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Version Id',
        description:
          'ID of the dataset version over which the experiment will be run (if omitted, the latest version will be used)',
      }),
    ),
    splits: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Splits',
        description: 'List of dataset split identifiers (GlobalIDs or names) to filter by',
      }),
    ),
    repetitions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Repetitions',
        description: 'Number of times the experiment should be repeated for each example',
        default: 1,
      }),
    ),
  },
  { title: 'CreateExperimentRequestBody', description: 'Details of the experiment to be created' },
)

export const ExperimentSchema = t.Object(
  {
    id: t.String({ title: 'Id', description: 'The ID of the experiment' }),
    dataset_id: t.String({
      title: 'Dataset Id',
      description: 'The ID of the dataset associated with the experiment',
    }),
    dataset_version_id: t.String({
      title: 'Dataset Version Id',
      description: 'The ID of the dataset version associated with the experiment',
    }),
    name: t.String({ title: 'Name', description: 'The name of the experiment' }),
    description: t.Union([t.String(), t.Null()], {
      title: 'Description',
      description: 'The description of the experiment',
    }),
    repetitions: t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      title: 'Repetitions',
      description: 'Number of times the experiment is repeated',
    }),
    metadata: t.Object({}, { title: 'Metadata', description: 'Metadata of the experiment' }),
    project_name: t.Union([t.String(), t.Null()], {
      title: 'Project Name',
      description: 'The name of the project associated with the experiment',
    }),
    created_at: t.Date({
      title: 'Created At',
      description: 'The creation timestamp of the experiment',
    }),
    updated_at: t.Date({
      title: 'Updated At',
      description: 'The last update timestamp of the experiment',
    }),
    example_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Example Count',
      description: 'Number of examples in the experiment',
    }),
    successful_run_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Successful Run Count',
      description: 'Number of successful runs in the experiment',
    }),
    failed_run_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Failed Run Count',
      description: 'Number of failed runs in the experiment',
    }),
    missing_run_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Missing Run Count',
      description: 'Number of missing (not yet executed) runs in the experiment',
    }),
  },
  { title: 'Experiment' },
)

export const CreateExperimentResponseBodySchema = t.Object(
  { data: ExperimentSchema },
  { title: 'CreateExperimentResponseBody' },
)

export const CreateExperimentRunRequestBodySchema = t.Object(
  {
    dataset_example_id: t.String({
      title: 'Dataset Example Id',
      description: 'The ID of the dataset example used in the experiment run',
    }),
    output: t.Unknown(),
    repetition_number: t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      title: 'Repetition Number',
      description: 'The repetition number of the experiment run',
    }),
    start_time: t.Date({
      title: 'Start Time',
      description: 'The start time of the experiment run',
    }),
    end_time: t.Date({ title: 'End Time', description: 'The end time of the experiment run' }),
    trace_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Trace Id',
        description: 'The ID of the corresponding trace (if one exists)',
      }),
    ),
    error: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Error',
        description: 'Optional error message if the experiment run encountered an error',
      }),
    ),
  },
  { title: 'CreateExperimentRunRequestBody' },
)

export const CreateExperimentRunResponseBodyDataSchema = t.Object(
  { id: t.String({ title: 'Id', description: 'The ID of the newly created experiment run' }) },
  { title: 'CreateExperimentRunResponseBodyData' },
)

export const CreateExperimentRunResponseBodySchema = t.Object(
  { data: CreateExperimentRunResponseBodyDataSchema },
  { title: 'CreateExperimentRunResponseBody' },
)

export const CreateProjectRequestBodySchema = t.Object(
  {
    name: t.String({ minLength: 1, title: 'Name' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
  },
  { title: 'CreateProjectRequestBody' },
)

export const ProjectSchema = t.Object(
  {
    name: t.String({ minLength: 1, title: 'Name' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    id: t.String({ title: 'Id' }),
  },
  { title: 'Project' },
)

export const CreateProjectResponseBodySchema = t.Object(
  { data: ProjectSchema },
  { title: 'CreateProjectResponseBody' },
)

export const IdentifierSchema = t.String({
  pattern: '^[a-z0-9]([_a-z0-9-]*[a-z0-9])?$',
  title: 'Identifier',
})

export const PromptDataSchema = t.Object(
  {
    name: IdentifierSchema,
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    source_prompt_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Source Prompt Id' })),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Metadata' })),
  },
  { title: 'PromptData' },
)

export const TextContentPartSchema = t.Object(
  { type: t.Literal('text', { title: 'Type' }), text: t.String({ title: 'Text' }) },
  { additionalProperties: false, title: 'TextContentPart' },
)

export const ToolCallFunctionSchema = t.Object(
  {
    type: t.Literal('function', { title: 'Type' }),
    name: t.String({ title: 'Name' }),
    arguments: t.String({ title: 'Arguments' }),
  },
  { additionalProperties: false, title: 'ToolCallFunction' },
)

export const ToolCallContentPartSchema = t.Object(
  {
    type: t.Literal('tool_call', { title: 'Type' }),
    tool_call_id: t.String({ title: 'Tool Call Id' }),
    tool_call: ToolCallFunctionSchema,
  },
  { additionalProperties: false, title: 'ToolCallContentPart' },
)

export const ToolResultContentPartSchema = t.Object(
  {
    type: t.Literal('tool_result', { title: 'Type' }),
    tool_call_id: t.String({ title: 'Tool Call Id' }),
    tool_result: t.Union(
      [
        t.Boolean(),
        t.Integer({ maximum: 9007199254740991 }),
        t.Number(),
        t.String(),
        t.Object({}),
        t.Array(t.Unknown()),
        t.Null(),
      ],
      { title: 'Tool Result' },
    ),
  },
  { additionalProperties: false, title: 'ToolResultContentPart' },
)

export const PromptMessageSchema = t.Object(
  {
    role: t.UnionEnum(['user', 'assistant', 'model', 'ai', 'tool', 'system', 'developer'], {
      title: 'Role',
      default: undefined,
    }),
    content: t.Union(
      [
        t.String(),
        t.Array(
          t.Union([TextContentPartSchema, ToolCallContentPartSchema, ToolResultContentPartSchema]),
          { minItems: 1 },
        ),
      ],
      { title: 'Content' },
    ),
  },
  { additionalProperties: false, title: 'PromptMessage' },
)

export const PromptChatTemplateSchema = t.Object(
  {
    type: t.Literal('chat', { title: 'Type' }),
    messages: t.Array(PromptMessageSchema, { title: 'Messages' }),
  },
  { additionalProperties: false, title: 'PromptChatTemplate' },
)

export const PromptStringTemplateSchema = t.Object(
  { type: t.Literal('string', { title: 'Type' }), template: t.String({ title: 'Template' }) },
  { additionalProperties: false, title: 'PromptStringTemplate' },
)

export const PromptTemplateTypeSchema = t.UnionEnum(['STR', 'CHAT'], {
  title: 'PromptTemplateType',
  default: undefined,
})

export const PromptTemplateFormatSchema = t.UnionEnum(['MUSTACHE', 'F_STRING', 'NONE'], {
  title: 'PromptTemplateFormat',
  default: undefined,
})

export const PromptOpenAIInvocationParametersContentSchema = t.Object(
  {
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' })),
    max_completion_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Completion Tokens' }),
    ),
    frequency_penalty: t.Optional(t.Number({ title: 'Frequency Penalty' })),
    presence_penalty: t.Optional(t.Number({ title: 'Presence Penalty' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    seed: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Seed' })),
    stop: t.Optional(t.Array(t.String(), { title: 'Stop' })),
    reasoning_effort: t.Optional(
      t.UnionEnum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'], {
        title: 'Reasoning Effort',
        default: undefined,
      }),
    ),
    extra_body: t.Optional(t.Object({}, { title: 'Extra Body' })),
  },
  { additionalProperties: false, title: 'PromptOpenAIInvocationParametersContent' },
)

export const PromptOpenAIInvocationParametersSchema = t.Object(
  {
    type: t.Literal('openai', { title: 'Type' }),
    openai: PromptOpenAIInvocationParametersContentSchema,
  },
  { additionalProperties: false, title: 'PromptOpenAIInvocationParameters' },
)

export const PromptAzureOpenAIInvocationParametersContentSchema = t.Object(
  {
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' })),
    max_completion_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Completion Tokens' }),
    ),
    frequency_penalty: t.Optional(t.Number({ title: 'Frequency Penalty' })),
    presence_penalty: t.Optional(t.Number({ title: 'Presence Penalty' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    seed: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Seed' })),
    stop: t.Optional(t.Array(t.String(), { title: 'Stop' })),
    reasoning_effort: t.Optional(
      t.UnionEnum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'], {
        title: 'Reasoning Effort',
        default: undefined,
      }),
    ),
    extra_body: t.Optional(t.Object({}, { title: 'Extra Body' })),
  },
  { additionalProperties: false, title: 'PromptAzureOpenAIInvocationParametersContent' },
)

export const PromptAzureOpenAIInvocationParametersSchema = t.Object(
  {
    type: t.Literal('azure_openai', { title: 'Type' }),
    azure_openai: PromptAzureOpenAIInvocationParametersContentSchema,
  },
  { additionalProperties: false, title: 'PromptAzureOpenAIInvocationParameters' },
)

export const PromptAnthropicOutputConfigSchema = t.Object(
  {
    effort: t.Optional(
      t.UnionEnum(['low', 'medium', 'high', 'xhigh', 'max'], {
        title: 'Effort',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, title: 'PromptAnthropicOutputConfig' },
)

export const PromptAnthropicThinkingConfigDisabledSchema = t.Object(
  { type: t.Literal('disabled', { title: 'Type' }) },
  { additionalProperties: false, title: 'PromptAnthropicThinkingConfigDisabled' },
)

export const PromptAnthropicThinkingConfigEnabledSchema = t.Object(
  {
    type: t.Literal('enabled', { title: 'Type' }),
    budget_tokens: t.Integer({ minimum: 1024, maximum: 9007199254740991, title: 'Budget Tokens' }),
    display: t.Optional(
      t.UnionEnum(['summarized', 'omitted'], { title: 'Display', default: undefined }),
    ),
  },
  { additionalProperties: false, title: 'PromptAnthropicThinkingConfigEnabled' },
)

export const PromptAnthropicThinkingConfigAdaptiveSchema = t.Object(
  {
    type: t.Literal('adaptive', { title: 'Type' }),
    display: t.Optional(
      t.UnionEnum(['summarized', 'omitted'], { title: 'Display', default: undefined }),
    ),
  },
  { additionalProperties: false, title: 'PromptAnthropicThinkingConfigAdaptive' },
)

export const PromptAnthropicInvocationParametersContentSchema = t.Object(
  {
    max_tokens: t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' }),
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    stop_sequences: t.Optional(t.Array(t.String(), { title: 'Stop Sequences' })),
    output_config: t.Optional(PromptAnthropicOutputConfigSchema),
    thinking: t.Optional(
      t.Union(
        [
          PromptAnthropicThinkingConfigDisabledSchema,
          PromptAnthropicThinkingConfigEnabledSchema,
          PromptAnthropicThinkingConfigAdaptiveSchema,
        ],
        { title: 'Thinking' },
      ),
    ),
    extra_body: t.Optional(t.Object({}, { title: 'Extra Body' })),
  },
  { additionalProperties: false, title: 'PromptAnthropicInvocationParametersContent' },
)

export const PromptAnthropicInvocationParametersSchema = t.Object(
  {
    type: t.Literal('anthropic', { title: 'Type' }),
    anthropic: PromptAnthropicInvocationParametersContentSchema,
  },
  { additionalProperties: false, title: 'PromptAnthropicInvocationParameters' },
)

export const PromptGoogleThinkingConfigSchema = t.Object(
  {
    thinking_budget: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Thinking Budget' })),
    thinking_level: t.Optional(
      t.UnionEnum(['minimal', 'low', 'medium', 'high'], {
        title: 'Thinking Level',
        default: undefined,
      }),
    ),
    include_thoughts: t.Optional(t.Boolean({ title: 'Include Thoughts' })),
  },
  { additionalProperties: false, title: 'PromptGoogleThinkingConfig' },
)

export const PromptGoogleInvocationParametersContentSchema = t.Object(
  {
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    max_output_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Output Tokens' }),
    ),
    stop_sequences: t.Optional(t.Array(t.String(), { title: 'Stop Sequences' })),
    presence_penalty: t.Optional(t.Number({ title: 'Presence Penalty' })),
    frequency_penalty: t.Optional(t.Number({ title: 'Frequency Penalty' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    top_k: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Top K' })),
    thinking_config: t.Optional(PromptGoogleThinkingConfigSchema),
  },
  { additionalProperties: false, title: 'PromptGoogleInvocationParametersContent' },
)

export const PromptGoogleInvocationParametersSchema = t.Object(
  {
    type: t.Literal('google', { title: 'Type' }),
    google: PromptGoogleInvocationParametersContentSchema,
  },
  { additionalProperties: false, title: 'PromptGoogleInvocationParameters' },
)

export const PromptDeepSeekInvocationParametersContentSchema = t.Object(
  {
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' })),
    max_completion_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Completion Tokens' }),
    ),
    frequency_penalty: t.Optional(t.Number({ title: 'Frequency Penalty' })),
    presence_penalty: t.Optional(t.Number({ title: 'Presence Penalty' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    seed: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Seed' })),
    stop: t.Optional(t.Array(t.String(), { title: 'Stop' })),
    reasoning_effort: t.Optional(
      t.UnionEnum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'], {
        title: 'Reasoning Effort',
        default: undefined,
      }),
    ),
    extra_body: t.Optional(t.Object({}, { title: 'Extra Body' })),
  },
  { additionalProperties: false, title: 'PromptDeepSeekInvocationParametersContent' },
)

export const PromptDeepSeekInvocationParametersSchema = t.Object(
  {
    type: t.Literal('deepseek', { title: 'Type' }),
    deepseek: PromptDeepSeekInvocationParametersContentSchema,
  },
  { additionalProperties: false, title: 'PromptDeepSeekInvocationParameters' },
)

export const PromptXAIInvocationParametersContentSchema = t.Object(
  {
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' })),
    max_completion_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Completion Tokens' }),
    ),
    frequency_penalty: t.Optional(t.Number({ title: 'Frequency Penalty' })),
    presence_penalty: t.Optional(t.Number({ title: 'Presence Penalty' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    seed: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Seed' })),
    stop: t.Optional(t.Array(t.String(), { title: 'Stop' })),
    reasoning_effort: t.Optional(
      t.UnionEnum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'], {
        title: 'Reasoning Effort',
        default: undefined,
      }),
    ),
    extra_body: t.Optional(t.Object({}, { title: 'Extra Body' })),
  },
  { additionalProperties: false, title: 'PromptXAIInvocationParametersContent' },
)

export const PromptXAIInvocationParametersSchema = t.Object(
  { type: t.Literal('xai', { title: 'Type' }), xai: PromptXAIInvocationParametersContentSchema },
  { additionalProperties: false, title: 'PromptXAIInvocationParameters' },
)

export const PromptOllamaInvocationParametersContentSchema = t.Object(
  {
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' })),
    max_completion_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Completion Tokens' }),
    ),
    frequency_penalty: t.Optional(t.Number({ title: 'Frequency Penalty' })),
    presence_penalty: t.Optional(t.Number({ title: 'Presence Penalty' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    seed: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Seed' })),
    stop: t.Optional(t.Array(t.String(), { title: 'Stop' })),
    reasoning_effort: t.Optional(
      t.UnionEnum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'], {
        title: 'Reasoning Effort',
        default: undefined,
      }),
    ),
    extra_body: t.Optional(t.Object({}, { title: 'Extra Body' })),
  },
  { additionalProperties: false, title: 'PromptOllamaInvocationParametersContent' },
)

export const PromptOllamaInvocationParametersSchema = t.Object(
  {
    type: t.Literal('ollama', { title: 'Type' }),
    ollama: PromptOllamaInvocationParametersContentSchema,
  },
  { additionalProperties: false, title: 'PromptOllamaInvocationParameters' },
)

export const PromptAwsInvocationParametersContentSchema = t.Object(
  {
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' })),
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    stop_sequences: t.Optional(t.Array(t.String(), { title: 'Stop Sequences' })),
  },
  { additionalProperties: false, title: 'PromptAwsInvocationParametersContent' },
)

export const PromptAwsInvocationParametersSchema = t.Object(
  { type: t.Literal('aws', { title: 'Type' }), aws: PromptAwsInvocationParametersContentSchema },
  { additionalProperties: false, title: 'PromptAwsInvocationParameters' },
)

export const PromptCerebrasInvocationParametersContentSchema = t.Object(
  {
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' })),
    max_completion_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Completion Tokens' }),
    ),
    frequency_penalty: t.Optional(t.Number({ title: 'Frequency Penalty' })),
    presence_penalty: t.Optional(t.Number({ title: 'Presence Penalty' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    seed: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Seed' })),
    stop: t.Optional(t.Array(t.String(), { title: 'Stop' })),
    reasoning_effort: t.Optional(
      t.UnionEnum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'], {
        title: 'Reasoning Effort',
        default: undefined,
      }),
    ),
    extra_body: t.Optional(t.Object({}, { title: 'Extra Body' })),
  },
  { additionalProperties: false, title: 'PromptCerebrasInvocationParametersContent' },
)

export const PromptCerebrasInvocationParametersSchema = t.Object(
  {
    type: t.Literal('cerebras', { title: 'Type' }),
    cerebras: PromptCerebrasInvocationParametersContentSchema,
  },
  { additionalProperties: false, title: 'PromptCerebrasInvocationParameters' },
)

export const PromptFireworksInvocationParametersContentSchema = t.Object(
  {
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' })),
    max_completion_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Completion Tokens' }),
    ),
    frequency_penalty: t.Optional(t.Number({ title: 'Frequency Penalty' })),
    presence_penalty: t.Optional(t.Number({ title: 'Presence Penalty' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    seed: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Seed' })),
    stop: t.Optional(t.Array(t.String(), { title: 'Stop' })),
    reasoning_effort: t.Optional(
      t.UnionEnum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'], {
        title: 'Reasoning Effort',
        default: undefined,
      }),
    ),
    extra_body: t.Optional(t.Object({}, { title: 'Extra Body' })),
  },
  { additionalProperties: false, title: 'PromptFireworksInvocationParametersContent' },
)

export const PromptFireworksInvocationParametersSchema = t.Object(
  {
    type: t.Literal('fireworks', { title: 'Type' }),
    fireworks: PromptFireworksInvocationParametersContentSchema,
  },
  { additionalProperties: false, title: 'PromptFireworksInvocationParameters' },
)

export const PromptGroqInvocationParametersContentSchema = t.Object(
  {
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' })),
    max_completion_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Completion Tokens' }),
    ),
    frequency_penalty: t.Optional(t.Number({ title: 'Frequency Penalty' })),
    presence_penalty: t.Optional(t.Number({ title: 'Presence Penalty' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    seed: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Seed' })),
    stop: t.Optional(t.Array(t.String(), { title: 'Stop' })),
    reasoning_effort: t.Optional(
      t.UnionEnum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'], {
        title: 'Reasoning Effort',
        default: undefined,
      }),
    ),
    extra_body: t.Optional(t.Object({}, { title: 'Extra Body' })),
  },
  { additionalProperties: false, title: 'PromptGroqInvocationParametersContent' },
)

export const PromptGroqInvocationParametersSchema = t.Object(
  { type: t.Literal('groq', { title: 'Type' }), groq: PromptGroqInvocationParametersContentSchema },
  { additionalProperties: false, title: 'PromptGroqInvocationParameters' },
)

export const PromptMoonshotInvocationParametersContentSchema = t.Object(
  {
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' })),
    max_completion_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Completion Tokens' }),
    ),
    frequency_penalty: t.Optional(t.Number({ title: 'Frequency Penalty' })),
    presence_penalty: t.Optional(t.Number({ title: 'Presence Penalty' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    seed: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Seed' })),
    stop: t.Optional(t.Array(t.String(), { title: 'Stop' })),
    reasoning_effort: t.Optional(
      t.UnionEnum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'], {
        title: 'Reasoning Effort',
        default: undefined,
      }),
    ),
    extra_body: t.Optional(t.Object({}, { title: 'Extra Body' })),
  },
  { additionalProperties: false, title: 'PromptMoonshotInvocationParametersContent' },
)

export const PromptMoonshotInvocationParametersSchema = t.Object(
  {
    type: t.Literal('moonshot', { title: 'Type' }),
    moonshot: PromptMoonshotInvocationParametersContentSchema,
  },
  { additionalProperties: false, title: 'PromptMoonshotInvocationParameters' },
)

export const PromptPerplexityInvocationParametersContentSchema = t.Object(
  {
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' })),
    max_completion_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Completion Tokens' }),
    ),
    frequency_penalty: t.Optional(t.Number({ title: 'Frequency Penalty' })),
    presence_penalty: t.Optional(t.Number({ title: 'Presence Penalty' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    seed: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Seed' })),
    stop: t.Optional(t.Array(t.String(), { title: 'Stop' })),
    reasoning_effort: t.Optional(
      t.UnionEnum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'], {
        title: 'Reasoning Effort',
        default: undefined,
      }),
    ),
    extra_body: t.Optional(t.Object({}, { title: 'Extra Body' })),
  },
  { additionalProperties: false, title: 'PromptPerplexityInvocationParametersContent' },
)

export const PromptPerplexityInvocationParametersSchema = t.Object(
  {
    type: t.Literal('perplexity', { title: 'Type' }),
    perplexity: PromptPerplexityInvocationParametersContentSchema,
  },
  { additionalProperties: false, title: 'PromptPerplexityInvocationParameters' },
)

export const PromptTogetherInvocationParametersContentSchema = t.Object(
  {
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' })),
    max_completion_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Completion Tokens' }),
    ),
    frequency_penalty: t.Optional(t.Number({ title: 'Frequency Penalty' })),
    presence_penalty: t.Optional(t.Number({ title: 'Presence Penalty' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    seed: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Seed' })),
    stop: t.Optional(t.Array(t.String(), { title: 'Stop' })),
    reasoning_effort: t.Optional(
      t.UnionEnum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'], {
        title: 'Reasoning Effort',
        default: undefined,
      }),
    ),
    extra_body: t.Optional(t.Object({}, { title: 'Extra Body' })),
  },
  { additionalProperties: false, title: 'PromptTogetherInvocationParametersContent' },
)

export const PromptTogetherInvocationParametersSchema = t.Object(
  {
    type: t.Literal('together', { title: 'Type' }),
    together: PromptTogetherInvocationParametersContentSchema,
  },
  { additionalProperties: false, title: 'PromptTogetherInvocationParameters' },
)

export const PromptZAIInvocationParametersContentSchema = t.Object(
  {
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' })),
    max_completion_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Completion Tokens' }),
    ),
    frequency_penalty: t.Optional(t.Number({ title: 'Frequency Penalty' })),
    presence_penalty: t.Optional(t.Number({ title: 'Presence Penalty' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    seed: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Seed' })),
    stop: t.Optional(t.Array(t.String(), { title: 'Stop' })),
    reasoning_effort: t.Optional(
      t.UnionEnum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'], {
        title: 'Reasoning Effort',
        default: undefined,
      }),
    ),
    extra_body: t.Optional(t.Object({}, { title: 'Extra Body' })),
  },
  { additionalProperties: false, title: 'PromptZAIInvocationParametersContent' },
)

export const PromptZAIInvocationParametersSchema = t.Object(
  { type: t.Literal('zai', { title: 'Type' }), zai: PromptZAIInvocationParametersContentSchema },
  { additionalProperties: false, title: 'PromptZAIInvocationParameters' },
)

export const PromptMetaInvocationParametersContentSchema = t.Object(
  {
    temperature: t.Optional(t.Number({ title: 'Temperature' })),
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Max Tokens' })),
    max_completion_tokens: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Max Completion Tokens' }),
    ),
    frequency_penalty: t.Optional(t.Number({ title: 'Frequency Penalty' })),
    presence_penalty: t.Optional(t.Number({ title: 'Presence Penalty' })),
    top_p: t.Optional(t.Number({ title: 'Top P' })),
    seed: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Seed' })),
    stop: t.Optional(t.Array(t.String(), { title: 'Stop' })),
    reasoning_effort: t.Optional(
      t.UnionEnum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'], {
        title: 'Reasoning Effort',
        default: undefined,
      }),
    ),
    extra_body: t.Optional(t.Object({}, { title: 'Extra Body' })),
  },
  { additionalProperties: false, title: 'PromptMetaInvocationParametersContent' },
)

export const PromptMetaInvocationParametersSchema = t.Object(
  { type: t.Literal('meta', { title: 'Type' }), meta: PromptMetaInvocationParametersContentSchema },
  { additionalProperties: false, title: 'PromptMetaInvocationParameters' },
)

export const PromptToolFunctionDefinitionSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    description: t.Optional(t.String({ title: 'Description' })),
    parameters: t.Optional(t.Object({}, { title: 'Parameters' })),
    strict: t.Optional(t.Boolean({ title: 'Strict' })),
  },
  { additionalProperties: false, title: 'PromptToolFunctionDefinition' },
)

export const PromptToolFunctionSchema = t.Object(
  { type: t.Literal('function', { title: 'Type' }), function: PromptToolFunctionDefinitionSchema },
  { additionalProperties: false, title: 'PromptToolFunction' },
)

export const PromptToolRawSchema = t.Object(
  { type: t.Literal('raw', { title: 'Type' }), raw: t.Object({}, { title: 'Raw' }) },
  { additionalProperties: false, title: 'PromptToolRaw' },
)

export const PromptToolChoiceNoneSchema = t.Object(
  { type: t.Literal('none', { title: 'Type' }) },
  { additionalProperties: false, title: 'PromptToolChoiceNone' },
)

export const PromptToolChoiceZeroOrMoreSchema = t.Object(
  { type: t.Literal('zero_or_more', { title: 'Type' }) },
  { additionalProperties: false, title: 'PromptToolChoiceZeroOrMore' },
)

export const PromptToolChoiceOneOrMoreSchema = t.Object(
  { type: t.Literal('one_or_more', { title: 'Type' }) },
  { additionalProperties: false, title: 'PromptToolChoiceOneOrMore' },
)

export const PromptToolChoiceSpecificFunctionToolSchema = t.Object(
  {
    type: t.Literal('specific_function', { title: 'Type' }),
    function_name: t.String({ title: 'Function Name' }),
  },
  { additionalProperties: false, title: 'PromptToolChoiceSpecificFunctionTool' },
)

export const PromptToolsSchema = t.Object(
  {
    type: t.Literal('tools', { title: 'Type' }),
    tools: t.Array(t.Union([PromptToolFunctionSchema, PromptToolRawSchema]), {
      minItems: 1,
      title: 'Tools',
    }),
    tool_choice: t.Optional(
      t.Union(
        [
          PromptToolChoiceNoneSchema,
          PromptToolChoiceZeroOrMoreSchema,
          PromptToolChoiceOneOrMoreSchema,
          PromptToolChoiceSpecificFunctionToolSchema,
        ],
        { title: 'Tool Choice' },
      ),
    ),
    disable_parallel_tool_calls: t.Optional(t.Boolean({ title: 'Disable Parallel Tool Calls' })),
  },
  { additionalProperties: false, title: 'PromptTools' },
)

export const PromptResponseFormatJSONSchemaDefinitionSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    description: t.Optional(t.String({ title: 'Description' })),
    schema: t.Optional(t.Object({}, { title: 'Schema' })),
    strict: t.Optional(t.Boolean({ title: 'Strict' })),
  },
  { additionalProperties: false, title: 'PromptResponseFormatJSONSchemaDefinition' },
)

export const PromptResponseFormatJSONSchemaSchema = t.Object(
  {
    type: t.Literal('json_schema', { title: 'Type' }),
    json_schema: PromptResponseFormatJSONSchemaDefinitionSchema,
  },
  { additionalProperties: false, title: 'PromptResponseFormatJSONSchema' },
)

export const PromptVersionDataSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    metadata: t.Optional(
      t.Object(
        {},
        { title: 'Metadata', description: 'Arbitrary JSON metadata for the prompt version.' },
      ),
    ),
    model_provider: ModelProviderSchema,
    model_name: t.String({ title: 'Model Name' }),
    template: t.Union([PromptChatTemplateSchema, PromptStringTemplateSchema], {
      title: 'Template',
    }),
    template_type: PromptTemplateTypeSchema,
    template_format: PromptTemplateFormatSchema,
    invocation_parameters: t.Union(
      [
        PromptOpenAIInvocationParametersSchema,
        PromptAzureOpenAIInvocationParametersSchema,
        PromptAnthropicInvocationParametersSchema,
        PromptGoogleInvocationParametersSchema,
        PromptDeepSeekInvocationParametersSchema,
        PromptXAIInvocationParametersSchema,
        PromptOllamaInvocationParametersSchema,
        PromptAwsInvocationParametersSchema,
        PromptCerebrasInvocationParametersSchema,
        PromptFireworksInvocationParametersSchema,
        PromptGroqInvocationParametersSchema,
        PromptMoonshotInvocationParametersSchema,
        PromptPerplexityInvocationParametersSchema,
        PromptTogetherInvocationParametersSchema,
        PromptZAIInvocationParametersSchema,
        PromptMetaInvocationParametersSchema,
      ],
      { title: 'Invocation Parameters' },
    ),
    tools: t.Optional(t.Union([PromptToolsSchema, t.Null()])),
    response_format: t.Optional(
      t.Union([PromptResponseFormatJSONSchemaSchema, t.Null()], { title: 'Response Format' }),
    ),
  },
  { title: 'PromptVersionData' },
)

export const CreatePromptRequestBodySchema = t.Object(
  { prompt: PromptDataSchema, version: PromptVersionDataSchema },
  { title: 'CreatePromptRequestBody' },
)

export const PromptVersionSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    metadata: t.Optional(
      t.Object(
        {},
        { title: 'Metadata', description: 'Arbitrary JSON metadata for the prompt version.' },
      ),
    ),
    model_provider: ModelProviderSchema,
    model_name: t.String({ title: 'Model Name' }),
    template: t.Union([PromptChatTemplateSchema, PromptStringTemplateSchema], {
      title: 'Template',
    }),
    template_type: PromptTemplateTypeSchema,
    template_format: PromptTemplateFormatSchema,
    invocation_parameters: t.Union(
      [
        PromptOpenAIInvocationParametersSchema,
        PromptAzureOpenAIInvocationParametersSchema,
        PromptAnthropicInvocationParametersSchema,
        PromptGoogleInvocationParametersSchema,
        PromptDeepSeekInvocationParametersSchema,
        PromptXAIInvocationParametersSchema,
        PromptOllamaInvocationParametersSchema,
        PromptAwsInvocationParametersSchema,
        PromptCerebrasInvocationParametersSchema,
        PromptFireworksInvocationParametersSchema,
        PromptGroqInvocationParametersSchema,
        PromptMoonshotInvocationParametersSchema,
        PromptPerplexityInvocationParametersSchema,
        PromptTogetherInvocationParametersSchema,
        PromptZAIInvocationParametersSchema,
        PromptMetaInvocationParametersSchema,
      ],
      { title: 'Invocation Parameters' },
    ),
    tools: t.Optional(t.Union([PromptToolsSchema, t.Null()])),
    response_format: t.Optional(
      t.Union([PromptResponseFormatJSONSchemaSchema, t.Null()], { title: 'Response Format' }),
    ),
    id: t.String({ title: 'Id' }),
    created_at: t.Date({
      title: 'Created At',
      description: 'The creation timestamp of the prompt version.',
    }),
  },
  { title: 'PromptVersion' },
)

export const CreatePromptResponseBodySchema = t.Object(
  { data: PromptVersionSchema },
  { title: 'CreatePromptResponseBody' },
)

export const PromptVersionTagDataSchema = t.Object(
  {
    name: IdentifierSchema,
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
  },
  { title: 'PromptVersionTagData' },
)

export const CreatePromptVersionRequestBodySchema = t.Object(
  {
    version: PromptVersionDataSchema,
    tags: t.Optional(t.Union([t.Array(PromptVersionTagDataSchema), t.Null()], { title: 'Tags' })),
  },
  { title: 'CreatePromptVersionRequestBody' },
)

export const CreatePromptVersionResponseBodySchema = t.Object(
  { data: PromptVersionSchema },
  { title: 'CreatePromptVersionResponseBody' },
)

export const SessionNoteDataSchema = t.Object(
  {
    session_id: t.String({ minLength: 1, title: 'Session Id', description: 'Session ID' }),
    note: t.String({
      minLength: 1,
      title: 'Note',
      description: 'The note text to add to the session',
    }),
    identifier: t.Optional(
      t.String({
        title: 'Identifier',
        description:
          "Optional caller-supplied identifier. When non-empty, the note is upserted on (session_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-session-note:<uuid>' identifier so each call appends a new note.",
        default: '',
      }),
    ),
  },
  { title: 'SessionNoteData' },
)

export const CreateSessionNoteRequestBodySchema = t.Object(
  { data: SessionNoteDataSchema },
  { title: 'CreateSessionNoteRequestBody' },
)

export const CreateSessionNoteResponseBodySchema = t.Object(
  { data: InsertedSessionAnnotationSchema },
  { title: 'CreateSessionNoteResponseBody' },
)

export const SpanNoteDataSchema = t.Object(
  {
    span_id: t.String({
      minLength: 1,
      title: 'Span Id',
      description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)',
    }),
    note: t.String({
      minLength: 1,
      title: 'Note',
      description: 'The note text to add to the span',
    }),
    identifier: t.Optional(
      t.String({
        title: 'Identifier',
        description:
          "Optional caller-supplied identifier. When non-empty, the note is upserted on (span_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-span-note:<uuid>' identifier so each call appends a new note.",
        default: '',
      }),
    ),
  },
  { title: 'SpanNoteData' },
)

export const CreateSpanNoteRequestBodySchema = t.Object(
  { data: SpanNoteDataSchema },
  { title: 'CreateSpanNoteRequestBody' },
)

export const CreateSpanNoteResponseBodySchema = t.Object(
  { data: InsertedSpanAnnotationSchema },
  { title: 'CreateSpanNoteResponseBody' },
)

export const SpanContextSchema = t.Object(
  {
    trace_id: t.String({ title: 'Trace Id', description: 'OpenTelemetry trace ID' }),
    span_id: t.String({ title: 'Span Id', description: 'OpenTelemetry span ID' }),
  },
  {
    examples: [{ span_id: '1a2b3c4d5e6f7a8b', trace_id: 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4' }],
    title: 'SpanContext',
  },
)

export const SpanEventSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'Name of the event' }),
    timestamp: t.Date({
      title: 'Timestamp',
      description: 'When the event occurred (must be timezone-aware)',
    }),
    attributes: t.Optional(t.Object({}, { title: 'Attributes', description: 'Event attributes' })),
  },
  {
    examples: [
      {
        attributes: { 'exception.message': 'Connection refused' },
        name: 'exception',
        timestamp: '2024-01-01T12:00:00Z',
      },
    ],
    title: 'SpanEvent',
  },
)

export const SpanSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        title: 'Id',
        description: 'Span Global ID, distinct from the OpenTelemetry span ID',
        default: '',
      }),
    ),
    name: t.String({ title: 'Name', description: 'Name of the span operation' }),
    context: SpanContextSchema,
    span_kind: t.String({
      title: 'Span Kind',
      description: 'Type of work that the span encapsulates',
    }),
    parent_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Parent Id',
        description: 'OpenTelemetry span ID of the parent span',
      }),
    ),
    start_time: t.Date({
      title: 'Start Time',
      description: 'Start time of the span (must be timezone-aware)',
    }),
    end_time: t.Date({
      title: 'End Time',
      description: 'End time of the span (must be timezone-aware)',
    }),
    status_code: t.String({ title: 'Status Code', description: 'Status code of the span' }),
    status_message: t.Optional(
      t.String({ title: 'Status Message', description: 'Status message', default: '' }),
    ),
    attributes: t.Optional(t.Object({}, { title: 'Attributes', description: 'Span attributes' })),
    events: t.Optional(t.Array(SpanEventSchema, { title: 'Events', description: 'Span events' })),
  },
  {
    examples: [
      {
        attributes: {
          'llm.model_name': 'gpt-4',
          'llm.token_count.completion': 50,
          'llm.token_count.prompt': 100,
        },
        context: { span_id: '1a2b3c4d5e6f7a8b', trace_id: 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4' },
        end_time: '2024-01-01T12:00:01Z',
        events: [],
        name: 'llm_call',
        span_kind: 'LLM',
        start_time: '2024-01-01T12:00:00Z',
        status_code: 'OK',
        status_message: '',
      },
    ],
    title: 'Span',
  },
)

export const CreateSpansRequestBodySchema = t.Object(
  { data: t.Array(SpanSchema, { title: 'Data' }) },
  { title: 'CreateSpansRequestBody' },
)

export const CreateSpansResponseBodySchema = t.Object(
  {
    total_received: t.Integer({
      maximum: 9007199254740991,
      title: 'Total Received',
      description: 'Total number of spans received',
    }),
    total_queued: t.Integer({
      maximum: 9007199254740991,
      title: 'Total Queued',
      description: 'Number of spans successfully queued for insertion',
    }),
  },
  { title: 'CreateSpansResponseBody' },
)

export const TraceNoteDataSchema = t.Object(
  {
    trace_id: t.String({
      minLength: 1,
      title: 'Trace Id',
      description: 'OpenTelemetry Trace ID (hex format w/o 0x prefix)',
    }),
    note: t.String({
      minLength: 1,
      title: 'Note',
      description: 'The note text to add to the trace',
    }),
    identifier: t.Optional(
      t.String({
        title: 'Identifier',
        description:
          "Optional caller-supplied identifier. When non-empty, the note is upserted on (trace_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-trace-note:<uuid>' identifier so each call appends a new note.",
        default: '',
      }),
    ),
  },
  { title: 'TraceNoteData' },
)

export const CreateTraceNoteRequestBodySchema = t.Object(
  { data: TraceNoteDataSchema },
  { title: 'CreateTraceNoteRequestBody' },
)

export const CreateTraceNoteResponseBodySchema = t.Object(
  { data: InsertedTraceAnnotationSchema },
  { title: 'CreateTraceNoteResponseBody' },
)

export const LocalUserDataSchema = t.Object(
  {
    email: t.String({ title: 'Email' }),
    username: t.String({ title: 'Username' }),
    role: t.UnionEnum(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER'], {
      title: 'Role',
      default: undefined,
    }),
    auth_method: t.Literal('LOCAL', { title: 'Auth Method' }),
    password: t.Optional(t.String({ title: 'Password' })),
  },
  { title: 'LocalUserData' },
)

export const OAuth2UserDataSchema = t.Object(
  {
    email: t.String({ title: 'Email' }),
    username: t.String({ title: 'Username' }),
    role: t.UnionEnum(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER'], {
      title: 'Role',
      default: undefined,
    }),
    auth_method: t.Literal('OAUTH2', { title: 'Auth Method' }),
    oauth2_client_id: t.Optional(t.String({ title: 'Oauth2 Client Id' })),
    oauth2_user_id: t.Optional(t.String({ title: 'Oauth2 User Id' })),
  },
  { title: 'OAuth2UserData' },
)

export const LDAPUserDataSchema = t.Object(
  {
    email: t.String({ title: 'Email' }),
    username: t.String({ title: 'Username' }),
    role: t.UnionEnum(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER'], {
      title: 'Role',
      default: undefined,
    }),
    auth_method: t.Literal('LDAP', { title: 'Auth Method' }),
  },
  { title: 'LDAPUserData' },
)

export const CreateUserRequestBodySchema = t.Object(
  {
    user: t.Union([LocalUserDataSchema, OAuth2UserDataSchema, LDAPUserDataSchema], {
      title: 'User',
    }),
    send_welcome_email: t.Optional(t.Boolean({ title: 'Send Welcome Email', default: true })),
  },
  { title: 'CreateUserRequestBody' },
)

export const LocalUserSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    email: t.String({ title: 'Email' }),
    username: t.String({ title: 'Username' }),
    role: t.UnionEnum(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER'], {
      title: 'Role',
      default: undefined,
    }),
    auth_method: t.Literal('LOCAL', { title: 'Auth Method' }),
    password: t.Optional(t.String({ title: 'Password' })),
    password_needs_reset: t.Boolean({ title: 'Password Needs Reset' }),
  },
  { title: 'LocalUser' },
)

export const OAuth2UserSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    email: t.String({ title: 'Email' }),
    username: t.String({ title: 'Username' }),
    role: t.UnionEnum(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER'], {
      title: 'Role',
      default: undefined,
    }),
    auth_method: t.Literal('OAUTH2', { title: 'Auth Method' }),
    oauth2_client_id: t.Optional(t.String({ title: 'Oauth2 Client Id' })),
    oauth2_user_id: t.Optional(t.String({ title: 'Oauth2 User Id' })),
    profile_picture_url: t.Optional(t.String({ title: 'Profile Picture Url' })),
  },
  { title: 'OAuth2User' },
)

export const LDAPUserSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    email: t.String({ title: 'Email' }),
    username: t.String({ title: 'Username' }),
    role: t.UnionEnum(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER'], {
      title: 'Role',
      default: undefined,
    }),
    auth_method: t.Literal('LDAP', { title: 'Auth Method' }),
  },
  { title: 'LDAPUser' },
)

export const CreateUserResponseBodySchema = t.Object(
  { data: t.Union([LocalUserSchema, OAuth2UserSchema, LDAPUserSchema], { title: 'Data' }) },
  { title: 'CreateUserResponseBody' },
)

export const CustomModelProviderSchema = t.Object(
  {
    id: t.String({ title: 'Id', description: 'The ID of the custom provider.' }),
    name: t.String({ title: 'Name', description: 'The unique name of the custom provider.' }),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'An optional description of the custom provider.',
      }),
    ),
    provider: t.String({
      title: 'Provider',
      description:
        'The free-form provider label recorded on the custom provider. Unlike the `provider` of a built-in family, this is not drawn from a fixed set.',
    }),
    sdk: t.UnionEnum(['openai', 'azure_openai', 'anthropic', 'google_genai', 'aws_bedrock'], {
      title: 'Sdk',
      description: 'The SDK used to communicate with the custom provider.',
      default: undefined,
    }),
    created_at: t.Date({
      title: 'Created At',
      description: 'The time the custom provider was created.',
    }),
    updated_at: t.Date({
      title: 'Updated At',
      description: 'The time the custom provider was last updated.',
    }),
  },
  { title: 'CustomModelProvider' },
)

export const DatasetSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    name: t.String({ title: 'Name' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    metadata: t.Object({}, { title: 'Metadata' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    example_count: t.Integer({ maximum: 9007199254740991, title: 'Example Count' }),
  },
  { title: 'Dataset' },
)

export const DatasetExampleSourceSchema = t.Object(
  { span_id: t.String({ title: 'Span Id' }), span_node_id: t.String({ title: 'Span Node Id' }) },
  { title: 'DatasetExampleSource' },
)

export const DatasetExampleSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    node_id: t.String({ title: 'Node Id' }),
    input: t.Object({}, { title: 'Input' }),
    output: t.Object({}, { title: 'Output' }),
    metadata: t.Object({}, { title: 'Metadata' }),
    updated_at: t.Date({ title: 'Updated At' }),
    source: t.Optional(t.Union([DatasetExampleSourceSchema, t.Null()])),
  },
  { title: 'DatasetExample' },
)

export const DatasetVersionSchema = t.Object(
  {
    version_id: t.String({ title: 'Version Id' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    metadata: t.Object({}, { title: 'Metadata' }),
    created_at: t.Date({ title: 'Created At' }),
  },
  { title: 'DatasetVersion' },
)

export const DatasetWithExampleCountSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    name: t.String({ title: 'Name' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    metadata: t.Object({}, { title: 'Metadata' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    example_count: t.Integer({ maximum: 9007199254740991, title: 'Example Count' }),
  },
  { title: 'DatasetWithExampleCount' },
)

export const DeleteAnnotationConfigResponseBodySchema = t.Object(
  {
    data: t.Union(
      [
        CategoricalAnnotationConfigSchema,
        ContinuousAnnotationConfigSchema,
        FreeformAnnotationConfigSchema,
      ],
      { title: 'Data' },
    ),
  },
  { title: 'DeleteAnnotationConfigResponseBody' },
)

export const DeleteSessionsRequestBodySchema = t.Object(
  {
    session_identifiers: t.Array(t.String(), {
      title: 'Session Identifiers',
      description:
        'List of session identifiers to delete. All identifiers must be the same type: either all GlobalIDs or all user-provided session_id strings.',
    }),
  },
  { title: 'DeleteSessionsRequestBody' },
)

export const ExperimentEvaluationResultSchema = t.Object(
  {
    label: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Label',
        description: 'The label assigned by the evaluation',
      }),
    ),
    score: t.Optional(
      t.Union([t.Number(), t.Null()], {
        title: 'Score',
        description: 'The score assigned by the evaluation',
      }),
    ),
    explanation: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Explanation',
        description: 'Explanation of the evaluation result',
      }),
    ),
  },
  { title: 'ExperimentEvaluationResult' },
)

export const ExperimentRunSchema = t.Object(
  {
    dataset_example_id: t.String({
      title: 'Dataset Example Id',
      description: 'The ID of the dataset example used in the experiment run',
    }),
    output: t.Unknown(),
    repetition_number: t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      title: 'Repetition Number',
      description: 'The repetition number of the experiment run',
    }),
    start_time: t.Date({
      title: 'Start Time',
      description: 'The start time of the experiment run',
    }),
    end_time: t.Date({ title: 'End Time', description: 'The end time of the experiment run' }),
    trace_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Trace Id',
        description: 'The ID of the corresponding trace (if one exists)',
      }),
    ),
    error: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Error',
        description: 'Optional error message if the experiment run encountered an error',
      }),
    ),
    id: t.String({ title: 'Id', description: 'The ID of the experiment run' }),
    experiment_id: t.String({ title: 'Experiment Id', description: 'The ID of the experiment' }),
  },
  { title: 'ExperimentRun' },
)

export const ExperimentTagSchema = t.Object(
  {
    id: t.String({ title: 'Id', description: 'The node ID of the tag' }),
    name: t.String({ title: 'Name', description: 'The name of the tag' }),
    description: t.Union([t.String(), t.Null()], {
      title: 'Description',
      description: 'The description of the tag',
    }),
  },
  { title: 'ExperimentTag' },
)

export const GetAgentSessionResponseBodySchema = t.Object(
  { data: AgentSessionDataSchema },
  { title: 'GetAgentSessionResponseBody' },
)

export const UserApiKeySchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    name: t.String({ title: 'Name' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    created_at: t.Date({ title: 'Created At' }),
    expires_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Expires At' })),
    user: ApiKeyUserSchema,
  },
  { title: 'UserApiKey' },
)

export const GetAllUserApiKeysResponseBodySchema = t.Object(
  {
    data: t.Array(UserApiKeySchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'GetAllUserApiKeysResponseBody' },
)

export const GetAnnotationConfigResponseBodySchema = t.Object(
  {
    data: t.Union(
      [
        CategoricalAnnotationConfigSchema,
        ContinuousAnnotationConfigSchema,
        FreeformAnnotationConfigSchema,
      ],
      { title: 'Data' },
    ),
  },
  { title: 'GetAnnotationConfigResponseBody' },
)

export const GetAnnotationConfigsResponseBodySchema = t.Object(
  {
    data: t.Array(
      t.Union([
        CategoricalAnnotationConfigSchema,
        ContinuousAnnotationConfigSchema,
        FreeformAnnotationConfigSchema,
      ]),
      { title: 'Data' },
    ),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'GetAnnotationConfigsResponseBody' },
)

export const GetApiKeysResponseBodySchema = t.Object(
  { data: t.Array(ApiKeySchema, { title: 'Data' }) },
  { title: 'GetApiKeysResponseBody' },
)

export const GetCustomModelProvidersResponseBodySchema = t.Object(
  {
    data: t.Array(CustomModelProviderSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'GetCustomModelProvidersResponseBody' },
)

export const GetDatasetLabelResponseBodySchema = t.Object(
  { data: DatasetLabelSchema },
  { title: 'GetDatasetLabelResponseBody' },
)

export const GetDatasetLabelsResponseBodySchema = t.Object(
  {
    data: t.Array(DatasetLabelSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'GetDatasetLabelsResponseBody' },
)

export const GetDatasetResponseBodySchema = t.Object(
  { data: DatasetWithExampleCountSchema },
  { title: 'GetDatasetResponseBody' },
)

export const GetExperimentResponseBodySchema = t.Object(
  { data: ExperimentSchema },
  { title: 'GetExperimentResponseBody' },
)

export const IncompleteExperimentEvaluationSchema = t.Object(
  {
    experiment_run: ExperimentRunSchema,
    dataset_example: DatasetExampleSchema,
    evaluation_names: t.Array(t.String(), {
      title: 'Evaluation Names',
      description: 'List of evaluation names that are incomplete (either missing or failed)',
    }),
  },
  {
    title: 'IncompleteExperimentEvaluation',
    description: 'Information about an experiment run with incomplete evaluations',
  },
)

export const GetIncompleteEvaluationsResponseBodySchema = t.Object(
  {
    data: t.Array(IncompleteExperimentEvaluationSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'GetIncompleteEvaluationsResponseBody' },
)

export const IncompleteExperimentRunSchema = t.Object(
  {
    dataset_example: DatasetExampleSchema,
    repetition_numbers: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      title: 'Repetition Numbers',
      description: 'List of repetition numbers that need to be run',
    }),
  },
  {
    title: 'IncompleteExperimentRun',
    description: 'Information about incomplete runs for a dataset example',
  },
)

export const GetIncompleteExperimentRunsResponseBodySchema = t.Object(
  {
    data: t.Array(IncompleteExperimentRunSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'GetIncompleteExperimentRunsResponseBody' },
)

export const GetModelProvidersResponseBodySchema = t.Object(
  { data: t.Array(BuiltInModelProviderSchema, { title: 'Data' }) },
  { title: 'GetModelProvidersResponseBody' },
)

export const GetProjectAnnotationConfigsResponseBodySchema = t.Object(
  {
    data: t.Array(
      t.Union([
        CategoricalAnnotationConfigSchema,
        ContinuousAnnotationConfigSchema,
        FreeformAnnotationConfigSchema,
      ]),
      { title: 'Data' },
    ),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'GetProjectAnnotationConfigsResponseBody' },
)

export const GetProjectResponseBodySchema = t.Object(
  { data: ProjectSchema },
  { title: 'GetProjectResponseBody' },
)

export const GetProjectsResponseBodySchema = t.Object(
  {
    data: t.Array(ProjectSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'GetProjectsResponseBody' },
)

export const GetPromptResponseBodySchema = t.Object(
  { data: PromptVersionSchema },
  { title: 'GetPromptResponseBody' },
)

export const PromptVersionTagSchema = t.Object(
  {
    name: IdentifierSchema,
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    id: t.String({ title: 'Id' }),
  },
  { title: 'PromptVersionTag' },
)

export const GetPromptVersionTagsResponseBodySchema = t.Object(
  {
    data: t.Array(PromptVersionTagSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'GetPromptVersionTagsResponseBody' },
)

export const GetPromptVersionsResponseBodySchema = t.Object(
  {
    data: t.Array(PromptVersionSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'GetPromptVersionsResponseBody' },
)

export const PromptSchema = t.Object(
  {
    name: IdentifierSchema,
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    source_prompt_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Source Prompt Id' })),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Metadata' })),
    id: t.String({ title: 'Id' }),
  },
  { title: 'Prompt' },
)

export const GetPromptsResponseBodySchema = t.Object(
  {
    data: t.Array(PromptSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'GetPromptsResponseBody' },
)

export const SessionTraceDataSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    trace_id: t.String({ title: 'Trace Id' }),
    start_time: t.Date({ title: 'Start Time' }),
    end_time: t.Date({ title: 'End Time' }),
  },
  { title: 'SessionTraceData' },
)

export const SessionDataSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    session_id: t.String({ title: 'Session Id' }),
    project_id: t.String({ title: 'Project Id' }),
    start_time: t.Date({ title: 'Start Time' }),
    end_time: t.Date({ title: 'End Time' }),
    traces: t.Array(SessionTraceDataSchema, { title: 'Traces' }),
    token_count_prompt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Token Count Prompt',
        description: 'Cumulative prompt token count across all spans in the session.',
        default: 0,
      }),
    ),
    token_count_completion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Token Count Completion',
        description: 'Cumulative completion token count across all spans in the session.',
        default: 0,
      }),
    ),
    token_count_total: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Token Count Total',
        description:
          'Cumulative total token count across all spans in the session (prompt + completion).',
        default: 0,
      }),
    ),
  },
  { title: 'SessionData' },
)

export const GetSessionResponseBodySchema = t.Object(
  { data: SessionDataSchema },
  { title: 'GetSessionResponseBody' },
)

export const GetSessionsResponseBodySchema = t.Object(
  {
    data: t.Array(SessionDataSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'GetSessionsResponseBody' },
)

export const GetSpanResponseBodySchema = t.Object(
  { data: SpanSchema },
  { title: 'GetSpanResponseBody' },
)

export const TraceSpanDataSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    span_id: t.String({ title: 'Span Id' }),
    parent_id: t.Union([t.String(), t.Null()], { title: 'Parent Id' }),
    name: t.String({ title: 'Name' }),
    span_kind: t.String({ title: 'Span Kind' }),
    status_code: t.String({ title: 'Status Code' }),
    start_time: t.Date({ title: 'Start Time' }),
    end_time: t.Date({ title: 'End Time' }),
  },
  { title: 'TraceSpanData' },
)

export const TraceDataSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    trace_id: t.String({ title: 'Trace Id' }),
    project_id: t.String({ title: 'Project Id' }),
    start_time: t.Date({ title: 'Start Time' }),
    end_time: t.Date({ title: 'End Time' }),
    token_count_prompt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Token Count Prompt',
        description: 'Cumulative prompt token count across all spans in the trace.',
        default: 0,
      }),
    ),
    token_count_completion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Token Count Completion',
        description: 'Cumulative completion token count across all spans in the trace.',
        default: 0,
      }),
    ),
    token_count_total: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Token Count Total',
        description:
          'Cumulative total token count across all spans in the trace (prompt + completion).',
        default: 0,
      }),
    ),
    spans: t.Optional(t.Union([t.Array(TraceSpanDataSchema), t.Null()], { title: 'Spans' })),
  },
  { title: 'TraceData' },
)

export const GetTracesResponseBodySchema = t.Object(
  {
    data: t.Array(TraceDataSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'GetTracesResponseBody' },
)

export const GetUsersResponseBodySchema = t.Object(
  {
    data: t.Array(t.Union([LocalUserSchema, OAuth2UserSchema, LDAPUserSchema]), { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'GetUsersResponseBody' },
)

export const GetViewerResponseBodySchema = t.Object(
  {
    data: t.Union([LocalUserSchema, OAuth2UserSchema, LDAPUserSchema, AnonymousUserSchema], {
      title: 'Data',
    }),
  },
  { title: 'GetViewerResponseBody' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
      title: 'Location',
    }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
    input: t.Optional(t.Unknown()),
    ctx: t.Optional(t.Object({}, { title: 'Context' })),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const LegacyAssistantMessageMetadataSchema = t.Object(
  {
    type: t.Optional(t.Literal('assistant', { title: 'Type', default: 'assistant' })),
    sessionId: t.String({ title: 'Sessionid' }),
    turnTraceContext: t.Optional(t.Union([TurnTraceContextSchema, t.Null()])),
    usage: t.Optional(t.Union([AssistantMessageMetadataUsageSchema, t.Null()])),
    interrupted: t.Optional(t.Boolean({ title: 'Interrupted', default: false })),
  },
  {
    title: 'LegacyAssistantMessageMetadata',
    description: 'Legacy transcripts predate the ``type`` discriminator, so default it here.',
  },
)

export const PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema = t.Object(
  {
    type: t.String({ pattern: '^tool-', title: 'Type' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(t.Literal('input-streaming', { title: 'State', default: 'input-streaming' })),
    input: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Input' })),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ToolInputStreamingPart',
    description: 'Tool part in input-streaming state.',
  },
)

export const PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema = t.Object(
  {
    type: t.String({ pattern: '^tool-', title: 'Type' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(
      t.Literal('output-available', { title: 'State', default: 'output-available' }),
    ),
    input: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Input' })),
    output: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Output' })),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    preliminary: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Preliminary' })),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ToolOutputAvailablePart',
    description: 'Tool part in output-available state.',
  },
)

export const PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema = t.Object(
  {
    type: t.String({ pattern: '^tool-', title: 'Type' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(t.Literal('output-error', { title: 'State', default: 'output-error' })),
    input: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Input' })),
    rawInput: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Rawinput' })),
    errorText: t.String({ title: 'Errortext' }),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ToolOutputErrorPart',
    description: 'Tool part in output-error state.',
  },
)

export const PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema = t.Object(
  {
    type: t.Optional(t.Literal('dynamic-tool', { title: 'Type', default: 'dynamic-tool' })),
    toolName: t.String({ title: 'Toolname' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(t.Literal('input-streaming', { title: 'State', default: 'input-streaming' })),
    input: t.Optional(t.Union([t.Unknown(), t.Null()], { title: 'Input' })),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'DynamicToolInputStreamingPart',
    description: 'Dynamic tool part in input-streaming state.',
  },
)

export const PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema = t.Object(
  {
    type: t.Optional(t.Literal('dynamic-tool', { title: 'Type', default: 'dynamic-tool' })),
    toolName: t.String({ title: 'Toolname' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(
      t.Literal('output-available', { title: 'State', default: 'output-available' }),
    ),
    input: t.Unknown(),
    output: t.Unknown(),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    preliminary: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Preliminary' })),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'DynamicToolOutputAvailablePart',
    description: 'Dynamic tool part in output-available state.',
  },
)

export const PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema = t.Object(
  {
    type: t.Optional(t.Literal('dynamic-tool', { title: 'Type', default: 'dynamic-tool' })),
    toolName: t.String({ title: 'Toolname' }),
    toolCallId: t.String({ title: 'Toolcallid' }),
    title: t.Optional(t.Union([t.String(), t.Null()], { title: 'Title' })),
    state: t.Optional(t.Literal('output-error', { title: 'State', default: 'output-error' })),
    input: t.Unknown(),
    errorText: t.String({ title: 'Errortext' }),
    providerExecuted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Providerexecuted' })),
    callProviderMetadata: t.Optional(
      t.Union([t.Record(t.String(), t.Object({})), t.Null()], { title: 'Callprovidermetadata' }),
    ),
    approval: t.Optional(
      t.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, t.Null()], {
        title: 'Approval',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'DynamicToolOutputErrorPart',
    description: 'Dynamic tool part in output-error state.',
  },
)

export const LegacyAssistantMetadataUIMessageSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    role: t.UnionEnum(['system', 'user', 'assistant'], { title: 'Role', default: undefined }),
    metadata: t.Optional(t.Union([LegacyAssistantMessageMetadataSchema, t.Null()])),
    parts: t.Array(
      t.Union([
        TextUIPartSchema,
        ReasoningUIPartSchema,
        PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema,
        ToolInputAvailablePartSchema,
        PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema,
        PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema,
        ToolApprovalRequestedPartSchema,
        ToolApprovalRespondedPartSchema,
        ToolOutputDeniedPartSchema,
        PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema,
        DynamicToolInputAvailablePartSchema,
        PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema,
        PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema,
        DynamicToolApprovalRequestedPartSchema,
        DynamicToolApprovalRespondedPartSchema,
        DynamicToolOutputDeniedPartSchema,
        SourceUrlUIPartSchema,
        SourceDocumentUIPartSchema,
        FileUIPartSchema,
        DataUIPartSchema,
        StepStartUIPartSchema,
      ]),
      { title: 'Parts' },
    ),
  },
  {
    additionalProperties: false,
    title: 'LegacyAssistantMetadataUIMessage',
    description: '``UIMessage`` with ``metadata`` narrowed to ``PhoenixAssistantMessageMetadata``.',
  },
)

export const LegacyChatRegenerateMessageSchema = t.Object(
  {
    trigger: t.Literal('regenerate-message', { title: 'Trigger' }),
    id: t.String({ title: 'Id' }),
    messages: t.Array(LegacyAssistantMetadataUIMessageSchema, { title: 'Messages' }),
    messageId: t.Optional(t.Union([t.String(), t.Null()], { title: 'Messageid' })),
    ingestTraces: t.Optional(t.Boolean({ title: 'Ingesttraces', default: false })),
    exportRemoteTraces: t.Optional(t.Boolean({ title: 'Exportremotetraces', default: false })),
    attachUserId: t.Optional(
      t.Boolean({
        title: 'Attachuserid',
        description:
          "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
        default: false,
      }),
    ),
    contexts: t.Optional(t.Array(ChatContextSchema, { title: 'Contexts' })),
    editPermission: t.Optional(
      t.UnionEnum(['manual', 'bypass'], { title: 'Editpermission', default: 'manual' }),
    ),
    requestedSkills: t.Optional(
      t.Array(t.String(), {
        title: 'Requestedskills',
        description:
          "Skills the user explicitly requested via the prompt's slash-command affordance. Ignored by this legacy route.",
      }),
    ),
    model: AgentModelSelectionSchema,
  },
  {
    title: 'LegacyChatRegenerateMessage',
    description: 'Regenerate message extended with Phoenix-specific fields.',
  },
)

export const LegacyChatSubmitMessageSchema = t.Object(
  {
    trigger: t.Optional(
      t.Literal('submit-message', { title: 'Trigger', default: 'submit-message' }),
    ),
    id: t.String({ title: 'Id' }),
    messages: t.Array(LegacyAssistantMetadataUIMessageSchema, { title: 'Messages' }),
    ingestTraces: t.Optional(t.Boolean({ title: 'Ingesttraces', default: false })),
    exportRemoteTraces: t.Optional(t.Boolean({ title: 'Exportremotetraces', default: false })),
    attachUserId: t.Optional(
      t.Boolean({
        title: 'Attachuserid',
        description:
          "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
        default: false,
      }),
    ),
    contexts: t.Optional(t.Array(ChatContextSchema, { title: 'Contexts' })),
    editPermission: t.Optional(
      t.UnionEnum(['manual', 'bypass'], { title: 'Editpermission', default: 'manual' }),
    ),
    requestedSkills: t.Optional(
      t.Array(t.String(), {
        title: 'Requestedskills',
        description:
          "Skills the user explicitly requested via the prompt's slash-command affordance. Ignored by this legacy route.",
      }),
    ),
    model: AgentModelSelectionSchema,
  },
  {
    title: 'LegacyChatSubmitMessage',
    description: 'Submit message extended with Phoenix-specific fields.',
  },
)

export const LegacyChatRequestSchema = t.Union(
  [LegacyChatSubmitMessageSchema, LegacyChatRegenerateMessageSchema],
  {
    title: 'LegacyChatRequest',
    description: 'Discriminated union of legacy chat request payloads.',
  },
)

export const ListAgentSessionMessagesResponseBodySchema = t.Object(
  {
    data: t.Array(PhoenixUIMessageSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'ListAgentSessionMessagesResponseBody' },
)

export const ListAgentSessionsResponseBodySchema = t.Object(
  {
    data: t.Array(AgentSessionSummarySchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'ListAgentSessionsResponseBody' },
)

export const ListDatasetExamplesDataSchema = t.Object(
  {
    dataset_id: t.String({ title: 'Dataset Id' }),
    version_id: t.String({ title: 'Version Id' }),
    filtered_splits: t.Optional(t.Array(t.String(), { title: 'Filtered Splits' })),
    examples: t.Array(DatasetExampleSchema, { title: 'Examples' }),
  },
  { title: 'ListDatasetExamplesData' },
)

export const ListDatasetExamplesResponseBodySchema = t.Object(
  { data: ListDatasetExamplesDataSchema },
  { title: 'ListDatasetExamplesResponseBody' },
)

export const ListDatasetLabelsForDatasetResponseBodySchema = t.Object(
  { data: t.Array(DatasetLabelSchema, { title: 'Data' }) },
  { title: 'ListDatasetLabelsForDatasetResponseBody' },
)

export const ListDatasetSplitsResponseBodySchema = t.Object(
  {
    data: t.Array(DatasetSplitSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'ListDatasetSplitsResponseBody' },
)

export const ListDatasetVersionsResponseBodySchema = t.Object(
  {
    data: t.Array(DatasetVersionSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'ListDatasetVersionsResponseBody' },
)

export const ListDatasetsResponseBodySchema = t.Object(
  {
    data: t.Array(DatasetSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'ListDatasetsResponseBody' },
)

export const ListExperimentRunsResponseBodySchema = t.Object(
  {
    data: t.Array(ExperimentRunSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'ListExperimentRunsResponseBody' },
)

export const ListExperimentTagsResponseBodySchema = t.Object(
  { data: t.Array(ExperimentTagSchema, { title: 'Data' }) },
  { title: 'ListExperimentTagsResponseBody' },
)

export const ListExperimentsResponseBodySchema = t.Object(
  {
    data: t.Array(ExperimentSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'ListExperimentsResponseBody' },
)

export const OtlpDoubleValueSchema = t.UnionEnum(['Infinity', '-Infinity', 'NaN'], {
  title: 'OtlpDoubleValue',
  default: undefined,
})

export const OtlpAnyValueSchema = t.Recursive((Self) =>
  t.Object(
    {
      array_value: t.Optional(
        t.Union([
          t.Object(
            {
              values: t.Optional(
                t.Union([t.Array(Self), t.Null()], {
                  title: 'Values',
                  description: 'Array of values. The array may be empty (contain 0 elements).',
                }),
              ),
            },
            { additionalProperties: false, title: 'OtlpArrayValue' },
          ),
          t.Null(),
        ]),
      ),
      bool_value: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Bool Value' })),
      bytes_value: t.Optional(
        t.Union([t.String({ pattern: '^[A-Za-z0-9+/]*={0,2}$' }), t.Null()], {
          title: 'Bytes Value',
        }),
      ),
      double_value: t.Optional(
        t.Union([t.Number(), OtlpDoubleValueSchema, t.String(), t.Null()], {
          title: 'Double Value',
        }),
      ),
      int_value: t.Optional(
        t.Union(
          [
            t.Integer({ minimum: -9223372036854776000, exclusiveMaximum: 9223372036854776000 }),
            t.String({ pattern: '^-?[0-9]+$' }),
            t.Null(),
          ],
          { title: 'Int Value' },
        ),
      ),
      kvlist_value: t.Optional(t.Null()),
      string_value: t.Optional(t.Union([t.String(), t.Null()], { title: 'String Value' })),
    },
    { additionalProperties: false, title: 'OtlpAnyValue' },
  ),
)

export const OtlpArrayValueSchema = t.Object(
  {
    values: t.Optional(
      t.Union([t.Array(OtlpAnyValueSchema), t.Null()], {
        title: 'Values',
        description: 'Array of values. The array may be empty (contain 0 elements).',
      }),
    ),
  },
  { additionalProperties: false, title: 'OtlpArrayValue' },
)

export const OtlpKeyValueSchema = t.Object(
  {
    key: t.Optional(t.Union([t.String(), t.Null()], { title: 'Key' })),
    value: t.Optional(t.Union([OtlpAnyValueSchema, t.Null()])),
  },
  { additionalProperties: false, title: 'OtlpKeyValue' },
)

export const OtlpEventSchema = t.Object(
  {
    attributes: t.Optional(
      t.Union([t.Array(OtlpKeyValueSchema), t.Null()], {
        title: 'Attributes',
        description:
          'attributes is a collection of attribute key/value pairs on the event. Attribute keys MUST be unique (it is not allowed to have more than one attribute with the same key).',
      }),
    ),
    dropped_attributes_count: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 4294967295 }), t.Null()], {
        title: 'Dropped Attributes Count',
        description:
          'dropped_attributes_count is the number of dropped attributes. If the value is 0, then no attributes were dropped.',
      }),
    ),
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name',
        description:
          'name of the event. This field is semantically required to be set to non-empty string.',
      }),
    ),
    time_unix_nano: t.Optional(
      t.Union(
        [
          t.Integer({ minimum: 0, exclusiveMaximum: 18446744073709552000 }),
          t.String({ pattern: '^[0-9]+$' }),
          t.Null(),
        ],
        {
          title: 'Time Unix Nano',
          description:
            'time_unix_nano is the time the event occurred. Value is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.',
        },
      ),
    ),
  },
  { additionalProperties: false, title: 'OtlpEvent' },
)

export const OtlpKindSchema = t.UnionEnum(
  [
    'SPAN_KIND_UNSPECIFIED',
    'SPAN_KIND_INTERNAL',
    'SPAN_KIND_SERVER',
    'SPAN_KIND_CLIENT',
    'SPAN_KIND_PRODUCER',
    'SPAN_KIND_CONSUMER',
  ],
  { title: 'OtlpKind', default: undefined },
)

export const OtlpStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()], {
        title: 'Code',
        description: 'The status code.',
      }),
    ),
    message: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Message',
        description: 'A developer-facing human readable error message.',
      }),
    ),
  },
  { additionalProperties: false, title: 'OtlpStatus' },
)

export const OtlpSpanSchema = t.Object(
  {
    attributes: t.Optional(
      t.Union([t.Array(OtlpKeyValueSchema), t.Null()], {
        title: 'Attributes',
        description:
          'attributes is a collection of key/value pairs. Note, global attributes like server name can be set using the resource API. Examples of attributes:\n\n    "/http/user_agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_2) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/71.0.3578.98 Safari/537.36"\n    "/http/server_latency": 300\n    "example.com/myattribute": true\n    "example.com/score": 10.239\n\nThe OpenTelemetry API specification further restricts the allowed value types:\nhttps://github.com/open-telemetry/opentelemetry-specification/blob/main/specification/common/README.md#attribute\nAttribute keys MUST be unique (it is not allowed to have more than one attribute with the same key).',
      }),
    ),
    dropped_attributes_count: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 4294967295 }), t.Null()], {
        title: 'Dropped Attributes Count',
        description:
          'dropped_attributes_count is the number of attributes that were discarded. Attributes can be discarded because their keys are too long or because there are too many attributes. If this value is 0, then no attributes were dropped.',
      }),
    ),
    dropped_events_count: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 4294967295 }), t.Null()], {
        title: 'Dropped Events Count',
        description:
          'dropped_events_count is the number of dropped events. If the value is 0, then no events were dropped.',
      }),
    ),
    dropped_links_count: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 4294967295 }), t.Null()], {
        title: 'Dropped Links Count',
        description:
          'dropped_links_count is the number of dropped links after the maximum size was enforced. If this value is 0, then no links were dropped.',
      }),
    ),
    end_time_unix_nano: t.Optional(
      t.Union(
        [
          t.Integer({ minimum: 0, exclusiveMaximum: 18446744073709552000 }),
          t.String({ pattern: '^[0-9]+$' }),
          t.Null(),
        ],
        {
          title: 'End Time Unix Nano',
          description:
            'end_time_unix_nano is the end time of the span. On the client side, this is the time kept by the local machine where the span execution ends. On the server side, this is the time when the server application handler stops running.\nValue is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.\n\nThis field is semantically required and it is expected that end_time >= start_time.',
        },
      ),
    ),
    events: t.Optional(
      t.Union([t.Array(OtlpEventSchema), t.Null()], {
        title: 'Events',
        description: 'events is a collection of Event items. A span with no events is valid.',
      }),
    ),
    flags: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 4294967295 }), t.Null()], {
        title: 'Flags',
        description:
          "Flags, a bit field.\n\nBits 0-7 (8 least significant bits) are the trace flags as defined in W3C Trace Context specification. To read the 8-bit W3C trace flag, use `flags & SPAN_FLAGS_TRACE_FLAGS_MASK`.\n\nSee https://www.w3.org/TR/trace-context-2/#trace-flags for the flag definitions.\n\nBits 8 and 9 represent the 3 states of whether a span's parent is remote. The states are (unknown, is not remote, is remote).\nTo read whether the value is known, use `(flags & SPAN_FLAGS_CONTEXT_HAS_IS_REMOTE_MASK) != 0`.\nTo read whether the span is remote, use `(flags & SPAN_FLAGS_CONTEXT_IS_REMOTE_MASK) != 0`.\n\nWhen creating span messages, if the message is logically forwarded from another source with an equivalent flags fields (i.e., usually another OTLP span message), the field SHOULD be copied as-is. If creating from a source that does not have an equivalent flags field (such as a runtime representation of an OpenTelemetry span), the high 22 bits MUST be set to zero.\nReaders MUST NOT assume that bits 10-31 (22 most significant bits) will be zero.\n\n[Optional].",
      }),
    ),
    kind: t.Optional(
      t.Union(
        [OtlpKindSchema, t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()],
        {
          title: 'Kind',
          description:
            'Distinguishes between spans generated in a particular context. For example, two spans with the same name may be distinguished using `CLIENT` (caller) and `SERVER` (callee) to identify queueing latency associated with the span.',
          default: 'SPAN_KIND_INTERNAL',
        },
      ),
    ),
    links: t.Optional(t.Null()),
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name',
        description:
          "A description of the span's operation.\n\nFor example, the name can be a qualified method name or a file name and a line number where the operation is called. A best practice is to use the same display name at the same call point in an application. This makes it easier to correlate spans in different traces.\n\nThis field is semantically required to be set to non-empty string. Empty value is equivalent to an unknown span name.\n\nThis field is required.",
      }),
    ),
    parent_span_id: t.Optional(
      t.Union([t.String({ pattern: '^[A-Za-z0-9+/]*={0,2}$' }), t.Null()], {
        title: 'Parent Span Id',
        description:
          "The `span_id` of this span's parent span. If this is a root span, then this field must be empty. The ID is an 8-byte array.",
      }),
    ),
    span_id: t.Optional(
      t.Union([t.String({ pattern: '^[A-Za-z0-9+/]*={0,2}$' }), t.Null()], {
        title: 'Span Id',
        description:
          'A unique identifier for a span within a trace, assigned when the span is created. The ID is an 8-byte array. An ID with all zeroes OR of length other than 8 bytes is considered invalid (empty string in OTLP/JSON is zero-length and thus is also invalid).\n\nThis field is required.',
      }),
    ),
    start_time_unix_nano: t.Optional(
      t.Union(
        [
          t.Integer({ minimum: 0, exclusiveMaximum: 18446744073709552000 }),
          t.String({ pattern: '^[0-9]+$' }),
          t.Null(),
        ],
        {
          title: 'Start Time Unix Nano',
          description:
            "start_time_unix_nano is the start time of the span. On the client side, this is the time kept by the local machine where the span execution starts. On the server side, this is the time when the server's application handler starts running.\nValue is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.\n\nThis field is semantically required and it is expected that end_time >= start_time.",
        },
      ),
    ),
    status: t.Optional(
      t.Union([OtlpStatusSchema, t.Null()], {
        description:
          "An optional final status for this span. Semantically when Status isn't set, it means span's status code is unset, i.e. assume STATUS_CODE_UNSET (code = 0).",
      }),
    ),
    trace_id: t.Optional(
      t.Union([t.String({ pattern: '^[A-Za-z0-9+/]*={0,2}$' }), t.Null()], {
        title: 'Trace Id',
        description:
          'A unique identifier for a trace. All spans from the same trace share the same `trace_id`. The ID is a 16-byte array. An ID with all zeroes OR of length other than 16 bytes is considered invalid (empty string in OTLP/JSON is zero-length and thus is also invalid).\n\nThis field is required.',
      }),
    ),
    trace_state: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Trace State',
        description:
          'trace_state conveys information about request position in multiple distributed tracing graphs. It is a trace_state in w3c-trace-context format: https://www.w3.org/TR/trace-context/#tracestate-header\nSee also https://github.com/w3c/distributed-tracing for more details about this field.',
      }),
    ),
  },
  { additionalProperties: false, title: 'OtlpSpan' },
)

export const OtlpSpansResponseBodySchema = t.Object(
  {
    data: t.Array(OtlpSpanSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  {
    title: 'OtlpSpansResponseBody',
    description: 'Paginated response where each span follows OTLP JSON structure.',
  },
)

export const PatchAgentSessionRequestBodySchema = t.Object(
  {
    title: t.Optional(
      t.String({ maxLength: 100, title: 'Title', description: 'New title for the session' }),
    ),
    model: t.Optional(AgentModelSelectionSchema),
  },
  {
    title: 'PatchAgentSessionRequestBody',
    description: 'Fields to update on a persisted session. Omit a field to leave it unchanged.',
  },
)

export const PatchAgentSessionResponseBodySchema = t.Object(
  { data: AgentSessionDataSchema },
  { title: 'PatchAgentSessionResponseBody' },
)

export const PatchPromptRequestBodySchema = t.Object(
  {
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'New description for the prompt (null clears the description)',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          title: 'Metadata',
          description:
            'New metadata object for the prompt (replaces the existing metadata as a whole)',
        },
      ),
    ),
  },
  {
    title: 'PatchPromptRequestBody',
    description: 'Fields to update on a prompt. Omit a field to leave it unchanged.',
  },
)

export const PatchPromptResponseBodySchema = t.Object(
  { data: PromptSchema },
  { title: 'PatchPromptResponseBody' },
)

export const ProjectRetentionPolicyDataSchema = t.Object(
  {
    project_id: t.String({ title: 'Project Id' }),
    policy_id: t.Union([t.String(), t.Null()], {
      title: 'Policy Id',
      description:
        'The retention policy the project now uses, or null when the project falls back to the default policy.',
    }),
  },
  { title: 'ProjectRetentionPolicyData' },
)

export const UpsertOrDeleteSecretsResultSchema = t.Object(
  {
    upserted_keys: t.Array(t.String(), { title: 'Upserted Keys' }),
    deleted_keys: t.Array(t.String(), { title: 'Deleted Keys' }),
  },
  {
    title: 'UpsertOrDeleteSecretsResult',
    description: 'Result payload listing which keys were upserted and which were deleted.',
  },
)

export const ResponseBodyUpsertOrDeleteSecretsResultSchema = t.Object(
  { data: UpsertOrDeleteSecretsResultSchema },
  { title: 'ResponseBody[UpsertOrDeleteSecretsResult]' },
)

export const SecretKeyValueSchema = t.Object(
  {
    key: t.String({ title: 'Key' }),
    value: t.Union([t.String(), t.Null()], {
      title: 'Value',
      description:
        'Provide a string to create or update the secret, or explicit null to delete it. This field is required; omitting it returns 422.',
    }),
  },
  {
    title: 'SecretKeyValue',
    description: 'A single secret entry specifying a key and a required nullable value.',
  },
)

export const SessionAnnotationSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    source: t.UnionEnum(['API', 'APP'], { title: 'Source', default: undefined }),
    user_id: t.Union([t.String(), t.Null()], { title: 'User Id' }),
    name: t.String({ title: 'Name', description: 'The name of the annotation' }),
    annotator_kind: t.UnionEnum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'], {
      title: 'Annotator Kind',
      description: 'The kind of annotator used for the annotation',
      default: undefined,
    }),
    result: t.Optional(
      t.Union([AnnotationResultSchema, t.Null()], { description: 'The result of the annotation' }),
    ),
    metadata: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Metadata',
        description: 'Metadata for the annotation',
      }),
    ),
    identifier: t.Optional(
      t.String({
        title: 'Identifier',
        description:
          'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
        default: '',
      }),
    ),
    session_id: t.String({ title: 'Session Id', description: 'Session ID' }),
  },
  { title: 'SessionAnnotation' },
)

export const SessionAnnotationsResponseBodySchema = t.Object(
  {
    data: t.Array(SessionAnnotationSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'SessionAnnotationsResponseBody' },
)

export const SetDatasetLabelsForDatasetResponseBodySchema = t.Object(
  { data: t.Array(DatasetLabelSchema, { title: 'Data' }) },
  { title: 'SetDatasetLabelsForDatasetResponseBody' },
)

export const SetDatasetLabelsRequestBodySchema = t.Object(
  {
    dataset_label_ids: t.Optional(
      t.Array(t.String(), {
        title: 'Dataset Label Ids',
        description:
          'The complete set of dataset label GlobalIDs to apply to the dataset. Labels not in this list are removed from the dataset; an empty list removes all labels.',
      }),
    ),
  },
  { title: 'SetDatasetLabelsRequestBody' },
)

export const SetExperimentTagRequestBodySchema = t.Object(
  {
    name: IdentifierSchema,
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'An optional description of the tag (replaces any existing description)',
      }),
    ),
  },
  { title: 'SetExperimentTagRequestBody' },
)

export const SetExperimentTagResponseBodySchema = t.Object(
  { data: ExperimentTagSchema },
  { title: 'SetExperimentTagResponseBody' },
)

export const SetProjectAnnotationConfigsRequestBodySchema = t.Object(
  {
    annotation_config_ids: t.Array(t.String(), {
      title: 'Annotation Config Ids',
      description:
        'The complete set of annotation configuration GlobalIDs that should be assigned to the project. Configs not in this list are unassigned; an empty list clears all assignments.',
    }),
  },
  { title: 'SetProjectAnnotationConfigsRequestBody' },
)

export const SetProjectAnnotationConfigsResponseBodySchema = t.Object(
  {
    data: t.Array(
      t.Union([
        CategoricalAnnotationConfigSchema,
        ContinuousAnnotationConfigSchema,
        FreeformAnnotationConfigSchema,
      ]),
      { title: 'Data' },
    ),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'SetProjectAnnotationConfigsResponseBody' },
)

export const SetProjectRetentionPolicyRequestBodySchema = t.Object(
  {
    policy_id: t.Union([t.String(), t.Null()], {
      title: 'Policy Id',
      description:
        'The ID (GlobalID) of an existing trace retention policy to assign, or null to reset the project to the default policy.',
    }),
  },
  { title: 'SetProjectRetentionPolicyRequestBody' },
)

export const SetProjectRetentionPolicyResponseBodySchema = t.Object(
  { data: ProjectRetentionPolicyDataSchema },
  { title: 'SetProjectRetentionPolicyResponseBody' },
)

export const SpanAnnotationSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    source: t.UnionEnum(['API', 'APP'], { title: 'Source', default: undefined }),
    user_id: t.Union([t.String(), t.Null()], { title: 'User Id' }),
    name: t.String({ title: 'Name', description: 'The name of the annotation' }),
    annotator_kind: t.UnionEnum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'], {
      title: 'Annotator Kind',
      description: 'The kind of annotator used for the annotation',
      default: undefined,
    }),
    result: t.Optional(
      t.Union([AnnotationResultSchema, t.Null()], { description: 'The result of the annotation' }),
    ),
    metadata: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Metadata',
        description: 'Metadata for the annotation',
      }),
    ),
    identifier: t.Optional(
      t.String({
        title: 'Identifier',
        description:
          'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
        default: '',
      }),
    ),
    span_id: t.String({
      title: 'Span Id',
      description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)',
    }),
  },
  { title: 'SpanAnnotation' },
)

export const SpanAnnotationsResponseBodySchema = t.Object(
  {
    data: t.Array(SpanAnnotationSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'SpanAnnotationsResponseBody' },
)

export const SpansResponseBodySchema = t.Object(
  {
    data: t.Array(SpanSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'SpansResponseBody' },
)

export const SubmitAgentSessionToolApprovalsRequestBodySchema = t.Object(
  {
    toolApprovals: t.Array(ToolApprovalSchema, {
      minItems: 1,
      title: 'Toolapprovals',
      description:
        'Answers to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Resending a persisted answer is a no-op; an answer that reverses one, or that matches no call awaiting approval, is rejected with HTTP 409 and code ``agent_session_tool_approvals_conflict``.',
    }),
    lastMessageId: t.String({
      title: 'Lastmessageid',
      description:
        "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
    }),
  },
  {
    title: 'SubmitAgentSessionToolApprovalsRequestBody',
    description: 'Persist answered tool approvals without continuing the turn.',
  },
)

export const SubmitAgentSessionToolApprovalsResponseBodySchema = t.Object(
  { data: PhoenixUIMessageSchema },
  {
    title: 'SubmitAgentSessionToolApprovalsResponseBody',
    description: 'The trailing assistant message with the submitted approvals applied.',
  },
)

export const SubmitAgentSessionToolOutputsRequestBodySchema = t.Object(
  {
    toolOutputs: t.Array(
      t.Union([
        PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
      ]),
      {
        minItems: 1,
        title: 'Tooloutputs',
        description:
          'Client tool results for pending calls on the trailing assistant message, matched by ``toolCallId``. Resending a persisted output verbatim is a no-op; an output that differs from the persisted result or matches no call is rejected with HTTP 409 and code ``agent_session_tool_outputs_conflict``.',
      },
    ),
    lastMessageId: t.String({
      title: 'Lastmessageid',
      description:
        "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
    }),
  },
  {
    title: 'SubmitAgentSessionToolOutputsRequestBody',
    description: 'Persist resolved client tool outputs without continuing the turn.',
  },
)

export const SubmitAgentSessionToolOutputsResponseBodySchema = t.Object(
  { data: PhoenixUIMessageSchema },
  {
    title: 'SubmitAgentSessionToolOutputsResponseBody',
    description: 'The trailing assistant message with the submitted outputs applied.',
  },
)

export const TraceAnnotationSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    source: t.UnionEnum(['API', 'APP'], { title: 'Source', default: undefined }),
    user_id: t.Union([t.String(), t.Null()], { title: 'User Id' }),
    name: t.String({ title: 'Name', description: 'The name of the annotation' }),
    annotator_kind: t.UnionEnum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'], {
      title: 'Annotator Kind',
      description: 'The kind of annotator used for the annotation',
      default: undefined,
    }),
    result: t.Optional(
      t.Union([AnnotationResultSchema, t.Null()], { description: 'The result of the annotation' }),
    ),
    metadata: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Metadata',
        description: 'Metadata for the annotation',
      }),
    ),
    identifier: t.Optional(
      t.String({
        title: 'Identifier',
        description:
          'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
        default: '',
      }),
    ),
    trace_id: t.String({
      title: 'Trace Id',
      description: 'OpenTelemetry Trace ID (hex format w/o 0x prefix)',
    }),
  },
  { title: 'TraceAnnotation' },
)

export const TraceAnnotationsResponseBodySchema = t.Object(
  {
    data: t.Array(TraceAnnotationSchema, { title: 'Data' }),
    next_cursor: t.Union([t.String(), t.Null()], { title: 'Next Cursor' }),
  },
  { title: 'TraceAnnotationsResponseBody' },
)

export const TransferTracesDataSchema = t.Object(
  {
    transferred_trace_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Transferred Trace Count',
      description: 'The number of traces that were moved to the destination project.',
    }),
    destination_project_id: t.String({
      title: 'Destination Project Id',
      description: 'The ID (GlobalID) of the project the traces were moved to.',
    }),
  },
  { title: 'TransferTracesData' },
)

export const TransferTracesRequestBodySchema = t.Object(
  {
    trace_identifiers: t.Array(t.String(), {
      minItems: 1,
      title: 'Trace Identifiers',
      description:
        'The traces to transfer. Each identifier is either a trace ID (GlobalID) or an OpenTelemetry trace_id (hex string). Must be non-empty, and all traces must currently belong to the same source project.',
    }),
    destination_project_identifier: t.String({
      title: 'Destination Project Identifier',
      description: 'The destination project: either project ID (GlobalID) or project name.',
    }),
  },
  { title: 'TransferTracesRequestBody' },
)

export const TransferTracesResponseBodySchema = t.Object(
  { data: TransferTracesDataSchema },
  { title: 'TransferTracesResponseBody' },
)

export const UpdateAnnotationConfigResponseBodySchema = t.Object(
  {
    data: t.Union(
      [
        CategoricalAnnotationConfigSchema,
        ContinuousAnnotationConfigSchema,
        FreeformAnnotationConfigSchema,
      ],
      { title: 'Data' },
    ),
  },
  { title: 'UpdateAnnotationConfigResponseBody' },
)

export const UpdateDatasetLabelRequestBodySchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ minLength: 1 }), t.Null()], {
        title: 'Name',
        description: 'New name for the label (null is rejected; name is required)',
      }),
    ),
    color: t.Optional(
      t.Union(
        [
          t.String({
            pattern: '^#([0-9a-f]{6})$',
            description: "A lowercase six-digit hex color code (e.g. '#00cc88')",
          }),
          t.Null(),
        ],
        {
          title: 'Color',
          description: 'New lowercase hex color code for the label (null is rejected)',
        },
      ),
    ),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'New description for the label (null clears the description)',
      }),
    ),
  },
  {
    title: 'UpdateDatasetLabelRequestBody',
    description: 'Fields to update on a dataset label. Omit a field to leave it unchanged.',
  },
)

export const UpdateDatasetLabelResponseBodySchema = t.Object(
  { data: DatasetLabelSchema },
  { title: 'UpdateDatasetLabelResponseBody' },
)

export const UpdateDatasetSplitRequestBodySchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name',
        description: 'A new unique name for the split.',
      }),
    ),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'A new description, or null to clear it.',
      }),
    ),
    color: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Color',
        description: 'A new hex color for the split.',
      }),
    ),
    metadata: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Metadata',
        description: 'New JSON metadata that replaces the existing metadata.',
      }),
    ),
    add_example_ids: t.Optional(
      t.Array(t.String(), {
        title: 'Add Example Ids',
        description:
          'Dataset example identifiers (GlobalIDs or user-provided IDs) to add to the split. Each example must belong to this dataset. Adding an example already in the split is a no-op.',
      }),
    ),
    remove_example_ids: t.Optional(
      t.Array(t.String(), {
        title: 'Remove Example Ids',
        description:
          'Dataset example identifiers (GlobalIDs or user-provided IDs) to remove from the split.',
      }),
    ),
  },
  { title: 'UpdateDatasetSplitRequestBody' },
)

export const UpdateDatasetSplitResponseBodySchema = t.Object(
  { data: DatasetSplitSchema },
  { title: 'UpdateDatasetSplitResponseBody' },
)

export const UpdateExperimentRequestBodySchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name',
        description: 'New name for the experiment (null is rejected; name is required)',
      }),
    ),
    description: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Description',
        description: 'New description for the experiment (null clears the description)',
      }),
    ),
    metadata: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Metadata',
        description:
          'New metadata object for the experiment (replaces the existing metadata as a whole; null is rejected)',
      }),
    ),
  },
  {
    title: 'UpdateExperimentRequestBody',
    description: 'Fields to update on an experiment. Omit a field to leave it unchanged.',
  },
)

export const UpdateExperimentResponseBodySchema = t.Object(
  { data: ExperimentSchema },
  { title: 'UpdateExperimentResponseBody' },
)

export const UpdateProjectRequestBodySchema = t.Object(
  { description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })) },
  { title: 'UpdateProjectRequestBody' },
)

export const UpdateProjectResponseBodySchema = t.Object(
  { data: ProjectSchema },
  { title: 'UpdateProjectResponseBody' },
)

export const UploadDatasetDataSchema = t.Object(
  {
    dataset_id: t.String({ title: 'Dataset Id' }),
    version_id: t.String({ title: 'Version Id' }),
    num_created_examples: t.Integer({ maximum: 9007199254740991, title: 'Num Created Examples' }),
    num_updated_examples: t.Integer({ maximum: 9007199254740991, title: 'Num Updated Examples' }),
    num_deleted_examples: t.Integer({ maximum: 9007199254740991, title: 'Num Deleted Examples' }),
  },
  { title: 'UploadDatasetData' },
)

export const UploadDatasetResponseBodySchema = t.Object(
  { data: UploadDatasetDataSchema },
  { title: 'UploadDatasetResponseBody' },
)

export const UpsertExperimentEvaluationRequestBodySchema = t.Object(
  {
    experiment_run_id: t.String({
      title: 'Experiment Run Id',
      description: 'The ID of the experiment run being evaluated',
    }),
    name: t.String({ title: 'Name', description: 'The name of the evaluation' }),
    annotator_kind: t.UnionEnum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'], {
      title: 'Annotator Kind',
      description: 'The kind of annotator used for the evaluation',
      default: undefined,
    }),
    start_time: t.Date({
      title: 'Start Time',
      description: 'The start time of the evaluation in ISO format',
    }),
    end_time: t.Date({
      title: 'End Time',
      description: 'The end time of the evaluation in ISO format',
    }),
    result: t.Optional(
      t.Union([ExperimentEvaluationResultSchema, t.Null()], {
        description: 'The result of the evaluation. Either result or error must be provided.',
      }),
    ),
    error: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Error',
        description:
          'Error message if the evaluation encountered an error. Either result or error must be provided.',
      }),
    ),
    metadata: t.Optional(
      t.Union([t.Object({}), t.Null()], {
        title: 'Metadata',
        description: 'Metadata for the evaluation',
      }),
    ),
    trace_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Trace Id',
        description: 'Optional trace ID for tracking',
      }),
    ),
  },
  { title: 'UpsertExperimentEvaluationRequestBody' },
)

export const UpsertExperimentEvaluationResponseBodyDataSchema = t.Object(
  { id: t.String({ title: 'Id', description: 'The ID of the upserted experiment evaluation' }) },
  { title: 'UpsertExperimentEvaluationResponseBodyData' },
)

export const UpsertExperimentEvaluationResponseBodySchema = t.Object(
  { data: UpsertExperimentEvaluationResponseBodyDataSchema },
  { title: 'UpsertExperimentEvaluationResponseBody' },
)

export const UpsertOrDeleteSecretsRequestSchema = t.Object(
  { secrets: t.Array(SecretKeyValueSchema, { title: 'Secrets' }) },
  {
    title: 'UpsertOrDeleteSecretsRequest',
    description: 'Request body for the PUT /secrets endpoint.',
  },
)

export const AgentErrorDataSchema = t.Object(
  { errorText: t.String({ title: 'Errortext' }) },
  {
    additionalProperties: false,
    title: 'AgentErrorData',
    description: 'Payload of the durable ``data-error`` part persisted for protocol errors.',
  },
)

export const AgentErrorChunkSchema = t.Object(
  {
    type: t.Optional(t.Literal('data-error', { title: 'Type', default: 'data-error' })),
    id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Id', default: null })),
    data: AgentErrorDataSchema,
    transient: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Transient', default: null })),
  },
  {
    additionalProperties: false,
    title: 'AgentErrorChunk',
    description:
      'Durable data part paired with a standard protocol ``error`` chunk.\n\nStandard ``error`` chunks are transient: the reducer routes them to error\ncallbacks without adding a message part, so they vanish from persisted\ntranscripts. Pairing each one with this ``data-error`` part records the\nerror durably in the message for persistence, reload, and subagents.',
  },
)

export const PhoenixToolCallCallbackProviderMetadataSchema = t.Object(
  {
    toolExecutionEnvironment: t.UnionEnum(['client', 'server'], {
      title: 'Toolexecutionenvironment',
      default: undefined,
    }),
    toolInputEmittedAt: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Toolinputemittedat', default: null }),
    ),
    clientStartedAt: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Clientstartedat', default: null }),
    ),
    clientEndedAt: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Clientendedat', default: null }),
    ),
    outcome: t.Optional(
      t.Union([t.Literal('interrupted'), t.Null()], { title: 'Outcome', default: null }),
    ),
  },
  {
    additionalProperties: false,
    title: 'PhoenixToolCallCallbackProviderMetadata',
    description:
      'Shape of the ``phoenix`` namespace the browser returns in\n``callProviderMetadata`` on resolved tool parts: the server-stamped fields\nplus browser-recorded execution timings.',
  },
)

export const PhoenixToolCallProviderMetadataSchema = t.Object(
  {
    toolExecutionEnvironment: t.UnionEnum(['client', 'server'], {
      title: 'Toolexecutionenvironment',
      default: undefined,
    }),
    toolInputEmittedAt: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Toolinputemittedat', default: null }),
    ),
  },
  {
    additionalProperties: false,
    title: 'PhoenixToolCallProviderMetadata',
    description:
      'Payload Phoenix stamps under the ``phoenix`` namespace of Vercel AI\n``providerMetadata`` on tool-call chunks (``tool-input-start`` and\n``tool-input-available``).',
  },
)

export const SessionSummaryChunkSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('data-session-summary', { title: 'Type', default: 'data-session-summary' }),
    ),
    id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Id', default: null })),
    data: t.String({ title: 'Data' }),
    transient: t.Optional(t.Literal(true, { title: 'Transient', default: true })),
  },
  {
    additionalProperties: false,
    title: 'SessionSummaryChunk',
    description:
      "Transient ``data-session-summary`` stream chunk: the LLM-generated\nsession title, emitted on any turn that starts with the session still\nuntitled. Being transient, it reaches the client's ``onData`` callback\nbut is never appended to the message parts.\n\nSee the Vercel AI SDK data stream protocol:\n    - Data parts: https://ai-sdk.dev/docs/ai-sdk-ui/stream-protocol#data-parts\n    - Transient parts: https://ai-sdk.dev/docs/ai-sdk-ui/streaming-data#transient-data-parts-ephemeral",
  },
)

export const TranscriptPersistedDataSchema = t.Object(
  { messageId: t.String({ title: 'Messageid' }) },
  { title: 'TranscriptPersistedData' },
)

export const TranscriptPersistedChunkSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('data-transcript-persisted', {
        title: 'Type',
        default: 'data-transcript-persisted',
      }),
    ),
    id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Id', default: null })),
    data: TranscriptPersistedDataSchema,
    transient: t.Optional(t.Literal(true, { title: 'Transient', default: true })),
  },
  {
    additionalProperties: false,
    title: 'TranscriptPersistedChunk',
    description: 'Confirms that a streamed assistant message is durable.',
  },
)
