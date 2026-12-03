import { Type, type Static } from 'typebox'

export const DatasetLabelSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    color: Type.String(),
  },
  { ref: 'DatasetLabel' },
)

export type DatasetLabel = Static<typeof DatasetLabelSchema>

export const AddDatasetLabelToDatasetResponseBodySchema = Type.Object(
  { data: DatasetLabelSchema },
  { ref: 'AddDatasetLabelToDatasetResponseBody' },
)

export type AddDatasetLabelToDatasetResponseBody = Static<
  typeof AddDatasetLabelToDatasetResponseBodySchema
>

export const CustomProviderModelSelectionSchema = Type.Object(
  { providerType: Type.Literal('custom'), providerId: Type.String(), modelName: Type.String() },
  {
    ref: 'CustomProviderModelSelection',
    description: 'Chat against a stored custom provider record.',
  },
)

export type CustomProviderModelSelection = Static<typeof CustomProviderModelSelectionSchema>

export const ModelProviderSchema = Type.Union(
  [
    Type.Literal('OPENAI'),
    Type.Literal('AZURE_OPENAI'),
    Type.Literal('ANTHROPIC'),
    Type.Literal('GOOGLE'),
    Type.Literal('DEEPSEEK'),
    Type.Literal('XAI'),
    Type.Literal('OLLAMA'),
    Type.Literal('AWS'),
    Type.Literal('CEREBRAS'),
    Type.Literal('FIREWORKS'),
    Type.Literal('GROQ'),
    Type.Literal('MOONSHOT'),
    Type.Literal('MINIMAX'),
    Type.Literal('PERPLEXITY'),
    Type.Literal('TOGETHER'),
    Type.Literal('ZAI'),
    Type.Literal('META'),
  ],
  { ref: 'ModelProvider' },
)

export type ModelProvider = Static<typeof ModelProviderSchema>

export const BuiltInProviderModelSelectionSchema = Type.Object(
  {
    providerType: Type.Literal('builtin'),
    provider: ModelProviderSchema,
    modelName: Type.String(),
  },
  {
    ref: 'BuiltInProviderModelSelection',
    description:
      'Chat against a Phoenix built-in provider.\n\nCredentials and connection details (base URL, Azure endpoint, AWS\nregion) are resolved from the secret store first and the process\nenvironment second.',
  },
)

export type BuiltInProviderModelSelection = Static<typeof BuiltInProviderModelSelectionSchema>

export const AgentModelSelectionSchema = Type.Union(
  [
    Type.Intersect([
      CustomProviderModelSelectionSchema,
      Type.Object({ providerType: Type.Literal('custom') }),
    ]),
    Type.Intersect([
      BuiltInProviderModelSelectionSchema,
      Type.Object({ providerType: Type.Literal('builtin') }),
    ]),
  ],
  { ref: 'AgentModelSelection' },
)

export type AgentModelSelection = Static<typeof AgentModelSelectionSchema>

export const AgentSessionConflictErrorSchema = Type.Object(
  {
    code: Type.Union(
      [
        Type.Literal('agent_session_busy'),
        Type.Literal('agent_session_model_stale'),
        Type.Literal('agent_session_messages_stale'),
        Type.Literal('agent_session_tool_outputs_conflict'),
        Type.Literal('agent_session_tool_approvals_conflict'),
        Type.Literal('agent_session_already_compact'),
        Type.Literal('agent_session_compaction_conflict'),
      ],
      { description: 'Machine-readable reason the request conflicted.' },
    ),
    message: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Optional human-readable elaboration on the conflict.',
      }),
    ),
  },
  {
    ref: 'AgentSessionConflictError',
    description:
      "Body of every HTTP 409 returned by the agent session routes.\n\n- ``agent_session_busy``: another turn holds the session's turn lock.\n- ``agent_session_model_stale``: the request asserted a model the session\n  is no longer set to; refetch the session before retrying.\n- ``agent_session_messages_stale``: the send's ``lastMessageId`` no longer\n  matches the persisted transcript — another client appended; refetch the\n  transcript and retry.\n- ``agent_session_tool_outputs_conflict``: the submitted ``toolOutputs`` do\n  not match the transcript's trailing assistant message (no trailing\n  assistant message to continue, an unknown ``toolCallId``, or a tool-name\n  mismatch). Unlike ``agent_session_messages_stale`` this is not a\n  concurrent-writer race but an inconsistent request; fix the client\n  rather than retrying.\n- ``agent_session_tool_approvals_conflict``: the submitted ``toolApprovals``\n  do not match the transcript's trailing assistant message (no trailing\n  assistant message to answer, an unknown ``toolCallId``, a call that is\n  not awaiting approval, or a reversal of an already-persisted answer).\n  Like the tool-output conflict this is an inconsistent request rather than\n  a concurrent-writer race; fix the client rather than retrying.\n- ``agent_session_already_compact``: there are no complete turns to\n  compact — either nothing new has finished since the transcript's latest\n  checkpoint, or a concurrent request's checkpoint already covers them.\n  Not retryable; the conversation is as compact as it can get.\n- ``agent_session_compaction_conflict``: the conversation changed while it\n  was being compacted; retry.",
  },
)

export type AgentSessionConflictError = Static<typeof AgentSessionConflictErrorSchema>

export const AgentSessionDataSchema = Type.Object(
  {
    id: Type.String(),
    title: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    is_ephemeral: Type.Boolean(),
    model: AgentModelSelectionSchema,
    is_active: Type.Boolean({
      description:
        'Whether a response is currently streaming on this session, i.e. its lock has a live (non-stale) heartbeat.',
    }),
    last_message_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'The message ID of the most recently persisted transcript message, or null for an empty transcript.',
      }),
    ),
  },
  { ref: 'AgentSessionData' },
)

export type AgentSessionData = Static<typeof AgentSessionDataSchema>

export const AgentSessionSummarySchema = Type.Object(
  {
    id: Type.String(),
    title: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    is_ephemeral: Type.Boolean(),
  },
  { ref: 'AgentSessionSummary' },
)

export type AgentSessionSummary = Static<typeof AgentSessionSummarySchema>

export const AnnotationResultSchema = Type.Object(
  {
    label: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The label assigned by the annotation',
      }),
    ),
    score: Type.Optional(
      Type.Union([Type.Number(), Type.Null()], {
        description: 'The score assigned by the annotation',
      }),
    ),
    explanation: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Explanation of the annotation result',
      }),
    ),
  },
  { ref: 'AnnotationResult' },
)

export type AnnotationResult = Static<typeof AnnotationResultSchema>

export const SessionAnnotationDataSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the annotation' }),
    annotator_kind: Type.Union(
      [
        Type.Literal('LLM'),
        Type.Literal('CODE'),
        Type.Literal('HUMAN'),
        Type.Literal('DECISION'),
        Type.Literal('AGENT'),
      ],
      { description: 'The kind of annotator used for the annotation' },
    ),
    result: Type.Optional(
      Type.Union([AnnotationResultSchema, Type.Null()], {
        description: 'The result of the annotation',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], { description: 'Metadata for the annotation' }),
    ),
    identifier: Type.Optional(
      Type.String({
        description:
          'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
        default: '',
      }),
    ),
    session_id: Type.String({ description: 'Session ID' }),
  },
  { ref: 'SessionAnnotationData' },
)

export type SessionAnnotationData = Static<typeof SessionAnnotationDataSchema>

export const AnnotateSessionsRequestBodySchema = Type.Object(
  { data: Type.Array(SessionAnnotationDataSchema) },
  { ref: 'AnnotateSessionsRequestBody' },
)

export type AnnotateSessionsRequestBody = Static<typeof AnnotateSessionsRequestBodySchema>

export const InsertedSessionAnnotationSchema = Type.Object(
  { id: Type.String({ description: 'The ID of the inserted session annotation' }) },
  { ref: 'InsertedSessionAnnotation' },
)

export type InsertedSessionAnnotation = Static<typeof InsertedSessionAnnotationSchema>

export const AnnotateSessionsResponseBodySchema = Type.Object(
  { data: Type.Array(InsertedSessionAnnotationSchema) },
  { ref: 'AnnotateSessionsResponseBody' },
)

export type AnnotateSessionsResponseBody = Static<typeof AnnotateSessionsResponseBodySchema>

export const SpanDocumentAnnotationDataSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the annotation' }),
    annotator_kind: Type.Union(
      [
        Type.Literal('LLM'),
        Type.Literal('CODE'),
        Type.Literal('HUMAN'),
        Type.Literal('DECISION'),
        Type.Literal('AGENT'),
      ],
      { description: 'The kind of annotator used for the annotation' },
    ),
    result: Type.Optional(
      Type.Union([AnnotationResultSchema, Type.Null()], {
        description: 'The result of the annotation',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], { description: 'Metadata for the annotation' }),
    ),
    identifier: Type.Optional(
      Type.String({
        description:
          'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
        default: '',
      }),
    ),
    span_id: Type.String({ description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)' }),
    document_position: Type.Integer({
      description: 'A 0 based index of the document. E.x. the first document during retrieval is 0',
    }),
  },
  { ref: 'SpanDocumentAnnotationData' },
)

export type SpanDocumentAnnotationData = Static<typeof SpanDocumentAnnotationDataSchema>

export const AnnotateSpanDocumentsRequestBodySchema = Type.Object(
  { data: Type.Array(SpanDocumentAnnotationDataSchema) },
  { ref: 'AnnotateSpanDocumentsRequestBody' },
)

export type AnnotateSpanDocumentsRequestBody = Static<typeof AnnotateSpanDocumentsRequestBodySchema>

export const InsertedSpanDocumentAnnotationSchema = Type.Object(
  { id: Type.String({ description: 'The ID of the inserted span document annotation' }) },
  { ref: 'InsertedSpanDocumentAnnotation' },
)

export type InsertedSpanDocumentAnnotation = Static<typeof InsertedSpanDocumentAnnotationSchema>

export const AnnotateSpanDocumentsResponseBodySchema = Type.Object(
  { data: Type.Array(InsertedSpanDocumentAnnotationSchema) },
  { ref: 'AnnotateSpanDocumentsResponseBody' },
)

export type AnnotateSpanDocumentsResponseBody = Static<
  typeof AnnotateSpanDocumentsResponseBodySchema
>

export const SpanAnnotationDataSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the annotation' }),
    annotator_kind: Type.Union(
      [
        Type.Literal('LLM'),
        Type.Literal('CODE'),
        Type.Literal('HUMAN'),
        Type.Literal('DECISION'),
        Type.Literal('AGENT'),
      ],
      { description: 'The kind of annotator used for the annotation' },
    ),
    result: Type.Optional(
      Type.Union([AnnotationResultSchema, Type.Null()], {
        description: 'The result of the annotation',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], { description: 'Metadata for the annotation' }),
    ),
    identifier: Type.Optional(
      Type.String({
        description:
          'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
        default: '',
      }),
    ),
    span_id: Type.String({ description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)' }),
  },
  { ref: 'SpanAnnotationData' },
)

export type SpanAnnotationData = Static<typeof SpanAnnotationDataSchema>

export const AnnotateSpansRequestBodySchema = Type.Object(
  { data: Type.Array(SpanAnnotationDataSchema) },
  { ref: 'AnnotateSpansRequestBody' },
)

export type AnnotateSpansRequestBody = Static<typeof AnnotateSpansRequestBodySchema>

export const InsertedSpanAnnotationSchema = Type.Object(
  { id: Type.String({ description: 'The ID of the inserted span annotation' }) },
  { ref: 'InsertedSpanAnnotation' },
)

export type InsertedSpanAnnotation = Static<typeof InsertedSpanAnnotationSchema>

export const AnnotateSpansResponseBodySchema = Type.Object(
  { data: Type.Array(InsertedSpanAnnotationSchema) },
  { ref: 'AnnotateSpansResponseBody' },
)

export type AnnotateSpansResponseBody = Static<typeof AnnotateSpansResponseBodySchema>

export const TraceAnnotationDataSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the annotation' }),
    annotator_kind: Type.Union(
      [
        Type.Literal('LLM'),
        Type.Literal('CODE'),
        Type.Literal('HUMAN'),
        Type.Literal('DECISION'),
        Type.Literal('AGENT'),
      ],
      { description: 'The kind of annotator used for the annotation' },
    ),
    result: Type.Optional(
      Type.Union([AnnotationResultSchema, Type.Null()], {
        description: 'The result of the annotation',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], { description: 'Metadata for the annotation' }),
    ),
    identifier: Type.Optional(
      Type.String({
        description:
          'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
        default: '',
      }),
    ),
    trace_id: Type.String({ description: 'OpenTelemetry Trace ID (hex format w/o 0x prefix)' }),
  },
  { ref: 'TraceAnnotationData' },
)

export type TraceAnnotationData = Static<typeof TraceAnnotationDataSchema>

export const AnnotateTracesRequestBodySchema = Type.Object(
  {
    data: Type.Array(TraceAnnotationDataSchema, {
      description: 'The trace annotations to be upserted',
    }),
  },
  { ref: 'AnnotateTracesRequestBody' },
)

export type AnnotateTracesRequestBody = Static<typeof AnnotateTracesRequestBodySchema>

export const InsertedTraceAnnotationSchema = Type.Object(
  { id: Type.String({ description: 'The ID of the inserted trace annotation' }) },
  { ref: 'InsertedTraceAnnotation' },
)

export type InsertedTraceAnnotation = Static<typeof InsertedTraceAnnotationSchema>

export const AnnotateTracesResponseBodySchema = Type.Object(
  { data: Type.Array(InsertedTraceAnnotationSchema) },
  { ref: 'AnnotateTracesResponseBody' },
)

export type AnnotateTracesResponseBody = Static<typeof AnnotateTracesResponseBodySchema>

export const AnonymousUserSchema = Type.Object(
  { auth_method: Type.Literal('ANONYMOUS') },
  { ref: 'AnonymousUser' },
)

export type AnonymousUser = Static<typeof AnonymousUserSchema>

export const ApiKeySchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created_at: Type.String({ format: 'date-time' }),
    expires_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'ApiKey' },
)

export type ApiKey = Static<typeof ApiKeySchema>

export const ApiKeyDataSchema = Type.Object(
  {
    name: Type.String({ description: 'A human-readable name for the API key.' }),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'An optional description of what the API key is for.',
      }),
    ),
    expires_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description: 'When the API key expires. The key never expires when omitted.',
      }),
    ),
  },
  { ref: 'ApiKeyData' },
)

export type ApiKeyData = Static<typeof ApiKeyDataSchema>

export const ApiKeyUserSchema = Type.Object(
  { id: Type.String(), username: Type.String(), email: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'ApiKeyUser' },
)

export type ApiKeyUser = Static<typeof ApiKeyUserSchema>

export const AppContextSchema = Type.Object(
  { type: Type.Literal('app'), currentDateTime: Type.String(), timeZone: Type.String() },
  {
    ref: 'AppContext',
    additionalProperties: false,
    description: 'Per-turn browser clock context for resolving relative time requests.',
  },
)

export type AppContext = Static<typeof AppContextSchema>

export const OptimizationDirectionSchema = Type.Union(
  [Type.Literal('MINIMIZE'), Type.Literal('MAXIMIZE'), Type.Literal('NONE')],
  { ref: 'OptimizationDirection' },
)

export type OptimizationDirection = Static<typeof OptimizationDirectionSchema>

export const CategoricalAnnotationValueSchema = Type.Object(
  { label: Type.String(), score: Type.Optional(Type.Union([Type.Number(), Type.Null()])) },
  { ref: 'CategoricalAnnotationValue' },
)

export type CategoricalAnnotationValue = Static<typeof CategoricalAnnotationValueSchema>

export const CategoricalAnnotationConfigSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Literal('CATEGORICAL'),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    optimization_direction: OptimizationDirectionSchema,
    values: Type.Array(CategoricalAnnotationValueSchema),
    id: Type.String(),
  },
  { ref: 'CategoricalAnnotationConfig' },
)

export type CategoricalAnnotationConfig = Static<typeof CategoricalAnnotationConfigSchema>

export const ContinuousAnnotationConfigSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Literal('CONTINUOUS'),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    optimization_direction: OptimizationDirectionSchema,
    lower_bound: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    upper_bound: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    id: Type.String(),
  },
  { ref: 'ContinuousAnnotationConfig' },
)

export type ContinuousAnnotationConfig = Static<typeof ContinuousAnnotationConfigSchema>

export const FreeformAnnotationConfigSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Literal('FREEFORM'),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    optimization_direction: Type.Optional(Type.Union([OptimizationDirectionSchema, Type.Null()])),
    threshold: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    lower_bound: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    upper_bound: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    id: Type.String(),
  },
  { ref: 'FreeformAnnotationConfig' },
)

export type FreeformAnnotationConfig = Static<typeof FreeformAnnotationConfigSchema>

export const AssignAnnotationConfigToProjectResponseBodySchema = Type.Object(
  {
    data: Type.Union([
      Type.Intersect([
        CategoricalAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('CATEGORICAL') }),
      ]),
      Type.Intersect([
        ContinuousAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('CONTINUOUS') }),
      ]),
      Type.Intersect([
        FreeformAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('FREEFORM') }),
      ]),
    ]),
  },
  { ref: 'AssignAnnotationConfigToProjectResponseBody' },
)

export type AssignAnnotationConfigToProjectResponseBody = Static<
  typeof AssignAnnotationConfigToProjectResponseBodySchema
>

export const AssistantMessageMetadataUsageTokensSchema = Type.Object(
  { prompt: Type.Integer(), completion: Type.Integer(), total: Type.Integer() },
  { ref: 'AssistantMessageMetadataUsageTokens', additionalProperties: false },
)

export type AssistantMessageMetadataUsageTokens = Static<
  typeof AssistantMessageMetadataUsageTokensSchema
>

export const AssistantMessageMetadataUsageCacheTokenDetailsSchema = Type.Object(
  { cacheRead: Type.Integer(), cacheWrite: Type.Integer() },
  {
    ref: 'AssistantMessageMetadataUsageCacheTokenDetails',
    additionalProperties: false,
    description:
      "Prompt-cache token counts, mounted as the usage payload's\n``prompt_details`` because cached tokens are a breakdown of the prompt.",
  },
)

export type AssistantMessageMetadataUsageCacheTokenDetails = Static<
  typeof AssistantMessageMetadataUsageCacheTokenDetailsSchema
>

export const AssistantMessageMetadataUsageSchema = Type.Object(
  {
    tokens: AssistantMessageMetadataUsageTokensSchema,
    promptDetails: Type.Optional(
      Type.Union([AssistantMessageMetadataUsageCacheTokenDetailsSchema, Type.Null()]),
    ),
  },
  { ref: 'AssistantMessageMetadataUsage', additionalProperties: false },
)

export type AssistantMessageMetadataUsage = Static<typeof AssistantMessageMetadataUsageSchema>

export const BuiltInModelProviderSchema = Type.Object(
  {
    provider: ModelProviderSchema,
    name: Type.String({
      description: "The human-readable name of the provider family (e.g. 'OpenAI').",
    }),
  },
  { ref: 'BuiltInModelProvider' },
)

export type BuiltInModelProvider = Static<typeof BuiltInModelProviderSchema>

export const CategoricalAnnotationConfigDataSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Literal('CATEGORICAL'),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    optimization_direction: OptimizationDirectionSchema,
    values: Type.Array(CategoricalAnnotationValueSchema),
  },
  { ref: 'CategoricalAnnotationConfigData' },
)

export type CategoricalAnnotationConfigData = Static<typeof CategoricalAnnotationConfigDataSchema>

export const ChatCompletionMessageSchema = Type.Object(
  {
    role: Type.Optional(Type.Literal('assistant', { default: 'assistant' })),
    content: Type.String(),
  },
  { ref: 'ChatCompletionMessage' },
)

export type ChatCompletionMessage = Static<typeof ChatCompletionMessageSchema>

export const ChatCompletionChoiceSchema = Type.Object(
  {
    index: Type.Optional(Type.Integer({ default: 0 })),
    message: ChatCompletionMessageSchema,
    finish_reason: Type.String(),
  },
  { ref: 'ChatCompletionChoice' },
)

export type ChatCompletionChoice = Static<typeof ChatCompletionChoiceSchema>

export const ChatCompletionUsagePromptTokensDetailsSchema = Type.Object(
  { cached_tokens: Type.Integer() },
  { ref: 'ChatCompletionUsagePromptTokensDetails' },
)

export type ChatCompletionUsagePromptTokensDetails = Static<
  typeof ChatCompletionUsagePromptTokensDetailsSchema
>

export const ChatCompletionUsageSchema = Type.Object(
  {
    prompt_tokens: Type.Integer(),
    completion_tokens: Type.Integer(),
    total_tokens: Type.Integer(),
    prompt_tokens_details: Type.Optional(
      Type.Union([ChatCompletionUsagePromptTokensDetailsSchema, Type.Null()]),
    ),
  },
  { ref: 'ChatCompletionUsage' },
)

export type ChatCompletionUsage = Static<typeof ChatCompletionUsageSchema>

export const ChatCompletionSchema = Type.Object(
  {
    id: Type.String(),
    object: Type.Optional(Type.Literal('chat.completion', { default: 'chat.completion' })),
    created: Type.Integer(),
    model: Type.String(),
    choices: Type.Array(ChatCompletionChoiceSchema),
    usage: ChatCompletionUsageSchema,
  },
  { ref: 'ChatCompletion' },
)

export type ChatCompletion = Static<typeof ChatCompletionSchema>

export const ChatCompletionErrorDetailSchema = Type.Object(
  {
    message: Type.String(),
    type: Type.String(),
    param: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ChatCompletionErrorDetail' },
)

export type ChatCompletionErrorDetail = Static<typeof ChatCompletionErrorDetailSchema>

export const ChatCompletionErrorResponseSchema = Type.Object(
  { error: ChatCompletionErrorDetailSchema },
  { ref: 'ChatCompletionErrorResponse' },
)

export type ChatCompletionErrorResponse = Static<typeof ChatCompletionErrorResponseSchema>

export const ChatCompletionTextPartSchema = Type.Object(
  { type: Type.Literal('text'), text: Type.String() },
  { ref: 'ChatCompletionTextPart' },
)

export type ChatCompletionTextPart = Static<typeof ChatCompletionTextPartSchema>

export const ChatCompletionRequestMessageSchema = Type.Object(
  {
    role: Type.Union([
      Type.Literal('system'),
      Type.Literal('developer'),
      Type.Literal('user'),
      Type.Literal('assistant'),
    ]),
    content: Type.Union([Type.String(), Type.Array(ChatCompletionTextPartSchema)]),
  },
  { ref: 'ChatCompletionRequestMessage' },
)

export type ChatCompletionRequestMessage = Static<typeof ChatCompletionRequestMessageSchema>

export const ChatCompletionStreamOptionsSchema = Type.Object(
  { include_usage: Type.Optional(Type.Boolean({ default: false })) },
  { ref: 'ChatCompletionStreamOptions' },
)

export type ChatCompletionStreamOptions = Static<typeof ChatCompletionStreamOptionsSchema>

export const ProjectUIContextSchema = Type.Object(
  {
    type: Type.Literal('project'),
    projectNodeId: Type.String(),
    spanFilter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProjectUIContext', additionalProperties: false },
)

export type ProjectUIContext = Static<typeof ProjectUIContextSchema>

export const TraceUIContextSchema = Type.Object(
  {
    type: Type.Literal('trace'),
    projectNodeId: Type.String(),
    otelTraceId: Type.String({ pattern: '^[0-9a-f]{32}$' }),
  },
  { ref: 'TraceUIContext', additionalProperties: false },
)

export type TraceUIContext = Static<typeof TraceUIContextSchema>

export const SessionUIContextSchema = Type.Object(
  { type: Type.Literal('session'), projectNodeId: Type.String(), sessionNodeId: Type.String() },
  { ref: 'SessionUIContext', additionalProperties: false },
)

export type SessionUIContext = Static<typeof SessionUIContextSchema>

export const PromptUIContextSchema = Type.Object(
  { type: Type.Literal('prompt'), promptNodeId: Type.String() },
  { ref: 'PromptUIContext', additionalProperties: false },
)

export type PromptUIContext = Static<typeof PromptUIContextSchema>

export const PromptVersionUIContextSchema = Type.Object(
  {
    type: Type.Literal('prompt_version'),
    promptNodeId: Type.String(),
    promptVersionNodeId: Type.String(),
  },
  { ref: 'PromptVersionUIContext', additionalProperties: false },
)

export type PromptVersionUIContext = Static<typeof PromptVersionUIContextSchema>

export const SpanUIContextSchema = Type.Object(
  {
    type: Type.Literal('span'),
    projectNodeId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    spanNodeId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    otelSpanId: Type.Optional(
      Type.Union([Type.String({ pattern: '^[0-9a-f]{16}$' }), Type.Null()]),
    ),
  },
  { ref: 'SpanUIContext', additionalProperties: false },
)

export type SpanUIContext = Static<typeof SpanUIContextSchema>

export const PlaygroundExperimentScaffoldUIContextSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hasMetadata: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'PlaygroundExperimentScaffoldUIContext', additionalProperties: false },
)

export type PlaygroundExperimentScaffoldUIContext = Static<
  typeof PlaygroundExperimentScaffoldUIContextSchema
>

export const PlaygroundBuiltinModelUIContextSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('builtin', { default: 'builtin' })),
    provider: Type.String(),
    modelName: Type.String(),
  },
  { ref: 'PlaygroundBuiltinModelUIContext', additionalProperties: false },
)

export type PlaygroundBuiltinModelUIContext = Static<typeof PlaygroundBuiltinModelUIContextSchema>

export const PlaygroundCustomProviderModelUIContextSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('custom', { default: 'custom' })),
    customProviderId: Type.String(),
    customProviderName: Type.String(),
    provider: Type.String(),
    modelName: Type.String(),
  },
  { ref: 'PlaygroundCustomProviderModelUIContext', additionalProperties: false },
)

export type PlaygroundCustomProviderModelUIContext = Static<
  typeof PlaygroundCustomProviderModelUIContextSchema
>

export const PlaygroundInstanceUIContextSchema = Type.Object(
  {
    instanceId: Type.Integer(),
    model: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([
            PlaygroundBuiltinModelUIContextSchema,
            Type.Object({ type: Type.Literal('builtin') }),
          ]),
          Type.Intersect([
            PlaygroundCustomProviderModelUIContextSchema,
            Type.Object({ type: Type.Literal('custom') }),
          ]),
        ]),
        Type.Null(),
      ]),
    ),
    experimentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PlaygroundInstanceUIContext', additionalProperties: false },
)

export type PlaygroundInstanceUIContext = Static<typeof PlaygroundInstanceUIContextSchema>

export const PlaygroundEvaluatorUIContextSchema = Type.Object(
  {
    datasetEvaluatorId: Type.String(),
    name: Type.String(),
    kind: Type.Union([Type.Literal('LLM'), Type.Literal('CODE'), Type.Literal('BUILTIN')]),
    isBuiltin: Type.Boolean(),
    isApplied: Type.Boolean(),
  },
  { ref: 'PlaygroundEvaluatorUIContext', additionalProperties: false },
)

export type PlaygroundEvaluatorUIContext = Static<typeof PlaygroundEvaluatorUIContextSchema>

export const PlaygroundUIContextSchema = Type.Object(
  {
    type: Type.Literal('playground'),
    recordExperiments: Type.Optional(Type.Boolean({ default: true })),
    repetitions: Type.Optional(Type.Integer({ default: 1 })),
    nextExperimentScaffold: Type.Optional(
      Type.Union([PlaygroundExperimentScaffoldUIContextSchema, Type.Null()]),
    ),
    instances: Type.Optional(Type.Array(PlaygroundInstanceUIContextSchema)),
    evaluators: Type.Optional(Type.Array(PlaygroundEvaluatorUIContextSchema)),
  },
  { ref: 'PlaygroundUIContext', additionalProperties: false },
)

export type PlaygroundUIContext = Static<typeof PlaygroundUIContextSchema>

export const CodeEvaluatorUIContextSchema = Type.Object(
  {
    type: Type.Literal('code_evaluator'),
    evaluatorNodeId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CodeEvaluatorUIContext', additionalProperties: false },
)

export type CodeEvaluatorUIContext = Static<typeof CodeEvaluatorUIContextSchema>

export const LlmEvaluatorUIContextSchema = Type.Object(
  {
    type: Type.Literal('llm_evaluator'),
    evaluatorNodeId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LlmEvaluatorUIContext', additionalProperties: false },
)

export type LlmEvaluatorUIContext = Static<typeof LlmEvaluatorUIContextSchema>

export const DatasetUIContextSchema = Type.Object(
  {
    type: Type.Literal('dataset'),
    datasetNodeId: Type.String(),
    datasetVersionNodeId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DatasetUIContext', additionalProperties: false },
)

export type DatasetUIContext = Static<typeof DatasetUIContextSchema>

export const GraphQLContextSchema = Type.Object(
  { type: Type.Literal('graphql'), mutationsEnabled: Type.Boolean() },
  {
    ref: 'GraphQLContext',
    additionalProperties: false,
    description: 'Deprecated GraphQL mutations opt-in.',
    deprecated: true,
  },
)

export type GraphQLContext = Static<typeof GraphQLContextSchema>

export const WebAccessContextSchema = Type.Object(
  { type: Type.Literal('web_access'), enabled: Type.Boolean() },
  {
    ref: 'WebAccessContext',
    additionalProperties: false,
    description: "User's per-turn request to expose web search / fetch tools.",
  },
)

export type WebAccessContext = Static<typeof WebAccessContextSchema>

export const SubagentsContextSchema = Type.Object(
  { type: Type.Literal('subagents'), enabled: Type.Boolean() },
  {
    ref: 'SubagentsContext',
    additionalProperties: false,
    description: "User's per-turn request to expose the subagent-spawning tool.",
  },
)

export type SubagentsContext = Static<typeof SubagentsContextSchema>

export const ChatContextSchema = Type.Union(
  [
    Type.Intersect([AppContextSchema, Type.Object({ type: Type.Literal('app') })]),
    Type.Intersect([ProjectUIContextSchema, Type.Object({ type: Type.Literal('project') })]),
    Type.Intersect([TraceUIContextSchema, Type.Object({ type: Type.Literal('trace') })]),
    Type.Intersect([SessionUIContextSchema, Type.Object({ type: Type.Literal('session') })]),
    Type.Intersect([PromptUIContextSchema, Type.Object({ type: Type.Literal('prompt') })]),
    Type.Intersect([
      PromptVersionUIContextSchema,
      Type.Object({ type: Type.Literal('prompt_version') }),
    ]),
    Type.Intersect([SpanUIContextSchema, Type.Object({ type: Type.Literal('span') })]),
    Type.Intersect([PlaygroundUIContextSchema, Type.Object({ type: Type.Literal('playground') })]),
    Type.Intersect([
      CodeEvaluatorUIContextSchema,
      Type.Object({ type: Type.Literal('code_evaluator') }),
    ]),
    Type.Intersect([
      LlmEvaluatorUIContextSchema,
      Type.Object({ type: Type.Literal('llm_evaluator') }),
    ]),
    Type.Intersect([DatasetUIContextSchema, Type.Object({ type: Type.Literal('dataset') })]),
    Type.Intersect([GraphQLContextSchema, Type.Object({ type: Type.Literal('graphql') })]),
    Type.Intersect([WebAccessContextSchema, Type.Object({ type: Type.Literal('web_access') })]),
    Type.Intersect([SubagentsContextSchema, Type.Object({ type: Type.Literal('subagents') })]),
  ],
  {
    ref: 'ChatContext',
    description: 'Discriminated union of every UI-state context the agent understands.',
  },
)

export type ChatContext = Static<typeof ChatContextSchema>

export const TurnTraceContextSchema = Type.Object(
  {
    traceId: Type.String({ pattern: '^[0-9a-f]{32}$' }),
    rootSpanId: Type.String({ pattern: '^[0-9a-f]{16}$' }),
    startedAt: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'TurnTraceContext',
    additionalProperties: false,
    description: "The trace identity a turn's spans are parented to.",
  },
)

export type TurnTraceContext = Static<typeof TurnTraceContextSchema>

export const PhoenixAssistantMessageMetadataSchema = Type.Object(
  {
    type: Type.Literal('assistant'),
    sessionId: Type.String(),
    turnTraceContext: Type.Optional(Type.Union([TurnTraceContextSchema, Type.Null()])),
    usage: Type.Optional(Type.Union([AssistantMessageMetadataUsageSchema, Type.Null()])),
    interrupted: Type.Optional(Type.Boolean({ default: false })),
  },
  {
    ref: 'PhoenixAssistantMessageMetadata',
    additionalProperties: false,
    description: 'The ``phoenix`` metadata namespace of an assistant message.',
  },
)

export type PhoenixAssistantMessageMetadata = Static<typeof PhoenixAssistantMessageMetadataSchema>

export const UIContextsSchema = Type.Object(
  {
    project: Type.Optional(Type.Union([ProjectUIContextSchema, Type.Null()])),
    trace: Type.Optional(Type.Union([TraceUIContextSchema, Type.Null()])),
    session: Type.Optional(Type.Union([SessionUIContextSchema, Type.Null()])),
    span: Type.Optional(Type.Union([SpanUIContextSchema, Type.Null()])),
    prompt: Type.Optional(Type.Union([PromptUIContextSchema, Type.Null()])),
    promptVersion: Type.Optional(Type.Union([PromptVersionUIContextSchema, Type.Null()])),
    dataset: Type.Optional(Type.Union([DatasetUIContextSchema, Type.Null()])),
    playground: Type.Optional(Type.Union([PlaygroundUIContextSchema, Type.Null()])),
    codeEvaluator: Type.Optional(Type.Union([CodeEvaluatorUIContextSchema, Type.Null()])),
    llmEvaluator: Type.Optional(Type.Union([LlmEvaluatorUIContextSchema, Type.Null()])),
  },
  { ref: 'UIContexts', additionalProperties: false },
)

export type UIContexts = Static<typeof UIContextsSchema>

export const PhoenixUserMessageMetadataSchema = Type.Object(
  {
    type: Type.Literal('user'),
    currentDateTime: Type.String({ maxLength: 128 }),
    timeZone: Type.String({ maxLength: 128 }),
    isCompactionMessage: Type.Optional(Type.Boolean({ default: false })),
    uiContexts: Type.Optional(Type.Union([UIContextsSchema, Type.Null()])),
    editPermission: Type.Optional(
      Type.Union([Type.Literal('manual'), Type.Literal('bypass')], { default: 'manual' }),
    ),
  },
  {
    ref: 'PhoenixUserMessageMetadata',
    additionalProperties: false,
    description:
      'The ``phoenix`` metadata namespace the browser attaches to outgoing\nuser messages.',
  },
)

export type PhoenixUserMessageMetadata = Static<typeof PhoenixUserMessageMetadataSchema>

export const PydanticAIMessageMetadataSchema = Type.Object(
  { timestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])) },
  {
    ref: 'PydanticAIMessageMetadata',
    additionalProperties: false,
    description:
      "Local pin of pydantic-ai's message-level ``pydantic_ai`` metadata\nnamespace (its private ``_PydanticAIMessageMetadata``), merged into the\nassistant metadata by the stream's metadata chunk.",
  },
)

export type PydanticAIMessageMetadata = Static<typeof PydanticAIMessageMetadataSchema>

export const MessageMetadataSchema = Type.Object(
  {
    phoenix: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([
            PhoenixAssistantMessageMetadataSchema,
            Type.Object({ type: Type.Literal('assistant') }),
          ]),
          Type.Intersect([
            PhoenixUserMessageMetadataSchema,
            Type.Object({ type: Type.Literal('user') }),
          ]),
        ]),
        Type.Null(),
      ]),
    ),
    pydantic_ai: Type.Optional(Type.Union([PydanticAIMessageMetadataSchema, Type.Null()])),
  },
  {
    ref: 'MessageMetadata',
    additionalProperties: false,
    description: '``UIMessage.metadata`` as a registry of namespaces.',
  },
)

export type MessageMetadata = Static<typeof MessageMetadataSchema>

export const TextUIPartSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('text', { default: 'text' })),
    text: Type.String(),
    state: Type.Optional(
      Type.Union([Type.Union([Type.Literal('streaming'), Type.Literal('done')]), Type.Null()]),
    ),
    providerMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
  },
  { ref: 'TextUIPart', additionalProperties: false, description: 'A text part of a message.' },
)

export type TextUIPart = Static<typeof TextUIPartSchema>

export const ReasoningUIPartSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('reasoning', { default: 'reasoning' })),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    text: Type.String(),
    state: Type.Optional(
      Type.Union([Type.Union([Type.Literal('streaming'), Type.Literal('done')]), Type.Null()]),
    ),
    providerMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
  },
  {
    ref: 'ReasoningUIPart',
    additionalProperties: false,
    description: 'A reasoning part of a message.',
  },
)

export type ReasoningUIPart = Static<typeof ReasoningUIPartSchema>

export const ToolApprovalRequestedSchema = Type.Object(
  { id: Type.String() },
  {
    ref: 'ToolApprovalRequested',
    additionalProperties: false,
    description: 'Tool approval in requested state (awaiting user response).',
  },
)

export type ToolApprovalRequested = Static<typeof ToolApprovalRequestedSchema>

export const ToolApprovalRespondedSchema = Type.Object(
  {
    id: Type.String(),
    approved: Type.Boolean(),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'ToolApprovalResponded',
    additionalProperties: false,
    description: 'Tool approval in responded state (user has approved or denied).',
  },
)

export type ToolApprovalResponded = Static<typeof ToolApprovalRespondedSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema = Type.Object(
  {
    type: Type.String({ pattern: '^tool-' }),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('input-streaming', { default: 'input-streaming' })),
    input: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    rawInput: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'phoenix__db__types__data_stream_protocol__request_types__ToolInputStreamingPart',
    additionalProperties: false,
    description: 'Tool part in input-streaming state.',
  },
)

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPart = Static<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema
>

export const ToolInputAvailablePartSchema = Type.Object(
  {
    type: Type.String({ pattern: '^tool-' }),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('input-available', { default: 'input-available' })),
    input: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'ToolInputAvailablePart',
    additionalProperties: false,
    description: 'Tool part in input-available state.',
  },
)

export type ToolInputAvailablePart = Static<typeof ToolInputAvailablePartSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema =
  Type.Object(
    {
      type: Type.String({ pattern: '^tool-' }),
      toolCallId: Type.String(),
      title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      state: Type.Optional(Type.Literal('output-available', { default: 'output-available' })),
      input: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
      output: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
      providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
      callProviderMetadata: Type.Optional(
        Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
      ),
      resultProviderMetadata: Type.Optional(
        Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
      ),
      preliminary: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
      approval: Type.Optional(
        Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
      ),
    },
    {
      ref: 'phoenix__db__types__data_stream_protocol__request_types__ToolOutputAvailablePart',
      additionalProperties: false,
      description: 'Tool part in output-available state.',
    },
  )

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePart = Static<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema
>

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema = Type.Object(
  {
    type: Type.String({ pattern: '^tool-' }),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('output-error', { default: 'output-error' })),
    input: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    rawInput: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    errorText: Type.String(),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    resultProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'phoenix__db__types__data_stream_protocol__request_types__ToolOutputErrorPart',
    additionalProperties: false,
    description: 'Tool part in output-error state.',
  },
)

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPart = Static<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema
>

export const ToolApprovalRequestedPartSchema = Type.Object(
  {
    type: Type.String({ pattern: '^tool-' }),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('approval-requested', { default: 'approval-requested' })),
    input: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'ToolApprovalRequestedPart',
    additionalProperties: false,
    description: 'Tool part in approval-requested state (awaiting user decision).',
  },
)

export type ToolApprovalRequestedPart = Static<typeof ToolApprovalRequestedPartSchema>

export const ToolApprovalRespondedPartSchema = Type.Object(
  {
    type: Type.String({ pattern: '^tool-' }),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('approval-responded', { default: 'approval-responded' })),
    input: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'ToolApprovalRespondedPart',
    additionalProperties: false,
    description: 'Tool part in approval-responded state (user approved/denied, execution pending).',
  },
)

export type ToolApprovalRespondedPart = Static<typeof ToolApprovalRespondedPartSchema>

export const ToolOutputDeniedPartSchema = Type.Object(
  {
    type: Type.String({ pattern: '^tool-' }),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('output-denied', { default: 'output-denied' })),
    input: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'ToolOutputDeniedPart',
    additionalProperties: false,
    description: 'Tool part in output-denied state (tool was denied, terminal state).',
  },
)

export type ToolOutputDeniedPart = Static<typeof ToolOutputDeniedPartSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema =
  Type.Object(
    {
      type: Type.Optional(Type.Literal('dynamic-tool', { default: 'dynamic-tool' })),
      toolName: Type.String(),
      toolCallId: Type.String(),
      title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      state: Type.Optional(Type.Literal('input-streaming', { default: 'input-streaming' })),
      input: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
      rawInput: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
      callProviderMetadata: Type.Optional(
        Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
      ),
      approval: Type.Optional(
        Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
      ),
    },
    {
      ref: 'phoenix__db__types__data_stream_protocol__request_types__DynamicToolInputStreamingPart',
      additionalProperties: false,
      description: 'Dynamic tool part in input-streaming state.',
    },
  )

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPart = Static<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema
>

export const DynamicToolInputAvailablePartSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('dynamic-tool', { default: 'dynamic-tool' })),
    toolName: Type.String(),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('input-available', { default: 'input-available' })),
    input: Type.Any(),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'DynamicToolInputAvailablePart',
    additionalProperties: false,
    description: 'Dynamic tool part in input-available state.',
  },
)

export type DynamicToolInputAvailablePart = Static<typeof DynamicToolInputAvailablePartSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema =
  Type.Object(
    {
      type: Type.Optional(Type.Literal('dynamic-tool', { default: 'dynamic-tool' })),
      toolName: Type.String(),
      toolCallId: Type.String(),
      title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      state: Type.Optional(Type.Literal('output-available', { default: 'output-available' })),
      input: Type.Any(),
      output: Type.Any(),
      providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
      callProviderMetadata: Type.Optional(
        Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
      ),
      resultProviderMetadata: Type.Optional(
        Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
      ),
      preliminary: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
      approval: Type.Optional(
        Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
      ),
    },
    {
      ref: 'phoenix__db__types__data_stream_protocol__request_types__DynamicToolOutputAvailablePart',
      additionalProperties: false,
      description: 'Dynamic tool part in output-available state.',
    },
  )

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePart = Static<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema
>

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema =
  Type.Object(
    {
      type: Type.Optional(Type.Literal('dynamic-tool', { default: 'dynamic-tool' })),
      toolName: Type.String(),
      toolCallId: Type.String(),
      title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      state: Type.Optional(Type.Literal('output-error', { default: 'output-error' })),
      input: Type.Any(),
      errorText: Type.String(),
      providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
      callProviderMetadata: Type.Optional(
        Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
      ),
      resultProviderMetadata: Type.Optional(
        Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
      ),
      approval: Type.Optional(
        Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
      ),
    },
    {
      ref: 'phoenix__db__types__data_stream_protocol__request_types__DynamicToolOutputErrorPart',
      additionalProperties: false,
      description: 'Dynamic tool part in output-error state.',
    },
  )

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPart = Static<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema
>

export const DynamicToolApprovalRequestedPartSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('dynamic-tool', { default: 'dynamic-tool' })),
    toolName: Type.String(),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('approval-requested', { default: 'approval-requested' })),
    input: Type.Any(),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'DynamicToolApprovalRequestedPart',
    additionalProperties: false,
    description: 'Dynamic tool part in approval-requested state (awaiting user decision).',
  },
)

export type DynamicToolApprovalRequestedPart = Static<typeof DynamicToolApprovalRequestedPartSchema>

export const DynamicToolApprovalRespondedPartSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('dynamic-tool', { default: 'dynamic-tool' })),
    toolName: Type.String(),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('approval-responded', { default: 'approval-responded' })),
    input: Type.Any(),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'DynamicToolApprovalRespondedPart',
    additionalProperties: false,
    description:
      'Dynamic tool part in approval-responded state (user approved/denied, execution pending).',
  },
)

export type DynamicToolApprovalRespondedPart = Static<typeof DynamicToolApprovalRespondedPartSchema>

export const DynamicToolOutputDeniedPartSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('dynamic-tool', { default: 'dynamic-tool' })),
    toolName: Type.String(),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('output-denied', { default: 'output-denied' })),
    input: Type.Any(),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'DynamicToolOutputDeniedPart',
    additionalProperties: false,
    description: 'Dynamic tool part in output-denied state (tool was denied, terminal state).',
  },
)

export type DynamicToolOutputDeniedPart = Static<typeof DynamicToolOutputDeniedPartSchema>

export const SourceUrlUIPartSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('source-url', { default: 'source-url' })),
    sourceId: Type.String(),
    url: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    providerMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
  },
  {
    ref: 'SourceUrlUIPart',
    additionalProperties: false,
    description: 'A source part of a message.',
  },
)

export type SourceUrlUIPart = Static<typeof SourceUrlUIPartSchema>

export const SourceDocumentUIPartSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('source-document', { default: 'source-document' })),
    sourceId: Type.String(),
    mediaType: Type.String(),
    title: Type.String(),
    filename: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    providerMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
  },
  {
    ref: 'SourceDocumentUIPart',
    additionalProperties: false,
    description: 'A document source part of a message.',
  },
)

export type SourceDocumentUIPart = Static<typeof SourceDocumentUIPartSchema>

export const FileUIPartSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('file', { default: 'file' })),
    mediaType: Type.String(),
    filename: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.String(),
    providerMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
  },
  { ref: 'FileUIPart', additionalProperties: false, description: 'A file part of a message.' },
)

export type FileUIPart = Static<typeof FileUIPartSchema>

export const DataUIPartSchema = Type.Object(
  {
    type: Type.String({ pattern: '^data-' }),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    data: Type.Any(),
  },
  {
    ref: 'DataUIPart',
    additionalProperties: false,
    description: 'Data part with dynamic type based on data name.',
  },
)

export type DataUIPart = Static<typeof DataUIPartSchema>

export const StepStartUIPartSchema = Type.Object(
  { type: Type.Optional(Type.Literal('step-start', { default: 'step-start' })) },
  {
    ref: 'StepStartUIPart',
    additionalProperties: false,
    description: 'A step boundary part of a message.',
  },
)

export type StepStartUIPart = Static<typeof StepStartUIPartSchema>

export const PhoenixUIMessageSchema = Type.Object(
  {
    id: Type.String(),
    role: Type.Union([Type.Literal('system'), Type.Literal('user'), Type.Literal('assistant')]),
    metadata: Type.Optional(Type.Union([MessageMetadataSchema, Type.Null()])),
    parts: Type.Array(
      Type.Union([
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
    ),
  },
  {
    ref: 'PhoenixUIMessage',
    additionalProperties: false,
    description: '``UIMessage`` with metadata narrowed to the Phoenix wire shapes.',
  },
)

export type PhoenixUIMessage = Static<typeof PhoenixUIMessageSchema>

export const ToolApprovalSchema = Type.Object(
  {
    toolCallId: Type.String(),
    approved: Type.Boolean({ description: 'Whether the user approved the tool call.' }),
  },
  { ref: 'ToolApproval', description: "A user's response to a tool call awaiting approval." },
)

export type ToolApproval = Static<typeof ToolApprovalSchema>

export const ChatRequestCredentialSchema = Type.Object(
  {
    key: Type.Literal('GITHUB_PERSONAL_ACCESS_TOKEN', {
      description: "The credential's secret-key name.",
    }),
    value: Type.String({ writeOnly: true }),
  },
  {
    ref: 'ChatRequestCredential',
    description:
      'One client-held credential riding the request for the duration of a turn.\n\nThe value is ephemeral: it is injected server-side as transport auth for\nthe matching integration and is never persisted, traced, or echoed. It is\ntop-level on the request body — never part of the message — so it cannot\nreach the session transcript.',
  },
)

export type ChatRequestCredential = Static<typeof ChatRequestCredentialSchema>

export const ChatRequestBodySchema = Type.Object(
  {
    headless: Type.Boolean({
      description:
        'Whether a headless client (terminal or scripted) is driving the turn, as opposed to the browser assistant. Selects the agent configuration the turn runs on.',
    }),
    contexts: Type.Optional(Type.Array(ChatContextSchema)),
    editPermission: Type.Optional(
      Type.Union([Type.Literal('manual'), Type.Literal('bypass')], { default: 'manual' }),
    ),
    requestedSkills: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Skills the user explicitly requested via the prompt's slash-command affordance. The server force-loads each available skill by injecting a synthetic load_skill tool call/result at the tail of the message history. Unknown or context-unavailable names are ignored.",
      }),
    ),
    model: AgentModelSelectionSchema,
    trigger: Type.Optional(Type.Literal('submit-message', { default: 'submit-message' })),
    id: Type.String(),
    message: Type.Optional(
      Type.Union([PhoenixUIMessageSchema, Type.Null()], {
        description:
          "The turn's new user message to append. May be omitted for client-tool continuation, where ``toolOutputs`` resolve the trailing assistant message's pending tool calls instead.",
      }),
    ),
    toolOutputs: Type.Optional(
      Type.Array(
        Type.Union([
          PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
          PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
          PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
          PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
        ]),
        {
          description:
            "Client-executed tool results for pending tool calls on the transcript's trailing assistant message, matched by ``toolCallId``. Submitted alone they continue the assistant turn; submitted with ``message`` they resolve dangling tool calls before the new user turn runs.",
        },
      ),
    ),
    toolApprovals: Type.Optional(
      Type.Array(ToolApprovalSchema, {
        description:
          'Responses to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Cannot be combined with ``message``.',
      }),
    ),
    lastMessageId: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'The id of the last transcript message the client has rendered, used for optimistic concurrency. Omit when the session has no messages; required (and validated against the persisted transcript) once it does. On mismatch the server rejects the send with HTTP 409 and code ``agent_session_messages_stale`` — the client should refetch the session before retrying.',
      }),
    ),
    credentials: Type.Optional(
      Type.Array(ChatRequestCredentialSchema, {
        description:
          "Client-held credentials for optional integrations (e.g. the user's own GitHub personal access token under the key ``GITHUB_PERSONAL_ACCESS_TOKEN``), used only for the duration of the turn and never persisted. Unknown keys are rejected.",
      }),
    ),
    recordLocalTraces: Type.Optional(Type.Boolean({ default: false })),
    exportRemoteTraces: Type.Optional(Type.Boolean({ default: false })),
    instrumentUserId: Type.Optional(
      Type.Boolean({
        description:
          "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
        default: false,
      }),
    ),
  },
  { ref: 'ChatRequestBody', description: 'Assistant chat submit request payload.' },
)

export type ChatRequestBody = Static<typeof ChatRequestBodySchema>

export const CompactAgentSessionRequestBodySchema = Type.Object(
  { model: AgentModelSelectionSchema },
  {
    ref: 'CompactAgentSessionRequestBody',
    description: 'Request a model-generated checkpoint for a persisted conversation.',
  },
)

export type CompactAgentSessionRequestBody = Static<typeof CompactAgentSessionRequestBodySchema>

export const CompactAgentSessionResponseBodySchema = Type.Object(
  { data: PhoenixUIMessageSchema },
  {
    ref: 'CompactAgentSessionResponseBody',
    description:
      "The checkpoint message this request created. A 200 always means a new\ncheckpoint was persisted; every other outcome is an HTTP 409 whose body's\n``code`` says why (see ``AgentSessionConflictError``).",
  },
)

export type CompactAgentSessionResponseBody = Static<typeof CompactAgentSessionResponseBodySchema>

export const ContinuousAnnotationConfigDataSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Literal('CONTINUOUS'),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    optimization_direction: OptimizationDirectionSchema,
    lower_bound: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    upper_bound: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'ContinuousAnnotationConfigData' },
)

export type ContinuousAnnotationConfigData = Static<typeof ContinuousAnnotationConfigDataSchema>

export const CreateAgentSessionRequestBodySchema = Type.Object(
  {
    model: AgentModelSelectionSchema,
    title: Type.Optional(
      Type.String({ maxLength: 100, description: 'Optional initial title.', default: '' }),
    ),
    is_ephemeral: Type.Optional(
      Type.Boolean({
        description: 'Whether the session should expire after a period of inactivity.',
        default: false,
      }),
    ),
  },
  {
    ref: 'CreateAgentSessionRequestBody',
    description: 'Request body for creating a persisted agent session.',
  },
)

export type CreateAgentSessionRequestBody = Static<typeof CreateAgentSessionRequestBodySchema>

export const CreatedAgentSessionSchema = Type.Object(
  {
    id: Type.String({
      description: "The session's GlobalID — the ``session_id`` the chat route expects.",
    }),
  },
  { ref: 'CreatedAgentSession' },
)

export type CreatedAgentSession = Static<typeof CreatedAgentSessionSchema>

export const CreateAgentSessionResponseBodySchema = Type.Object(
  { data: CreatedAgentSessionSchema },
  { ref: 'CreateAgentSessionResponseBody' },
)

export type CreateAgentSessionResponseBody = Static<typeof CreateAgentSessionResponseBodySchema>

export const FreeformAnnotationConfigDataSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Literal('FREEFORM'),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    optimization_direction: Type.Optional(Type.Union([OptimizationDirectionSchema, Type.Null()])),
    threshold: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    lower_bound: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    upper_bound: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'FreeformAnnotationConfigData' },
)

export type FreeformAnnotationConfigData = Static<typeof FreeformAnnotationConfigDataSchema>

export const CreateAnnotationConfigDataSchema = Type.Union(
  [
    Type.Intersect([
      CategoricalAnnotationConfigDataSchema,
      Type.Object({ type: Type.Literal('CATEGORICAL') }),
    ]),
    Type.Intersect([
      ContinuousAnnotationConfigDataSchema,
      Type.Object({ type: Type.Literal('CONTINUOUS') }),
    ]),
    Type.Intersect([
      FreeformAnnotationConfigDataSchema,
      Type.Object({ type: Type.Literal('FREEFORM') }),
    ]),
  ],
  { ref: 'CreateAnnotationConfigData' },
)

export type CreateAnnotationConfigData = Static<typeof CreateAnnotationConfigDataSchema>

export const CreateAnnotationConfigResponseBodySchema = Type.Object(
  {
    data: Type.Union([
      Type.Intersect([
        CategoricalAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('CATEGORICAL') }),
      ]),
      Type.Intersect([
        ContinuousAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('CONTINUOUS') }),
      ]),
      Type.Intersect([
        FreeformAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('FREEFORM') }),
      ]),
    ]),
  },
  { ref: 'CreateAnnotationConfigResponseBody' },
)

export type CreateAnnotationConfigResponseBody = Static<
  typeof CreateAnnotationConfigResponseBodySchema
>

export const CreateApiKeyRequestBodySchema = Type.Object(
  { data: ApiKeyDataSchema },
  { ref: 'CreateApiKeyRequestBody' },
)

export type CreateApiKeyRequestBody = Static<typeof CreateApiKeyRequestBodySchema>

export const CreatedApiKeySchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created_at: Type.String({ format: 'date-time' }),
    expires_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    key: Type.String({
      description:
        'The API key. This is the only time it is returned; it cannot be recovered from the listing endpoints.',
    }),
  },
  { ref: 'CreatedApiKey' },
)

export type CreatedApiKey = Static<typeof CreatedApiKeySchema>

export const CreateApiKeyResponseBodySchema = Type.Object(
  { data: CreatedApiKeySchema },
  { ref: 'CreateApiKeyResponseBody' },
)

export type CreateApiKeyResponseBody = Static<typeof CreateApiKeyResponseBodySchema>

export const CreateChatCompletionRequestBodySchema = Type.Object(
  {
    model: Type.String({
      description:
        "Model must be '{provider}:{model_name}' for a built-in provider (one of anthropic, aws, azure_openai, cerebras, deepseek, fireworks, google, groq, meta, minimax, moonshot, ollama, openai, perplexity, together, xai, zai) or 'custom:{provider_id}:{model_name}' for a stored custom provider, e.g. 'openai:gpt-4o' or 'anthropic:claude-sonnet-4-5'.",
    }),
    messages: Type.Array(ChatCompletionRequestMessageSchema, { minItems: 1 }),
    stream: Type.Optional(Type.Boolean({ default: false })),
    temperature: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    top_p: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    max_tokens: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    max_completion_tokens: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    stop: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String()), Type.Null()])),
    frequency_penalty: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    presence_penalty: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    seed: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    n: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    stream_options: Type.Optional(Type.Union([ChatCompletionStreamOptionsSchema, Type.Null()])),
    tools: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
    tool_choice: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    response_format: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
  },
  {
    ref: 'CreateChatCompletionRequestBody',
    examples: [
      {
        messages: [
          { content: 'You are a helpful assistant.', role: 'system' },
          { content: 'Say hello.', role: 'user' },
        ],
        model: 'openai:gpt-4o',
      },
    ],
  },
)

export type CreateChatCompletionRequestBody = Static<typeof CreateChatCompletionRequestBodySchema>

export const CreateDatasetLabelRequestBodySchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: 'The name of the dataset label' }),
    color: Type.String({
      pattern: '^#([0-9a-f]{6})$',
      description: "A lowercase hex color code (e.g. '#00cc88') used to display the label",
    }),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'An optional description of the dataset label',
      }),
    ),
  },
  { ref: 'CreateDatasetLabelRequestBody' },
)

export type CreateDatasetLabelRequestBody = Static<typeof CreateDatasetLabelRequestBodySchema>

export const CreateDatasetLabelResponseBodySchema = Type.Object(
  { data: DatasetLabelSchema },
  { ref: 'CreateDatasetLabelResponseBody' },
)

export type CreateDatasetLabelResponseBody = Static<typeof CreateDatasetLabelResponseBodySchema>

export const CreateDatasetSplitRequestBodySchema = Type.Object(
  {
    name: Type.String({ description: 'A unique name for the split.' }),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'An optional description of the split.',
      }),
    ),
    color: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'An optional hex color for the split (e.g. #33c5e8). Omit for a default.',
      }),
    ),
    metadata: Type.Optional(Type.Any({ description: 'Arbitrary JSON metadata for the split.' })),
    example_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional dataset example identifiers (GlobalIDs or user-provided IDs) to seed the split with. Each example must belong to this dataset. Omit to create an empty split.',
      }),
    ),
  },
  { ref: 'CreateDatasetSplitRequestBody' },
)

export type CreateDatasetSplitRequestBody = Static<typeof CreateDatasetSplitRequestBodySchema>

export const DatasetSplitSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    color: Type.String(),
    metadata: Type.Any(),
    example_count: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'DatasetSplit' },
)

export type DatasetSplit = Static<typeof DatasetSplitSchema>

export const CreateDatasetSplitResponseBodySchema = Type.Object(
  { data: DatasetSplitSchema },
  { ref: 'CreateDatasetSplitResponseBody' },
)

export type CreateDatasetSplitResponseBody = Static<typeof CreateDatasetSplitResponseBodySchema>

export const CreateExperimentRequestBodySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Name of the experiment (if omitted, a random name will be generated)',
      }),
    ),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'An optional description of the experiment',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], { description: 'Metadata for the experiment' }),
    ),
    version_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'ID of the dataset version over which the experiment will be run (if omitted, the latest version will be used)',
      }),
    ),
    splits: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description: 'List of dataset split identifiers (GlobalIDs or names) to filter by',
      }),
    ),
    repetitions: Type.Optional(
      Type.Integer({
        description: 'Number of times the experiment should be repeated for each example',
        default: 1,
      }),
    ),
  },
  { ref: 'CreateExperimentRequestBody', description: 'Details of the experiment to be created' },
)

export type CreateExperimentRequestBody = Static<typeof CreateExperimentRequestBodySchema>

export const ExperimentSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the experiment' }),
    dataset_id: Type.String({
      description: 'The ID of the dataset associated with the experiment',
    }),
    dataset_version_id: Type.String({
      description: 'The ID of the dataset version associated with the experiment',
    }),
    name: Type.String({ description: 'The name of the experiment' }),
    description: Type.Union([Type.String(), Type.Null()], {
      description: 'The description of the experiment',
    }),
    repetitions: Type.Integer({
      exclusiveMinimum: 0,
      description: 'Number of times the experiment is repeated',
    }),
    metadata: Type.Any({ description: 'Metadata of the experiment' }),
    project_name: Type.Union([Type.String(), Type.Null()], {
      description: 'The name of the project associated with the experiment',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The creation timestamp of the experiment',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The last update timestamp of the experiment',
    }),
    example_count: Type.Integer({ description: 'Number of examples in the experiment' }),
    successful_run_count: Type.Integer({
      description: 'Number of successful runs in the experiment',
    }),
    failed_run_count: Type.Integer({ description: 'Number of failed runs in the experiment' }),
    missing_run_count: Type.Integer({
      description: 'Number of missing (not yet executed) runs in the experiment',
    }),
  },
  { ref: 'Experiment' },
)

export type Experiment = Static<typeof ExperimentSchema>

export const CreateExperimentResponseBodySchema = Type.Object(
  { data: ExperimentSchema },
  { ref: 'CreateExperimentResponseBody' },
)

export type CreateExperimentResponseBody = Static<typeof CreateExperimentResponseBodySchema>

export const CreateExperimentRunRequestBodySchema = Type.Object(
  {
    dataset_example_id: Type.String({
      description: 'The ID of the dataset example used in the experiment run',
    }),
    output: Type.Any({ description: 'The output of the experiment task' }),
    repetition_number: Type.Integer({
      exclusiveMinimum: 0,
      description: 'The repetition number of the experiment run',
    }),
    start_time: Type.String({
      format: 'date-time',
      description: 'The start time of the experiment run',
    }),
    end_time: Type.String({
      format: 'date-time',
      description: 'The end time of the experiment run',
    }),
    trace_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The ID of the corresponding trace (if one exists)',
      }),
    ),
    error: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Optional error message if the experiment run encountered an error',
      }),
    ),
  },
  { ref: 'CreateExperimentRunRequestBody' },
)

export type CreateExperimentRunRequestBody = Static<typeof CreateExperimentRunRequestBodySchema>

export const CreateExperimentRunResponseBodyDataSchema = Type.Object(
  { id: Type.String({ description: 'The ID of the newly created experiment run' }) },
  { ref: 'CreateExperimentRunResponseBodyData' },
)

export type CreateExperimentRunResponseBodyData = Static<
  typeof CreateExperimentRunResponseBodyDataSchema
>

export const CreateExperimentRunResponseBodySchema = Type.Object(
  { data: CreateExperimentRunResponseBodyDataSchema },
  { ref: 'CreateExperimentRunResponseBody' },
)

export type CreateExperimentRunResponseBody = Static<typeof CreateExperimentRunResponseBodySchema>

export const CreateProjectRequestBodySchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CreateProjectRequestBody' },
)

export type CreateProjectRequestBody = Static<typeof CreateProjectRequestBodySchema>

export const ProjectSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.String(),
  },
  { ref: 'Project' },
)

export type Project = Static<typeof ProjectSchema>

export const CreateProjectResponseBodySchema = Type.Object(
  { data: ProjectSchema },
  { ref: 'CreateProjectResponseBody' },
)

export type CreateProjectResponseBody = Static<typeof CreateProjectResponseBodySchema>

export const IdentifierSchema = Type.String({
  ref: 'Identifier',
  pattern: '^[a-z0-9]([_a-z0-9-]*[a-z0-9])?$',
})

export type Identifier = Static<typeof IdentifierSchema>

export const PromptDataSchema = Type.Object(
  {
    name: IdentifierSchema,
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source_prompt_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
  },
  { ref: 'PromptData' },
)

export type PromptData = Static<typeof PromptDataSchema>

export const TextContentPartSchema = Type.Object(
  { type: Type.Literal('text'), text: Type.String() },
  { ref: 'TextContentPart', additionalProperties: false },
)

export type TextContentPart = Static<typeof TextContentPartSchema>

export const ToolCallFunctionSchema = Type.Object(
  { type: Type.Literal('function'), name: Type.String(), arguments: Type.String() },
  { ref: 'ToolCallFunction', additionalProperties: false },
)

export type ToolCallFunction = Static<typeof ToolCallFunctionSchema>

export const ToolCallContentPartSchema = Type.Object(
  {
    type: Type.Literal('tool_call'),
    tool_call_id: Type.String(),
    tool_call: Type.Union([
      Type.Intersect([ToolCallFunctionSchema, Type.Object({ type: Type.Literal('function') })]),
    ]),
  },
  { ref: 'ToolCallContentPart', additionalProperties: false },
)

export type ToolCallContentPart = Static<typeof ToolCallContentPartSchema>

export const ToolResultContentPartSchema = Type.Object(
  {
    type: Type.Literal('tool_result'),
    tool_call_id: Type.String(),
    tool_result: Type.Union([
      Type.Boolean(),
      Type.Integer(),
      Type.Number(),
      Type.String(),
      Type.Any(),
      Type.Array(Type.Any()),
      Type.Null(),
    ]),
  },
  { ref: 'ToolResultContentPart', additionalProperties: false },
)

export type ToolResultContentPart = Static<typeof ToolResultContentPartSchema>

export const PromptMessageSchema = Type.Object(
  {
    role: Type.Union([
      Type.Literal('user'),
      Type.Literal('assistant'),
      Type.Literal('model'),
      Type.Literal('ai'),
      Type.Literal('tool'),
      Type.Literal('system'),
      Type.Literal('developer'),
    ]),
    content: Type.Union([
      Type.String(),
      Type.Array(
        Type.Union([
          Type.Intersect([TextContentPartSchema, Type.Object({ type: Type.Literal('text') })]),
          Type.Intersect([
            ToolCallContentPartSchema,
            Type.Object({ type: Type.Literal('tool_call') }),
          ]),
          Type.Intersect([
            ToolResultContentPartSchema,
            Type.Object({ type: Type.Literal('tool_result') }),
          ]),
        ]),
        { minItems: 1 },
      ),
    ]),
  },
  { ref: 'PromptMessage', additionalProperties: false },
)

export type PromptMessage = Static<typeof PromptMessageSchema>

export const PromptChatTemplateSchema = Type.Object(
  { type: Type.Literal('chat'), messages: Type.Array(PromptMessageSchema) },
  { ref: 'PromptChatTemplate', additionalProperties: false },
)

export type PromptChatTemplate = Static<typeof PromptChatTemplateSchema>

export const PromptStringTemplateSchema = Type.Object(
  { type: Type.Literal('string'), template: Type.String() },
  { ref: 'PromptStringTemplate', additionalProperties: false },
)

export type PromptStringTemplate = Static<typeof PromptStringTemplateSchema>

export const PromptTemplateTypeSchema = Type.Union([Type.Literal('STR'), Type.Literal('CHAT')], {
  ref: 'PromptTemplateType',
})

export type PromptTemplateType = Static<typeof PromptTemplateTypeSchema>

export const PromptTemplateFormatSchema = Type.Union(
  [Type.Literal('MUSTACHE'), Type.Literal('F_STRING'), Type.Literal('NONE')],
  { ref: 'PromptTemplateFormat' },
)

export type PromptTemplateFormat = Static<typeof PromptTemplateFormatSchema>

export const PromptOpenAIInvocationParametersContentSchema = Type.Object(
  {
    temperature: Type.Optional(Type.Number()),
    max_tokens: Type.Optional(Type.Integer()),
    max_completion_tokens: Type.Optional(Type.Integer()),
    frequency_penalty: Type.Optional(Type.Number()),
    presence_penalty: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Array(Type.String())),
    reasoning_effort: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('minimal'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('xhigh'),
      ]),
    ),
    extra_body: Type.Optional(Type.Any()),
  },
  { ref: 'PromptOpenAIInvocationParametersContent', additionalProperties: false },
)

export type PromptOpenAIInvocationParametersContent = Static<
  typeof PromptOpenAIInvocationParametersContentSchema
>

export const PromptOpenAIInvocationParametersSchema = Type.Object(
  { type: Type.Literal('openai'), openai: PromptOpenAIInvocationParametersContentSchema },
  { ref: 'PromptOpenAIInvocationParameters', additionalProperties: false },
)

export type PromptOpenAIInvocationParameters = Static<typeof PromptOpenAIInvocationParametersSchema>

export const PromptAzureOpenAIInvocationParametersContentSchema = Type.Object(
  {
    temperature: Type.Optional(Type.Number()),
    max_tokens: Type.Optional(Type.Integer()),
    max_completion_tokens: Type.Optional(Type.Integer()),
    frequency_penalty: Type.Optional(Type.Number()),
    presence_penalty: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Array(Type.String())),
    reasoning_effort: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('minimal'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('xhigh'),
      ]),
    ),
    extra_body: Type.Optional(Type.Any()),
  },
  { ref: 'PromptAzureOpenAIInvocationParametersContent', additionalProperties: false },
)

export type PromptAzureOpenAIInvocationParametersContent = Static<
  typeof PromptAzureOpenAIInvocationParametersContentSchema
>

export const PromptAzureOpenAIInvocationParametersSchema = Type.Object(
  {
    type: Type.Literal('azure_openai'),
    azure_openai: PromptAzureOpenAIInvocationParametersContentSchema,
  },
  { ref: 'PromptAzureOpenAIInvocationParameters', additionalProperties: false },
)

export type PromptAzureOpenAIInvocationParameters = Static<
  typeof PromptAzureOpenAIInvocationParametersSchema
>

export const PromptAnthropicOutputConfigSchema = Type.Object(
  {
    effort: Type.Optional(
      Type.Union([
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('xhigh'),
        Type.Literal('max'),
      ]),
    ),
  },
  { ref: 'PromptAnthropicOutputConfig', additionalProperties: false },
)

export type PromptAnthropicOutputConfig = Static<typeof PromptAnthropicOutputConfigSchema>

export const PromptAnthropicThinkingConfigDisabledSchema = Type.Object(
  { type: Type.Literal('disabled') },
  { ref: 'PromptAnthropicThinkingConfigDisabled', additionalProperties: false },
)

export type PromptAnthropicThinkingConfigDisabled = Static<
  typeof PromptAnthropicThinkingConfigDisabledSchema
>

export const PromptAnthropicThinkingConfigEnabledSchema = Type.Object(
  {
    type: Type.Literal('enabled'),
    budget_tokens: Type.Integer({ minimum: 1024 }),
    display: Type.Optional(Type.Union([Type.Literal('summarized'), Type.Literal('omitted')])),
  },
  { ref: 'PromptAnthropicThinkingConfigEnabled', additionalProperties: false },
)

export type PromptAnthropicThinkingConfigEnabled = Static<
  typeof PromptAnthropicThinkingConfigEnabledSchema
>

export const PromptAnthropicThinkingConfigAdaptiveSchema = Type.Object(
  {
    type: Type.Literal('adaptive'),
    display: Type.Optional(Type.Union([Type.Literal('summarized'), Type.Literal('omitted')])),
  },
  { ref: 'PromptAnthropicThinkingConfigAdaptive', additionalProperties: false },
)

export type PromptAnthropicThinkingConfigAdaptive = Static<
  typeof PromptAnthropicThinkingConfigAdaptiveSchema
>

export const PromptAnthropicInvocationParametersContentSchema = Type.Object(
  {
    max_tokens: Type.Integer(),
    temperature: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    stop_sequences: Type.Optional(Type.Array(Type.String())),
    output_config: Type.Optional(PromptAnthropicOutputConfigSchema),
    thinking: Type.Optional(
      Type.Union([
        Type.Intersect([
          PromptAnthropicThinkingConfigDisabledSchema,
          Type.Object({ type: Type.Literal('disabled') }),
        ]),
        Type.Intersect([
          PromptAnthropicThinkingConfigEnabledSchema,
          Type.Object({ type: Type.Literal('enabled') }),
        ]),
        Type.Intersect([
          PromptAnthropicThinkingConfigAdaptiveSchema,
          Type.Object({ type: Type.Literal('adaptive') }),
        ]),
      ]),
    ),
    extra_body: Type.Optional(Type.Any()),
  },
  { ref: 'PromptAnthropicInvocationParametersContent', additionalProperties: false },
)

export type PromptAnthropicInvocationParametersContent = Static<
  typeof PromptAnthropicInvocationParametersContentSchema
>

export const PromptAnthropicInvocationParametersSchema = Type.Object(
  { type: Type.Literal('anthropic'), anthropic: PromptAnthropicInvocationParametersContentSchema },
  { ref: 'PromptAnthropicInvocationParameters', additionalProperties: false },
)

export type PromptAnthropicInvocationParameters = Static<
  typeof PromptAnthropicInvocationParametersSchema
>

export const PromptGoogleThinkingConfigSchema = Type.Object(
  {
    thinking_budget: Type.Optional(Type.Integer()),
    thinking_level: Type.Optional(
      Type.Union([
        Type.Literal('minimal'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
      ]),
    ),
    include_thoughts: Type.Optional(Type.Boolean()),
  },
  { ref: 'PromptGoogleThinkingConfig', additionalProperties: false },
)

export type PromptGoogleThinkingConfig = Static<typeof PromptGoogleThinkingConfigSchema>

export const PromptGoogleInvocationParametersContentSchema = Type.Object(
  {
    temperature: Type.Optional(Type.Number()),
    max_output_tokens: Type.Optional(Type.Integer()),
    stop_sequences: Type.Optional(Type.Array(Type.String())),
    presence_penalty: Type.Optional(Type.Number()),
    frequency_penalty: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    top_k: Type.Optional(Type.Integer()),
    thinking_config: Type.Optional(PromptGoogleThinkingConfigSchema),
  },
  { ref: 'PromptGoogleInvocationParametersContent', additionalProperties: false },
)

export type PromptGoogleInvocationParametersContent = Static<
  typeof PromptGoogleInvocationParametersContentSchema
>

export const PromptGoogleInvocationParametersSchema = Type.Object(
  { type: Type.Literal('google'), google: PromptGoogleInvocationParametersContentSchema },
  { ref: 'PromptGoogleInvocationParameters', additionalProperties: false },
)

export type PromptGoogleInvocationParameters = Static<typeof PromptGoogleInvocationParametersSchema>

export const PromptDeepSeekInvocationParametersContentSchema = Type.Object(
  {
    temperature: Type.Optional(Type.Number()),
    max_tokens: Type.Optional(Type.Integer()),
    max_completion_tokens: Type.Optional(Type.Integer()),
    frequency_penalty: Type.Optional(Type.Number()),
    presence_penalty: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Array(Type.String())),
    reasoning_effort: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('minimal'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('xhigh'),
      ]),
    ),
    extra_body: Type.Optional(Type.Any()),
  },
  { ref: 'PromptDeepSeekInvocationParametersContent', additionalProperties: false },
)

export type PromptDeepSeekInvocationParametersContent = Static<
  typeof PromptDeepSeekInvocationParametersContentSchema
>

export const PromptDeepSeekInvocationParametersSchema = Type.Object(
  { type: Type.Literal('deepseek'), deepseek: PromptDeepSeekInvocationParametersContentSchema },
  { ref: 'PromptDeepSeekInvocationParameters', additionalProperties: false },
)

export type PromptDeepSeekInvocationParameters = Static<
  typeof PromptDeepSeekInvocationParametersSchema
>

export const PromptXAIInvocationParametersContentSchema = Type.Object(
  {
    temperature: Type.Optional(Type.Number()),
    max_tokens: Type.Optional(Type.Integer()),
    max_completion_tokens: Type.Optional(Type.Integer()),
    frequency_penalty: Type.Optional(Type.Number()),
    presence_penalty: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Array(Type.String())),
    reasoning_effort: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('minimal'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('xhigh'),
      ]),
    ),
    extra_body: Type.Optional(Type.Any()),
  },
  { ref: 'PromptXAIInvocationParametersContent', additionalProperties: false },
)

export type PromptXAIInvocationParametersContent = Static<
  typeof PromptXAIInvocationParametersContentSchema
>

export const PromptXAIInvocationParametersSchema = Type.Object(
  { type: Type.Literal('xai'), xai: PromptXAIInvocationParametersContentSchema },
  { ref: 'PromptXAIInvocationParameters', additionalProperties: false },
)

export type PromptXAIInvocationParameters = Static<typeof PromptXAIInvocationParametersSchema>

export const PromptOllamaInvocationParametersContentSchema = Type.Object(
  {
    temperature: Type.Optional(Type.Number()),
    max_tokens: Type.Optional(Type.Integer()),
    max_completion_tokens: Type.Optional(Type.Integer()),
    frequency_penalty: Type.Optional(Type.Number()),
    presence_penalty: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Array(Type.String())),
    reasoning_effort: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('minimal'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('xhigh'),
      ]),
    ),
    extra_body: Type.Optional(Type.Any()),
  },
  { ref: 'PromptOllamaInvocationParametersContent', additionalProperties: false },
)

export type PromptOllamaInvocationParametersContent = Static<
  typeof PromptOllamaInvocationParametersContentSchema
>

export const PromptOllamaInvocationParametersSchema = Type.Object(
  { type: Type.Literal('ollama'), ollama: PromptOllamaInvocationParametersContentSchema },
  { ref: 'PromptOllamaInvocationParameters', additionalProperties: false },
)

export type PromptOllamaInvocationParameters = Static<typeof PromptOllamaInvocationParametersSchema>

export const PromptAwsInvocationParametersContentSchema = Type.Object(
  {
    max_tokens: Type.Optional(Type.Integer()),
    temperature: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    stop_sequences: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'PromptAwsInvocationParametersContent', additionalProperties: false },
)

export type PromptAwsInvocationParametersContent = Static<
  typeof PromptAwsInvocationParametersContentSchema
>

export const PromptAwsInvocationParametersSchema = Type.Object(
  { type: Type.Literal('aws'), aws: PromptAwsInvocationParametersContentSchema },
  { ref: 'PromptAwsInvocationParameters', additionalProperties: false },
)

export type PromptAwsInvocationParameters = Static<typeof PromptAwsInvocationParametersSchema>

export const PromptCerebrasInvocationParametersContentSchema = Type.Object(
  {
    temperature: Type.Optional(Type.Number()),
    max_tokens: Type.Optional(Type.Integer()),
    max_completion_tokens: Type.Optional(Type.Integer()),
    frequency_penalty: Type.Optional(Type.Number()),
    presence_penalty: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Array(Type.String())),
    reasoning_effort: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('minimal'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('xhigh'),
      ]),
    ),
    extra_body: Type.Optional(Type.Any()),
  },
  { ref: 'PromptCerebrasInvocationParametersContent', additionalProperties: false },
)

export type PromptCerebrasInvocationParametersContent = Static<
  typeof PromptCerebrasInvocationParametersContentSchema
>

export const PromptCerebrasInvocationParametersSchema = Type.Object(
  { type: Type.Literal('cerebras'), cerebras: PromptCerebrasInvocationParametersContentSchema },
  { ref: 'PromptCerebrasInvocationParameters', additionalProperties: false },
)

export type PromptCerebrasInvocationParameters = Static<
  typeof PromptCerebrasInvocationParametersSchema
>

export const PromptFireworksInvocationParametersContentSchema = Type.Object(
  {
    temperature: Type.Optional(Type.Number()),
    max_tokens: Type.Optional(Type.Integer()),
    max_completion_tokens: Type.Optional(Type.Integer()),
    frequency_penalty: Type.Optional(Type.Number()),
    presence_penalty: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Array(Type.String())),
    reasoning_effort: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('minimal'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('xhigh'),
      ]),
    ),
    extra_body: Type.Optional(Type.Any()),
  },
  { ref: 'PromptFireworksInvocationParametersContent', additionalProperties: false },
)

export type PromptFireworksInvocationParametersContent = Static<
  typeof PromptFireworksInvocationParametersContentSchema
>

export const PromptFireworksInvocationParametersSchema = Type.Object(
  { type: Type.Literal('fireworks'), fireworks: PromptFireworksInvocationParametersContentSchema },
  { ref: 'PromptFireworksInvocationParameters', additionalProperties: false },
)

export type PromptFireworksInvocationParameters = Static<
  typeof PromptFireworksInvocationParametersSchema
>

export const PromptGroqInvocationParametersContentSchema = Type.Object(
  {
    temperature: Type.Optional(Type.Number()),
    max_tokens: Type.Optional(Type.Integer()),
    max_completion_tokens: Type.Optional(Type.Integer()),
    frequency_penalty: Type.Optional(Type.Number()),
    presence_penalty: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Array(Type.String())),
    reasoning_effort: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('minimal'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('xhigh'),
      ]),
    ),
    extra_body: Type.Optional(Type.Any()),
  },
  { ref: 'PromptGroqInvocationParametersContent', additionalProperties: false },
)

export type PromptGroqInvocationParametersContent = Static<
  typeof PromptGroqInvocationParametersContentSchema
>

export const PromptGroqInvocationParametersSchema = Type.Object(
  { type: Type.Literal('groq'), groq: PromptGroqInvocationParametersContentSchema },
  { ref: 'PromptGroqInvocationParameters', additionalProperties: false },
)

export type PromptGroqInvocationParameters = Static<typeof PromptGroqInvocationParametersSchema>

export const PromptMoonshotInvocationParametersContentSchema = Type.Object(
  {
    temperature: Type.Optional(Type.Number()),
    max_tokens: Type.Optional(Type.Integer()),
    max_completion_tokens: Type.Optional(Type.Integer()),
    frequency_penalty: Type.Optional(Type.Number()),
    presence_penalty: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Array(Type.String())),
    reasoning_effort: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('minimal'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('xhigh'),
      ]),
    ),
    extra_body: Type.Optional(Type.Any()),
  },
  { ref: 'PromptMoonshotInvocationParametersContent', additionalProperties: false },
)

export type PromptMoonshotInvocationParametersContent = Static<
  typeof PromptMoonshotInvocationParametersContentSchema
>

export const PromptMoonshotInvocationParametersSchema = Type.Object(
  { type: Type.Literal('moonshot'), moonshot: PromptMoonshotInvocationParametersContentSchema },
  { ref: 'PromptMoonshotInvocationParameters', additionalProperties: false },
)

export type PromptMoonshotInvocationParameters = Static<
  typeof PromptMoonshotInvocationParametersSchema
>

export const PromptPerplexityInvocationParametersContentSchema = Type.Object(
  {
    temperature: Type.Optional(Type.Number()),
    max_tokens: Type.Optional(Type.Integer()),
    max_completion_tokens: Type.Optional(Type.Integer()),
    frequency_penalty: Type.Optional(Type.Number()),
    presence_penalty: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Array(Type.String())),
    reasoning_effort: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('minimal'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('xhigh'),
      ]),
    ),
    extra_body: Type.Optional(Type.Any()),
  },
  { ref: 'PromptPerplexityInvocationParametersContent', additionalProperties: false },
)

export type PromptPerplexityInvocationParametersContent = Static<
  typeof PromptPerplexityInvocationParametersContentSchema
>

export const PromptPerplexityInvocationParametersSchema = Type.Object(
  {
    type: Type.Literal('perplexity'),
    perplexity: PromptPerplexityInvocationParametersContentSchema,
  },
  { ref: 'PromptPerplexityInvocationParameters', additionalProperties: false },
)

export type PromptPerplexityInvocationParameters = Static<
  typeof PromptPerplexityInvocationParametersSchema
>

export const PromptTogetherInvocationParametersContentSchema = Type.Object(
  {
    temperature: Type.Optional(Type.Number()),
    max_tokens: Type.Optional(Type.Integer()),
    max_completion_tokens: Type.Optional(Type.Integer()),
    frequency_penalty: Type.Optional(Type.Number()),
    presence_penalty: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Array(Type.String())),
    reasoning_effort: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('minimal'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('xhigh'),
      ]),
    ),
    extra_body: Type.Optional(Type.Any()),
  },
  { ref: 'PromptTogetherInvocationParametersContent', additionalProperties: false },
)

export type PromptTogetherInvocationParametersContent = Static<
  typeof PromptTogetherInvocationParametersContentSchema
>

export const PromptTogetherInvocationParametersSchema = Type.Object(
  { type: Type.Literal('together'), together: PromptTogetherInvocationParametersContentSchema },
  { ref: 'PromptTogetherInvocationParameters', additionalProperties: false },
)

export type PromptTogetherInvocationParameters = Static<
  typeof PromptTogetherInvocationParametersSchema
>

export const PromptZAIInvocationParametersContentSchema = Type.Object(
  {
    temperature: Type.Optional(Type.Number()),
    max_tokens: Type.Optional(Type.Integer()),
    max_completion_tokens: Type.Optional(Type.Integer()),
    frequency_penalty: Type.Optional(Type.Number()),
    presence_penalty: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Array(Type.String())),
    reasoning_effort: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('minimal'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('xhigh'),
      ]),
    ),
    extra_body: Type.Optional(Type.Any()),
  },
  { ref: 'PromptZAIInvocationParametersContent', additionalProperties: false },
)

export type PromptZAIInvocationParametersContent = Static<
  typeof PromptZAIInvocationParametersContentSchema
>

export const PromptZAIInvocationParametersSchema = Type.Object(
  { type: Type.Literal('zai'), zai: PromptZAIInvocationParametersContentSchema },
  { ref: 'PromptZAIInvocationParameters', additionalProperties: false },
)

export type PromptZAIInvocationParameters = Static<typeof PromptZAIInvocationParametersSchema>

export const PromptMetaInvocationParametersContentSchema = Type.Object(
  {
    temperature: Type.Optional(Type.Number()),
    max_tokens: Type.Optional(Type.Integer()),
    max_completion_tokens: Type.Optional(Type.Integer()),
    frequency_penalty: Type.Optional(Type.Number()),
    presence_penalty: Type.Optional(Type.Number()),
    top_p: Type.Optional(Type.Number()),
    seed: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Array(Type.String())),
    reasoning_effort: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('minimal'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('xhigh'),
      ]),
    ),
    extra_body: Type.Optional(Type.Any()),
  },
  { ref: 'PromptMetaInvocationParametersContent', additionalProperties: false },
)

export type PromptMetaInvocationParametersContent = Static<
  typeof PromptMetaInvocationParametersContentSchema
>

export const PromptMetaInvocationParametersSchema = Type.Object(
  { type: Type.Literal('meta'), meta: PromptMetaInvocationParametersContentSchema },
  { ref: 'PromptMetaInvocationParameters', additionalProperties: false },
)

export type PromptMetaInvocationParameters = Static<typeof PromptMetaInvocationParametersSchema>

export const PromptToolFunctionDefinitionSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(Type.String()),
    parameters: Type.Optional(Type.Any()),
    strict: Type.Optional(Type.Boolean()),
  },
  { ref: 'PromptToolFunctionDefinition', additionalProperties: false },
)

export type PromptToolFunctionDefinition = Static<typeof PromptToolFunctionDefinitionSchema>

export const PromptToolFunctionSchema = Type.Object(
  { type: Type.Literal('function'), function: PromptToolFunctionDefinitionSchema },
  { ref: 'PromptToolFunction', additionalProperties: false },
)

export type PromptToolFunction = Static<typeof PromptToolFunctionSchema>

export const PromptToolRawSchema = Type.Object(
  { type: Type.Literal('raw'), raw: Type.Any() },
  { ref: 'PromptToolRaw', additionalProperties: false },
)

export type PromptToolRaw = Static<typeof PromptToolRawSchema>

export const PromptToolChoiceNoneSchema = Type.Object(
  { type: Type.Literal('none') },
  { ref: 'PromptToolChoiceNone', additionalProperties: false },
)

export type PromptToolChoiceNone = Static<typeof PromptToolChoiceNoneSchema>

export const PromptToolChoiceZeroOrMoreSchema = Type.Object(
  { type: Type.Literal('zero_or_more') },
  { ref: 'PromptToolChoiceZeroOrMore', additionalProperties: false },
)

export type PromptToolChoiceZeroOrMore = Static<typeof PromptToolChoiceZeroOrMoreSchema>

export const PromptToolChoiceOneOrMoreSchema = Type.Object(
  { type: Type.Literal('one_or_more') },
  { ref: 'PromptToolChoiceOneOrMore', additionalProperties: false },
)

export type PromptToolChoiceOneOrMore = Static<typeof PromptToolChoiceOneOrMoreSchema>

export const PromptToolChoiceSpecificFunctionToolSchema = Type.Object(
  { type: Type.Literal('specific_function'), function_name: Type.String() },
  { ref: 'PromptToolChoiceSpecificFunctionTool', additionalProperties: false },
)

export type PromptToolChoiceSpecificFunctionTool = Static<
  typeof PromptToolChoiceSpecificFunctionToolSchema
>

export const PromptToolsSchema = Type.Object(
  {
    type: Type.Literal('tools'),
    tools: Type.Array(
      Type.Union([
        Type.Intersect([PromptToolFunctionSchema, Type.Object({ type: Type.Literal('function') })]),
        Type.Intersect([PromptToolRawSchema, Type.Object({ type: Type.Literal('raw') })]),
      ]),
      { minItems: 1 },
    ),
    tool_choice: Type.Optional(
      Type.Union([
        Type.Intersect([PromptToolChoiceNoneSchema, Type.Object({ type: Type.Literal('none') })]),
        Type.Intersect([
          PromptToolChoiceZeroOrMoreSchema,
          Type.Object({ type: Type.Literal('zero_or_more') }),
        ]),
        Type.Intersect([
          PromptToolChoiceOneOrMoreSchema,
          Type.Object({ type: Type.Literal('one_or_more') }),
        ]),
        Type.Intersect([
          PromptToolChoiceSpecificFunctionToolSchema,
          Type.Object({ type: Type.Literal('specific_function') }),
        ]),
      ]),
    ),
    disable_parallel_tool_calls: Type.Optional(Type.Boolean()),
  },
  { ref: 'PromptTools', additionalProperties: false },
)

export type PromptTools = Static<typeof PromptToolsSchema>

export const PromptResponseFormatJSONSchemaDefinitionSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(Type.String()),
    schema: Type.Optional(Type.Any()),
    strict: Type.Optional(Type.Boolean()),
  },
  { ref: 'PromptResponseFormatJSONSchemaDefinition', additionalProperties: false },
)

export type PromptResponseFormatJSONSchemaDefinition = Static<
  typeof PromptResponseFormatJSONSchemaDefinitionSchema
>

export const PromptResponseFormatJSONSchemaSchema = Type.Object(
  {
    type: Type.Literal('json_schema'),
    json_schema: PromptResponseFormatJSONSchemaDefinitionSchema,
  },
  { ref: 'PromptResponseFormatJSONSchema', additionalProperties: false },
)

export type PromptResponseFormatJSONSchema = Static<typeof PromptResponseFormatJSONSchemaSchema>

export const PromptVersionDataSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(
      Type.Any({ description: 'Arbitrary JSON metadata for the prompt version.' }),
    ),
    model_provider: ModelProviderSchema,
    model_name: Type.String(),
    template: Type.Union([
      Type.Intersect([PromptChatTemplateSchema, Type.Object({ type: Type.Literal('chat') })]),
      Type.Intersect([PromptStringTemplateSchema, Type.Object({ type: Type.Literal('string') })]),
    ]),
    template_type: PromptTemplateTypeSchema,
    template_format: PromptTemplateFormatSchema,
    invocation_parameters: Type.Union([
      Type.Intersect([
        PromptOpenAIInvocationParametersSchema,
        Type.Object({ type: Type.Literal('openai') }),
      ]),
      Type.Intersect([
        PromptAzureOpenAIInvocationParametersSchema,
        Type.Object({ type: Type.Literal('azure_openai') }),
      ]),
      Type.Intersect([
        PromptAnthropicInvocationParametersSchema,
        Type.Object({ type: Type.Literal('anthropic') }),
      ]),
      Type.Intersect([
        PromptGoogleInvocationParametersSchema,
        Type.Object({ type: Type.Literal('google') }),
      ]),
      Type.Intersect([
        PromptDeepSeekInvocationParametersSchema,
        Type.Object({ type: Type.Literal('deepseek') }),
      ]),
      Type.Intersect([
        PromptXAIInvocationParametersSchema,
        Type.Object({ type: Type.Literal('xai') }),
      ]),
      Type.Intersect([
        PromptOllamaInvocationParametersSchema,
        Type.Object({ type: Type.Literal('ollama') }),
      ]),
      Type.Intersect([
        PromptAwsInvocationParametersSchema,
        Type.Object({ type: Type.Literal('aws') }),
      ]),
      Type.Intersect([
        PromptCerebrasInvocationParametersSchema,
        Type.Object({ type: Type.Literal('cerebras') }),
      ]),
      Type.Intersect([
        PromptFireworksInvocationParametersSchema,
        Type.Object({ type: Type.Literal('fireworks') }),
      ]),
      Type.Intersect([
        PromptGroqInvocationParametersSchema,
        Type.Object({ type: Type.Literal('groq') }),
      ]),
      Type.Intersect([
        PromptMoonshotInvocationParametersSchema,
        Type.Object({ type: Type.Literal('moonshot') }),
      ]),
      Type.Intersect([
        PromptPerplexityInvocationParametersSchema,
        Type.Object({ type: Type.Literal('perplexity') }),
      ]),
      Type.Intersect([
        PromptTogetherInvocationParametersSchema,
        Type.Object({ type: Type.Literal('together') }),
      ]),
      Type.Intersect([
        PromptZAIInvocationParametersSchema,
        Type.Object({ type: Type.Literal('zai') }),
      ]),
      Type.Intersect([
        PromptMetaInvocationParametersSchema,
        Type.Object({ type: Type.Literal('meta') }),
      ]),
    ]),
    tools: Type.Optional(Type.Union([PromptToolsSchema, Type.Null()])),
    response_format: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([
            PromptResponseFormatJSONSchemaSchema,
            Type.Object({ type: Type.Literal('json_schema') }),
          ]),
        ]),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PromptVersionData' },
)

export type PromptVersionData = Static<typeof PromptVersionDataSchema>

export const CreatePromptRequestBodySchema = Type.Object(
  { prompt: PromptDataSchema, version: PromptVersionDataSchema },
  { ref: 'CreatePromptRequestBody' },
)

export type CreatePromptRequestBody = Static<typeof CreatePromptRequestBodySchema>

export const PromptVersionSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(
      Type.Any({ description: 'Arbitrary JSON metadata for the prompt version.' }),
    ),
    model_provider: ModelProviderSchema,
    model_name: Type.String(),
    template: Type.Union([
      Type.Intersect([PromptChatTemplateSchema, Type.Object({ type: Type.Literal('chat') })]),
      Type.Intersect([PromptStringTemplateSchema, Type.Object({ type: Type.Literal('string') })]),
    ]),
    template_type: PromptTemplateTypeSchema,
    template_format: PromptTemplateFormatSchema,
    invocation_parameters: Type.Union([
      Type.Intersect([
        PromptOpenAIInvocationParametersSchema,
        Type.Object({ type: Type.Literal('openai') }),
      ]),
      Type.Intersect([
        PromptAzureOpenAIInvocationParametersSchema,
        Type.Object({ type: Type.Literal('azure_openai') }),
      ]),
      Type.Intersect([
        PromptAnthropicInvocationParametersSchema,
        Type.Object({ type: Type.Literal('anthropic') }),
      ]),
      Type.Intersect([
        PromptGoogleInvocationParametersSchema,
        Type.Object({ type: Type.Literal('google') }),
      ]),
      Type.Intersect([
        PromptDeepSeekInvocationParametersSchema,
        Type.Object({ type: Type.Literal('deepseek') }),
      ]),
      Type.Intersect([
        PromptXAIInvocationParametersSchema,
        Type.Object({ type: Type.Literal('xai') }),
      ]),
      Type.Intersect([
        PromptOllamaInvocationParametersSchema,
        Type.Object({ type: Type.Literal('ollama') }),
      ]),
      Type.Intersect([
        PromptAwsInvocationParametersSchema,
        Type.Object({ type: Type.Literal('aws') }),
      ]),
      Type.Intersect([
        PromptCerebrasInvocationParametersSchema,
        Type.Object({ type: Type.Literal('cerebras') }),
      ]),
      Type.Intersect([
        PromptFireworksInvocationParametersSchema,
        Type.Object({ type: Type.Literal('fireworks') }),
      ]),
      Type.Intersect([
        PromptGroqInvocationParametersSchema,
        Type.Object({ type: Type.Literal('groq') }),
      ]),
      Type.Intersect([
        PromptMoonshotInvocationParametersSchema,
        Type.Object({ type: Type.Literal('moonshot') }),
      ]),
      Type.Intersect([
        PromptPerplexityInvocationParametersSchema,
        Type.Object({ type: Type.Literal('perplexity') }),
      ]),
      Type.Intersect([
        PromptTogetherInvocationParametersSchema,
        Type.Object({ type: Type.Literal('together') }),
      ]),
      Type.Intersect([
        PromptZAIInvocationParametersSchema,
        Type.Object({ type: Type.Literal('zai') }),
      ]),
      Type.Intersect([
        PromptMetaInvocationParametersSchema,
        Type.Object({ type: Type.Literal('meta') }),
      ]),
    ]),
    tools: Type.Optional(Type.Union([PromptToolsSchema, Type.Null()])),
    response_format: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Intersect([
            PromptResponseFormatJSONSchemaSchema,
            Type.Object({ type: Type.Literal('json_schema') }),
          ]),
        ]),
        Type.Null(),
      ]),
    ),
    id: Type.String(),
    created_at: Type.String({
      format: 'date-time',
      description: 'The creation timestamp of the prompt version.',
    }),
  },
  { ref: 'PromptVersion' },
)

export type PromptVersion = Static<typeof PromptVersionSchema>

export const CreatePromptResponseBodySchema = Type.Object(
  { data: PromptVersionSchema },
  { ref: 'CreatePromptResponseBody' },
)

export type CreatePromptResponseBody = Static<typeof CreatePromptResponseBodySchema>

export const PromptVersionTagDataSchema = Type.Object(
  { name: IdentifierSchema, description: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'PromptVersionTagData' },
)

export type PromptVersionTagData = Static<typeof PromptVersionTagDataSchema>

export const CreatePromptVersionRequestBodySchema = Type.Object(
  {
    version: PromptVersionDataSchema,
    tags: Type.Optional(Type.Union([Type.Array(PromptVersionTagDataSchema), Type.Null()])),
  },
  { ref: 'CreatePromptVersionRequestBody' },
)

export type CreatePromptVersionRequestBody = Static<typeof CreatePromptVersionRequestBodySchema>

export const CreatePromptVersionResponseBodySchema = Type.Object(
  { data: PromptVersionSchema },
  { ref: 'CreatePromptVersionResponseBody' },
)

export type CreatePromptVersionResponseBody = Static<typeof CreatePromptVersionResponseBodySchema>

export const SessionNoteDataSchema = Type.Object(
  {
    session_id: Type.String({ minLength: 1, description: 'Session ID' }),
    note: Type.String({ minLength: 1, description: 'The note text to add to the session' }),
    identifier: Type.Optional(
      Type.String({
        description:
          "Optional caller-supplied identifier. When non-empty, the note is upserted on (session_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-session-note:<uuid>' identifier so each call appends a new note.",
        default: '',
      }),
    ),
  },
  { ref: 'SessionNoteData' },
)

export type SessionNoteData = Static<typeof SessionNoteDataSchema>

export const CreateSessionNoteRequestBodySchema = Type.Object(
  { data: SessionNoteDataSchema },
  { ref: 'CreateSessionNoteRequestBody' },
)

export type CreateSessionNoteRequestBody = Static<typeof CreateSessionNoteRequestBodySchema>

export const CreateSessionNoteResponseBodySchema = Type.Object(
  { data: InsertedSessionAnnotationSchema },
  { ref: 'CreateSessionNoteResponseBody' },
)

export type CreateSessionNoteResponseBody = Static<typeof CreateSessionNoteResponseBodySchema>

export const SpanNoteDataSchema = Type.Object(
  {
    span_id: Type.String({
      minLength: 1,
      description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)',
    }),
    note: Type.String({ minLength: 1, description: 'The note text to add to the span' }),
    identifier: Type.Optional(
      Type.String({
        description:
          "Optional caller-supplied identifier. When non-empty, the note is upserted on (span_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-span-note:<uuid>' identifier so each call appends a new note.",
        default: '',
      }),
    ),
  },
  { ref: 'SpanNoteData' },
)

export type SpanNoteData = Static<typeof SpanNoteDataSchema>

export const CreateSpanNoteRequestBodySchema = Type.Object(
  { data: SpanNoteDataSchema },
  { ref: 'CreateSpanNoteRequestBody' },
)

export type CreateSpanNoteRequestBody = Static<typeof CreateSpanNoteRequestBodySchema>

export const CreateSpanNoteResponseBodySchema = Type.Object(
  { data: InsertedSpanAnnotationSchema },
  { ref: 'CreateSpanNoteResponseBody' },
)

export type CreateSpanNoteResponseBody = Static<typeof CreateSpanNoteResponseBodySchema>

export const SpanContextSchema = Type.Object(
  {
    trace_id: Type.String({ description: 'OpenTelemetry trace ID' }),
    span_id: Type.String({ description: 'OpenTelemetry span ID' }),
  },
  {
    ref: 'SpanContext',
    examples: [{ span_id: '1a2b3c4d5e6f7a8b', trace_id: 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4' }],
  },
)

export type SpanContext = Static<typeof SpanContextSchema>

export const SpanEventSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the event' }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'When the event occurred (must be timezone-aware)',
    }),
    attributes: Type.Optional(Type.Any({ description: 'Event attributes' })),
  },
  {
    ref: 'SpanEvent',
    examples: [
      {
        attributes: { 'exception.message': 'Connection refused' },
        name: 'exception',
        timestamp: '2024-01-01T12:00:00Z',
      },
    ],
  },
)

export type SpanEvent = Static<typeof SpanEventSchema>

export const SpanSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Span Global ID, distinct from the OpenTelemetry span ID',
        default: '',
      }),
    ),
    name: Type.String({ description: 'Name of the span operation' }),
    context: SpanContextSchema,
    span_kind: Type.String({ description: 'Type of work that the span encapsulates' }),
    parent_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'OpenTelemetry span ID of the parent span',
      }),
    ),
    start_time: Type.String({
      format: 'date-time',
      description: 'Start time of the span (must be timezone-aware)',
    }),
    end_time: Type.String({
      format: 'date-time',
      description: 'End time of the span (must be timezone-aware)',
    }),
    status_code: Type.String({ description: 'Status code of the span' }),
    status_message: Type.Optional(Type.String({ description: 'Status message', default: '' })),
    attributes: Type.Optional(Type.Any({ description: 'Span attributes' })),
    events: Type.Optional(Type.Array(SpanEventSchema, { description: 'Span events' })),
  },
  {
    ref: 'Span',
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
  },
)

export type Span = Static<typeof SpanSchema>

export const CreateSpansRequestBodySchema = Type.Object(
  { data: Type.Array(SpanSchema) },
  { ref: 'CreateSpansRequestBody' },
)

export type CreateSpansRequestBody = Static<typeof CreateSpansRequestBodySchema>

export const CreateSpansResponseBodySchema = Type.Object(
  {
    total_received: Type.Integer({ description: 'Total number of spans received' }),
    total_queued: Type.Integer({
      description: 'Number of spans successfully queued for insertion',
    }),
  },
  { ref: 'CreateSpansResponseBody' },
)

export type CreateSpansResponseBody = Static<typeof CreateSpansResponseBodySchema>

export const TraceNoteDataSchema = Type.Object(
  {
    trace_id: Type.String({
      minLength: 1,
      description: 'OpenTelemetry Trace ID (hex format w/o 0x prefix)',
    }),
    note: Type.String({ minLength: 1, description: 'The note text to add to the trace' }),
    identifier: Type.Optional(
      Type.String({
        description:
          "Optional caller-supplied identifier. When non-empty, the note is upserted on (trace_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-trace-note:<uuid>' identifier so each call appends a new note.",
        default: '',
      }),
    ),
  },
  { ref: 'TraceNoteData' },
)

export type TraceNoteData = Static<typeof TraceNoteDataSchema>

export const CreateTraceNoteRequestBodySchema = Type.Object(
  { data: TraceNoteDataSchema },
  { ref: 'CreateTraceNoteRequestBody' },
)

export type CreateTraceNoteRequestBody = Static<typeof CreateTraceNoteRequestBodySchema>

export const CreateTraceNoteResponseBodySchema = Type.Object(
  { data: InsertedTraceAnnotationSchema },
  { ref: 'CreateTraceNoteResponseBody' },
)

export type CreateTraceNoteResponseBody = Static<typeof CreateTraceNoteResponseBodySchema>

export const LocalUserDataSchema = Type.Object(
  {
    email: Type.String(),
    username: Type.String(),
    role: Type.Union([
      Type.Literal('SYSTEM'),
      Type.Literal('ADMIN'),
      Type.Literal('MEMBER'),
      Type.Literal('VIEWER'),
    ]),
    auth_method: Type.Literal('LOCAL'),
    password: Type.Optional(Type.String()),
  },
  { ref: 'LocalUserData' },
)

export type LocalUserData = Static<typeof LocalUserDataSchema>

export const OAuth2UserDataSchema = Type.Object(
  {
    email: Type.String(),
    username: Type.String(),
    role: Type.Union([
      Type.Literal('SYSTEM'),
      Type.Literal('ADMIN'),
      Type.Literal('MEMBER'),
      Type.Literal('VIEWER'),
    ]),
    auth_method: Type.Literal('OAUTH2'),
    oauth2_client_id: Type.Optional(Type.String()),
    oauth2_user_id: Type.Optional(Type.String()),
  },
  { ref: 'OAuth2UserData' },
)

export type OAuth2UserData = Static<typeof OAuth2UserDataSchema>

export const LDAPUserDataSchema = Type.Object(
  {
    email: Type.String(),
    username: Type.String(),
    role: Type.Union([
      Type.Literal('SYSTEM'),
      Type.Literal('ADMIN'),
      Type.Literal('MEMBER'),
      Type.Literal('VIEWER'),
    ]),
    auth_method: Type.Literal('LDAP'),
  },
  { ref: 'LDAPUserData' },
)

export type LDAPUserData = Static<typeof LDAPUserDataSchema>

export const CreateUserRequestBodySchema = Type.Object(
  {
    user: Type.Union([
      Type.Intersect([LocalUserDataSchema, Type.Object({ auth_method: Type.Literal('LOCAL') })]),
      Type.Intersect([OAuth2UserDataSchema, Type.Object({ auth_method: Type.Literal('OAUTH2') })]),
      Type.Intersect([LDAPUserDataSchema, Type.Object({ auth_method: Type.Literal('LDAP') })]),
    ]),
    send_welcome_email: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'CreateUserRequestBody' },
)

export type CreateUserRequestBody = Static<typeof CreateUserRequestBodySchema>

export const LocalUserSchema = Type.Object(
  {
    id: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    email: Type.String(),
    username: Type.String(),
    role: Type.Union([
      Type.Literal('SYSTEM'),
      Type.Literal('ADMIN'),
      Type.Literal('MEMBER'),
      Type.Literal('VIEWER'),
    ]),
    auth_method: Type.Literal('LOCAL'),
    password: Type.Optional(Type.String()),
    password_needs_reset: Type.Boolean(),
  },
  { ref: 'LocalUser' },
)

export type LocalUser = Static<typeof LocalUserSchema>

export const OAuth2UserSchema = Type.Object(
  {
    id: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    email: Type.String(),
    username: Type.String(),
    role: Type.Union([
      Type.Literal('SYSTEM'),
      Type.Literal('ADMIN'),
      Type.Literal('MEMBER'),
      Type.Literal('VIEWER'),
    ]),
    auth_method: Type.Literal('OAUTH2'),
    oauth2_client_id: Type.Optional(Type.String()),
    oauth2_user_id: Type.Optional(Type.String()),
    profile_picture_url: Type.Optional(Type.String()),
  },
  { ref: 'OAuth2User' },
)

export type OAuth2User = Static<typeof OAuth2UserSchema>

export const LDAPUserSchema = Type.Object(
  {
    id: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    email: Type.String(),
    username: Type.String(),
    role: Type.Union([
      Type.Literal('SYSTEM'),
      Type.Literal('ADMIN'),
      Type.Literal('MEMBER'),
      Type.Literal('VIEWER'),
    ]),
    auth_method: Type.Literal('LDAP'),
  },
  { ref: 'LDAPUser' },
)

export type LDAPUser = Static<typeof LDAPUserSchema>

export const CreateUserResponseBodySchema = Type.Object(
  {
    data: Type.Union([
      Type.Intersect([LocalUserSchema, Type.Object({ auth_method: Type.Literal('LOCAL') })]),
      Type.Intersect([OAuth2UserSchema, Type.Object({ auth_method: Type.Literal('OAUTH2') })]),
      Type.Intersect([LDAPUserSchema, Type.Object({ auth_method: Type.Literal('LDAP') })]),
    ]),
  },
  { ref: 'CreateUserResponseBody' },
)

export type CreateUserResponseBody = Static<typeof CreateUserResponseBodySchema>

export const CustomModelProviderSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the custom provider.' }),
    name: Type.String({ description: 'The unique name of the custom provider.' }),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'An optional description of the custom provider.',
      }),
    ),
    provider: Type.String({
      description:
        'The free-form provider label recorded on the custom provider. Unlike the `provider` of a built-in family, this is not drawn from a fixed set.',
    }),
    sdk: Type.Union(
      [
        Type.Literal('openai'),
        Type.Literal('azure_openai'),
        Type.Literal('anthropic'),
        Type.Literal('google_genai'),
        Type.Literal('aws_bedrock'),
      ],
      { description: 'The SDK used to communicate with the custom provider.' },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The time the custom provider was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The time the custom provider was last updated.',
    }),
  },
  { ref: 'CustomModelProvider' },
)

export type CustomModelProvider = Static<typeof CustomModelProviderSchema>

export const DatasetSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    metadata: Type.Any(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    example_count: Type.Integer(),
  },
  { ref: 'Dataset' },
)

export type Dataset = Static<typeof DatasetSchema>

export const DatasetExampleSourceSchema = Type.Object(
  { span_id: Type.String(), span_node_id: Type.String() },
  { ref: 'DatasetExampleSource' },
)

export type DatasetExampleSource = Static<typeof DatasetExampleSourceSchema>

export const DatasetExampleSchema = Type.Object(
  {
    id: Type.String(),
    node_id: Type.String(),
    input: Type.Any(),
    output: Type.Any(),
    metadata: Type.Any(),
    updated_at: Type.String({ format: 'date-time' }),
    source: Type.Optional(Type.Union([DatasetExampleSourceSchema, Type.Null()])),
  },
  { ref: 'DatasetExample' },
)

export type DatasetExample = Static<typeof DatasetExampleSchema>

export const DatasetVersionSchema = Type.Object(
  {
    version_id: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    metadata: Type.Any(),
    created_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'DatasetVersion' },
)

export type DatasetVersion = Static<typeof DatasetVersionSchema>

export const DatasetWithExampleCountSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    metadata: Type.Any(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    example_count: Type.Integer(),
  },
  { ref: 'DatasetWithExampleCount' },
)

export type DatasetWithExampleCount = Static<typeof DatasetWithExampleCountSchema>

export const DeleteAnnotationConfigResponseBodySchema = Type.Object(
  {
    data: Type.Union([
      Type.Intersect([
        CategoricalAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('CATEGORICAL') }),
      ]),
      Type.Intersect([
        ContinuousAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('CONTINUOUS') }),
      ]),
      Type.Intersect([
        FreeformAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('FREEFORM') }),
      ]),
    ]),
  },
  { ref: 'DeleteAnnotationConfigResponseBody' },
)

export type DeleteAnnotationConfigResponseBody = Static<
  typeof DeleteAnnotationConfigResponseBodySchema
>

export const DeleteSessionsRequestBodySchema = Type.Object(
  {
    session_identifiers: Type.Array(Type.String(), {
      description:
        'List of session identifiers to delete. All identifiers must be the same type: either all GlobalIDs or all user-provided session_id strings.',
    }),
  },
  { ref: 'DeleteSessionsRequestBody' },
)

export type DeleteSessionsRequestBody = Static<typeof DeleteSessionsRequestBodySchema>

export const ExperimentEvaluationResultSchema = Type.Object(
  {
    label: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The label assigned by the evaluation',
      }),
    ),
    score: Type.Optional(
      Type.Union([Type.Number(), Type.Null()], {
        description: 'The score assigned by the evaluation',
      }),
    ),
    explanation: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Explanation of the evaluation result',
      }),
    ),
  },
  { ref: 'ExperimentEvaluationResult' },
)

export type ExperimentEvaluationResult = Static<typeof ExperimentEvaluationResultSchema>

export const ExperimentRunSchema = Type.Object(
  {
    dataset_example_id: Type.String({
      description: 'The ID of the dataset example used in the experiment run',
    }),
    output: Type.Any({ description: 'The output of the experiment task' }),
    repetition_number: Type.Integer({
      exclusiveMinimum: 0,
      description: 'The repetition number of the experiment run',
    }),
    start_time: Type.String({
      format: 'date-time',
      description: 'The start time of the experiment run',
    }),
    end_time: Type.String({
      format: 'date-time',
      description: 'The end time of the experiment run',
    }),
    trace_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The ID of the corresponding trace (if one exists)',
      }),
    ),
    error: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Optional error message if the experiment run encountered an error',
      }),
    ),
    id: Type.String({ description: 'The ID of the experiment run' }),
    experiment_id: Type.String({ description: 'The ID of the experiment' }),
  },
  { ref: 'ExperimentRun' },
)

export type ExperimentRun = Static<typeof ExperimentRunSchema>

export const ExperimentTagSchema = Type.Object(
  {
    id: Type.String({ description: 'The node ID of the tag' }),
    name: Type.String({ description: 'The name of the tag' }),
    description: Type.Union([Type.String(), Type.Null()], {
      description: 'The description of the tag',
    }),
  },
  { ref: 'ExperimentTag' },
)

export type ExperimentTag = Static<typeof ExperimentTagSchema>

export const GetAgentSessionResponseBodySchema = Type.Object(
  { data: AgentSessionDataSchema },
  { ref: 'GetAgentSessionResponseBody' },
)

export type GetAgentSessionResponseBody = Static<typeof GetAgentSessionResponseBodySchema>

export const UserApiKeySchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created_at: Type.String({ format: 'date-time' }),
    expires_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    user: ApiKeyUserSchema,
  },
  { ref: 'UserApiKey' },
)

export type UserApiKey = Static<typeof UserApiKeySchema>

export const GetAllUserApiKeysResponseBodySchema = Type.Object(
  { data: Type.Array(UserApiKeySchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'GetAllUserApiKeysResponseBody' },
)

export type GetAllUserApiKeysResponseBody = Static<typeof GetAllUserApiKeysResponseBodySchema>

export const GetAnnotationConfigResponseBodySchema = Type.Object(
  {
    data: Type.Union([
      Type.Intersect([
        CategoricalAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('CATEGORICAL') }),
      ]),
      Type.Intersect([
        ContinuousAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('CONTINUOUS') }),
      ]),
      Type.Intersect([
        FreeformAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('FREEFORM') }),
      ]),
    ]),
  },
  { ref: 'GetAnnotationConfigResponseBody' },
)

export type GetAnnotationConfigResponseBody = Static<typeof GetAnnotationConfigResponseBodySchema>

export const GetAnnotationConfigsResponseBodySchema = Type.Object(
  {
    data: Type.Array(
      Type.Union([
        Type.Intersect([
          CategoricalAnnotationConfigSchema,
          Type.Object({ type: Type.Literal('CATEGORICAL') }),
        ]),
        Type.Intersect([
          ContinuousAnnotationConfigSchema,
          Type.Object({ type: Type.Literal('CONTINUOUS') }),
        ]),
        Type.Intersect([
          FreeformAnnotationConfigSchema,
          Type.Object({ type: Type.Literal('FREEFORM') }),
        ]),
      ]),
    ),
    next_cursor: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'GetAnnotationConfigsResponseBody' },
)

export type GetAnnotationConfigsResponseBody = Static<typeof GetAnnotationConfigsResponseBodySchema>

export const GetApiKeysResponseBodySchema = Type.Object(
  { data: Type.Array(ApiKeySchema) },
  { ref: 'GetApiKeysResponseBody' },
)

export type GetApiKeysResponseBody = Static<typeof GetApiKeysResponseBodySchema>

export const GetCustomModelProvidersResponseBodySchema = Type.Object(
  {
    data: Type.Array(CustomModelProviderSchema),
    next_cursor: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'GetCustomModelProvidersResponseBody' },
)

export type GetCustomModelProvidersResponseBody = Static<
  typeof GetCustomModelProvidersResponseBodySchema
>

export const GetDatasetLabelResponseBodySchema = Type.Object(
  { data: DatasetLabelSchema },
  { ref: 'GetDatasetLabelResponseBody' },
)

export type GetDatasetLabelResponseBody = Static<typeof GetDatasetLabelResponseBodySchema>

export const GetDatasetLabelsResponseBodySchema = Type.Object(
  { data: Type.Array(DatasetLabelSchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'GetDatasetLabelsResponseBody' },
)

export type GetDatasetLabelsResponseBody = Static<typeof GetDatasetLabelsResponseBodySchema>

export const GetDatasetResponseBodySchema = Type.Object(
  { data: DatasetWithExampleCountSchema },
  { ref: 'GetDatasetResponseBody' },
)

export type GetDatasetResponseBody = Static<typeof GetDatasetResponseBodySchema>

export const GetExperimentResponseBodySchema = Type.Object(
  { data: ExperimentSchema },
  { ref: 'GetExperimentResponseBody' },
)

export type GetExperimentResponseBody = Static<typeof GetExperimentResponseBodySchema>

export const IncompleteExperimentEvaluationSchema = Type.Object(
  {
    experiment_run: ExperimentRunSchema,
    dataset_example: DatasetExampleSchema,
    evaluation_names: Type.Array(Type.String(), {
      description: 'List of evaluation names that are incomplete (either missing or failed)',
    }),
  },
  {
    ref: 'IncompleteExperimentEvaluation',
    description: 'Information about an experiment run with incomplete evaluations',
  },
)

export type IncompleteExperimentEvaluation = Static<typeof IncompleteExperimentEvaluationSchema>

export const GetIncompleteEvaluationsResponseBodySchema = Type.Object(
  {
    data: Type.Array(IncompleteExperimentEvaluationSchema),
    next_cursor: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'GetIncompleteEvaluationsResponseBody' },
)

export type GetIncompleteEvaluationsResponseBody = Static<
  typeof GetIncompleteEvaluationsResponseBodySchema
>

export const IncompleteExperimentRunSchema = Type.Object(
  {
    dataset_example: DatasetExampleSchema,
    repetition_numbers: Type.Array(Type.Integer(), {
      description: 'List of repetition numbers that need to be run',
    }),
  },
  {
    ref: 'IncompleteExperimentRun',
    description: 'Information about incomplete runs for a dataset example',
  },
)

export type IncompleteExperimentRun = Static<typeof IncompleteExperimentRunSchema>

export const GetIncompleteExperimentRunsResponseBodySchema = Type.Object(
  {
    data: Type.Array(IncompleteExperimentRunSchema),
    next_cursor: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'GetIncompleteExperimentRunsResponseBody' },
)

export type GetIncompleteExperimentRunsResponseBody = Static<
  typeof GetIncompleteExperimentRunsResponseBodySchema
>

export const GetModelProvidersResponseBodySchema = Type.Object(
  { data: Type.Array(BuiltInModelProviderSchema) },
  { ref: 'GetModelProvidersResponseBody' },
)

export type GetModelProvidersResponseBody = Static<typeof GetModelProvidersResponseBodySchema>

export const GetProjectAnnotationConfigsResponseBodySchema = Type.Object(
  {
    data: Type.Array(
      Type.Union([
        Type.Intersect([
          CategoricalAnnotationConfigSchema,
          Type.Object({ type: Type.Literal('CATEGORICAL') }),
        ]),
        Type.Intersect([
          ContinuousAnnotationConfigSchema,
          Type.Object({ type: Type.Literal('CONTINUOUS') }),
        ]),
        Type.Intersect([
          FreeformAnnotationConfigSchema,
          Type.Object({ type: Type.Literal('FREEFORM') }),
        ]),
      ]),
    ),
    next_cursor: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'GetProjectAnnotationConfigsResponseBody' },
)

export type GetProjectAnnotationConfigsResponseBody = Static<
  typeof GetProjectAnnotationConfigsResponseBodySchema
>

export const GetProjectResponseBodySchema = Type.Object(
  { data: ProjectSchema },
  { ref: 'GetProjectResponseBody' },
)

export type GetProjectResponseBody = Static<typeof GetProjectResponseBodySchema>

export const GetProjectsResponseBodySchema = Type.Object(
  { data: Type.Array(ProjectSchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'GetProjectsResponseBody' },
)

export type GetProjectsResponseBody = Static<typeof GetProjectsResponseBodySchema>

export const GetPromptResponseBodySchema = Type.Object(
  { data: PromptVersionSchema },
  { ref: 'GetPromptResponseBody' },
)

export type GetPromptResponseBody = Static<typeof GetPromptResponseBodySchema>

export const PromptVersionTagSchema = Type.Object(
  {
    name: IdentifierSchema,
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.String(),
  },
  { ref: 'PromptVersionTag' },
)

export type PromptVersionTag = Static<typeof PromptVersionTagSchema>

export const GetPromptVersionTagsResponseBodySchema = Type.Object(
  {
    data: Type.Array(PromptVersionTagSchema),
    next_cursor: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'GetPromptVersionTagsResponseBody' },
)

export type GetPromptVersionTagsResponseBody = Static<typeof GetPromptVersionTagsResponseBodySchema>

export const GetPromptVersionsResponseBodySchema = Type.Object(
  { data: Type.Array(PromptVersionSchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'GetPromptVersionsResponseBody' },
)

export type GetPromptVersionsResponseBody = Static<typeof GetPromptVersionsResponseBodySchema>

export const PromptSchema = Type.Object(
  {
    name: IdentifierSchema,
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source_prompt_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    id: Type.String(),
  },
  { ref: 'Prompt' },
)

export type Prompt = Static<typeof PromptSchema>

export const GetPromptsResponseBodySchema = Type.Object(
  { data: Type.Array(PromptSchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'GetPromptsResponseBody' },
)

export type GetPromptsResponseBody = Static<typeof GetPromptsResponseBodySchema>

export const SessionTraceDataSchema = Type.Object(
  {
    id: Type.String(),
    trace_id: Type.String(),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.String({ format: 'date-time' }),
  },
  { ref: 'SessionTraceData' },
)

export type SessionTraceData = Static<typeof SessionTraceDataSchema>

export const SessionDataSchema = Type.Object(
  {
    id: Type.String(),
    session_id: Type.String(),
    project_id: Type.String(),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.String({ format: 'date-time' }),
    traces: Type.Array(SessionTraceDataSchema),
    token_count_prompt: Type.Optional(
      Type.Integer({
        description: 'Cumulative prompt token count across all spans in the session.',
        default: 0,
      }),
    ),
    token_count_completion: Type.Optional(
      Type.Integer({
        description: 'Cumulative completion token count across all spans in the session.',
        default: 0,
      }),
    ),
    token_count_total: Type.Optional(
      Type.Integer({
        description:
          'Cumulative total token count across all spans in the session (prompt + completion).',
        default: 0,
      }),
    ),
  },
  { ref: 'SessionData' },
)

export type SessionData = Static<typeof SessionDataSchema>

export const GetSessionResponseBodySchema = Type.Object(
  { data: SessionDataSchema },
  { ref: 'GetSessionResponseBody' },
)

export type GetSessionResponseBody = Static<typeof GetSessionResponseBodySchema>

export const GetSessionsResponseBodySchema = Type.Object(
  { data: Type.Array(SessionDataSchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'GetSessionsResponseBody' },
)

export type GetSessionsResponseBody = Static<typeof GetSessionsResponseBodySchema>

export const GetSpanResponseBodySchema = Type.Object(
  { data: SpanSchema },
  { ref: 'GetSpanResponseBody' },
)

export type GetSpanResponseBody = Static<typeof GetSpanResponseBodySchema>

export const TraceSpanDataSchema = Type.Object(
  {
    id: Type.String(),
    span_id: Type.String(),
    parent_id: Type.Union([Type.String(), Type.Null()]),
    name: Type.String(),
    span_kind: Type.String(),
    status_code: Type.String(),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.String({ format: 'date-time' }),
  },
  { ref: 'TraceSpanData' },
)

export type TraceSpanData = Static<typeof TraceSpanDataSchema>

export const TraceDataSchema = Type.Object(
  {
    id: Type.String(),
    trace_id: Type.String(),
    project_id: Type.String(),
    start_time: Type.String({ format: 'date-time' }),
    end_time: Type.String({ format: 'date-time' }),
    token_count_prompt: Type.Optional(
      Type.Integer({
        description: 'Cumulative prompt token count across all spans in the trace.',
        default: 0,
      }),
    ),
    token_count_completion: Type.Optional(
      Type.Integer({
        description: 'Cumulative completion token count across all spans in the trace.',
        default: 0,
      }),
    ),
    token_count_total: Type.Optional(
      Type.Integer({
        description:
          'Cumulative total token count across all spans in the trace (prompt + completion).',
        default: 0,
      }),
    ),
    spans: Type.Optional(Type.Union([Type.Array(TraceSpanDataSchema), Type.Null()])),
  },
  { ref: 'TraceData' },
)

export type TraceData = Static<typeof TraceDataSchema>

export const GetTracesResponseBodySchema = Type.Object(
  { data: Type.Array(TraceDataSchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'GetTracesResponseBody' },
)

export type GetTracesResponseBody = Static<typeof GetTracesResponseBodySchema>

export const GetUsersResponseBodySchema = Type.Object(
  {
    data: Type.Array(
      Type.Union([
        Type.Intersect([LocalUserSchema, Type.Object({ auth_method: Type.Literal('LOCAL') })]),
        Type.Intersect([OAuth2UserSchema, Type.Object({ auth_method: Type.Literal('OAUTH2') })]),
        Type.Intersect([LDAPUserSchema, Type.Object({ auth_method: Type.Literal('LDAP') })]),
      ]),
    ),
    next_cursor: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'GetUsersResponseBody' },
)

export type GetUsersResponseBody = Static<typeof GetUsersResponseBodySchema>

export const GetViewerResponseBodySchema = Type.Object(
  {
    data: Type.Union([
      Type.Intersect([LocalUserSchema, Type.Object({ auth_method: Type.Literal('LOCAL') })]),
      Type.Intersect([OAuth2UserSchema, Type.Object({ auth_method: Type.Literal('OAUTH2') })]),
      Type.Intersect([LDAPUserSchema, Type.Object({ auth_method: Type.Literal('LDAP') })]),
      Type.Intersect([
        AnonymousUserSchema,
        Type.Object({ auth_method: Type.Literal('ANONYMOUS') }),
      ]),
    ]),
  },
  { ref: 'GetViewerResponseBody' },
)

export type GetViewerResponseBody = Static<typeof GetViewerResponseBodySchema>

export const ValidationErrorSchema = Type.Object(
  {
    loc: Type.Array(Type.Union([Type.String(), Type.Integer()])),
    msg: Type.String(),
    type: Type.String(),
    input: Type.Optional(Type.Any()),
    ctx: Type.Optional(Type.Object({})),
  },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const LegacyAssistantMessageMetadataSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('assistant', { default: 'assistant' })),
    sessionId: Type.String(),
    turnTraceContext: Type.Optional(Type.Union([TurnTraceContextSchema, Type.Null()])),
    usage: Type.Optional(Type.Union([AssistantMessageMetadataUsageSchema, Type.Null()])),
    interrupted: Type.Optional(Type.Boolean({ default: false })),
  },
  {
    ref: 'LegacyAssistantMessageMetadata',
    description: 'Legacy transcripts predate the ``type`` discriminator, so default it here.',
  },
)

export type LegacyAssistantMessageMetadata = Static<typeof LegacyAssistantMessageMetadataSchema>

export const PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema = Type.Object(
  {
    type: Type.String({ pattern: '^tool-' }),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('input-streaming', { default: 'input-streaming' })),
    input: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'pydantic_ai__ui__vercel_ai__request_types__ToolInputStreamingPart',
    additionalProperties: false,
    description: 'Tool part in input-streaming state.',
  },
)

export type PydanticAiUiVercelAiRequestTypesToolInputStreamingPart = Static<
  typeof PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema
>

export const PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema = Type.Object(
  {
    type: Type.String({ pattern: '^tool-' }),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('output-available', { default: 'output-available' })),
    input: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    output: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    preliminary: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'pydantic_ai__ui__vercel_ai__request_types__ToolOutputAvailablePart',
    additionalProperties: false,
    description: 'Tool part in output-available state.',
  },
)

export type PydanticAiUiVercelAiRequestTypesToolOutputAvailablePart = Static<
  typeof PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema
>

export const PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema = Type.Object(
  {
    type: Type.String({ pattern: '^tool-' }),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('output-error', { default: 'output-error' })),
    input: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    rawInput: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    errorText: Type.String(),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'pydantic_ai__ui__vercel_ai__request_types__ToolOutputErrorPart',
    additionalProperties: false,
    description: 'Tool part in output-error state.',
  },
)

export type PydanticAiUiVercelAiRequestTypesToolOutputErrorPart = Static<
  typeof PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema
>

export const PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('dynamic-tool', { default: 'dynamic-tool' })),
    toolName: Type.String(),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('input-streaming', { default: 'input-streaming' })),
    input: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'pydantic_ai__ui__vercel_ai__request_types__DynamicToolInputStreamingPart',
    additionalProperties: false,
    description: 'Dynamic tool part in input-streaming state.',
  },
)

export type PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPart = Static<
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema
>

export const PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('dynamic-tool', { default: 'dynamic-tool' })),
    toolName: Type.String(),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('output-available', { default: 'output-available' })),
    input: Type.Any(),
    output: Type.Any(),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    preliminary: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'pydantic_ai__ui__vercel_ai__request_types__DynamicToolOutputAvailablePart',
    additionalProperties: false,
    description: 'Dynamic tool part in output-available state.',
  },
)

export type PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePart = Static<
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema
>

export const PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('dynamic-tool', { default: 'dynamic-tool' })),
    toolName: Type.String(),
    toolCallId: Type.String(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Literal('output-error', { default: 'output-error' })),
    input: Type.Any(),
    errorText: Type.String(),
    providerExecuted: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callProviderMetadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
    approval: Type.Optional(
      Type.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Type.Null()]),
    ),
  },
  {
    ref: 'pydantic_ai__ui__vercel_ai__request_types__DynamicToolOutputErrorPart',
    additionalProperties: false,
    description: 'Dynamic tool part in output-error state.',
  },
)

export type PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPart = Static<
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema
>

export const LegacyAssistantMetadataUIMessageSchema = Type.Object(
  {
    id: Type.String(),
    role: Type.Union([Type.Literal('system'), Type.Literal('user'), Type.Literal('assistant')]),
    metadata: Type.Optional(Type.Union([LegacyAssistantMessageMetadataSchema, Type.Null()])),
    parts: Type.Array(
      Type.Union([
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
    ),
  },
  {
    ref: 'LegacyAssistantMetadataUIMessage',
    additionalProperties: false,
    description: '``UIMessage`` with ``metadata`` narrowed to ``PhoenixAssistantMessageMetadata``.',
  },
)

export type LegacyAssistantMetadataUIMessage = Static<typeof LegacyAssistantMetadataUIMessageSchema>

export const LegacyChatRegenerateMessageSchema = Type.Object(
  {
    trigger: Type.Literal('regenerate-message'),
    id: Type.String(),
    messages: Type.Array(LegacyAssistantMetadataUIMessageSchema),
    messageId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ingestTraces: Type.Optional(Type.Boolean({ default: false })),
    exportRemoteTraces: Type.Optional(Type.Boolean({ default: false })),
    attachUserId: Type.Optional(
      Type.Boolean({
        description:
          "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
        default: false,
      }),
    ),
    contexts: Type.Optional(Type.Array(ChatContextSchema)),
    editPermission: Type.Optional(
      Type.Union([Type.Literal('manual'), Type.Literal('bypass')], { default: 'manual' }),
    ),
    requestedSkills: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Skills the user explicitly requested via the prompt's slash-command affordance. Ignored by this legacy route.",
      }),
    ),
    model: AgentModelSelectionSchema,
  },
  {
    ref: 'LegacyChatRegenerateMessage',
    description: 'Regenerate message extended with Phoenix-specific fields.',
  },
)

export type LegacyChatRegenerateMessage = Static<typeof LegacyChatRegenerateMessageSchema>

export const LegacyChatSubmitMessageSchema = Type.Object(
  {
    trigger: Type.Optional(Type.Literal('submit-message', { default: 'submit-message' })),
    id: Type.String(),
    messages: Type.Array(LegacyAssistantMetadataUIMessageSchema),
    ingestTraces: Type.Optional(Type.Boolean({ default: false })),
    exportRemoteTraces: Type.Optional(Type.Boolean({ default: false })),
    attachUserId: Type.Optional(
      Type.Boolean({
        description:
          "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
        default: false,
      }),
    ),
    contexts: Type.Optional(Type.Array(ChatContextSchema)),
    editPermission: Type.Optional(
      Type.Union([Type.Literal('manual'), Type.Literal('bypass')], { default: 'manual' }),
    ),
    requestedSkills: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Skills the user explicitly requested via the prompt's slash-command affordance. Ignored by this legacy route.",
      }),
    ),
    model: AgentModelSelectionSchema,
  },
  {
    ref: 'LegacyChatSubmitMessage',
    description: 'Submit message extended with Phoenix-specific fields.',
  },
)

export type LegacyChatSubmitMessage = Static<typeof LegacyChatSubmitMessageSchema>

export const LegacyChatRequestSchema = Type.Union(
  [
    Type.Intersect([
      LegacyChatSubmitMessageSchema,
      Type.Object({ trigger: Type.Literal('submit-message') }),
    ]),
    Type.Intersect([
      LegacyChatRegenerateMessageSchema,
      Type.Object({ trigger: Type.Literal('regenerate-message') }),
    ]),
  ],
  { ref: 'LegacyChatRequest', description: 'Discriminated union of legacy chat request payloads.' },
)

export type LegacyChatRequest = Static<typeof LegacyChatRequestSchema>

export const ListAgentSessionMessagesResponseBodySchema = Type.Object(
  {
    data: Type.Array(PhoenixUIMessageSchema),
    next_cursor: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'ListAgentSessionMessagesResponseBody' },
)

export type ListAgentSessionMessagesResponseBody = Static<
  typeof ListAgentSessionMessagesResponseBodySchema
>

export const ListAgentSessionsResponseBodySchema = Type.Object(
  {
    data: Type.Array(AgentSessionSummarySchema),
    next_cursor: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'ListAgentSessionsResponseBody' },
)

export type ListAgentSessionsResponseBody = Static<typeof ListAgentSessionsResponseBodySchema>

export const ListDatasetExamplesDataSchema = Type.Object(
  {
    dataset_id: Type.String(),
    version_id: Type.String(),
    filtered_splits: Type.Optional(Type.Array(Type.String())),
    examples: Type.Array(DatasetExampleSchema),
  },
  { ref: 'ListDatasetExamplesData' },
)

export type ListDatasetExamplesData = Static<typeof ListDatasetExamplesDataSchema>

export const ListDatasetExamplesResponseBodySchema = Type.Object(
  { data: ListDatasetExamplesDataSchema },
  { ref: 'ListDatasetExamplesResponseBody' },
)

export type ListDatasetExamplesResponseBody = Static<typeof ListDatasetExamplesResponseBodySchema>

export const ListDatasetLabelsForDatasetResponseBodySchema = Type.Object(
  { data: Type.Array(DatasetLabelSchema) },
  { ref: 'ListDatasetLabelsForDatasetResponseBody' },
)

export type ListDatasetLabelsForDatasetResponseBody = Static<
  typeof ListDatasetLabelsForDatasetResponseBodySchema
>

export const ListDatasetSplitsResponseBodySchema = Type.Object(
  { data: Type.Array(DatasetSplitSchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'ListDatasetSplitsResponseBody' },
)

export type ListDatasetSplitsResponseBody = Static<typeof ListDatasetSplitsResponseBodySchema>

export const ListDatasetVersionsResponseBodySchema = Type.Object(
  { data: Type.Array(DatasetVersionSchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'ListDatasetVersionsResponseBody' },
)

export type ListDatasetVersionsResponseBody = Static<typeof ListDatasetVersionsResponseBodySchema>

export const ListDatasetsResponseBodySchema = Type.Object(
  { data: Type.Array(DatasetSchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'ListDatasetsResponseBody' },
)

export type ListDatasetsResponseBody = Static<typeof ListDatasetsResponseBodySchema>

export const ListExperimentRunsResponseBodySchema = Type.Object(
  { data: Type.Array(ExperimentRunSchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'ListExperimentRunsResponseBody' },
)

export type ListExperimentRunsResponseBody = Static<typeof ListExperimentRunsResponseBodySchema>

export const ListExperimentTagsResponseBodySchema = Type.Object(
  { data: Type.Array(ExperimentTagSchema) },
  { ref: 'ListExperimentTagsResponseBody' },
)

export type ListExperimentTagsResponseBody = Static<typeof ListExperimentTagsResponseBodySchema>

export const ListExperimentsResponseBodySchema = Type.Object(
  { data: Type.Array(ExperimentSchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'ListExperimentsResponseBody' },
)

export type ListExperimentsResponseBody = Static<typeof ListExperimentsResponseBodySchema>

export const OtlpDoubleValueSchema = Type.Union(
  [Type.Literal('Infinity'), Type.Literal('-Infinity'), Type.Literal('NaN')],
  { ref: 'OtlpDoubleValue' },
)

export type OtlpDoubleValue = Static<typeof OtlpDoubleValueSchema>

export const OtlpAnyValueSchema = Type.Cyclic(
  {
    OtlpArrayValueSchema: Type.Object(
      {
        values: Type.Optional(
          Type.Union([Type.Array(Type.Ref('OtlpAnyValueSchema')), Type.Null()], {
            description: 'Array of values. The array may be empty (contain 0 elements).',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    OtlpAnyValueSchema: Type.Object(
      {
        array_value: Type.Optional(Type.Union([Type.Ref('OtlpArrayValueSchema'), Type.Null()])),
        bool_value: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        bytes_value: Type.Optional(
          Type.Union([Type.String({ pattern: '^[A-Za-z0-9+/]*={0,2}$' }), Type.Null()]),
        ),
        double_value: Type.Optional(
          Type.Union([Type.Number(), OtlpDoubleValueSchema, Type.String(), Type.Null()]),
        ),
        int_value: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: -9223372036854776000, exclusiveMaximum: 9223372036854776000 }),
            Type.String({ pattern: '^-?[0-9]+$' }),
            Type.Null(),
          ]),
        ),
        kvlist_value: Type.Optional(Type.Null()),
        string_value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'OtlpAnyValueSchema',
  { ref: 'OtlpAnyValue' },
)

export type OtlpAnyValue = Static<typeof OtlpAnyValueSchema>

export const OtlpArrayValueSchema = Type.Cyclic(
  {
    OtlpAnyValueSchema: Type.Object(
      {
        array_value: Type.Optional(Type.Union([Type.Ref('OtlpArrayValueSchema'), Type.Null()])),
        bool_value: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        bytes_value: Type.Optional(
          Type.Union([Type.String({ pattern: '^[A-Za-z0-9+/]*={0,2}$' }), Type.Null()]),
        ),
        double_value: Type.Optional(
          Type.Union([Type.Number(), OtlpDoubleValueSchema, Type.String(), Type.Null()]),
        ),
        int_value: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: -9223372036854776000, exclusiveMaximum: 9223372036854776000 }),
            Type.String({ pattern: '^-?[0-9]+$' }),
            Type.Null(),
          ]),
        ),
        kvlist_value: Type.Optional(Type.Null()),
        string_value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    OtlpArrayValueSchema: Type.Object(
      {
        values: Type.Optional(
          Type.Union([Type.Array(Type.Ref('OtlpAnyValueSchema')), Type.Null()], {
            description: 'Array of values. The array may be empty (contain 0 elements).',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  'OtlpArrayValueSchema',
  { ref: 'OtlpArrayValue' },
)

export type OtlpArrayValue = Static<typeof OtlpArrayValueSchema>

export const OtlpKeyValueSchema = Type.Object(
  {
    key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([OtlpAnyValueSchema, Type.Null()])),
  },
  { ref: 'OtlpKeyValue', additionalProperties: false },
)

export type OtlpKeyValue = Static<typeof OtlpKeyValueSchema>

export const OtlpEventSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Union([Type.Array(OtlpKeyValueSchema), Type.Null()], {
        description:
          'attributes is a collection of attribute key/value pairs on the event. Attribute keys MUST be unique (it is not allowed to have more than one attribute with the same key).',
      }),
    ),
    dropped_attributes_count: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 4294967295 }), Type.Null()], {
        description:
          'dropped_attributes_count is the number of dropped attributes. If the value is 0, then no attributes were dropped.',
      }),
    ),
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'name of the event. This field is semantically required to be set to non-empty string.',
      }),
    ),
    time_unix_nano: Type.Optional(
      Type.Union(
        [
          Type.Integer({ minimum: 0, exclusiveMaximum: 18446744073709552000 }),
          Type.String({ pattern: '^[0-9]+$' }),
          Type.Null(),
        ],
        {
          description:
            'time_unix_nano is the time the event occurred. Value is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.',
        },
      ),
    ),
  },
  { ref: 'OtlpEvent', additionalProperties: false },
)

export type OtlpEvent = Static<typeof OtlpEventSchema>

export const OtlpKindSchema = Type.Union(
  [
    Type.Literal('SPAN_KIND_UNSPECIFIED'),
    Type.Literal('SPAN_KIND_INTERNAL'),
    Type.Literal('SPAN_KIND_SERVER'),
    Type.Literal('SPAN_KIND_CLIENT'),
    Type.Literal('SPAN_KIND_PRODUCER'),
    Type.Literal('SPAN_KIND_CONSUMER'),
  ],
  { ref: 'OtlpKind' },
)

export type OtlpKind = Static<typeof OtlpKindSchema>

export const OtlpStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()], {
        description: 'The status code.',
      }),
    ),
    message: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'A developer-facing human readable error message.',
      }),
    ),
  },
  { ref: 'OtlpStatus', additionalProperties: false },
)

export type OtlpStatus = Static<typeof OtlpStatusSchema>

export const OtlpSpanSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Union([Type.Array(OtlpKeyValueSchema), Type.Null()], {
        description:
          'attributes is a collection of key/value pairs. Note, global attributes like server name can be set using the resource API. Examples of attributes:\n\n    "/http/user_agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_2) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/71.0.3578.98 Safari/537.36"\n    "/http/server_latency": 300\n    "example.com/myattribute": true\n    "example.com/score": 10.239\n\nThe OpenTelemetry API specification further restricts the allowed value types:\nhttps://github.com/open-telemetry/opentelemetry-specification/blob/main/specification/common/README.md#attribute\nAttribute keys MUST be unique (it is not allowed to have more than one attribute with the same key).',
      }),
    ),
    dropped_attributes_count: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 4294967295 }), Type.Null()], {
        description:
          'dropped_attributes_count is the number of attributes that were discarded. Attributes can be discarded because their keys are too long or because there are too many attributes. If this value is 0, then no attributes were dropped.',
      }),
    ),
    dropped_events_count: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 4294967295 }), Type.Null()], {
        description:
          'dropped_events_count is the number of dropped events. If the value is 0, then no events were dropped.',
      }),
    ),
    dropped_links_count: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 4294967295 }), Type.Null()], {
        description:
          'dropped_links_count is the number of dropped links after the maximum size was enforced. If this value is 0, then no links were dropped.',
      }),
    ),
    end_time_unix_nano: Type.Optional(
      Type.Union(
        [
          Type.Integer({ minimum: 0, exclusiveMaximum: 18446744073709552000 }),
          Type.String({ pattern: '^[0-9]+$' }),
          Type.Null(),
        ],
        {
          description:
            'end_time_unix_nano is the end time of the span. On the client side, this is the time kept by the local machine where the span execution ends. On the server side, this is the time when the server application handler stops running.\nValue is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.\n\nThis field is semantically required and it is expected that end_time >= start_time.',
        },
      ),
    ),
    events: Type.Optional(
      Type.Union([Type.Array(OtlpEventSchema), Type.Null()], {
        description: 'events is a collection of Event items. A span with no events is valid.',
      }),
    ),
    flags: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 4294967295 }), Type.Null()], {
        description:
          "Flags, a bit field.\n\nBits 0-7 (8 least significant bits) are the trace flags as defined in W3C Trace Context specification. To read the 8-bit W3C trace flag, use `flags & SPAN_FLAGS_TRACE_FLAGS_MASK`.\n\nSee https://www.w3.org/TR/trace-context-2/#trace-flags for the flag definitions.\n\nBits 8 and 9 represent the 3 states of whether a span's parent is remote. The states are (unknown, is not remote, is remote).\nTo read whether the value is known, use `(flags & SPAN_FLAGS_CONTEXT_HAS_IS_REMOTE_MASK) != 0`.\nTo read whether the span is remote, use `(flags & SPAN_FLAGS_CONTEXT_IS_REMOTE_MASK) != 0`.\n\nWhen creating span messages, if the message is logically forwarded from another source with an equivalent flags fields (i.e., usually another OTLP span message), the field SHOULD be copied as-is. If creating from a source that does not have an equivalent flags field (such as a runtime representation of an OpenTelemetry span), the high 22 bits MUST be set to zero.\nReaders MUST NOT assume that bits 10-31 (22 most significant bits) will be zero.\n\n[Optional].",
      }),
    ),
    kind: Type.Optional(
      Type.Union(
        [OtlpKindSchema, Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()],
        {
          description:
            'Distinguishes between spans generated in a particular context. For example, two spans with the same name may be distinguished using `CLIENT` (caller) and `SERVER` (callee) to identify queueing latency associated with the span.',
          default: 'SPAN_KIND_INTERNAL',
        },
      ),
    ),
    links: Type.Optional(Type.Null()),
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "A description of the span's operation.\n\nFor example, the name can be a qualified method name or a file name and a line number where the operation is called. A best practice is to use the same display name at the same call point in an application. This makes it easier to correlate spans in different traces.\n\nThis field is semantically required to be set to non-empty string. Empty value is equivalent to an unknown span name.\n\nThis field is required.",
      }),
    ),
    parent_span_id: Type.Optional(
      Type.Union([Type.String({ pattern: '^[A-Za-z0-9+/]*={0,2}$' }), Type.Null()], {
        description:
          "The `span_id` of this span's parent span. If this is a root span, then this field must be empty. The ID is an 8-byte array.",
      }),
    ),
    span_id: Type.Optional(
      Type.Union([Type.String({ pattern: '^[A-Za-z0-9+/]*={0,2}$' }), Type.Null()], {
        description:
          'A unique identifier for a span within a trace, assigned when the span is created. The ID is an 8-byte array. An ID with all zeroes OR of length other than 8 bytes is considered invalid (empty string in OTLP/JSON is zero-length and thus is also invalid).\n\nThis field is required.',
      }),
    ),
    start_time_unix_nano: Type.Optional(
      Type.Union(
        [
          Type.Integer({ minimum: 0, exclusiveMaximum: 18446744073709552000 }),
          Type.String({ pattern: '^[0-9]+$' }),
          Type.Null(),
        ],
        {
          description:
            "start_time_unix_nano is the start time of the span. On the client side, this is the time kept by the local machine where the span execution starts. On the server side, this is the time when the server's application handler starts running.\nValue is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.\n\nThis field is semantically required and it is expected that end_time >= start_time.",
        },
      ),
    ),
    status: Type.Optional(
      Type.Union([OtlpStatusSchema, Type.Null()], {
        description:
          "An optional final status for this span. Semantically when Status isn't set, it means span's status code is unset, i.e. assume STATUS_CODE_UNSET (code = 0).",
      }),
    ),
    trace_id: Type.Optional(
      Type.Union([Type.String({ pattern: '^[A-Za-z0-9+/]*={0,2}$' }), Type.Null()], {
        description:
          'A unique identifier for a trace. All spans from the same trace share the same `trace_id`. The ID is a 16-byte array. An ID with all zeroes OR of length other than 16 bytes is considered invalid (empty string in OTLP/JSON is zero-length and thus is also invalid).\n\nThis field is required.',
      }),
    ),
    trace_state: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'trace_state conveys information about request position in multiple distributed tracing graphs. It is a trace_state in w3c-trace-context format: https://www.w3.org/TR/trace-context/#tracestate-header\nSee also https://github.com/w3c/distributed-tracing for more details about this field.',
      }),
    ),
  },
  { ref: 'OtlpSpan', additionalProperties: false },
)

export type OtlpSpan = Static<typeof OtlpSpanSchema>

export const OtlpSpansResponseBodySchema = Type.Object(
  { data: Type.Array(OtlpSpanSchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  {
    ref: 'OtlpSpansResponseBody',
    description: 'Paginated response where each span follows OTLP JSON structure.',
  },
)

export type OtlpSpansResponseBody = Static<typeof OtlpSpansResponseBodySchema>

export const PatchAgentSessionRequestBodySchema = Type.Object(
  {
    title: Type.Optional(Type.String({ maxLength: 100, description: 'New title for the session' })),
    model: Type.Optional(AgentModelSelectionSchema),
  },
  {
    ref: 'PatchAgentSessionRequestBody',
    description: 'Fields to update on a persisted session. Omit a field to leave it unchanged.',
  },
)

export type PatchAgentSessionRequestBody = Static<typeof PatchAgentSessionRequestBodySchema>

export const PatchAgentSessionResponseBodySchema = Type.Object(
  { data: AgentSessionDataSchema },
  { ref: 'PatchAgentSessionResponseBody' },
)

export type PatchAgentSessionResponseBody = Static<typeof PatchAgentSessionResponseBodySchema>

export const PatchPromptRequestBodySchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'New description for the prompt (null clears the description)',
      }),
    ),
    metadata: Type.Optional(
      Type.Any({
        description:
          'New metadata object for the prompt (replaces the existing metadata as a whole)',
      }),
    ),
  },
  {
    ref: 'PatchPromptRequestBody',
    description: 'Fields to update on a prompt. Omit a field to leave it unchanged.',
  },
)

export type PatchPromptRequestBody = Static<typeof PatchPromptRequestBodySchema>

export const PatchPromptResponseBodySchema = Type.Object(
  { data: PromptSchema },
  { ref: 'PatchPromptResponseBody' },
)

export type PatchPromptResponseBody = Static<typeof PatchPromptResponseBodySchema>

export const ProjectRetentionPolicyDataSchema = Type.Object(
  {
    project_id: Type.String(),
    policy_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'The retention policy the project now uses, or null when the project falls back to the default policy.',
    }),
  },
  { ref: 'ProjectRetentionPolicyData' },
)

export type ProjectRetentionPolicyData = Static<typeof ProjectRetentionPolicyDataSchema>

export const UpsertOrDeleteSecretsResultSchema = Type.Object(
  { upserted_keys: Type.Array(Type.String()), deleted_keys: Type.Array(Type.String()) },
  {
    ref: 'UpsertOrDeleteSecretsResult',
    description: 'Result payload listing which keys were upserted and which were deleted.',
  },
)

export type UpsertOrDeleteSecretsResult = Static<typeof UpsertOrDeleteSecretsResultSchema>

export const ResponseBodyUpsertOrDeleteSecretsResultSchema = Type.Object(
  { data: UpsertOrDeleteSecretsResultSchema },
  { ref: 'ResponseBody_UpsertOrDeleteSecretsResult_' },
)

export type ResponseBodyUpsertOrDeleteSecretsResult = Static<
  typeof ResponseBodyUpsertOrDeleteSecretsResultSchema
>

export const SecretKeyValueSchema = Type.Object(
  {
    key: Type.String(),
    value: Type.Union([Type.String(), Type.Null()], {
      description:
        'Provide a string to create or update the secret, or explicit null to delete it. This field is required; omitting it returns 422.',
    }),
  },
  {
    ref: 'SecretKeyValue',
    description: 'A single secret entry specifying a key and a required nullable value.',
  },
)

export type SecretKeyValue = Static<typeof SecretKeyValueSchema>

export const SessionAnnotationSchema = Type.Object(
  {
    id: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    source: Type.Union([Type.Literal('API'), Type.Literal('APP')]),
    user_id: Type.Union([Type.String(), Type.Null()]),
    name: Type.String({ description: 'The name of the annotation' }),
    annotator_kind: Type.Union(
      [
        Type.Literal('LLM'),
        Type.Literal('CODE'),
        Type.Literal('HUMAN'),
        Type.Literal('DECISION'),
        Type.Literal('AGENT'),
      ],
      { description: 'The kind of annotator used for the annotation' },
    ),
    result: Type.Optional(
      Type.Union([AnnotationResultSchema, Type.Null()], {
        description: 'The result of the annotation',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], { description: 'Metadata for the annotation' }),
    ),
    identifier: Type.Optional(
      Type.String({
        description:
          'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
        default: '',
      }),
    ),
    session_id: Type.String({ description: 'Session ID' }),
  },
  { ref: 'SessionAnnotation' },
)

export type SessionAnnotation = Static<typeof SessionAnnotationSchema>

export const SessionAnnotationsResponseBodySchema = Type.Object(
  {
    data: Type.Array(SessionAnnotationSchema),
    next_cursor: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'SessionAnnotationsResponseBody' },
)

export type SessionAnnotationsResponseBody = Static<typeof SessionAnnotationsResponseBodySchema>

export const SetDatasetLabelsForDatasetResponseBodySchema = Type.Object(
  { data: Type.Array(DatasetLabelSchema) },
  { ref: 'SetDatasetLabelsForDatasetResponseBody' },
)

export type SetDatasetLabelsForDatasetResponseBody = Static<
  typeof SetDatasetLabelsForDatasetResponseBodySchema
>

export const SetDatasetLabelsRequestBodySchema = Type.Object(
  {
    dataset_label_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The complete set of dataset label GlobalIDs to apply to the dataset. Labels not in this list are removed from the dataset; an empty list removes all labels.',
      }),
    ),
  },
  { ref: 'SetDatasetLabelsRequestBody' },
)

export type SetDatasetLabelsRequestBody = Static<typeof SetDatasetLabelsRequestBodySchema>

export const SetExperimentTagRequestBodySchema = Type.Object(
  {
    name: IdentifierSchema,
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'An optional description of the tag (replaces any existing description)',
      }),
    ),
  },
  { ref: 'SetExperimentTagRequestBody' },
)

export type SetExperimentTagRequestBody = Static<typeof SetExperimentTagRequestBodySchema>

export const SetExperimentTagResponseBodySchema = Type.Object(
  { data: ExperimentTagSchema },
  { ref: 'SetExperimentTagResponseBody' },
)

export type SetExperimentTagResponseBody = Static<typeof SetExperimentTagResponseBodySchema>

export const SetProjectAnnotationConfigsRequestBodySchema = Type.Object(
  {
    annotation_config_ids: Type.Array(Type.String(), {
      description:
        'The complete set of annotation configuration GlobalIDs that should be assigned to the project. Configs not in this list are unassigned; an empty list clears all assignments.',
    }),
  },
  { ref: 'SetProjectAnnotationConfigsRequestBody' },
)

export type SetProjectAnnotationConfigsRequestBody = Static<
  typeof SetProjectAnnotationConfigsRequestBodySchema
>

export const SetProjectAnnotationConfigsResponseBodySchema = Type.Object(
  {
    data: Type.Array(
      Type.Union([
        Type.Intersect([
          CategoricalAnnotationConfigSchema,
          Type.Object({ type: Type.Literal('CATEGORICAL') }),
        ]),
        Type.Intersect([
          ContinuousAnnotationConfigSchema,
          Type.Object({ type: Type.Literal('CONTINUOUS') }),
        ]),
        Type.Intersect([
          FreeformAnnotationConfigSchema,
          Type.Object({ type: Type.Literal('FREEFORM') }),
        ]),
      ]),
    ),
    next_cursor: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'SetProjectAnnotationConfigsResponseBody' },
)

export type SetProjectAnnotationConfigsResponseBody = Static<
  typeof SetProjectAnnotationConfigsResponseBodySchema
>

export const SetProjectRetentionPolicyRequestBodySchema = Type.Object(
  {
    policy_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'The ID (GlobalID) of an existing trace retention policy to assign, or null to reset the project to the default policy.',
    }),
  },
  { ref: 'SetProjectRetentionPolicyRequestBody' },
)

export type SetProjectRetentionPolicyRequestBody = Static<
  typeof SetProjectRetentionPolicyRequestBodySchema
>

export const SetProjectRetentionPolicyResponseBodySchema = Type.Object(
  { data: ProjectRetentionPolicyDataSchema },
  { ref: 'SetProjectRetentionPolicyResponseBody' },
)

export type SetProjectRetentionPolicyResponseBody = Static<
  typeof SetProjectRetentionPolicyResponseBodySchema
>

export const SpanAnnotationSchema = Type.Object(
  {
    id: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    source: Type.Union([Type.Literal('API'), Type.Literal('APP')]),
    user_id: Type.Union([Type.String(), Type.Null()]),
    name: Type.String({ description: 'The name of the annotation' }),
    annotator_kind: Type.Union(
      [
        Type.Literal('LLM'),
        Type.Literal('CODE'),
        Type.Literal('HUMAN'),
        Type.Literal('DECISION'),
        Type.Literal('AGENT'),
      ],
      { description: 'The kind of annotator used for the annotation' },
    ),
    result: Type.Optional(
      Type.Union([AnnotationResultSchema, Type.Null()], {
        description: 'The result of the annotation',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], { description: 'Metadata for the annotation' }),
    ),
    identifier: Type.Optional(
      Type.String({
        description:
          'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
        default: '',
      }),
    ),
    span_id: Type.String({ description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)' }),
  },
  { ref: 'SpanAnnotation' },
)

export type SpanAnnotation = Static<typeof SpanAnnotationSchema>

export const SpanAnnotationsResponseBodySchema = Type.Object(
  { data: Type.Array(SpanAnnotationSchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'SpanAnnotationsResponseBody' },
)

export type SpanAnnotationsResponseBody = Static<typeof SpanAnnotationsResponseBodySchema>

export const SpansResponseBodySchema = Type.Object(
  { data: Type.Array(SpanSchema), next_cursor: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'SpansResponseBody' },
)

export type SpansResponseBody = Static<typeof SpansResponseBodySchema>

export const SubmitAgentSessionToolApprovalsRequestBodySchema = Type.Object(
  {
    toolApprovals: Type.Array(ToolApprovalSchema, {
      minItems: 1,
      description:
        'Answers to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Resending a persisted answer is a no-op; an answer that reverses one, or that matches no call awaiting approval, is rejected with HTTP 409 and code ``agent_session_tool_approvals_conflict``.',
    }),
    lastMessageId: Type.String({
      description:
        "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
    }),
  },
  {
    ref: 'SubmitAgentSessionToolApprovalsRequestBody',
    description: 'Persist answered tool approvals without continuing the turn.',
  },
)

export type SubmitAgentSessionToolApprovalsRequestBody = Static<
  typeof SubmitAgentSessionToolApprovalsRequestBodySchema
>

export const SubmitAgentSessionToolApprovalsResponseBodySchema = Type.Object(
  { data: PhoenixUIMessageSchema },
  {
    ref: 'SubmitAgentSessionToolApprovalsResponseBody',
    description: 'The trailing assistant message with the submitted approvals applied.',
  },
)

export type SubmitAgentSessionToolApprovalsResponseBody = Static<
  typeof SubmitAgentSessionToolApprovalsResponseBodySchema
>

export const SubmitAgentSessionToolOutputsRequestBodySchema = Type.Object(
  {
    toolOutputs: Type.Array(
      Type.Union([
        PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
      ]),
      {
        minItems: 1,
        description:
          'Client tool results for pending calls on the trailing assistant message, matched by ``toolCallId``. Resending a persisted output verbatim is a no-op; an output that differs from the persisted result or matches no call is rejected with HTTP 409 and code ``agent_session_tool_outputs_conflict``.',
      },
    ),
    lastMessageId: Type.String({
      description:
        "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
    }),
  },
  {
    ref: 'SubmitAgentSessionToolOutputsRequestBody',
    description: 'Persist resolved client tool outputs without continuing the turn.',
  },
)

export type SubmitAgentSessionToolOutputsRequestBody = Static<
  typeof SubmitAgentSessionToolOutputsRequestBodySchema
>

export const SubmitAgentSessionToolOutputsResponseBodySchema = Type.Object(
  { data: PhoenixUIMessageSchema },
  {
    ref: 'SubmitAgentSessionToolOutputsResponseBody',
    description: 'The trailing assistant message with the submitted outputs applied.',
  },
)

export type SubmitAgentSessionToolOutputsResponseBody = Static<
  typeof SubmitAgentSessionToolOutputsResponseBodySchema
>

export const TraceAnnotationSchema = Type.Object(
  {
    id: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    source: Type.Union([Type.Literal('API'), Type.Literal('APP')]),
    user_id: Type.Union([Type.String(), Type.Null()]),
    name: Type.String({ description: 'The name of the annotation' }),
    annotator_kind: Type.Union(
      [
        Type.Literal('LLM'),
        Type.Literal('CODE'),
        Type.Literal('HUMAN'),
        Type.Literal('DECISION'),
        Type.Literal('AGENT'),
      ],
      { description: 'The kind of annotator used for the annotation' },
    ),
    result: Type.Optional(
      Type.Union([AnnotationResultSchema, Type.Null()], {
        description: 'The result of the annotation',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], { description: 'Metadata for the annotation' }),
    ),
    identifier: Type.Optional(
      Type.String({
        description:
          'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
        default: '',
      }),
    ),
    trace_id: Type.String({ description: 'OpenTelemetry Trace ID (hex format w/o 0x prefix)' }),
  },
  { ref: 'TraceAnnotation' },
)

export type TraceAnnotation = Static<typeof TraceAnnotationSchema>

export const TraceAnnotationsResponseBodySchema = Type.Object(
  {
    data: Type.Array(TraceAnnotationSchema),
    next_cursor: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'TraceAnnotationsResponseBody' },
)

export type TraceAnnotationsResponseBody = Static<typeof TraceAnnotationsResponseBodySchema>

export const TransferTracesDataSchema = Type.Object(
  {
    transferred_trace_count: Type.Integer({
      description: 'The number of traces that were moved to the destination project.',
    }),
    destination_project_id: Type.String({
      description: 'The ID (GlobalID) of the project the traces were moved to.',
    }),
  },
  { ref: 'TransferTracesData' },
)

export type TransferTracesData = Static<typeof TransferTracesDataSchema>

export const TransferTracesRequestBodySchema = Type.Object(
  {
    trace_identifiers: Type.Array(Type.String(), {
      minItems: 1,
      description:
        'The traces to transfer. Each identifier is either a trace ID (GlobalID) or an OpenTelemetry trace_id (hex string). Must be non-empty, and all traces must currently belong to the same source project.',
    }),
    destination_project_identifier: Type.String({
      description: 'The destination project: either project ID (GlobalID) or project name.',
    }),
  },
  { ref: 'TransferTracesRequestBody' },
)

export type TransferTracesRequestBody = Static<typeof TransferTracesRequestBodySchema>

export const TransferTracesResponseBodySchema = Type.Object(
  { data: TransferTracesDataSchema },
  { ref: 'TransferTracesResponseBody' },
)

export type TransferTracesResponseBody = Static<typeof TransferTracesResponseBodySchema>

export const UpdateAnnotationConfigResponseBodySchema = Type.Object(
  {
    data: Type.Union([
      Type.Intersect([
        CategoricalAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('CATEGORICAL') }),
      ]),
      Type.Intersect([
        ContinuousAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('CONTINUOUS') }),
      ]),
      Type.Intersect([
        FreeformAnnotationConfigSchema,
        Type.Object({ type: Type.Literal('FREEFORM') }),
      ]),
    ]),
  },
  { ref: 'UpdateAnnotationConfigResponseBody' },
)

export type UpdateAnnotationConfigResponseBody = Static<
  typeof UpdateAnnotationConfigResponseBodySchema
>

export const UpdateDatasetLabelRequestBodySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ minLength: 1 }), Type.Null()], {
        description: 'New name for the label (null is rejected; name is required)',
      }),
    ),
    color: Type.Optional(
      Type.Union(
        [
          Type.String({
            pattern: '^#([0-9a-f]{6})$',
            description: "A lowercase six-digit hex color code (e.g. '#00cc88')",
          }),
          Type.Null(),
        ],
        { description: 'New lowercase hex color code for the label (null is rejected)' },
      ),
    ),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'New description for the label (null clears the description)',
      }),
    ),
  },
  {
    ref: 'UpdateDatasetLabelRequestBody',
    description: 'Fields to update on a dataset label. Omit a field to leave it unchanged.',
  },
)

export type UpdateDatasetLabelRequestBody = Static<typeof UpdateDatasetLabelRequestBodySchema>

export const UpdateDatasetLabelResponseBodySchema = Type.Object(
  { data: DatasetLabelSchema },
  { ref: 'UpdateDatasetLabelResponseBody' },
)

export type UpdateDatasetLabelResponseBody = Static<typeof UpdateDatasetLabelResponseBodySchema>

export const UpdateDatasetSplitRequestBodySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'A new unique name for the split.' }),
    ),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'A new description, or null to clear it.',
      }),
    ),
    color: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'A new hex color for the split.' }),
    ),
    metadata: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], {
        description: 'New JSON metadata that replaces the existing metadata.',
      }),
    ),
    add_example_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Dataset example identifiers (GlobalIDs or user-provided IDs) to add to the split. Each example must belong to this dataset. Adding an example already in the split is a no-op.',
      }),
    ),
    remove_example_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Dataset example identifiers (GlobalIDs or user-provided IDs) to remove from the split.',
      }),
    ),
  },
  { ref: 'UpdateDatasetSplitRequestBody' },
)

export type UpdateDatasetSplitRequestBody = Static<typeof UpdateDatasetSplitRequestBodySchema>

export const UpdateDatasetSplitResponseBodySchema = Type.Object(
  { data: DatasetSplitSchema },
  { ref: 'UpdateDatasetSplitResponseBody' },
)

export type UpdateDatasetSplitResponseBody = Static<typeof UpdateDatasetSplitResponseBodySchema>

export const UpdateExperimentRequestBodySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'New name for the experiment (null is rejected; name is required)',
      }),
    ),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'New description for the experiment (null clears the description)',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], {
        description:
          'New metadata object for the experiment (replaces the existing metadata as a whole; null is rejected)',
      }),
    ),
  },
  {
    ref: 'UpdateExperimentRequestBody',
    description: 'Fields to update on an experiment. Omit a field to leave it unchanged.',
  },
)

export type UpdateExperimentRequestBody = Static<typeof UpdateExperimentRequestBodySchema>

export const UpdateExperimentResponseBodySchema = Type.Object(
  { data: ExperimentSchema },
  { ref: 'UpdateExperimentResponseBody' },
)

export type UpdateExperimentResponseBody = Static<typeof UpdateExperimentResponseBodySchema>

export const UpdateProjectRequestBodySchema = Type.Object(
  { description: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'UpdateProjectRequestBody' },
)

export type UpdateProjectRequestBody = Static<typeof UpdateProjectRequestBodySchema>

export const UpdateProjectResponseBodySchema = Type.Object(
  { data: ProjectSchema },
  { ref: 'UpdateProjectResponseBody' },
)

export type UpdateProjectResponseBody = Static<typeof UpdateProjectResponseBodySchema>

export const UploadDatasetDataSchema = Type.Object(
  {
    dataset_id: Type.String(),
    version_id: Type.String(),
    num_created_examples: Type.Integer(),
    num_updated_examples: Type.Integer(),
    num_deleted_examples: Type.Integer(),
  },
  { ref: 'UploadDatasetData' },
)

export type UploadDatasetData = Static<typeof UploadDatasetDataSchema>

export const UploadDatasetResponseBodySchema = Type.Object(
  { data: UploadDatasetDataSchema },
  { ref: 'UploadDatasetResponseBody' },
)

export type UploadDatasetResponseBody = Static<typeof UploadDatasetResponseBodySchema>

export const UpsertExperimentEvaluationRequestBodySchema = Type.Object(
  {
    experiment_run_id: Type.String({ description: 'The ID of the experiment run being evaluated' }),
    name: Type.String({ description: 'The name of the evaluation' }),
    annotator_kind: Type.Union(
      [
        Type.Literal('LLM'),
        Type.Literal('CODE'),
        Type.Literal('HUMAN'),
        Type.Literal('DECISION'),
        Type.Literal('AGENT'),
      ],
      { description: 'The kind of annotator used for the evaluation' },
    ),
    start_time: Type.String({
      format: 'date-time',
      description: 'The start time of the evaluation in ISO format',
    }),
    end_time: Type.String({
      format: 'date-time',
      description: 'The end time of the evaluation in ISO format',
    }),
    result: Type.Optional(
      Type.Union([ExperimentEvaluationResultSchema, Type.Null()], {
        description: 'The result of the evaluation. Either result or error must be provided.',
      }),
    ),
    error: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Error message if the evaluation encountered an error. Either result or error must be provided.',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([Type.Any(), Type.Null()], { description: 'Metadata for the evaluation' }),
    ),
    trace_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Optional trace ID for tracking' }),
    ),
  },
  { ref: 'UpsertExperimentEvaluationRequestBody' },
)

export type UpsertExperimentEvaluationRequestBody = Static<
  typeof UpsertExperimentEvaluationRequestBodySchema
>

export const UpsertExperimentEvaluationResponseBodyDataSchema = Type.Object(
  { id: Type.String({ description: 'The ID of the upserted experiment evaluation' }) },
  { ref: 'UpsertExperimentEvaluationResponseBodyData' },
)

export type UpsertExperimentEvaluationResponseBodyData = Static<
  typeof UpsertExperimentEvaluationResponseBodyDataSchema
>

export const UpsertExperimentEvaluationResponseBodySchema = Type.Object(
  { data: UpsertExperimentEvaluationResponseBodyDataSchema },
  { ref: 'UpsertExperimentEvaluationResponseBody' },
)

export type UpsertExperimentEvaluationResponseBody = Static<
  typeof UpsertExperimentEvaluationResponseBodySchema
>

export const UpsertOrDeleteSecretsRequestSchema = Type.Object(
  { secrets: Type.Array(SecretKeyValueSchema) },
  {
    ref: 'UpsertOrDeleteSecretsRequest',
    description: 'Request body for the PUT /secrets endpoint.',
  },
)

export type UpsertOrDeleteSecretsRequest = Static<typeof UpsertOrDeleteSecretsRequestSchema>

export const AgentErrorDataSchema = Type.Object(
  { errorText: Type.String() },
  {
    ref: 'AgentErrorData',
    additionalProperties: false,
    description: 'Payload of the durable ``data-error`` part persisted for protocol errors.',
  },
)

export type AgentErrorData = Static<typeof AgentErrorDataSchema>

export const AgentErrorChunkSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('data-error', { default: 'data-error' })),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    data: AgentErrorDataSchema,
    transient: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: null })),
  },
  {
    ref: 'AgentErrorChunk',
    additionalProperties: false,
    description:
      'Durable data part paired with a standard protocol ``error`` chunk.\n\nStandard ``error`` chunks are transient: the reducer routes them to error\ncallbacks without adding a message part, so they vanish from persisted\ntranscripts. Pairing each one with this ``data-error`` part records the\nerror durably in the message for persistence, reload, and subagents.',
  },
)

export type AgentErrorChunk = Static<typeof AgentErrorChunkSchema>

export const PhoenixToolCallCallbackProviderMetadataSchema = Type.Object(
  {
    toolExecutionEnvironment: Type.Union([Type.Literal('client'), Type.Literal('server')]),
    toolInputEmittedAt: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    clientStartedAt: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    clientEndedAt: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    outcome: Type.Optional(
      Type.Union([Type.Literal('interrupted'), Type.Null()], { default: null }),
    ),
  },
  {
    ref: 'PhoenixToolCallCallbackProviderMetadata',
    additionalProperties: false,
    description:
      'Shape of the ``phoenix`` namespace the browser returns in\n``callProviderMetadata`` on resolved tool parts: the server-stamped fields\nplus browser-recorded execution timings.',
  },
)

export type PhoenixToolCallCallbackProviderMetadata = Static<
  typeof PhoenixToolCallCallbackProviderMetadataSchema
>

export const PhoenixToolCallProviderMetadataSchema = Type.Object(
  {
    toolExecutionEnvironment: Type.Union([Type.Literal('client'), Type.Literal('server')]),
    toolInputEmittedAt: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
  },
  {
    ref: 'PhoenixToolCallProviderMetadata',
    additionalProperties: false,
    description:
      'Payload Phoenix stamps under the ``phoenix`` namespace of Vercel AI\n``providerMetadata`` on tool-call chunks (``tool-input-start`` and\n``tool-input-available``).',
  },
)

export type PhoenixToolCallProviderMetadata = Static<typeof PhoenixToolCallProviderMetadataSchema>

export const SessionSummaryChunkSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('data-session-summary', { default: 'data-session-summary' })),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    data: Type.String(),
    transient: Type.Optional(Type.Literal(true, { default: true })),
  },
  {
    ref: 'SessionSummaryChunk',
    additionalProperties: false,
    description:
      "Transient ``data-session-summary`` stream chunk: the LLM-generated\nsession title, emitted on any turn that starts with the session still\nuntitled. Being transient, it reaches the client's ``onData`` callback\nbut is never appended to the message parts.\n\nSee the Vercel AI SDK data stream protocol:\n    - Data parts: https://ai-sdk.dev/docs/ai-sdk-ui/stream-protocol#data-parts\n    - Transient parts: https://ai-sdk.dev/docs/ai-sdk-ui/streaming-data#transient-data-parts-ephemeral",
  },
)

export type SessionSummaryChunk = Static<typeof SessionSummaryChunkSchema>

export const TranscriptPersistedDataSchema = Type.Object(
  { messageId: Type.String() },
  { ref: 'TranscriptPersistedData' },
)

export type TranscriptPersistedData = Static<typeof TranscriptPersistedDataSchema>

export const TranscriptPersistedChunkSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('data-transcript-persisted', { default: 'data-transcript-persisted' }),
    ),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: null })),
    data: TranscriptPersistedDataSchema,
    transient: Type.Optional(Type.Literal(true, { default: true })),
  },
  {
    ref: 'TranscriptPersistedChunk',
    additionalProperties: false,
    description: 'Confirms that a streamed assistant message is durable.',
  },
)

export type TranscriptPersistedChunk = Static<typeof TranscriptPersistedChunkSchema>
