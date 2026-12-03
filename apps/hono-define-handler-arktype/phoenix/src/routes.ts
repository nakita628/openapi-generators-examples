import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const DatasetLabelSchema = type({
  id: 'string',
  name: 'string',
  description: 'string | null',
  color: 'string',
})

export type DatasetLabel = typeof DatasetLabelSchema.infer

export const AddDatasetLabelToDatasetResponseBodySchema = type({ data: DatasetLabelSchema })

export type AddDatasetLabelToDatasetResponseBody =
  typeof AddDatasetLabelToDatasetResponseBodySchema.infer

export const CustomProviderModelSelectionSchema = type({
  providerType: "'custom'",
  providerId: 'string',
  modelName: 'string',
}).describe('Chat against a stored custom provider record.')

export type CustomProviderModelSelection = typeof CustomProviderModelSelectionSchema.infer

export const ModelProviderSchema = type.enumerated(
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
)

export type ModelProvider = typeof ModelProviderSchema.infer

export const BuiltInProviderModelSelectionSchema = type({
  providerType: "'builtin'",
  provider: ModelProviderSchema,
  modelName: 'string',
}).describe(
  'Chat against a Phoenix built-in provider.\n\nCredentials and connection details (base URL, Azure endpoint, AWS\nregion) are resolved from the secret store first and the process\nenvironment second.',
)

export type BuiltInProviderModelSelection = typeof BuiltInProviderModelSelectionSchema.infer

export const AgentModelSelectionSchema = type(
  type(CustomProviderModelSelectionSchema).and({ providerType: "'custom'" }),
).or(type(BuiltInProviderModelSelectionSchema).and({ providerType: "'builtin'" }))

export type AgentModelSelection = typeof AgentModelSelectionSchema.infer

export const AgentSessionConflictErrorSchema = type({
  code: type(
    "'agent_session_busy' | 'agent_session_model_stale' | 'agent_session_messages_stale' | 'agent_session_tool_outputs_conflict' | 'agent_session_tool_approvals_conflict' | 'agent_session_already_compact' | 'agent_session_compaction_conflict'",
  ).describe('Machine-readable reason the request conflicted.'),
  'message?': type('string | null').describe(
    'Optional human-readable elaboration on the conflict.',
  ),
}).describe(
  "Body of every HTTP 409 returned by the agent session routes.\n\n- ``agent_session_busy``: another turn holds the session's turn lock.\n- ``agent_session_model_stale``: the request asserted a model the session\n  is no longer set to; refetch the session before retrying.\n- ``agent_session_messages_stale``: the send's ``lastMessageId`` no longer\n  matches the persisted transcript — another client appended; refetch the\n  transcript and retry.\n- ``agent_session_tool_outputs_conflict``: the submitted ``toolOutputs`` do\n  not match the transcript's trailing assistant message (no trailing\n  assistant message to continue, an unknown ``toolCallId``, or a tool-name\n  mismatch). Unlike ``agent_session_messages_stale`` this is not a\n  concurrent-writer race but an inconsistent request; fix the client\n  rather than retrying.\n- ``agent_session_tool_approvals_conflict``: the submitted ``toolApprovals``\n  do not match the transcript's trailing assistant message (no trailing\n  assistant message to answer, an unknown ``toolCallId``, a call that is\n  not awaiting approval, or a reversal of an already-persisted answer).\n  Like the tool-output conflict this is an inconsistent request rather than\n  a concurrent-writer race; fix the client rather than retrying.\n- ``agent_session_already_compact``: there are no complete turns to\n  compact — either nothing new has finished since the transcript's latest\n  checkpoint, or a concurrent request's checkpoint already covers them.\n  Not retryable; the conversation is as compact as it can get.\n- ``agent_session_compaction_conflict``: the conversation changed while it\n  was being compacted; retry.",
)

export type AgentSessionConflictError = typeof AgentSessionConflictErrorSchema.infer

export const AgentSessionDataSchema = type({
  id: 'string',
  title: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  is_ephemeral: 'boolean',
  model: AgentModelSelectionSchema,
  is_active: type('boolean').describe(
    'Whether a response is currently streaming on this session, i.e. its lock has a live (non-stale) heartbeat.',
  ),
  'last_message_id?': type('string | null').describe(
    'The message ID of the most recently persisted transcript message, or null for an empty transcript.',
  ),
})

export type AgentSessionData = typeof AgentSessionDataSchema.infer

export const AgentSessionSummarySchema = type({
  id: 'string',
  title: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  is_ephemeral: 'boolean',
})

export type AgentSessionSummary = typeof AgentSessionSummarySchema.infer

export const AnnotationResultSchema = type({
  'label?': type('string | null').describe('The label assigned by the annotation'),
  'score?': type('number | null').describe('The score assigned by the annotation'),
  'explanation?': type('string | null').describe('Explanation of the annotation result'),
})

export type AnnotationResult = typeof AnnotationResultSchema.infer

export const SessionAnnotationDataSchema = type({
  name: type('string').describe('The name of the annotation'),
  annotator_kind: type("'LLM' | 'CODE' | 'HUMAN' | 'DECISION' | 'AGENT'").describe(
    'The kind of annotator used for the annotation',
  ),
  'result?': type(AnnotationResultSchema).or('null').describe('The result of the annotation'),
  'metadata?': type('unknown | null').describe('Metadata for the annotation'),
  'identifier?': type('string').describe(
    'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
  ),
  session_id: type('string').describe('Session ID'),
})

export type SessionAnnotationData = typeof SessionAnnotationDataSchema.infer

export const AnnotateSessionsRequestBodySchema = type({
  data: type(SessionAnnotationDataSchema).array(),
})

export type AnnotateSessionsRequestBody = typeof AnnotateSessionsRequestBodySchema.infer

export const InsertedSessionAnnotationSchema = type({
  id: type('string').describe('The ID of the inserted session annotation'),
})

export type InsertedSessionAnnotation = typeof InsertedSessionAnnotationSchema.infer

export const AnnotateSessionsResponseBodySchema = type({
  data: type(InsertedSessionAnnotationSchema).array(),
})

export type AnnotateSessionsResponseBody = typeof AnnotateSessionsResponseBodySchema.infer

export const SpanDocumentAnnotationDataSchema = type({
  name: type('string').describe('The name of the annotation'),
  annotator_kind: type("'LLM' | 'CODE' | 'HUMAN' | 'DECISION' | 'AGENT'").describe(
    'The kind of annotator used for the annotation',
  ),
  'result?': type(AnnotationResultSchema).or('null').describe('The result of the annotation'),
  'metadata?': type('unknown | null').describe('Metadata for the annotation'),
  'identifier?': type('string').describe(
    'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
  ),
  span_id: type('string').describe('OpenTelemetry Span ID (hex format w/o 0x prefix)'),
  document_position: type('number.integer').describe(
    'A 0 based index of the document. E.x. the first document during retrieval is 0',
  ),
})

export type SpanDocumentAnnotationData = typeof SpanDocumentAnnotationDataSchema.infer

export const AnnotateSpanDocumentsRequestBodySchema = type({
  data: type(SpanDocumentAnnotationDataSchema).array(),
})

export type AnnotateSpanDocumentsRequestBody = typeof AnnotateSpanDocumentsRequestBodySchema.infer

export const InsertedSpanDocumentAnnotationSchema = type({
  id: type('string').describe('The ID of the inserted span document annotation'),
})

export type InsertedSpanDocumentAnnotation = typeof InsertedSpanDocumentAnnotationSchema.infer

export const AnnotateSpanDocumentsResponseBodySchema = type({
  data: type(InsertedSpanDocumentAnnotationSchema).array(),
})

export type AnnotateSpanDocumentsResponseBody = typeof AnnotateSpanDocumentsResponseBodySchema.infer

export const SpanAnnotationDataSchema = type({
  name: type('string').describe('The name of the annotation'),
  annotator_kind: type("'LLM' | 'CODE' | 'HUMAN' | 'DECISION' | 'AGENT'").describe(
    'The kind of annotator used for the annotation',
  ),
  'result?': type(AnnotationResultSchema).or('null').describe('The result of the annotation'),
  'metadata?': type('unknown | null').describe('Metadata for the annotation'),
  'identifier?': type('string').describe(
    'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
  ),
  span_id: type('string').describe('OpenTelemetry Span ID (hex format w/o 0x prefix)'),
})

export type SpanAnnotationData = typeof SpanAnnotationDataSchema.infer

export const AnnotateSpansRequestBodySchema = type({ data: type(SpanAnnotationDataSchema).array() })

export type AnnotateSpansRequestBody = typeof AnnotateSpansRequestBodySchema.infer

export const InsertedSpanAnnotationSchema = type({
  id: type('string').describe('The ID of the inserted span annotation'),
})

export type InsertedSpanAnnotation = typeof InsertedSpanAnnotationSchema.infer

export const AnnotateSpansResponseBodySchema = type({
  data: type(InsertedSpanAnnotationSchema).array(),
})

export type AnnotateSpansResponseBody = typeof AnnotateSpansResponseBodySchema.infer

export const TraceAnnotationDataSchema = type({
  name: type('string').describe('The name of the annotation'),
  annotator_kind: type("'LLM' | 'CODE' | 'HUMAN' | 'DECISION' | 'AGENT'").describe(
    'The kind of annotator used for the annotation',
  ),
  'result?': type(AnnotationResultSchema).or('null').describe('The result of the annotation'),
  'metadata?': type('unknown | null').describe('Metadata for the annotation'),
  'identifier?': type('string').describe(
    'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
  ),
  trace_id: type('string').describe('OpenTelemetry Trace ID (hex format w/o 0x prefix)'),
})

export type TraceAnnotationData = typeof TraceAnnotationDataSchema.infer

export const AnnotateTracesRequestBodySchema = type({
  data: type(TraceAnnotationDataSchema).array().describe('The trace annotations to be upserted'),
})

export type AnnotateTracesRequestBody = typeof AnnotateTracesRequestBodySchema.infer

export const InsertedTraceAnnotationSchema = type({
  id: type('string').describe('The ID of the inserted trace annotation'),
})

export type InsertedTraceAnnotation = typeof InsertedTraceAnnotationSchema.infer

export const AnnotateTracesResponseBodySchema = type({
  data: type(InsertedTraceAnnotationSchema).array(),
})

export type AnnotateTracesResponseBody = typeof AnnotateTracesResponseBodySchema.infer

export const AnonymousUserSchema = type({ auth_method: "'ANONYMOUS'" })

export type AnonymousUser = typeof AnonymousUserSchema.infer

export const ApiKeySchema = type({
  id: 'string',
  name: 'string',
  'description?': 'string | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type ApiKey = typeof ApiKeySchema.infer

export const ApiKeyDataSchema = type({
  name: type('string').describe('A human-readable name for the API key.'),
  'description?': type('string | null').describe(
    'An optional description of what the API key is for.',
  ),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the API key expires. The key never expires when omitted.'),
})

export type ApiKeyData = typeof ApiKeyDataSchema.infer

export const ApiKeyUserSchema = type({ id: 'string', username: 'string', email: 'string | null' })

export type ApiKeyUser = typeof ApiKeyUserSchema.infer

export const AppContextSchema = type({
  type: "'app'",
  currentDateTime: 'string',
  timeZone: 'string',
  '+': 'reject',
}).describe('Per-turn browser clock context for resolving relative time requests.')

export type AppContext = typeof AppContextSchema.infer

export const OptimizationDirectionSchema = type("'MINIMIZE' | 'MAXIMIZE' | 'NONE'")

export type OptimizationDirection = typeof OptimizationDirectionSchema.infer

export const CategoricalAnnotationValueSchema = type({ label: 'string', 'score?': 'number | null' })

export type CategoricalAnnotationValue = typeof CategoricalAnnotationValueSchema.infer

export const CategoricalAnnotationConfigSchema = type({
  name: 'string',
  type: "'CATEGORICAL'",
  'description?': 'string | null',
  optimization_direction: OptimizationDirectionSchema,
  values: type(CategoricalAnnotationValueSchema).array(),
  id: 'string',
})

export type CategoricalAnnotationConfig = typeof CategoricalAnnotationConfigSchema.infer

export const ContinuousAnnotationConfigSchema = type({
  name: 'string',
  type: "'CONTINUOUS'",
  'description?': 'string | null',
  optimization_direction: OptimizationDirectionSchema,
  'lower_bound?': 'number | null',
  'upper_bound?': 'number | null',
  id: 'string',
})

export type ContinuousAnnotationConfig = typeof ContinuousAnnotationConfigSchema.infer

export const FreeformAnnotationConfigSchema = type({
  name: 'string',
  type: "'FREEFORM'",
  'description?': 'string | null',
  'optimization_direction?': type(OptimizationDirectionSchema).or('null'),
  'threshold?': 'number | null',
  'lower_bound?': 'number | null',
  'upper_bound?': 'number | null',
  id: 'string',
})

export type FreeformAnnotationConfig = typeof FreeformAnnotationConfigSchema.infer

export const AssignAnnotationConfigToProjectResponseBodySchema = type({
  data: type(
    type(type(CategoricalAnnotationConfigSchema).and({ type: "'CATEGORICAL'" })).or(
      type(ContinuousAnnotationConfigSchema).and({ type: "'CONTINUOUS'" }),
    ),
  ).or(type(FreeformAnnotationConfigSchema).and({ type: "'FREEFORM'" })),
})

export type AssignAnnotationConfigToProjectResponseBody =
  typeof AssignAnnotationConfigToProjectResponseBodySchema.infer

export const AssistantMessageMetadataUsageTokensSchema = type({
  prompt: 'number.integer',
  completion: 'number.integer',
  total: 'number.integer',
  '+': 'reject',
})

export type AssistantMessageMetadataUsageTokens =
  typeof AssistantMessageMetadataUsageTokensSchema.infer

export const AssistantMessageMetadataUsageCacheTokenDetailsSchema = type({
  cacheRead: 'number.integer',
  cacheWrite: 'number.integer',
  '+': 'reject',
}).describe(
  "Prompt-cache token counts, mounted as the usage payload's\n``prompt_details`` because cached tokens are a breakdown of the prompt.",
)

export type AssistantMessageMetadataUsageCacheTokenDetails =
  typeof AssistantMessageMetadataUsageCacheTokenDetailsSchema.infer

export const AssistantMessageMetadataUsageSchema = type({
  tokens: AssistantMessageMetadataUsageTokensSchema,
  'promptDetails?': type(AssistantMessageMetadataUsageCacheTokenDetailsSchema).or('null'),
  '+': 'reject',
})

export type AssistantMessageMetadataUsage = typeof AssistantMessageMetadataUsageSchema.infer

export const BuiltInModelProviderSchema = type({
  provider: ModelProviderSchema.describe(
    "The provider family identifier, accepted wherever a built-in model provider is specified (e.g. 'OPENAI').",
  ),
  name: type('string').describe("The human-readable name of the provider family (e.g. 'OpenAI')."),
})

export type BuiltInModelProvider = typeof BuiltInModelProviderSchema.infer

export const CategoricalAnnotationConfigDataSchema = type({
  name: 'string',
  type: "'CATEGORICAL'",
  'description?': 'string | null',
  optimization_direction: OptimizationDirectionSchema,
  values: type(CategoricalAnnotationValueSchema).array(),
})

export type CategoricalAnnotationConfigData = typeof CategoricalAnnotationConfigDataSchema.infer

export const ChatCompletionMessageSchema = type({ 'role?': "'assistant'", content: 'string' })

export type ChatCompletionMessage = typeof ChatCompletionMessageSchema.infer

export const ChatCompletionChoiceSchema = type({
  'index?': 'number.integer',
  message: ChatCompletionMessageSchema,
  finish_reason: 'string',
})

export type ChatCompletionChoice = typeof ChatCompletionChoiceSchema.infer

export const ChatCompletionUsagePromptTokensDetailsSchema = type({
  cached_tokens: 'number.integer',
})

export type ChatCompletionUsagePromptTokensDetails =
  typeof ChatCompletionUsagePromptTokensDetailsSchema.infer

export const ChatCompletionUsageSchema = type({
  prompt_tokens: 'number.integer',
  completion_tokens: 'number.integer',
  total_tokens: 'number.integer',
  'prompt_tokens_details?': type(ChatCompletionUsagePromptTokensDetailsSchema).or('null'),
})

export type ChatCompletionUsage = typeof ChatCompletionUsageSchema.infer

export const ChatCompletionSchema = type({
  id: 'string',
  'object?': "'chat.completion'",
  created: 'number.integer',
  model: 'string',
  choices: type(ChatCompletionChoiceSchema).array(),
  usage: ChatCompletionUsageSchema,
})

export type ChatCompletion = typeof ChatCompletionSchema.infer

export const ChatCompletionErrorDetailSchema = type({
  message: 'string',
  type: 'string',
  'param?': 'string | null',
  'code?': 'string | null',
})

export type ChatCompletionErrorDetail = typeof ChatCompletionErrorDetailSchema.infer

export const ChatCompletionErrorResponseSchema = type({ error: ChatCompletionErrorDetailSchema })

export type ChatCompletionErrorResponse = typeof ChatCompletionErrorResponseSchema.infer

export const ChatCompletionTextPartSchema = type({ type: "'text'", text: 'string' })

export type ChatCompletionTextPart = typeof ChatCompletionTextPartSchema.infer

export const ChatCompletionRequestMessageSchema = type({
  role: "'system' | 'developer' | 'user' | 'assistant'",
  content: type('string').or(type(ChatCompletionTextPartSchema).array()),
})

export type ChatCompletionRequestMessage = typeof ChatCompletionRequestMessageSchema.infer

export const ChatCompletionStreamOptionsSchema = type({ 'include_usage?': 'boolean' })

export type ChatCompletionStreamOptions = typeof ChatCompletionStreamOptionsSchema.infer

export const ProjectUIContextSchema = type({
  type: "'project'",
  projectNodeId: 'string',
  'spanFilter?': 'string | null',
  '+': 'reject',
})

export type ProjectUIContext = typeof ProjectUIContextSchema.infer

export const TraceUIContextSchema = type({
  type: "'trace'",
  projectNodeId: 'string',
  otelTraceId: type('string').and(/^[0-9a-f]{32}$/),
  '+': 'reject',
})

export type TraceUIContext = typeof TraceUIContextSchema.infer

export const SessionUIContextSchema = type({
  type: "'session'",
  projectNodeId: 'string',
  sessionNodeId: 'string',
  '+': 'reject',
})

export type SessionUIContext = typeof SessionUIContextSchema.infer

export const PromptUIContextSchema = type({
  type: "'prompt'",
  promptNodeId: 'string',
  '+': 'reject',
})

export type PromptUIContext = typeof PromptUIContextSchema.infer

export const PromptVersionUIContextSchema = type({
  type: "'prompt_version'",
  promptNodeId: 'string',
  promptVersionNodeId: 'string',
  '+': 'reject',
})

export type PromptVersionUIContext = typeof PromptVersionUIContextSchema.infer

export const SpanUIContextSchema = type({
  type: "'span'",
  'projectNodeId?': 'string | null',
  'spanNodeId?': 'string | null',
  'otelSpanId?': type(type('string').and(/^[0-9a-f]{16}$/)).or('null'),
  '+': 'reject',
})

export type SpanUIContext = typeof SpanUIContextSchema.infer

export const PlaygroundExperimentScaffoldUIContextSchema = type({
  'name?': 'string | null',
  'description?': 'string | null',
  'hasMetadata?': 'boolean',
  '+': 'reject',
})

export type PlaygroundExperimentScaffoldUIContext =
  typeof PlaygroundExperimentScaffoldUIContextSchema.infer

export const PlaygroundBuiltinModelUIContextSchema = type({
  'type?': "'builtin'",
  provider: 'string',
  modelName: 'string',
  '+': 'reject',
})

export type PlaygroundBuiltinModelUIContext = typeof PlaygroundBuiltinModelUIContextSchema.infer

export const PlaygroundCustomProviderModelUIContextSchema = type({
  'type?': "'custom'",
  customProviderId: 'string',
  customProviderName: 'string',
  provider: 'string',
  modelName: 'string',
  '+': 'reject',
})

export type PlaygroundCustomProviderModelUIContext =
  typeof PlaygroundCustomProviderModelUIContextSchema.infer

export const PlaygroundInstanceUIContextSchema = type({
  instanceId: 'number.integer',
  'model?': type(
    type(type(PlaygroundBuiltinModelUIContextSchema).and({ type: "'builtin'" })).or(
      type(PlaygroundCustomProviderModelUIContextSchema).and({ type: "'custom'" }),
    ),
  ).or('null'),
  'experimentId?': 'string | null',
  '+': 'reject',
})

export type PlaygroundInstanceUIContext = typeof PlaygroundInstanceUIContextSchema.infer

export const PlaygroundEvaluatorUIContextSchema = type({
  datasetEvaluatorId: 'string',
  name: 'string',
  kind: "'LLM' | 'CODE' | 'BUILTIN'",
  isBuiltin: 'boolean',
  isApplied: 'boolean',
  '+': 'reject',
})

export type PlaygroundEvaluatorUIContext = typeof PlaygroundEvaluatorUIContextSchema.infer

export const PlaygroundUIContextSchema = type({
  type: "'playground'",
  'recordExperiments?': 'boolean',
  'repetitions?': 'number.integer',
  'nextExperimentScaffold?': type(PlaygroundExperimentScaffoldUIContextSchema).or('null'),
  'instances?': type(PlaygroundInstanceUIContextSchema).array(),
  'evaluators?': type(PlaygroundEvaluatorUIContextSchema).array(),
  '+': 'reject',
})

export type PlaygroundUIContext = typeof PlaygroundUIContextSchema.infer

export const CodeEvaluatorUIContextSchema = type({
  type: "'code_evaluator'",
  'evaluatorNodeId?': 'string | null',
  '+': 'reject',
})

export type CodeEvaluatorUIContext = typeof CodeEvaluatorUIContextSchema.infer

export const LlmEvaluatorUIContextSchema = type({
  type: "'llm_evaluator'",
  'evaluatorNodeId?': 'string | null',
  '+': 'reject',
})

export type LlmEvaluatorUIContext = typeof LlmEvaluatorUIContextSchema.infer

export const DatasetUIContextSchema = type({
  type: "'dataset'",
  datasetNodeId: 'string',
  'datasetVersionNodeId?': 'string | null',
  '+': 'reject',
})

export type DatasetUIContext = typeof DatasetUIContextSchema.infer

export const GraphQLContextSchema = type({
  type: "'graphql'",
  mutationsEnabled: 'boolean',
  '+': 'reject',
}).describe('Deprecated GraphQL mutations opt-in.')

export type GraphQLContext = typeof GraphQLContextSchema.infer

export const WebAccessContextSchema = type({
  type: "'web_access'",
  enabled: 'boolean',
  '+': 'reject',
}).describe("User's per-turn request to expose web search / fetch tools.")

export type WebAccessContext = typeof WebAccessContextSchema.infer

export const SubagentsContextSchema = type({
  type: "'subagents'",
  enabled: 'boolean',
  '+': 'reject',
}).describe("User's per-turn request to expose the subagent-spawning tool.")

export type SubagentsContext = typeof SubagentsContextSchema.infer

export const ChatContextSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(type(AppContextSchema).and({ type: "'app'" })).or(
                          type(ProjectUIContextSchema).and({ type: "'project'" }),
                        ),
                      ).or(type(TraceUIContextSchema).and({ type: "'trace'" })),
                    ).or(type(SessionUIContextSchema).and({ type: "'session'" })),
                  ).or(type(PromptUIContextSchema).and({ type: "'prompt'" })),
                ).or(type(PromptVersionUIContextSchema).and({ type: "'prompt_version'" })),
              ).or(type(SpanUIContextSchema).and({ type: "'span'" })),
            ).or(type(PlaygroundUIContextSchema).and({ type: "'playground'" })),
          ).or(type(CodeEvaluatorUIContextSchema).and({ type: "'code_evaluator'" })),
        ).or(type(LlmEvaluatorUIContextSchema).and({ type: "'llm_evaluator'" })),
      ).or(type(DatasetUIContextSchema).and({ type: "'dataset'" })),
    ).or(type(GraphQLContextSchema).and({ type: "'graphql'" })),
  ).or(type(WebAccessContextSchema).and({ type: "'web_access'" })),
)
  .or(type(SubagentsContextSchema).and({ type: "'subagents'" }))
  .describe('Discriminated union of every UI-state context the agent understands.')

export type ChatContext = typeof ChatContextSchema.infer

export const TurnTraceContextSchema = type({
  traceId: type('string').and(/^[0-9a-f]{32}$/),
  rootSpanId: type('string').and(/^[0-9a-f]{16}$/),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).describe("The trace identity a turn's spans are parented to.")

export type TurnTraceContext = typeof TurnTraceContextSchema.infer

export const PhoenixAssistantMessageMetadataSchema = type({
  type: "'assistant'",
  sessionId: 'string',
  'turnTraceContext?': type(TurnTraceContextSchema).or('null'),
  'usage?': type(AssistantMessageMetadataUsageSchema).or('null'),
  'interrupted?': 'boolean',
  '+': 'reject',
}).describe('The ``phoenix`` metadata namespace of an assistant message.')

export type PhoenixAssistantMessageMetadata = typeof PhoenixAssistantMessageMetadataSchema.infer

export const UIContextsSchema = type({
  'project?': type(ProjectUIContextSchema).or('null'),
  'trace?': type(TraceUIContextSchema).or('null'),
  'session?': type(SessionUIContextSchema).or('null'),
  'span?': type(SpanUIContextSchema).or('null'),
  'prompt?': type(PromptUIContextSchema).or('null'),
  'promptVersion?': type(PromptVersionUIContextSchema).or('null'),
  'dataset?': type(DatasetUIContextSchema).or('null'),
  'playground?': type(PlaygroundUIContextSchema).or('null'),
  'codeEvaluator?': type(CodeEvaluatorUIContextSchema).or('null'),
  'llmEvaluator?': type(LlmEvaluatorUIContextSchema).or('null'),
  '+': 'reject',
})

export type UIContexts = typeof UIContextsSchema.infer

export const PhoenixUserMessageMetadataSchema = type({
  type: "'user'",
  currentDateTime: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  timeZone: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'isCompactionMessage?': 'boolean',
  'uiContexts?': type(UIContextsSchema).or('null'),
  'editPermission?': "'manual' | 'bypass'",
  '+': 'reject',
}).describe('The ``phoenix`` metadata namespace the browser attaches to outgoing\nuser messages.')

export type PhoenixUserMessageMetadata = typeof PhoenixUserMessageMetadataSchema.infer

export const PydanticAIMessageMetadataSchema = type({
  'timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
}).describe(
  "Local pin of pydantic-ai's message-level ``pydantic_ai`` metadata\nnamespace (its private ``_PydanticAIMessageMetadata``), merged into the\nassistant metadata by the stream's metadata chunk.",
)

export type PydanticAIMessageMetadata = typeof PydanticAIMessageMetadataSchema.infer

export const MessageMetadataSchema = type({
  'phoenix?': type(
    type(type(PhoenixAssistantMessageMetadataSchema).and({ type: "'assistant'" })).or(
      type(PhoenixUserMessageMetadataSchema).and({ type: "'user'" }),
    ),
  ).or('null'),
  'pydantic_ai?': type(PydanticAIMessageMetadataSchema).or('null'),
  '+': 'reject',
}).describe('``UIMessage.metadata`` as a registry of namespaces.')

export type MessageMetadata = typeof MessageMetadataSchema.infer

export const TextUIPartSchema = type({
  'type?': "'text'",
  text: 'string',
  'state?': "'streaming' | 'done' | null",
  'providerMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  '+': 'reject',
}).describe('A text part of a message.')

export type TextUIPart = typeof TextUIPartSchema.infer

export const ReasoningUIPartSchema = type({
  'type?': "'reasoning'",
  'id?': 'string | null',
  text: 'string',
  'state?': "'streaming' | 'done' | null",
  'providerMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  '+': 'reject',
}).describe('A reasoning part of a message.')

export type ReasoningUIPart = typeof ReasoningUIPartSchema.infer

export const ToolApprovalRequestedSchema = type({ id: 'string', '+': 'reject' }).describe(
  'Tool approval in requested state (awaiting user response).',
)

export type ToolApprovalRequested = typeof ToolApprovalRequestedSchema.infer

export const ToolApprovalRespondedSchema = type({
  id: 'string',
  approved: 'boolean',
  'reason?': 'string | null',
  '+': 'reject',
}).describe('Tool approval in responded state (user has approved or denied).')

export type ToolApprovalResponded = typeof ToolApprovalRespondedSchema.infer

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema = type({
  type: type('string').and(/^tool-/),
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'input-streaming'",
  'input?': 'unknown | null',
  'rawInput?': 'string | null',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Tool part in input-streaming state.')

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPart =
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema.infer

export const ToolInputAvailablePartSchema = type({
  type: type('string').and(/^tool-/),
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'input-available'",
  'input?': 'unknown | null',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Tool part in input-available state.')

export type ToolInputAvailablePart = typeof ToolInputAvailablePartSchema.infer

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema = type({
  type: type('string').and(/^tool-/),
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'output-available'",
  'input?': 'unknown | null',
  'output?': 'unknown | null',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'resultProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'preliminary?': 'boolean | null',
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Tool part in output-available state.')

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePart =
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema.infer

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema = type({
  type: type('string').and(/^tool-/),
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'output-error'",
  'input?': 'unknown | null',
  'rawInput?': 'unknown | null',
  errorText: 'string',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'resultProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Tool part in output-error state.')

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPart =
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema.infer

export const ToolApprovalRequestedPartSchema = type({
  type: type('string').and(/^tool-/),
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'approval-requested'",
  'input?': 'unknown | null',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Tool part in approval-requested state (awaiting user decision).')

export type ToolApprovalRequestedPart = typeof ToolApprovalRequestedPartSchema.infer

export const ToolApprovalRespondedPartSchema = type({
  type: type('string').and(/^tool-/),
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'approval-responded'",
  'input?': 'unknown | null',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Tool part in approval-responded state (user approved/denied, execution pending).')

export type ToolApprovalRespondedPart = typeof ToolApprovalRespondedPartSchema.infer

export const ToolOutputDeniedPartSchema = type({
  type: type('string').and(/^tool-/),
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'output-denied'",
  'input?': 'unknown | null',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Tool part in output-denied state (tool was denied, terminal state).')

export type ToolOutputDeniedPart = typeof ToolOutputDeniedPartSchema.infer

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema = type(
  {
    'type?': "'dynamic-tool'",
    toolName: 'string',
    toolCallId: 'string',
    'title?': 'string | null',
    'state?': "'input-streaming'",
    'input?': 'unknown | null',
    'rawInput?': 'string | null',
    'providerExecuted?': 'boolean | null',
    'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
    'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
    '+': 'reject',
  },
).describe('Dynamic tool part in input-streaming state.')

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPart =
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema.infer

export const DynamicToolInputAvailablePartSchema = type({
  'type?': "'dynamic-tool'",
  toolName: 'string',
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'input-available'",
  input: 'unknown',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Dynamic tool part in input-available state.')

export type DynamicToolInputAvailablePart = typeof DynamicToolInputAvailablePartSchema.infer

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema =
  type({
    'type?': "'dynamic-tool'",
    toolName: 'string',
    toolCallId: 'string',
    'title?': 'string | null',
    'state?': "'output-available'",
    input: 'unknown',
    output: 'unknown',
    'providerExecuted?': 'boolean | null',
    'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
    'resultProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
    'preliminary?': 'boolean | null',
    'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
    '+': 'reject',
  }).describe('Dynamic tool part in output-available state.')

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePart =
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema.infer

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema = type({
  'type?': "'dynamic-tool'",
  toolName: 'string',
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'output-error'",
  input: 'unknown',
  errorText: 'string',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'resultProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Dynamic tool part in output-error state.')

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPart =
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema.infer

export const DynamicToolApprovalRequestedPartSchema = type({
  'type?': "'dynamic-tool'",
  toolName: 'string',
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'approval-requested'",
  input: 'unknown',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Dynamic tool part in approval-requested state (awaiting user decision).')

export type DynamicToolApprovalRequestedPart = typeof DynamicToolApprovalRequestedPartSchema.infer

export const DynamicToolApprovalRespondedPartSchema = type({
  'type?': "'dynamic-tool'",
  toolName: 'string',
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'approval-responded'",
  input: 'unknown',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe(
  'Dynamic tool part in approval-responded state (user approved/denied, execution pending).',
)

export type DynamicToolApprovalRespondedPart = typeof DynamicToolApprovalRespondedPartSchema.infer

export const DynamicToolOutputDeniedPartSchema = type({
  'type?': "'dynamic-tool'",
  toolName: 'string',
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'output-denied'",
  input: 'unknown',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Dynamic tool part in output-denied state (tool was denied, terminal state).')

export type DynamicToolOutputDeniedPart = typeof DynamicToolOutputDeniedPartSchema.infer

export const SourceUrlUIPartSchema = type({
  'type?': "'source-url'",
  sourceId: 'string',
  url: 'string',
  'title?': 'string | null',
  'providerMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  '+': 'reject',
}).describe('A source part of a message.')

export type SourceUrlUIPart = typeof SourceUrlUIPartSchema.infer

export const SourceDocumentUIPartSchema = type({
  'type?': "'source-document'",
  sourceId: 'string',
  mediaType: 'string',
  title: 'string',
  'filename?': 'string | null',
  'providerMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  '+': 'reject',
}).describe('A document source part of a message.')

export type SourceDocumentUIPart = typeof SourceDocumentUIPartSchema.infer

export const FileUIPartSchema = type({
  'type?': "'file'",
  mediaType: 'string',
  'filename?': 'string | null',
  url: 'string',
  'providerMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  '+': 'reject',
}).describe('A file part of a message.')

export type FileUIPart = typeof FileUIPartSchema.infer

export const DataUIPartSchema = type({
  type: type('string').and(/^data-/),
  'id?': 'string | null',
  data: 'unknown',
  '+': 'reject',
}).describe('Data part with dynamic type based on data name.')

export type DataUIPart = typeof DataUIPartSchema.infer

export const StepStartUIPartSchema = type({ 'type?': "'step-start'", '+': 'reject' }).describe(
  'A step boundary part of a message.',
)

export type StepStartUIPart = typeof StepStartUIPartSchema.infer

export const PhoenixUIMessageSchema = type({
  id: 'string',
  role: "'system' | 'user' | 'assistant'",
  'metadata?': type(MessageMetadataSchema).or('null'),
  parts: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(type(TextUIPartSchema).or(ReasoningUIPartSchema)).or(
                                          PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema,
                                        ),
                                      ).or(ToolInputAvailablePartSchema),
                                    ).or(
                                      PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
                                    ),
                                  ).or(
                                    PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
                                  ),
                                ).or(ToolApprovalRequestedPartSchema),
                              ).or(ToolApprovalRespondedPartSchema),
                            ).or(ToolOutputDeniedPartSchema),
                          ).or(
                            PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema,
                          ),
                        ).or(DynamicToolInputAvailablePartSchema),
                      ).or(
                        PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
                      ),
                    ).or(
                      PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
                    ),
                  ).or(DynamicToolApprovalRequestedPartSchema),
                ).or(DynamicToolApprovalRespondedPartSchema),
              ).or(DynamicToolOutputDeniedPartSchema),
            ).or(SourceUrlUIPartSchema),
          ).or(SourceDocumentUIPartSchema),
        ).or(FileUIPartSchema),
      ).or(DataUIPartSchema),
    ).or(StepStartUIPartSchema),
  ).array(),
  '+': 'reject',
}).describe('``UIMessage`` with metadata narrowed to the Phoenix wire shapes.')

export type PhoenixUIMessage = typeof PhoenixUIMessageSchema.infer

export const ToolApprovalSchema = type({
  toolCallId: 'string',
  approved: type('boolean').describe('Whether the user approved the tool call.'),
}).describe("A user's response to a tool call awaiting approval.")

export type ToolApproval = typeof ToolApprovalSchema.infer

export const ChatRequestCredentialSchema = type({
  key: type("'GITHUB_PERSONAL_ACCESS_TOKEN'").describe("The credential's secret-key name."),
  value: 'string',
}).describe(
  'One client-held credential riding the request for the duration of a turn.\n\nThe value is ephemeral: it is injected server-side as transport auth for\nthe matching integration and is never persisted, traced, or echoed. It is\ntop-level on the request body — never part of the message — so it cannot\nreach the session transcript.',
)

export type ChatRequestCredential = typeof ChatRequestCredentialSchema.infer

export const ChatRequestBodySchema = type({
  headless: type('boolean').describe(
    'Whether a headless client (terminal or scripted) is driving the turn, as opposed to the browser assistant. Selects the agent configuration the turn runs on.',
  ),
  'contexts?': type(ChatContextSchema).array(),
  'editPermission?': "'manual' | 'bypass'",
  'requestedSkills?': type('string[]').describe(
    "Skills the user explicitly requested via the prompt's slash-command affordance. The server force-loads each available skill by injecting a synthetic load_skill tool call/result at the tail of the message history. Unknown or context-unavailable names are ignored.",
  ),
  model: AgentModelSelectionSchema.describe(
    "The model the client believes the session is set to. This is a precondition, not an instruction: the turn always runs on the session's persisted selection, and a mismatch is rejected with HTTP 409 and code ``agent_session_model_stale`` rather than silently running on — or switching to — an unexpected model. Change the session's model with ``PATCH .../agent_sessions/{session_id}``.",
  ),
  'trigger?': "'submit-message'",
  id: 'string',
  'message?': type(PhoenixUIMessageSchema)
    .or('null')
    .describe(
      "The turn's new user message to append. May be omitted for client-tool continuation, where ``toolOutputs`` resolve the trailing assistant message's pending tool calls instead.",
    ),
  'toolOutputs?': type(
    type(
      type(
        type(PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema).or(
          PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
        ),
      ).or(PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema),
    ).or(PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema),
  )
    .array()
    .describe(
      "Client-executed tool results for pending tool calls on the transcript's trailing assistant message, matched by ``toolCallId``. Submitted alone they continue the assistant turn; submitted with ``message`` they resolve dangling tool calls before the new user turn runs.",
    ),
  'toolApprovals?': type(ToolApprovalSchema)
    .array()
    .describe(
      'Responses to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Cannot be combined with ``message``.',
    ),
  'lastMessageId?': type('string | null').describe(
    'The id of the last transcript message the client has rendered, used for optimistic concurrency. Omit when the session has no messages; required (and validated against the persisted transcript) once it does. On mismatch the server rejects the send with HTTP 409 and code ``agent_session_messages_stale`` — the client should refetch the session before retrying.',
  ),
  'credentials?': type(ChatRequestCredentialSchema)
    .array()
    .describe(
      "Client-held credentials for optional integrations (e.g. the user's own GitHub personal access token under the key ``GITHUB_PERSONAL_ACCESS_TOKEN``), used only for the duration of the turn and never persisted. Unknown keys are rejected.",
    ),
  'recordLocalTraces?': 'boolean',
  'exportRemoteTraces?': 'boolean',
  'instrumentUserId?': type('boolean').describe(
    "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
  ),
}).describe('Assistant chat submit request payload.')

export type ChatRequestBody = typeof ChatRequestBodySchema.infer

export const CompactAgentSessionRequestBodySchema = type({
  model: AgentModelSelectionSchema.describe(
    "The model the client believes the session is set to. As on the chat route this is a precondition: the summary is generated with the session's persisted selection, and a mismatch is rejected with HTTP 409 and code ``agent_session_model_stale``.",
  ),
}).describe('Request a model-generated checkpoint for a persisted conversation.')

export type CompactAgentSessionRequestBody = typeof CompactAgentSessionRequestBodySchema.infer

export const CompactAgentSessionResponseBodySchema = type({
  data: PhoenixUIMessageSchema,
}).describe(
  "The checkpoint message this request created. A 200 always means a new\ncheckpoint was persisted; every other outcome is an HTTP 409 whose body's\n``code`` says why (see ``AgentSessionConflictError``).",
)

export type CompactAgentSessionResponseBody = typeof CompactAgentSessionResponseBodySchema.infer

export const ContinuousAnnotationConfigDataSchema = type({
  name: 'string',
  type: "'CONTINUOUS'",
  'description?': 'string | null',
  optimization_direction: OptimizationDirectionSchema,
  'lower_bound?': 'number | null',
  'upper_bound?': 'number | null',
})

export type ContinuousAnnotationConfigData = typeof ContinuousAnnotationConfigDataSchema.infer

export const CreateAgentSessionRequestBodySchema = type({
  model: AgentModelSelectionSchema,
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Optional initial title.'),
  'is_ephemeral?': type('boolean').describe(
    'Whether the session should expire after a period of inactivity.',
  ),
}).describe('Request body for creating a persisted agent session.')

export type CreateAgentSessionRequestBody = typeof CreateAgentSessionRequestBodySchema.infer

export const CreatedAgentSessionSchema = type({
  id: type('string').describe(
    "The session's GlobalID — the ``session_id`` the chat route expects.",
  ),
})

export type CreatedAgentSession = typeof CreatedAgentSessionSchema.infer

export const CreateAgentSessionResponseBodySchema = type({ data: CreatedAgentSessionSchema })

export type CreateAgentSessionResponseBody = typeof CreateAgentSessionResponseBodySchema.infer

export const FreeformAnnotationConfigDataSchema = type({
  name: 'string',
  type: "'FREEFORM'",
  'description?': 'string | null',
  'optimization_direction?': type(OptimizationDirectionSchema).or('null'),
  'threshold?': 'number | null',
  'lower_bound?': 'number | null',
  'upper_bound?': 'number | null',
})

export type FreeformAnnotationConfigData = typeof FreeformAnnotationConfigDataSchema.infer

export const CreateAnnotationConfigDataSchema = type(
  type(type(CategoricalAnnotationConfigDataSchema).and({ type: "'CATEGORICAL'" })).or(
    type(ContinuousAnnotationConfigDataSchema).and({ type: "'CONTINUOUS'" }),
  ),
).or(type(FreeformAnnotationConfigDataSchema).and({ type: "'FREEFORM'" }))

export type CreateAnnotationConfigData = typeof CreateAnnotationConfigDataSchema.infer

export const CreateAnnotationConfigResponseBodySchema = type({
  data: type(
    type(type(CategoricalAnnotationConfigSchema).and({ type: "'CATEGORICAL'" })).or(
      type(ContinuousAnnotationConfigSchema).and({ type: "'CONTINUOUS'" }),
    ),
  ).or(type(FreeformAnnotationConfigSchema).and({ type: "'FREEFORM'" })),
})

export type CreateAnnotationConfigResponseBody =
  typeof CreateAnnotationConfigResponseBodySchema.infer

export const CreateApiKeyRequestBodySchema = type({ data: ApiKeyDataSchema })

export type CreateApiKeyRequestBody = typeof CreateApiKeyRequestBodySchema.infer

export const CreatedApiKeySchema = type({
  id: 'string',
  name: 'string',
  'description?': 'string | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  key: type('string').describe(
    'The API key. This is the only time it is returned; it cannot be recovered from the listing endpoints.',
  ),
})

export type CreatedApiKey = typeof CreatedApiKeySchema.infer

export const CreateApiKeyResponseBodySchema = type({ data: CreatedApiKeySchema })

export type CreateApiKeyResponseBody = typeof CreateApiKeyResponseBodySchema.infer

export const CreateChatCompletionRequestBodySchema = type({
  model: type('string').describe(
    "Model must be '{provider}:{model_name}' for a built-in provider (one of anthropic, aws, azure_openai, cerebras, deepseek, fireworks, google, groq, meta, minimax, moonshot, ollama, openai, perplexity, together, xai, zai) or 'custom:{provider_id}:{model_name}' for a stored custom provider, e.g. 'openai:gpt-4o' or 'anthropic:claude-sonnet-4-5'.",
  ),
  messages: type(type(ChatCompletionRequestMessageSchema).array()).and(type('unknown[] >= 1')),
  'stream?': 'boolean',
  'temperature?': 'number | null',
  'top_p?': 'number | null',
  'max_tokens?': 'number.integer | null',
  'max_completion_tokens?': 'number.integer | null',
  'stop?': 'string | string[] | null',
  'frequency_penalty?': 'number | null',
  'presence_penalty?': 'number | null',
  'seed?': 'number.integer | null',
  'n?': 'number.integer | null',
  'stream_options?': type(ChatCompletionStreamOptionsSchema).or('null'),
  'tools?': 'unknown[] | null',
  'tool_choice?': 'unknown | null',
  'response_format?': 'unknown | null',
})

export type CreateChatCompletionRequestBody = typeof CreateChatCompletionRequestBodySchema.infer

export const CreateDatasetLabelRequestBodySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the dataset label'),
  color: type('string')
    .and(/^#([0-9a-f]{6})$/)
    .describe("A lowercase hex color code (e.g. '#00cc88') used to display the label"),
  'description?': type('string | null').describe('An optional description of the dataset label'),
})

export type CreateDatasetLabelRequestBody = typeof CreateDatasetLabelRequestBodySchema.infer

export const CreateDatasetLabelResponseBodySchema = type({ data: DatasetLabelSchema })

export type CreateDatasetLabelResponseBody = typeof CreateDatasetLabelResponseBodySchema.infer

export const CreateDatasetSplitRequestBodySchema = type({
  name: type('string').describe('A unique name for the split.'),
  'description?': type('string | null').describe('An optional description of the split.'),
  'color?': type('string | null').describe(
    'An optional hex color for the split (e.g. #33c5e8). Omit for a default.',
  ),
  'metadata?': type('unknown').describe('Arbitrary JSON metadata for the split.'),
  'example_ids?': type('string[]').describe(
    'Optional dataset example identifiers (GlobalIDs or user-provided IDs) to seed the split with. Each example must belong to this dataset. Omit to create an empty split.',
  ),
})

export type CreateDatasetSplitRequestBody = typeof CreateDatasetSplitRequestBodySchema.infer

export const DatasetSplitSchema = type({
  id: 'string',
  name: 'string',
  description: 'string | null',
  color: 'string',
  metadata: 'unknown',
  example_count: 'number.integer',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DatasetSplit = typeof DatasetSplitSchema.infer

export const CreateDatasetSplitResponseBodySchema = type({ data: DatasetSplitSchema })

export type CreateDatasetSplitResponseBody = typeof CreateDatasetSplitResponseBodySchema.infer

export const CreateExperimentRequestBodySchema = type({
  'name?': type('string | null').describe(
    'Name of the experiment (if omitted, a random name will be generated)',
  ),
  'description?': type('string | null').describe('An optional description of the experiment'),
  'metadata?': type('unknown | null').describe('Metadata for the experiment'),
  'version_id?': type('string | null').describe(
    'ID of the dataset version over which the experiment will be run (if omitted, the latest version will be used)',
  ),
  'splits?': type('string[] | null').describe(
    'List of dataset split identifiers (GlobalIDs or names) to filter by',
  ),
  'repetitions?': type('number.integer').describe(
    'Number of times the experiment should be repeated for each example',
  ),
}).describe('Details of the experiment to be created')

export type CreateExperimentRequestBody = typeof CreateExperimentRequestBodySchema.infer

export const ExperimentSchema = type({
  id: type('string').describe('The ID of the experiment'),
  dataset_id: type('string').describe('The ID of the dataset associated with the experiment'),
  dataset_version_id: type('string').describe(
    'The ID of the dataset version associated with the experiment',
  ),
  name: type('string').describe('The name of the experiment'),
  description: type('string | null').describe('The description of the experiment'),
  repetitions: type('number.integer > 0').describe('Number of times the experiment is repeated'),
  metadata: type('unknown').describe('Metadata of the experiment'),
  project_name: type('string | null').describe(
    'The name of the project associated with the experiment',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation timestamp of the experiment'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last update timestamp of the experiment'),
  example_count: type('number.integer').describe('Number of examples in the experiment'),
  successful_run_count: type('number.integer').describe(
    'Number of successful runs in the experiment',
  ),
  failed_run_count: type('number.integer').describe('Number of failed runs in the experiment'),
  missing_run_count: type('number.integer').describe(
    'Number of missing (not yet executed) runs in the experiment',
  ),
})

export type Experiment = typeof ExperimentSchema.infer

export const CreateExperimentResponseBodySchema = type({ data: ExperimentSchema })

export type CreateExperimentResponseBody = typeof CreateExperimentResponseBodySchema.infer

export const CreateExperimentRunRequestBodySchema = type({
  dataset_example_id: type('string').describe(
    'The ID of the dataset example used in the experiment run',
  ),
  output: type('unknown').describe('The output of the experiment task'),
  repetition_number: type('number.integer > 0').describe(
    'The repetition number of the experiment run',
  ),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the experiment run'),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of the experiment run'),
  'trace_id?': type('string | null').describe('The ID of the corresponding trace (if one exists)'),
  'error?': type('string | null').describe(
    'Optional error message if the experiment run encountered an error',
  ),
})

export type CreateExperimentRunRequestBody = typeof CreateExperimentRunRequestBodySchema.infer

export const CreateExperimentRunResponseBodyDataSchema = type({
  id: type('string').describe('The ID of the newly created experiment run'),
})

export type CreateExperimentRunResponseBodyData =
  typeof CreateExperimentRunResponseBodyDataSchema.infer

export const CreateExperimentRunResponseBodySchema = type({
  data: CreateExperimentRunResponseBodyDataSchema,
})

export type CreateExperimentRunResponseBody = typeof CreateExperimentRunResponseBodySchema.infer

export const CreateProjectRequestBodySchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'description?': 'string | null',
})

export type CreateProjectRequestBody = typeof CreateProjectRequestBodySchema.infer

export const ProjectSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'description?': 'string | null',
  id: 'string',
})

export type Project = typeof ProjectSchema.infer

export const CreateProjectResponseBodySchema = type({ data: ProjectSchema })

export type CreateProjectResponseBody = typeof CreateProjectResponseBodySchema.infer

export const IdentifierSchema = type('string').and(/^[a-z0-9]([_a-z0-9-]*[a-z0-9])?$/)

export type Identifier = typeof IdentifierSchema.infer

export const PromptDataSchema = type({
  name: IdentifierSchema,
  'description?': 'string | null',
  'source_prompt_id?': 'string | null',
  'metadata?': 'unknown | null',
})

export type PromptData = typeof PromptDataSchema.infer

export const TextContentPartSchema = type({ type: "'text'", text: 'string', '+': 'reject' })

export type TextContentPart = typeof TextContentPartSchema.infer

export const ToolCallFunctionSchema = type({
  type: "'function'",
  name: 'string',
  arguments: 'string',
  '+': 'reject',
})

export type ToolCallFunction = typeof ToolCallFunctionSchema.infer

export const ToolCallContentPartSchema = type({
  type: "'tool_call'",
  tool_call_id: 'string',
  tool_call: type(ToolCallFunctionSchema).and({ type: "'function'" }),
  '+': 'reject',
})

export type ToolCallContentPart = typeof ToolCallContentPartSchema.infer

export const ToolResultContentPartSchema = type({
  type: "'tool_result'",
  tool_call_id: 'string',
  tool_result: 'boolean | number.integer | number | string | unknown | unknown[] | null',
  '+': 'reject',
})

export type ToolResultContentPart = typeof ToolResultContentPartSchema.infer

export const PromptMessageSchema = type({
  role: "'user' | 'assistant' | 'model' | 'ai' | 'tool' | 'system' | 'developer'",
  content: type('string').or(
    type(
      type(
        type(
          type(type(TextContentPartSchema).and({ type: "'text'" })).or(
            type(ToolCallContentPartSchema).and({ type: "'tool_call'" }),
          ),
        ).or(type(ToolResultContentPartSchema).and({ type: "'tool_result'" })),
      ).array(),
    ).and(type('unknown[] >= 1')),
  ),
  '+': 'reject',
})

export type PromptMessage = typeof PromptMessageSchema.infer

export const PromptChatTemplateSchema = type({
  type: "'chat'",
  messages: type(PromptMessageSchema).array(),
  '+': 'reject',
})

export type PromptChatTemplate = typeof PromptChatTemplateSchema.infer

export const PromptStringTemplateSchema = type({
  type: "'string'",
  template: 'string',
  '+': 'reject',
})

export type PromptStringTemplate = typeof PromptStringTemplateSchema.infer

export const PromptTemplateTypeSchema = type("'STR' | 'CHAT'")

export type PromptTemplateType = typeof PromptTemplateTypeSchema.infer

export const PromptTemplateFormatSchema = type("'MUSTACHE' | 'F_STRING' | 'NONE'")

export type PromptTemplateFormat = typeof PromptTemplateFormatSchema.infer

export const PromptOpenAIInvocationParametersContentSchema = type({
  'temperature?': 'number',
  'max_tokens?': 'number.integer',
  'max_completion_tokens?': 'number.integer',
  'frequency_penalty?': 'number',
  'presence_penalty?': 'number',
  'top_p?': 'number',
  'seed?': 'number.integer',
  'stop?': 'string[]',
  'reasoning_effort?': "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'",
  'extra_body?': 'unknown',
  '+': 'reject',
})

export type PromptOpenAIInvocationParametersContent =
  typeof PromptOpenAIInvocationParametersContentSchema.infer

export const PromptOpenAIInvocationParametersSchema = type({
  type: "'openai'",
  openai: PromptOpenAIInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptOpenAIInvocationParameters = typeof PromptOpenAIInvocationParametersSchema.infer

export const PromptAzureOpenAIInvocationParametersContentSchema = type({
  'temperature?': 'number',
  'max_tokens?': 'number.integer',
  'max_completion_tokens?': 'number.integer',
  'frequency_penalty?': 'number',
  'presence_penalty?': 'number',
  'top_p?': 'number',
  'seed?': 'number.integer',
  'stop?': 'string[]',
  'reasoning_effort?': "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'",
  'extra_body?': 'unknown',
  '+': 'reject',
})

export type PromptAzureOpenAIInvocationParametersContent =
  typeof PromptAzureOpenAIInvocationParametersContentSchema.infer

export const PromptAzureOpenAIInvocationParametersSchema = type({
  type: "'azure_openai'",
  azure_openai: PromptAzureOpenAIInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptAzureOpenAIInvocationParameters =
  typeof PromptAzureOpenAIInvocationParametersSchema.infer

export const PromptAnthropicOutputConfigSchema = type({
  'effort?': "'low' | 'medium' | 'high' | 'xhigh' | 'max'",
  '+': 'reject',
})

export type PromptAnthropicOutputConfig = typeof PromptAnthropicOutputConfigSchema.infer

export const PromptAnthropicThinkingConfigDisabledSchema = type({
  type: "'disabled'",
  '+': 'reject',
})

export type PromptAnthropicThinkingConfigDisabled =
  typeof PromptAnthropicThinkingConfigDisabledSchema.infer

export const PromptAnthropicThinkingConfigEnabledSchema = type({
  type: "'enabled'",
  budget_tokens: 'number.integer >= 1024',
  'display?': "'summarized' | 'omitted'",
  '+': 'reject',
})

export type PromptAnthropicThinkingConfigEnabled =
  typeof PromptAnthropicThinkingConfigEnabledSchema.infer

export const PromptAnthropicThinkingConfigAdaptiveSchema = type({
  type: "'adaptive'",
  'display?': "'summarized' | 'omitted'",
  '+': 'reject',
})

export type PromptAnthropicThinkingConfigAdaptive =
  typeof PromptAnthropicThinkingConfigAdaptiveSchema.infer

export const PromptAnthropicInvocationParametersContentSchema = type({
  max_tokens: 'number.integer',
  'temperature?': 'number',
  'top_p?': 'number',
  'stop_sequences?': 'string[]',
  'output_config?': PromptAnthropicOutputConfigSchema,
  'thinking?': type(
    type(type(PromptAnthropicThinkingConfigDisabledSchema).and({ type: "'disabled'" })).or(
      type(PromptAnthropicThinkingConfigEnabledSchema).and({ type: "'enabled'" }),
    ),
  ).or(type(PromptAnthropicThinkingConfigAdaptiveSchema).and({ type: "'adaptive'" })),
  'extra_body?': 'unknown',
  '+': 'reject',
})

export type PromptAnthropicInvocationParametersContent =
  typeof PromptAnthropicInvocationParametersContentSchema.infer

export const PromptAnthropicInvocationParametersSchema = type({
  type: "'anthropic'",
  anthropic: PromptAnthropicInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptAnthropicInvocationParameters =
  typeof PromptAnthropicInvocationParametersSchema.infer

export const PromptGoogleThinkingConfigSchema = type({
  'thinking_budget?': 'number.integer',
  'thinking_level?': "'minimal' | 'low' | 'medium' | 'high'",
  'include_thoughts?': 'boolean',
  '+': 'reject',
})

export type PromptGoogleThinkingConfig = typeof PromptGoogleThinkingConfigSchema.infer

export const PromptGoogleInvocationParametersContentSchema = type({
  'temperature?': 'number',
  'max_output_tokens?': 'number.integer',
  'stop_sequences?': 'string[]',
  'presence_penalty?': 'number',
  'frequency_penalty?': 'number',
  'top_p?': 'number',
  'top_k?': 'number.integer',
  'thinking_config?': PromptGoogleThinkingConfigSchema,
  '+': 'reject',
})

export type PromptGoogleInvocationParametersContent =
  typeof PromptGoogleInvocationParametersContentSchema.infer

export const PromptGoogleInvocationParametersSchema = type({
  type: "'google'",
  google: PromptGoogleInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptGoogleInvocationParameters = typeof PromptGoogleInvocationParametersSchema.infer

export const PromptDeepSeekInvocationParametersContentSchema = type({
  'temperature?': 'number',
  'max_tokens?': 'number.integer',
  'max_completion_tokens?': 'number.integer',
  'frequency_penalty?': 'number',
  'presence_penalty?': 'number',
  'top_p?': 'number',
  'seed?': 'number.integer',
  'stop?': 'string[]',
  'reasoning_effort?': "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'",
  'extra_body?': 'unknown',
  '+': 'reject',
})

export type PromptDeepSeekInvocationParametersContent =
  typeof PromptDeepSeekInvocationParametersContentSchema.infer

export const PromptDeepSeekInvocationParametersSchema = type({
  type: "'deepseek'",
  deepseek: PromptDeepSeekInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptDeepSeekInvocationParameters =
  typeof PromptDeepSeekInvocationParametersSchema.infer

export const PromptXAIInvocationParametersContentSchema = type({
  'temperature?': 'number',
  'max_tokens?': 'number.integer',
  'max_completion_tokens?': 'number.integer',
  'frequency_penalty?': 'number',
  'presence_penalty?': 'number',
  'top_p?': 'number',
  'seed?': 'number.integer',
  'stop?': 'string[]',
  'reasoning_effort?': "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'",
  'extra_body?': 'unknown',
  '+': 'reject',
})

export type PromptXAIInvocationParametersContent =
  typeof PromptXAIInvocationParametersContentSchema.infer

export const PromptXAIInvocationParametersSchema = type({
  type: "'xai'",
  xai: PromptXAIInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptXAIInvocationParameters = typeof PromptXAIInvocationParametersSchema.infer

export const PromptOllamaInvocationParametersContentSchema = type({
  'temperature?': 'number',
  'max_tokens?': 'number.integer',
  'max_completion_tokens?': 'number.integer',
  'frequency_penalty?': 'number',
  'presence_penalty?': 'number',
  'top_p?': 'number',
  'seed?': 'number.integer',
  'stop?': 'string[]',
  'reasoning_effort?': "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'",
  'extra_body?': 'unknown',
  '+': 'reject',
})

export type PromptOllamaInvocationParametersContent =
  typeof PromptOllamaInvocationParametersContentSchema.infer

export const PromptOllamaInvocationParametersSchema = type({
  type: "'ollama'",
  ollama: PromptOllamaInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptOllamaInvocationParameters = typeof PromptOllamaInvocationParametersSchema.infer

export const PromptAwsInvocationParametersContentSchema = type({
  'max_tokens?': 'number.integer',
  'temperature?': 'number',
  'top_p?': 'number',
  'stop_sequences?': 'string[]',
  '+': 'reject',
})

export type PromptAwsInvocationParametersContent =
  typeof PromptAwsInvocationParametersContentSchema.infer

export const PromptAwsInvocationParametersSchema = type({
  type: "'aws'",
  aws: PromptAwsInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptAwsInvocationParameters = typeof PromptAwsInvocationParametersSchema.infer

export const PromptCerebrasInvocationParametersContentSchema = type({
  'temperature?': 'number',
  'max_tokens?': 'number.integer',
  'max_completion_tokens?': 'number.integer',
  'frequency_penalty?': 'number',
  'presence_penalty?': 'number',
  'top_p?': 'number',
  'seed?': 'number.integer',
  'stop?': 'string[]',
  'reasoning_effort?': "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'",
  'extra_body?': 'unknown',
  '+': 'reject',
})

export type PromptCerebrasInvocationParametersContent =
  typeof PromptCerebrasInvocationParametersContentSchema.infer

export const PromptCerebrasInvocationParametersSchema = type({
  type: "'cerebras'",
  cerebras: PromptCerebrasInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptCerebrasInvocationParameters =
  typeof PromptCerebrasInvocationParametersSchema.infer

export const PromptFireworksInvocationParametersContentSchema = type({
  'temperature?': 'number',
  'max_tokens?': 'number.integer',
  'max_completion_tokens?': 'number.integer',
  'frequency_penalty?': 'number',
  'presence_penalty?': 'number',
  'top_p?': 'number',
  'seed?': 'number.integer',
  'stop?': 'string[]',
  'reasoning_effort?': "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'",
  'extra_body?': 'unknown',
  '+': 'reject',
})

export type PromptFireworksInvocationParametersContent =
  typeof PromptFireworksInvocationParametersContentSchema.infer

export const PromptFireworksInvocationParametersSchema = type({
  type: "'fireworks'",
  fireworks: PromptFireworksInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptFireworksInvocationParameters =
  typeof PromptFireworksInvocationParametersSchema.infer

export const PromptGroqInvocationParametersContentSchema = type({
  'temperature?': 'number',
  'max_tokens?': 'number.integer',
  'max_completion_tokens?': 'number.integer',
  'frequency_penalty?': 'number',
  'presence_penalty?': 'number',
  'top_p?': 'number',
  'seed?': 'number.integer',
  'stop?': 'string[]',
  'reasoning_effort?': "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'",
  'extra_body?': 'unknown',
  '+': 'reject',
})

export type PromptGroqInvocationParametersContent =
  typeof PromptGroqInvocationParametersContentSchema.infer

export const PromptGroqInvocationParametersSchema = type({
  type: "'groq'",
  groq: PromptGroqInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptGroqInvocationParameters = typeof PromptGroqInvocationParametersSchema.infer

export const PromptMoonshotInvocationParametersContentSchema = type({
  'temperature?': 'number',
  'max_tokens?': 'number.integer',
  'max_completion_tokens?': 'number.integer',
  'frequency_penalty?': 'number',
  'presence_penalty?': 'number',
  'top_p?': 'number',
  'seed?': 'number.integer',
  'stop?': 'string[]',
  'reasoning_effort?': "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'",
  'extra_body?': 'unknown',
  '+': 'reject',
})

export type PromptMoonshotInvocationParametersContent =
  typeof PromptMoonshotInvocationParametersContentSchema.infer

export const PromptMoonshotInvocationParametersSchema = type({
  type: "'moonshot'",
  moonshot: PromptMoonshotInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptMoonshotInvocationParameters =
  typeof PromptMoonshotInvocationParametersSchema.infer

export const PromptPerplexityInvocationParametersContentSchema = type({
  'temperature?': 'number',
  'max_tokens?': 'number.integer',
  'max_completion_tokens?': 'number.integer',
  'frequency_penalty?': 'number',
  'presence_penalty?': 'number',
  'top_p?': 'number',
  'seed?': 'number.integer',
  'stop?': 'string[]',
  'reasoning_effort?': "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'",
  'extra_body?': 'unknown',
  '+': 'reject',
})

export type PromptPerplexityInvocationParametersContent =
  typeof PromptPerplexityInvocationParametersContentSchema.infer

export const PromptPerplexityInvocationParametersSchema = type({
  type: "'perplexity'",
  perplexity: PromptPerplexityInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptPerplexityInvocationParameters =
  typeof PromptPerplexityInvocationParametersSchema.infer

export const PromptTogetherInvocationParametersContentSchema = type({
  'temperature?': 'number',
  'max_tokens?': 'number.integer',
  'max_completion_tokens?': 'number.integer',
  'frequency_penalty?': 'number',
  'presence_penalty?': 'number',
  'top_p?': 'number',
  'seed?': 'number.integer',
  'stop?': 'string[]',
  'reasoning_effort?': "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'",
  'extra_body?': 'unknown',
  '+': 'reject',
})

export type PromptTogetherInvocationParametersContent =
  typeof PromptTogetherInvocationParametersContentSchema.infer

export const PromptTogetherInvocationParametersSchema = type({
  type: "'together'",
  together: PromptTogetherInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptTogetherInvocationParameters =
  typeof PromptTogetherInvocationParametersSchema.infer

export const PromptZAIInvocationParametersContentSchema = type({
  'temperature?': 'number',
  'max_tokens?': 'number.integer',
  'max_completion_tokens?': 'number.integer',
  'frequency_penalty?': 'number',
  'presence_penalty?': 'number',
  'top_p?': 'number',
  'seed?': 'number.integer',
  'stop?': 'string[]',
  'reasoning_effort?': "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'",
  'extra_body?': 'unknown',
  '+': 'reject',
})

export type PromptZAIInvocationParametersContent =
  typeof PromptZAIInvocationParametersContentSchema.infer

export const PromptZAIInvocationParametersSchema = type({
  type: "'zai'",
  zai: PromptZAIInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptZAIInvocationParameters = typeof PromptZAIInvocationParametersSchema.infer

export const PromptMetaInvocationParametersContentSchema = type({
  'temperature?': 'number',
  'max_tokens?': 'number.integer',
  'max_completion_tokens?': 'number.integer',
  'frequency_penalty?': 'number',
  'presence_penalty?': 'number',
  'top_p?': 'number',
  'seed?': 'number.integer',
  'stop?': 'string[]',
  'reasoning_effort?': "'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh'",
  'extra_body?': 'unknown',
  '+': 'reject',
})

export type PromptMetaInvocationParametersContent =
  typeof PromptMetaInvocationParametersContentSchema.infer

export const PromptMetaInvocationParametersSchema = type({
  type: "'meta'",
  meta: PromptMetaInvocationParametersContentSchema,
  '+': 'reject',
})

export type PromptMetaInvocationParameters = typeof PromptMetaInvocationParametersSchema.infer

export const PromptToolFunctionDefinitionSchema = type({
  name: 'string',
  'description?': 'string',
  'parameters?': 'unknown',
  'strict?': 'boolean',
  '+': 'reject',
})

export type PromptToolFunctionDefinition = typeof PromptToolFunctionDefinitionSchema.infer

export const PromptToolFunctionSchema = type({
  type: "'function'",
  function: PromptToolFunctionDefinitionSchema,
  '+': 'reject',
})

export type PromptToolFunction = typeof PromptToolFunctionSchema.infer

export const PromptToolRawSchema = type({ type: "'raw'", raw: 'unknown', '+': 'reject' })

export type PromptToolRaw = typeof PromptToolRawSchema.infer

export const PromptToolChoiceNoneSchema = type({ type: "'none'", '+': 'reject' })

export type PromptToolChoiceNone = typeof PromptToolChoiceNoneSchema.infer

export const PromptToolChoiceZeroOrMoreSchema = type({ type: "'zero_or_more'", '+': 'reject' })

export type PromptToolChoiceZeroOrMore = typeof PromptToolChoiceZeroOrMoreSchema.infer

export const PromptToolChoiceOneOrMoreSchema = type({ type: "'one_or_more'", '+': 'reject' })

export type PromptToolChoiceOneOrMore = typeof PromptToolChoiceOneOrMoreSchema.infer

export const PromptToolChoiceSpecificFunctionToolSchema = type({
  type: "'specific_function'",
  function_name: 'string',
  '+': 'reject',
})

export type PromptToolChoiceSpecificFunctionTool =
  typeof PromptToolChoiceSpecificFunctionToolSchema.infer

export const PromptToolsSchema = type({
  type: "'tools'",
  tools: type(
    type(
      type(type(PromptToolFunctionSchema).and({ type: "'function'" })).or(
        type(PromptToolRawSchema).and({ type: "'raw'" }),
      ),
    ).array(),
  ).and(type('unknown[] >= 1')),
  'tool_choice?': type(
    type(
      type(type(PromptToolChoiceNoneSchema).and({ type: "'none'" })).or(
        type(PromptToolChoiceZeroOrMoreSchema).and({ type: "'zero_or_more'" }),
      ),
    ).or(type(PromptToolChoiceOneOrMoreSchema).and({ type: "'one_or_more'" })),
  ).or(type(PromptToolChoiceSpecificFunctionToolSchema).and({ type: "'specific_function'" })),
  'disable_parallel_tool_calls?': 'boolean',
  '+': 'reject',
})

export type PromptTools = typeof PromptToolsSchema.infer

export const PromptResponseFormatJSONSchemaDefinitionSchema = type({
  name: 'string',
  'description?': 'string',
  'schema?': 'unknown',
  'strict?': 'boolean',
  '+': 'reject',
})

export type PromptResponseFormatJSONSchemaDefinition =
  typeof PromptResponseFormatJSONSchemaDefinitionSchema.infer

export const PromptResponseFormatJSONSchemaSchema = type({
  type: "'json_schema'",
  json_schema: PromptResponseFormatJSONSchemaDefinitionSchema,
  '+': 'reject',
})

export type PromptResponseFormatJSONSchema = typeof PromptResponseFormatJSONSchemaSchema.infer

export const PromptVersionDataSchema = type({
  'description?': 'string | null',
  'metadata?': type('unknown').describe('Arbitrary JSON metadata for the prompt version.'),
  model_provider: ModelProviderSchema,
  model_name: 'string',
  template: type(type(PromptChatTemplateSchema).and({ type: "'chat'" })).or(
    type(PromptStringTemplateSchema).and({ type: "'string'" }),
  ),
  template_type: PromptTemplateTypeSchema,
  template_format: PromptTemplateFormatSchema,
  invocation_parameters: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(PromptOpenAIInvocationParametersSchema).and({
                                  type: "'openai'",
                                }),
                              ).or(
                                type(PromptAzureOpenAIInvocationParametersSchema).and({
                                  type: "'azure_openai'",
                                }),
                              ),
                            ).or(
                              type(PromptAnthropicInvocationParametersSchema).and({
                                type: "'anthropic'",
                              }),
                            ),
                          ).or(
                            type(PromptGoogleInvocationParametersSchema).and({ type: "'google'" }),
                          ),
                        ).or(
                          type(PromptDeepSeekInvocationParametersSchema).and({
                            type: "'deepseek'",
                          }),
                        ),
                      ).or(type(PromptXAIInvocationParametersSchema).and({ type: "'xai'" })),
                    ).or(type(PromptOllamaInvocationParametersSchema).and({ type: "'ollama'" })),
                  ).or(type(PromptAwsInvocationParametersSchema).and({ type: "'aws'" })),
                ).or(type(PromptCerebrasInvocationParametersSchema).and({ type: "'cerebras'" })),
              ).or(type(PromptFireworksInvocationParametersSchema).and({ type: "'fireworks'" })),
            ).or(type(PromptGroqInvocationParametersSchema).and({ type: "'groq'" })),
          ).or(type(PromptMoonshotInvocationParametersSchema).and({ type: "'moonshot'" })),
        ).or(type(PromptPerplexityInvocationParametersSchema).and({ type: "'perplexity'" })),
      ).or(type(PromptTogetherInvocationParametersSchema).and({ type: "'together'" })),
    ).or(type(PromptZAIInvocationParametersSchema).and({ type: "'zai'" })),
  ).or(type(PromptMetaInvocationParametersSchema).and({ type: "'meta'" })),
  'tools?': type(PromptToolsSchema).or('null'),
  'response_format?': type(
    type(PromptResponseFormatJSONSchemaSchema).and({ type: "'json_schema'" }),
  ).or('null'),
})

export type PromptVersionData = typeof PromptVersionDataSchema.infer

export const CreatePromptRequestBodySchema = type({
  prompt: PromptDataSchema,
  version: PromptVersionDataSchema,
})

export type CreatePromptRequestBody = typeof CreatePromptRequestBodySchema.infer

export const PromptVersionSchema = type({
  'description?': 'string | null',
  'metadata?': type('unknown').describe('Arbitrary JSON metadata for the prompt version.'),
  model_provider: ModelProviderSchema,
  model_name: 'string',
  template: type(type(PromptChatTemplateSchema).and({ type: "'chat'" })).or(
    type(PromptStringTemplateSchema).and({ type: "'string'" }),
  ),
  template_type: PromptTemplateTypeSchema,
  template_format: PromptTemplateFormatSchema,
  invocation_parameters: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(PromptOpenAIInvocationParametersSchema).and({
                                  type: "'openai'",
                                }),
                              ).or(
                                type(PromptAzureOpenAIInvocationParametersSchema).and({
                                  type: "'azure_openai'",
                                }),
                              ),
                            ).or(
                              type(PromptAnthropicInvocationParametersSchema).and({
                                type: "'anthropic'",
                              }),
                            ),
                          ).or(
                            type(PromptGoogleInvocationParametersSchema).and({ type: "'google'" }),
                          ),
                        ).or(
                          type(PromptDeepSeekInvocationParametersSchema).and({
                            type: "'deepseek'",
                          }),
                        ),
                      ).or(type(PromptXAIInvocationParametersSchema).and({ type: "'xai'" })),
                    ).or(type(PromptOllamaInvocationParametersSchema).and({ type: "'ollama'" })),
                  ).or(type(PromptAwsInvocationParametersSchema).and({ type: "'aws'" })),
                ).or(type(PromptCerebrasInvocationParametersSchema).and({ type: "'cerebras'" })),
              ).or(type(PromptFireworksInvocationParametersSchema).and({ type: "'fireworks'" })),
            ).or(type(PromptGroqInvocationParametersSchema).and({ type: "'groq'" })),
          ).or(type(PromptMoonshotInvocationParametersSchema).and({ type: "'moonshot'" })),
        ).or(type(PromptPerplexityInvocationParametersSchema).and({ type: "'perplexity'" })),
      ).or(type(PromptTogetherInvocationParametersSchema).and({ type: "'together'" })),
    ).or(type(PromptZAIInvocationParametersSchema).and({ type: "'zai'" })),
  ).or(type(PromptMetaInvocationParametersSchema).and({ type: "'meta'" })),
  'tools?': type(PromptToolsSchema).or('null'),
  'response_format?': type(
    type(PromptResponseFormatJSONSchemaSchema).and({ type: "'json_schema'" }),
  ).or('null'),
  id: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation timestamp of the prompt version.'),
})

export type PromptVersion = typeof PromptVersionSchema.infer

export const CreatePromptResponseBodySchema = type({ data: PromptVersionSchema })

export type CreatePromptResponseBody = typeof CreatePromptResponseBodySchema.infer

export const PromptVersionTagDataSchema = type({
  name: IdentifierSchema,
  'description?': 'string | null',
})

export type PromptVersionTagData = typeof PromptVersionTagDataSchema.infer

export const CreatePromptVersionRequestBodySchema = type({
  version: PromptVersionDataSchema,
  'tags?': type(type(PromptVersionTagDataSchema).array()).or('null'),
})

export type CreatePromptVersionRequestBody = typeof CreatePromptVersionRequestBodySchema.infer

export const CreatePromptVersionResponseBodySchema = type({ data: PromptVersionSchema })

export type CreatePromptVersionResponseBody = typeof CreatePromptVersionResponseBodySchema.infer

export const SessionNoteDataSchema = type({
  session_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Session ID'),
  note: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The note text to add to the session'),
  'identifier?': type('string').describe(
    "Optional caller-supplied identifier. When non-empty, the note is upserted on (session_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-session-note:<uuid>' identifier so each call appends a new note.",
  ),
})

export type SessionNoteData = typeof SessionNoteDataSchema.infer

export const CreateSessionNoteRequestBodySchema = type({ data: SessionNoteDataSchema })

export type CreateSessionNoteRequestBody = typeof CreateSessionNoteRequestBodySchema.infer

export const CreateSessionNoteResponseBodySchema = type({ data: InsertedSessionAnnotationSchema })

export type CreateSessionNoteResponseBody = typeof CreateSessionNoteResponseBodySchema.infer

export const SpanNoteDataSchema = type({
  span_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('OpenTelemetry Span ID (hex format w/o 0x prefix)'),
  note: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The note text to add to the span'),
  'identifier?': type('string').describe(
    "Optional caller-supplied identifier. When non-empty, the note is upserted on (span_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-span-note:<uuid>' identifier so each call appends a new note.",
  ),
})

export type SpanNoteData = typeof SpanNoteDataSchema.infer

export const CreateSpanNoteRequestBodySchema = type({ data: SpanNoteDataSchema })

export type CreateSpanNoteRequestBody = typeof CreateSpanNoteRequestBodySchema.infer

export const CreateSpanNoteResponseBodySchema = type({ data: InsertedSpanAnnotationSchema })

export type CreateSpanNoteResponseBody = typeof CreateSpanNoteResponseBodySchema.infer

export const SpanContextSchema = type({
  trace_id: type('string').describe('OpenTelemetry trace ID'),
  span_id: type('string').describe('OpenTelemetry span ID'),
})

export type SpanContext = typeof SpanContextSchema.infer

export const SpanEventSchema = type({
  name: type('string').describe('Name of the event'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the event occurred (must be timezone-aware)'),
  'attributes?': type('unknown').describe('Event attributes'),
})

export type SpanEvent = typeof SpanEventSchema.infer

export const SpanSchema = type({
  'id?': type('string').describe('Span Global ID, distinct from the OpenTelemetry span ID'),
  name: type('string').describe('Name of the span operation'),
  context: SpanContextSchema.describe('Span context containing trace_id and span_id'),
  span_kind: type('string').describe('Type of work that the span encapsulates'),
  'parent_id?': type('string | null').describe('OpenTelemetry span ID of the parent span'),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start time of the span (must be timezone-aware)'),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End time of the span (must be timezone-aware)'),
  status_code: type('string').describe('Status code of the span'),
  'status_message?': type('string').describe('Status message'),
  'attributes?': type('unknown').describe('Span attributes'),
  'events?': type(SpanEventSchema).array().describe('Span events'),
})

export type Span = typeof SpanSchema.infer

export const CreateSpansRequestBodySchema = type({ data: type(SpanSchema).array() })

export type CreateSpansRequestBody = typeof CreateSpansRequestBodySchema.infer

export const CreateSpansResponseBodySchema = type({
  total_received: type('number.integer').describe('Total number of spans received'),
  total_queued: type('number.integer').describe(
    'Number of spans successfully queued for insertion',
  ),
})

export type CreateSpansResponseBody = typeof CreateSpansResponseBodySchema.infer

export const TraceNoteDataSchema = type({
  trace_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('OpenTelemetry Trace ID (hex format w/o 0x prefix)'),
  note: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The note text to add to the trace'),
  'identifier?': type('string').describe(
    "Optional caller-supplied identifier. When non-empty, the note is upserted on (trace_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-trace-note:<uuid>' identifier so each call appends a new note.",
  ),
})

export type TraceNoteData = typeof TraceNoteDataSchema.infer

export const CreateTraceNoteRequestBodySchema = type({ data: TraceNoteDataSchema })

export type CreateTraceNoteRequestBody = typeof CreateTraceNoteRequestBodySchema.infer

export const CreateTraceNoteResponseBodySchema = type({ data: InsertedTraceAnnotationSchema })

export type CreateTraceNoteResponseBody = typeof CreateTraceNoteResponseBodySchema.infer

export const LocalUserDataSchema = type({
  email: 'string',
  username: 'string',
  role: "'SYSTEM' | 'ADMIN' | 'MEMBER' | 'VIEWER'",
  auth_method: "'LOCAL'",
  'password?': 'string',
})

export type LocalUserData = typeof LocalUserDataSchema.infer

export const OAuth2UserDataSchema = type({
  email: 'string',
  username: 'string',
  role: "'SYSTEM' | 'ADMIN' | 'MEMBER' | 'VIEWER'",
  auth_method: "'OAUTH2'",
  'oauth2_client_id?': 'string',
  'oauth2_user_id?': 'string',
})

export type OAuth2UserData = typeof OAuth2UserDataSchema.infer

export const LDAPUserDataSchema = type({
  email: 'string',
  username: 'string',
  role: "'SYSTEM' | 'ADMIN' | 'MEMBER' | 'VIEWER'",
  auth_method: "'LDAP'",
})

export type LDAPUserData = typeof LDAPUserDataSchema.infer

export const CreateUserRequestBodySchema = type({
  user: type(
    type(type(LocalUserDataSchema).and({ auth_method: "'LOCAL'" })).or(
      type(OAuth2UserDataSchema).and({ auth_method: "'OAUTH2'" }),
    ),
  ).or(type(LDAPUserDataSchema).and({ auth_method: "'LDAP'" })),
  'send_welcome_email?': 'boolean',
})

export type CreateUserRequestBody = typeof CreateUserRequestBodySchema.infer

export const LocalUserSchema = type({
  id: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  email: 'string',
  username: 'string',
  role: "'SYSTEM' | 'ADMIN' | 'MEMBER' | 'VIEWER'",
  auth_method: "'LOCAL'",
  'password?': 'string',
  password_needs_reset: 'boolean',
})

export type LocalUser = typeof LocalUserSchema.infer

export const OAuth2UserSchema = type({
  id: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  email: 'string',
  username: 'string',
  role: "'SYSTEM' | 'ADMIN' | 'MEMBER' | 'VIEWER'",
  auth_method: "'OAUTH2'",
  'oauth2_client_id?': 'string',
  'oauth2_user_id?': 'string',
  'profile_picture_url?': 'string',
})

export type OAuth2User = typeof OAuth2UserSchema.infer

export const LDAPUserSchema = type({
  id: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  email: 'string',
  username: 'string',
  role: "'SYSTEM' | 'ADMIN' | 'MEMBER' | 'VIEWER'",
  auth_method: "'LDAP'",
})

export type LDAPUser = typeof LDAPUserSchema.infer

export const CreateUserResponseBodySchema = type({
  data: type(
    type(type(LocalUserSchema).and({ auth_method: "'LOCAL'" })).or(
      type(OAuth2UserSchema).and({ auth_method: "'OAUTH2'" }),
    ),
  ).or(type(LDAPUserSchema).and({ auth_method: "'LDAP'" })),
})

export type CreateUserResponseBody = typeof CreateUserResponseBodySchema.infer

export const CustomModelProviderSchema = type({
  id: type('string').describe('The ID of the custom provider.'),
  name: type('string').describe('The unique name of the custom provider.'),
  'description?': type('string | null').describe('An optional description of the custom provider.'),
  provider: type('string').describe(
    'The free-form provider label recorded on the custom provider. Unlike the `provider` of a built-in family, this is not drawn from a fixed set.',
  ),
  sdk: type("'openai' | 'azure_openai' | 'anthropic' | 'google_genai' | 'aws_bedrock'").describe(
    'The SDK used to communicate with the custom provider.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the custom provider was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the custom provider was last updated.'),
})

export type CustomModelProvider = typeof CustomModelProviderSchema.infer

export const DatasetSchema = type({
  id: 'string',
  name: 'string',
  description: 'string | null',
  metadata: 'unknown',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  example_count: 'number.integer',
})

export type Dataset = typeof DatasetSchema.infer

export const DatasetExampleSourceSchema = type({ span_id: 'string', span_node_id: 'string' })

export type DatasetExampleSource = typeof DatasetExampleSourceSchema.infer

export const DatasetExampleSchema = type({
  id: 'string',
  node_id: 'string',
  input: 'unknown',
  output: 'unknown',
  metadata: 'unknown',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'source?': type(DatasetExampleSourceSchema).or('null'),
})

export type DatasetExample = typeof DatasetExampleSchema.infer

export const DatasetVersionSchema = type({
  version_id: 'string',
  description: 'string | null',
  metadata: 'unknown',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DatasetVersion = typeof DatasetVersionSchema.infer

export const DatasetWithExampleCountSchema = type({
  id: 'string',
  name: 'string',
  description: 'string | null',
  metadata: 'unknown',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  example_count: 'number.integer',
})

export type DatasetWithExampleCount = typeof DatasetWithExampleCountSchema.infer

export const DeleteAnnotationConfigResponseBodySchema = type({
  data: type(
    type(type(CategoricalAnnotationConfigSchema).and({ type: "'CATEGORICAL'" })).or(
      type(ContinuousAnnotationConfigSchema).and({ type: "'CONTINUOUS'" }),
    ),
  ).or(type(FreeformAnnotationConfigSchema).and({ type: "'FREEFORM'" })),
})

export type DeleteAnnotationConfigResponseBody =
  typeof DeleteAnnotationConfigResponseBodySchema.infer

export const DeleteSessionsRequestBodySchema = type({
  session_identifiers: type('string[]').describe(
    'List of session identifiers to delete. All identifiers must be the same type: either all GlobalIDs or all user-provided session_id strings.',
  ),
})

export type DeleteSessionsRequestBody = typeof DeleteSessionsRequestBodySchema.infer

export const ExperimentEvaluationResultSchema = type({
  'label?': type('string | null').describe('The label assigned by the evaluation'),
  'score?': type('number | null').describe('The score assigned by the evaluation'),
  'explanation?': type('string | null').describe('Explanation of the evaluation result'),
})

export type ExperimentEvaluationResult = typeof ExperimentEvaluationResultSchema.infer

export const ExperimentRunSchema = type({
  dataset_example_id: type('string').describe(
    'The ID of the dataset example used in the experiment run',
  ),
  output: type('unknown').describe('The output of the experiment task'),
  repetition_number: type('number.integer > 0').describe(
    'The repetition number of the experiment run',
  ),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the experiment run'),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of the experiment run'),
  'trace_id?': type('string | null').describe('The ID of the corresponding trace (if one exists)'),
  'error?': type('string | null').describe(
    'Optional error message if the experiment run encountered an error',
  ),
  id: type('string').describe('The ID of the experiment run'),
  experiment_id: type('string').describe('The ID of the experiment'),
})

export type ExperimentRun = typeof ExperimentRunSchema.infer

export const ExperimentTagSchema = type({
  id: type('string').describe('The node ID of the tag'),
  name: type('string').describe('The name of the tag'),
  description: type('string | null').describe('The description of the tag'),
})

export type ExperimentTag = typeof ExperimentTagSchema.infer

export const GetAgentSessionResponseBodySchema = type({ data: AgentSessionDataSchema })

export type GetAgentSessionResponseBody = typeof GetAgentSessionResponseBodySchema.infer

export const UserApiKeySchema = type({
  id: 'string',
  name: 'string',
  'description?': 'string | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  user: ApiKeyUserSchema,
})

export type UserApiKey = typeof UserApiKeySchema.infer

export const GetAllUserApiKeysResponseBodySchema = type({
  data: type(UserApiKeySchema).array(),
  next_cursor: 'string | null',
})

export type GetAllUserApiKeysResponseBody = typeof GetAllUserApiKeysResponseBodySchema.infer

export const GetAnnotationConfigResponseBodySchema = type({
  data: type(
    type(type(CategoricalAnnotationConfigSchema).and({ type: "'CATEGORICAL'" })).or(
      type(ContinuousAnnotationConfigSchema).and({ type: "'CONTINUOUS'" }),
    ),
  ).or(type(FreeformAnnotationConfigSchema).and({ type: "'FREEFORM'" })),
})

export type GetAnnotationConfigResponseBody = typeof GetAnnotationConfigResponseBodySchema.infer

export const GetAnnotationConfigsResponseBodySchema = type({
  data: type(
    type(
      type(type(CategoricalAnnotationConfigSchema).and({ type: "'CATEGORICAL'" })).or(
        type(ContinuousAnnotationConfigSchema).and({ type: "'CONTINUOUS'" }),
      ),
    ).or(type(FreeformAnnotationConfigSchema).and({ type: "'FREEFORM'" })),
  ).array(),
  next_cursor: 'string | null',
})

export type GetAnnotationConfigsResponseBody = typeof GetAnnotationConfigsResponseBodySchema.infer

export const GetApiKeysResponseBodySchema = type({ data: type(ApiKeySchema).array() })

export type GetApiKeysResponseBody = typeof GetApiKeysResponseBodySchema.infer

export const GetCustomModelProvidersResponseBodySchema = type({
  data: type(CustomModelProviderSchema).array(),
  next_cursor: 'string | null',
})

export type GetCustomModelProvidersResponseBody =
  typeof GetCustomModelProvidersResponseBodySchema.infer

export const GetDatasetLabelResponseBodySchema = type({ data: DatasetLabelSchema })

export type GetDatasetLabelResponseBody = typeof GetDatasetLabelResponseBodySchema.infer

export const GetDatasetLabelsResponseBodySchema = type({
  data: type(DatasetLabelSchema).array(),
  next_cursor: 'string | null',
})

export type GetDatasetLabelsResponseBody = typeof GetDatasetLabelsResponseBodySchema.infer

export const GetDatasetResponseBodySchema = type({ data: DatasetWithExampleCountSchema })

export type GetDatasetResponseBody = typeof GetDatasetResponseBodySchema.infer

export const GetExperimentResponseBodySchema = type({ data: ExperimentSchema })

export type GetExperimentResponseBody = typeof GetExperimentResponseBodySchema.infer

export const IncompleteExperimentEvaluationSchema = type({
  experiment_run: ExperimentRunSchema.describe('The experiment run'),
  dataset_example: DatasetExampleSchema.describe('The dataset example'),
  evaluation_names: type('string[]').describe(
    'List of evaluation names that are incomplete (either missing or failed)',
  ),
}).describe('Information about an experiment run with incomplete evaluations')

export type IncompleteExperimentEvaluation = typeof IncompleteExperimentEvaluationSchema.infer

export const GetIncompleteEvaluationsResponseBodySchema = type({
  data: type(IncompleteExperimentEvaluationSchema).array(),
  next_cursor: 'string | null',
})

export type GetIncompleteEvaluationsResponseBody =
  typeof GetIncompleteEvaluationsResponseBodySchema.infer

export const IncompleteExperimentRunSchema = type({
  dataset_example: DatasetExampleSchema.describe('The dataset example'),
  repetition_numbers: type('number.integer[]').describe(
    'List of repetition numbers that need to be run',
  ),
}).describe('Information about incomplete runs for a dataset example')

export type IncompleteExperimentRun = typeof IncompleteExperimentRunSchema.infer

export const GetIncompleteExperimentRunsResponseBodySchema = type({
  data: type(IncompleteExperimentRunSchema).array(),
  next_cursor: 'string | null',
})

export type GetIncompleteExperimentRunsResponseBody =
  typeof GetIncompleteExperimentRunsResponseBodySchema.infer

export const GetModelProvidersResponseBodySchema = type({
  data: type(BuiltInModelProviderSchema).array(),
})

export type GetModelProvidersResponseBody = typeof GetModelProvidersResponseBodySchema.infer

export const GetProjectAnnotationConfigsResponseBodySchema = type({
  data: type(
    type(
      type(type(CategoricalAnnotationConfigSchema).and({ type: "'CATEGORICAL'" })).or(
        type(ContinuousAnnotationConfigSchema).and({ type: "'CONTINUOUS'" }),
      ),
    ).or(type(FreeformAnnotationConfigSchema).and({ type: "'FREEFORM'" })),
  ).array(),
  next_cursor: 'string | null',
})

export type GetProjectAnnotationConfigsResponseBody =
  typeof GetProjectAnnotationConfigsResponseBodySchema.infer

export const GetProjectResponseBodySchema = type({ data: ProjectSchema })

export type GetProjectResponseBody = typeof GetProjectResponseBodySchema.infer

export const GetProjectsResponseBodySchema = type({
  data: type(ProjectSchema).array(),
  next_cursor: 'string | null',
})

export type GetProjectsResponseBody = typeof GetProjectsResponseBodySchema.infer

export const GetPromptResponseBodySchema = type({ data: PromptVersionSchema })

export type GetPromptResponseBody = typeof GetPromptResponseBodySchema.infer

export const PromptVersionTagSchema = type({
  name: IdentifierSchema,
  'description?': 'string | null',
  id: 'string',
})

export type PromptVersionTag = typeof PromptVersionTagSchema.infer

export const GetPromptVersionTagsResponseBodySchema = type({
  data: type(PromptVersionTagSchema).array(),
  next_cursor: 'string | null',
})

export type GetPromptVersionTagsResponseBody = typeof GetPromptVersionTagsResponseBodySchema.infer

export const GetPromptVersionsResponseBodySchema = type({
  data: type(PromptVersionSchema).array(),
  next_cursor: 'string | null',
})

export type GetPromptVersionsResponseBody = typeof GetPromptVersionsResponseBodySchema.infer

export const PromptSchema = type({
  name: IdentifierSchema,
  'description?': 'string | null',
  'source_prompt_id?': 'string | null',
  'metadata?': 'unknown | null',
  id: 'string',
})

export type Prompt = typeof PromptSchema.infer

export const GetPromptsResponseBodySchema = type({
  data: type(PromptSchema).array(),
  next_cursor: 'string | null',
})

export type GetPromptsResponseBody = typeof GetPromptsResponseBodySchema.infer

export const SessionTraceDataSchema = type({
  id: 'string',
  trace_id: 'string',
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type SessionTraceData = typeof SessionTraceDataSchema.infer

export const SessionDataSchema = type({
  id: 'string',
  session_id: 'string',
  project_id: 'string',
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  traces: type(SessionTraceDataSchema).array(),
  'token_count_prompt?': type('number.integer').describe(
    'Cumulative prompt token count across all spans in the session.',
  ),
  'token_count_completion?': type('number.integer').describe(
    'Cumulative completion token count across all spans in the session.',
  ),
  'token_count_total?': type('number.integer').describe(
    'Cumulative total token count across all spans in the session (prompt + completion).',
  ),
})

export type SessionData = typeof SessionDataSchema.infer

export const GetSessionResponseBodySchema = type({ data: SessionDataSchema })

export type GetSessionResponseBody = typeof GetSessionResponseBodySchema.infer

export const GetSessionsResponseBodySchema = type({
  data: type(SessionDataSchema).array(),
  next_cursor: 'string | null',
})

export type GetSessionsResponseBody = typeof GetSessionsResponseBodySchema.infer

export const GetSpanResponseBodySchema = type({ data: SpanSchema })

export type GetSpanResponseBody = typeof GetSpanResponseBodySchema.infer

export const TraceSpanDataSchema = type({
  id: 'string',
  span_id: 'string',
  parent_id: 'string | null',
  name: 'string',
  span_kind: 'string',
  status_code: 'string',
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type TraceSpanData = typeof TraceSpanDataSchema.infer

export const TraceDataSchema = type({
  id: 'string',
  trace_id: 'string',
  project_id: 'string',
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'token_count_prompt?': type('number.integer').describe(
    'Cumulative prompt token count across all spans in the trace.',
  ),
  'token_count_completion?': type('number.integer').describe(
    'Cumulative completion token count across all spans in the trace.',
  ),
  'token_count_total?': type('number.integer').describe(
    'Cumulative total token count across all spans in the trace (prompt + completion).',
  ),
  'spans?': type(type(TraceSpanDataSchema).array()).or('null'),
})

export type TraceData = typeof TraceDataSchema.infer

export const GetTracesResponseBodySchema = type({
  data: type(TraceDataSchema).array(),
  next_cursor: 'string | null',
})

export type GetTracesResponseBody = typeof GetTracesResponseBodySchema.infer

export const GetUsersResponseBodySchema = type({
  data: type(
    type(
      type(type(LocalUserSchema).and({ auth_method: "'LOCAL'" })).or(
        type(OAuth2UserSchema).and({ auth_method: "'OAUTH2'" }),
      ),
    ).or(type(LDAPUserSchema).and({ auth_method: "'LDAP'" })),
  ).array(),
  next_cursor: 'string | null',
})

export type GetUsersResponseBody = typeof GetUsersResponseBodySchema.infer

export const GetViewerResponseBodySchema = type({
  data: type(
    type(
      type(type(LocalUserSchema).and({ auth_method: "'LOCAL'" })).or(
        type(OAuth2UserSchema).and({ auth_method: "'OAUTH2'" }),
      ),
    ).or(type(LDAPUserSchema).and({ auth_method: "'LDAP'" })),
  ).or(type(AnonymousUserSchema).and({ auth_method: "'ANONYMOUS'" })),
})

export type GetViewerResponseBody = typeof GetViewerResponseBodySchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
  'input?': 'unknown',
  'ctx?': type({}),
})

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const LegacyAssistantMessageMetadataSchema = type({
  'type?': "'assistant'",
  sessionId: 'string',
  'turnTraceContext?': type(TurnTraceContextSchema).or('null'),
  'usage?': type(AssistantMessageMetadataUsageSchema).or('null'),
  'interrupted?': 'boolean',
  '+': 'delete',
}).describe('Legacy transcripts predate the ``type`` discriminator, so default it here.')

export type LegacyAssistantMessageMetadata = typeof LegacyAssistantMessageMetadataSchema.infer

export const PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema = type({
  type: type('string').and(/^tool-/),
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'input-streaming'",
  'input?': 'unknown | null',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Tool part in input-streaming state.')

export type PydanticAiUiVercelAiRequestTypesToolInputStreamingPart =
  typeof PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema.infer

export const PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema = type({
  type: type('string').and(/^tool-/),
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'output-available'",
  'input?': 'unknown | null',
  'output?': 'unknown | null',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'preliminary?': 'boolean | null',
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Tool part in output-available state.')

export type PydanticAiUiVercelAiRequestTypesToolOutputAvailablePart =
  typeof PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema.infer

export const PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema = type({
  type: type('string').and(/^tool-/),
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'output-error'",
  'input?': 'unknown | null',
  'rawInput?': 'unknown | null',
  errorText: 'string',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Tool part in output-error state.')

export type PydanticAiUiVercelAiRequestTypesToolOutputErrorPart =
  typeof PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema.infer

export const PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema = type({
  'type?': "'dynamic-tool'",
  toolName: 'string',
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'input-streaming'",
  'input?': 'unknown | null',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Dynamic tool part in input-streaming state.')

export type PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPart =
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema.infer

export const PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema = type({
  'type?': "'dynamic-tool'",
  toolName: 'string',
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'output-available'",
  input: 'unknown',
  output: 'unknown',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'preliminary?': 'boolean | null',
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Dynamic tool part in output-available state.')

export type PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePart =
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema.infer

export const PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema = type({
  'type?': "'dynamic-tool'",
  toolName: 'string',
  toolCallId: 'string',
  'title?': 'string | null',
  'state?': "'output-error'",
  input: 'unknown',
  errorText: 'string',
  'providerExecuted?': 'boolean | null',
  'callProviderMetadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'approval?': type(type(ToolApprovalRequestedSchema).or(ToolApprovalRespondedSchema)).or('null'),
  '+': 'reject',
}).describe('Dynamic tool part in output-error state.')

export type PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPart =
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema.infer

export const LegacyAssistantMetadataUIMessageSchema = type({
  id: 'string',
  role: "'system' | 'user' | 'assistant'",
  'metadata?': type(LegacyAssistantMessageMetadataSchema).or('null'),
  parts: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(type(TextUIPartSchema).or(ReasoningUIPartSchema)).or(
                                          PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema,
                                        ),
                                      ).or(ToolInputAvailablePartSchema),
                                    ).or(
                                      PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema,
                                    ),
                                  ).or(PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema),
                                ).or(ToolApprovalRequestedPartSchema),
                              ).or(ToolApprovalRespondedPartSchema),
                            ).or(ToolOutputDeniedPartSchema),
                          ).or(PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema),
                        ).or(DynamicToolInputAvailablePartSchema),
                      ).or(PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema),
                    ).or(PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema),
                  ).or(DynamicToolApprovalRequestedPartSchema),
                ).or(DynamicToolApprovalRespondedPartSchema),
              ).or(DynamicToolOutputDeniedPartSchema),
            ).or(SourceUrlUIPartSchema),
          ).or(SourceDocumentUIPartSchema),
        ).or(FileUIPartSchema),
      ).or(DataUIPartSchema),
    ).or(StepStartUIPartSchema),
  ).array(),
  '+': 'reject',
}).describe('``UIMessage`` with ``metadata`` narrowed to ``PhoenixAssistantMessageMetadata``.')

export type LegacyAssistantMetadataUIMessage = typeof LegacyAssistantMetadataUIMessageSchema.infer

export const LegacyChatRegenerateMessageSchema = type({
  trigger: "'regenerate-message'",
  id: 'string',
  messages: type(LegacyAssistantMetadataUIMessageSchema).array(),
  'messageId?': 'string | null',
  'ingestTraces?': 'boolean',
  'exportRemoteTraces?': 'boolean',
  'attachUserId?': type('boolean').describe(
    "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
  ),
  'contexts?': type(ChatContextSchema).array(),
  'editPermission?': "'manual' | 'bypass'",
  'requestedSkills?': type('string[]').describe(
    "Skills the user explicitly requested via the prompt's slash-command affordance. Ignored by this legacy route.",
  ),
  model: AgentModelSelectionSchema,
  '+': 'delete',
}).describe('Regenerate message extended with Phoenix-specific fields.')

export type LegacyChatRegenerateMessage = typeof LegacyChatRegenerateMessageSchema.infer

export const LegacyChatSubmitMessageSchema = type({
  'trigger?': "'submit-message'",
  id: 'string',
  messages: type(LegacyAssistantMetadataUIMessageSchema).array(),
  'ingestTraces?': 'boolean',
  'exportRemoteTraces?': 'boolean',
  'attachUserId?': type('boolean').describe(
    "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
  ),
  'contexts?': type(ChatContextSchema).array(),
  'editPermission?': "'manual' | 'bypass'",
  'requestedSkills?': type('string[]').describe(
    "Skills the user explicitly requested via the prompt's slash-command affordance. Ignored by this legacy route.",
  ),
  model: AgentModelSelectionSchema,
  '+': 'delete',
}).describe('Submit message extended with Phoenix-specific fields.')

export type LegacyChatSubmitMessage = typeof LegacyChatSubmitMessageSchema.infer

export const LegacyChatRequestSchema = type(
  type(LegacyChatSubmitMessageSchema).and({ trigger: "'submit-message'" }),
)
  .or(type(LegacyChatRegenerateMessageSchema).and({ trigger: "'regenerate-message'" }))
  .describe('Discriminated union of legacy chat request payloads.')

export type LegacyChatRequest = typeof LegacyChatRequestSchema.infer

export const ListAgentSessionMessagesResponseBodySchema = type({
  data: type(PhoenixUIMessageSchema).array(),
  next_cursor: 'string | null',
})

export type ListAgentSessionMessagesResponseBody =
  typeof ListAgentSessionMessagesResponseBodySchema.infer

export const ListAgentSessionsResponseBodySchema = type({
  data: type(AgentSessionSummarySchema).array(),
  next_cursor: 'string | null',
})

export type ListAgentSessionsResponseBody = typeof ListAgentSessionsResponseBodySchema.infer

export const ListDatasetExamplesDataSchema = type({
  dataset_id: 'string',
  version_id: 'string',
  'filtered_splits?': 'string[]',
  examples: type(DatasetExampleSchema).array(),
})

export type ListDatasetExamplesData = typeof ListDatasetExamplesDataSchema.infer

export const ListDatasetExamplesResponseBodySchema = type({ data: ListDatasetExamplesDataSchema })

export type ListDatasetExamplesResponseBody = typeof ListDatasetExamplesResponseBodySchema.infer

export const ListDatasetLabelsForDatasetResponseBodySchema = type({
  data: type(DatasetLabelSchema).array(),
})

export type ListDatasetLabelsForDatasetResponseBody =
  typeof ListDatasetLabelsForDatasetResponseBodySchema.infer

export const ListDatasetSplitsResponseBodySchema = type({
  data: type(DatasetSplitSchema).array(),
  next_cursor: 'string | null',
})

export type ListDatasetSplitsResponseBody = typeof ListDatasetSplitsResponseBodySchema.infer

export const ListDatasetVersionsResponseBodySchema = type({
  data: type(DatasetVersionSchema).array(),
  next_cursor: 'string | null',
})

export type ListDatasetVersionsResponseBody = typeof ListDatasetVersionsResponseBodySchema.infer

export const ListDatasetsResponseBodySchema = type({
  data: type(DatasetSchema).array(),
  next_cursor: 'string | null',
})

export type ListDatasetsResponseBody = typeof ListDatasetsResponseBodySchema.infer

export const ListExperimentRunsResponseBodySchema = type({
  data: type(ExperimentRunSchema).array(),
  next_cursor: 'string | null',
})

export type ListExperimentRunsResponseBody = typeof ListExperimentRunsResponseBodySchema.infer

export const ListExperimentTagsResponseBodySchema = type({
  data: type(ExperimentTagSchema).array(),
})

export type ListExperimentTagsResponseBody = typeof ListExperimentTagsResponseBodySchema.infer

export const ListExperimentsResponseBodySchema = type({
  data: type(ExperimentSchema).array(),
  next_cursor: 'string | null',
})

export type ListExperimentsResponseBody = typeof ListExperimentsResponseBodySchema.infer

export const OtlpDoubleValueSchema = type("'Infinity' | '-Infinity' | 'NaN'")

export type OtlpDoubleValue = typeof OtlpDoubleValueSchema.infer

export const OtlpAnyValueSchema = scope({
  OtlpDoubleValueSchema: OtlpDoubleValueSchema,
  OtlpArrayValueSchema: {
    'values?': [
      'OtlpAnyValueSchema[] | null',
      '@',
      'Array of values. The array may be empty (contain 0 elements).',
    ],
    '+': 'reject',
  },
  OtlpAnyValueSchema: {
    'array_value?': 'OtlpArrayValueSchema | null',
    'bool_value?': 'boolean | null',
    'bytes_value?': type(type('string').and(/^[A-Za-z0-9+\/]*={0,2}$/)).or('null'),
    'double_value?': 'number | OtlpDoubleValueSchema | string | null',
    'int_value?': [
      [
        'number.integer >= -9223372036854776000 & number.integer < 9223372036854776000',
        '|',
        type('string').and(/^-?[0-9]+$/),
      ],
      '|',
      'null',
    ],
    'kvlist_value?': 'null',
    'string_value?': 'string | null',
    '+': 'reject',
  },
}).export().OtlpAnyValueSchema

export type OtlpAnyValue = typeof OtlpAnyValueSchema.infer

export const OtlpArrayValueSchema = scope({
  OtlpDoubleValueSchema: OtlpDoubleValueSchema,
  OtlpArrayValueSchema: {
    'values?': [
      'OtlpAnyValueSchema[] | null',
      '@',
      'Array of values. The array may be empty (contain 0 elements).',
    ],
    '+': 'reject',
  },
  OtlpAnyValueSchema: {
    'array_value?': 'OtlpArrayValueSchema | null',
    'bool_value?': 'boolean | null',
    'bytes_value?': type(type('string').and(/^[A-Za-z0-9+\/]*={0,2}$/)).or('null'),
    'double_value?': 'number | OtlpDoubleValueSchema | string | null',
    'int_value?': [
      [
        'number.integer >= -9223372036854776000 & number.integer < 9223372036854776000',
        '|',
        type('string').and(/^-?[0-9]+$/),
      ],
      '|',
      'null',
    ],
    'kvlist_value?': 'null',
    'string_value?': 'string | null',
    '+': 'reject',
  },
}).export().OtlpArrayValueSchema

export type OtlpArrayValue = typeof OtlpArrayValueSchema.infer

export const OtlpKeyValueSchema = type({
  'key?': 'string | null',
  'value?': type(OtlpAnyValueSchema).or('null'),
  '+': 'reject',
})

export type OtlpKeyValue = typeof OtlpKeyValueSchema.infer

export const OtlpEventSchema = type({
  'attributes?': type(type(OtlpKeyValueSchema).array())
    .or('null')
    .describe(
      'attributes is a collection of attribute key/value pairs on the event. Attribute keys MUST be unique (it is not allowed to have more than one attribute with the same key).',
    ),
  'dropped_attributes_count?': type(
    'number.integer >= 0 & number.integer <= 4294967295 | null',
  ).describe(
    'dropped_attributes_count is the number of dropped attributes. If the value is 0, then no attributes were dropped.',
  ),
  'name?': type('string | null').describe(
    'name of the event. This field is semantically required to be set to non-empty string.',
  ),
  'time_unix_nano?': type(
    type('number.integer >= 0 & number.integer < 18446744073709552000').or(
      type('string').and(/^[0-9]+$/),
    ),
  )
    .or('null')
    .describe(
      'time_unix_nano is the time the event occurred. Value is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.',
    ),
  '+': 'reject',
})

export type OtlpEvent = typeof OtlpEventSchema.infer

export const OtlpKindSchema = type(
  "'SPAN_KIND_UNSPECIFIED' | 'SPAN_KIND_INTERNAL' | 'SPAN_KIND_SERVER' | 'SPAN_KIND_CLIENT' | 'SPAN_KIND_PRODUCER' | 'SPAN_KIND_CONSUMER'",
)

export type OtlpKind = typeof OtlpKindSchema.infer

export const OtlpStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'The status code.',
  ),
  'message?': type('string | null').describe('A developer-facing human readable error message.'),
  '+': 'reject',
})

export type OtlpStatus = typeof OtlpStatusSchema.infer

export const OtlpSpanSchema = type({
  'attributes?': type(type(OtlpKeyValueSchema).array())
    .or('null')
    .describe(
      'attributes is a collection of key/value pairs. Note, global attributes like server name can be set using the resource API. Examples of attributes:\n\n    "/http/user_agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_2) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/71.0.3578.98 Safari/537.36"\n    "/http/server_latency": 300\n    "example.com/myattribute": true\n    "example.com/score": 10.239\n\nThe OpenTelemetry API specification further restricts the allowed value types:\nhttps://github.com/open-telemetry/opentelemetry-specification/blob/main/specification/common/README.md#attribute\nAttribute keys MUST be unique (it is not allowed to have more than one attribute with the same key).',
    ),
  'dropped_attributes_count?': type(
    'number.integer >= 0 & number.integer <= 4294967295 | null',
  ).describe(
    'dropped_attributes_count is the number of attributes that were discarded. Attributes can be discarded because their keys are too long or because there are too many attributes. If this value is 0, then no attributes were dropped.',
  ),
  'dropped_events_count?': type(
    'number.integer >= 0 & number.integer <= 4294967295 | null',
  ).describe(
    'dropped_events_count is the number of dropped events. If the value is 0, then no events were dropped.',
  ),
  'dropped_links_count?': type(
    'number.integer >= 0 & number.integer <= 4294967295 | null',
  ).describe(
    'dropped_links_count is the number of dropped links after the maximum size was enforced. If this value is 0, then no links were dropped.',
  ),
  'end_time_unix_nano?': type(
    type('number.integer >= 0 & number.integer < 18446744073709552000').or(
      type('string').and(/^[0-9]+$/),
    ),
  )
    .or('null')
    .describe(
      'end_time_unix_nano is the end time of the span. On the client side, this is the time kept by the local machine where the span execution ends. On the server side, this is the time when the server application handler stops running.\nValue is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.\n\nThis field is semantically required and it is expected that end_time >= start_time.',
    ),
  'events?': type(type(OtlpEventSchema).array())
    .or('null')
    .describe('events is a collection of Event items. A span with no events is valid.'),
  'flags?': type('number.integer >= 0 & number.integer <= 4294967295 | null').describe(
    "Flags, a bit field.\n\nBits 0-7 (8 least significant bits) are the trace flags as defined in W3C Trace Context specification. To read the 8-bit W3C trace flag, use `flags & SPAN_FLAGS_TRACE_FLAGS_MASK`.\n\nSee https://www.w3.org/TR/trace-context-2/#trace-flags for the flag definitions.\n\nBits 8 and 9 represent the 3 states of whether a span's parent is remote. The states are (unknown, is not remote, is remote).\nTo read whether the value is known, use `(flags & SPAN_FLAGS_CONTEXT_HAS_IS_REMOTE_MASK) != 0`.\nTo read whether the span is remote, use `(flags & SPAN_FLAGS_CONTEXT_IS_REMOTE_MASK) != 0`.\n\nWhen creating span messages, if the message is logically forwarded from another source with an equivalent flags fields (i.e., usually another OTLP span message), the field SHOULD be copied as-is. If creating from a source that does not have an equivalent flags field (such as a runtime representation of an OpenTelemetry span), the high 22 bits MUST be set to zero.\nReaders MUST NOT assume that bits 10-31 (22 most significant bits) will be zero.\n\n[Optional].",
  ),
  'kind?': type(
    type(OtlpKindSchema).or('number.integer >= -2147483648 & number.integer <= 2147483647'),
  )
    .or('null')
    .describe(
      'Distinguishes between spans generated in a particular context. For example, two spans with the same name may be distinguished using `CLIENT` (caller) and `SERVER` (callee) to identify queueing latency associated with the span.',
    ),
  'links?': 'null',
  'name?': type('string | null').describe(
    "A description of the span's operation.\n\nFor example, the name can be a qualified method name or a file name and a line number where the operation is called. A best practice is to use the same display name at the same call point in an application. This makes it easier to correlate spans in different traces.\n\nThis field is semantically required to be set to non-empty string. Empty value is equivalent to an unknown span name.\n\nThis field is required.",
  ),
  'parent_span_id?': type(type('string').and(/^[A-Za-z0-9+\/]*={0,2}$/))
    .or('null')
    .describe(
      "The `span_id` of this span's parent span. If this is a root span, then this field must be empty. The ID is an 8-byte array.",
    ),
  'span_id?': type(type('string').and(/^[A-Za-z0-9+\/]*={0,2}$/))
    .or('null')
    .describe(
      'A unique identifier for a span within a trace, assigned when the span is created. The ID is an 8-byte array. An ID with all zeroes OR of length other than 8 bytes is considered invalid (empty string in OTLP/JSON is zero-length and thus is also invalid).\n\nThis field is required.',
    ),
  'start_time_unix_nano?': type(
    type('number.integer >= 0 & number.integer < 18446744073709552000').or(
      type('string').and(/^[0-9]+$/),
    ),
  )
    .or('null')
    .describe(
      "start_time_unix_nano is the start time of the span. On the client side, this is the time kept by the local machine where the span execution starts. On the server side, this is the time when the server's application handler starts running.\nValue is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.\n\nThis field is semantically required and it is expected that end_time >= start_time.",
    ),
  'status?': type(OtlpStatusSchema)
    .or('null')
    .describe(
      "An optional final status for this span. Semantically when Status isn't set, it means span's status code is unset, i.e. assume STATUS_CODE_UNSET (code = 0).",
    ),
  'trace_id?': type(type('string').and(/^[A-Za-z0-9+\/]*={0,2}$/))
    .or('null')
    .describe(
      'A unique identifier for a trace. All spans from the same trace share the same `trace_id`. The ID is a 16-byte array. An ID with all zeroes OR of length other than 16 bytes is considered invalid (empty string in OTLP/JSON is zero-length and thus is also invalid).\n\nThis field is required.',
    ),
  'trace_state?': type('string | null').describe(
    'trace_state conveys information about request position in multiple distributed tracing graphs. It is a trace_state in w3c-trace-context format: https://www.w3.org/TR/trace-context/#tracestate-header\nSee also https://github.com/w3c/distributed-tracing for more details about this field.',
  ),
  '+': 'reject',
})

export type OtlpSpan = typeof OtlpSpanSchema.infer

export const OtlpSpansResponseBodySchema = type({
  data: type(OtlpSpanSchema).array(),
  next_cursor: 'string | null',
}).describe('Paginated response where each span follows OTLP JSON structure.')

export type OtlpSpansResponseBody = typeof OtlpSpansResponseBodySchema.infer

export const PatchAgentSessionRequestBodySchema = type({
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('New title for the session'),
  'model?': AgentModelSelectionSchema.describe('New model selection for the session'),
}).describe('Fields to update on a persisted session. Omit a field to leave it unchanged.')

export type PatchAgentSessionRequestBody = typeof PatchAgentSessionRequestBodySchema.infer

export const PatchAgentSessionResponseBodySchema = type({ data: AgentSessionDataSchema })

export type PatchAgentSessionResponseBody = typeof PatchAgentSessionResponseBodySchema.infer

export const PatchPromptRequestBodySchema = type({
  'description?': type('string | null').describe(
    'New description for the prompt (null clears the description)',
  ),
  'metadata?': type('unknown').describe(
    'New metadata object for the prompt (replaces the existing metadata as a whole)',
  ),
}).describe('Fields to update on a prompt. Omit a field to leave it unchanged.')

export type PatchPromptRequestBody = typeof PatchPromptRequestBodySchema.infer

export const PatchPromptResponseBodySchema = type({ data: PromptSchema })

export type PatchPromptResponseBody = typeof PatchPromptResponseBodySchema.infer

export const ProjectRetentionPolicyDataSchema = type({
  project_id: 'string',
  policy_id: type('string | null').describe(
    'The retention policy the project now uses, or null when the project falls back to the default policy.',
  ),
})

export type ProjectRetentionPolicyData = typeof ProjectRetentionPolicyDataSchema.infer

export const UpsertOrDeleteSecretsResultSchema = type({
  upserted_keys: 'string[]',
  deleted_keys: 'string[]',
}).describe('Result payload listing which keys were upserted and which were deleted.')

export type UpsertOrDeleteSecretsResult = typeof UpsertOrDeleteSecretsResultSchema.infer

export const ResponseBodyUpsertOrDeleteSecretsResultSchema = type({
  data: UpsertOrDeleteSecretsResultSchema,
})

export type ResponseBodyUpsertOrDeleteSecretsResult =
  typeof ResponseBodyUpsertOrDeleteSecretsResultSchema.infer

export const SecretKeyValueSchema = type({
  key: 'string',
  value: type('string | null').describe(
    'Provide a string to create or update the secret, or explicit null to delete it. This field is required; omitting it returns 422.',
  ),
}).describe('A single secret entry specifying a key and a required nullable value.')

export type SecretKeyValue = typeof SecretKeyValueSchema.infer

export const SessionAnnotationSchema = type({
  id: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  source: "'API' | 'APP'",
  user_id: 'string | null',
  name: type('string').describe('The name of the annotation'),
  annotator_kind: type("'LLM' | 'CODE' | 'HUMAN' | 'DECISION' | 'AGENT'").describe(
    'The kind of annotator used for the annotation',
  ),
  'result?': type(AnnotationResultSchema).or('null').describe('The result of the annotation'),
  'metadata?': type('unknown | null').describe('Metadata for the annotation'),
  'identifier?': type('string').describe(
    'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
  ),
  session_id: type('string').describe('Session ID'),
})

export type SessionAnnotation = typeof SessionAnnotationSchema.infer

export const SessionAnnotationsResponseBodySchema = type({
  data: type(SessionAnnotationSchema).array(),
  next_cursor: 'string | null',
})

export type SessionAnnotationsResponseBody = typeof SessionAnnotationsResponseBodySchema.infer

export const SetDatasetLabelsForDatasetResponseBodySchema = type({
  data: type(DatasetLabelSchema).array(),
})

export type SetDatasetLabelsForDatasetResponseBody =
  typeof SetDatasetLabelsForDatasetResponseBodySchema.infer

export const SetDatasetLabelsRequestBodySchema = type({
  'dataset_label_ids?': type('string[]').describe(
    'The complete set of dataset label GlobalIDs to apply to the dataset. Labels not in this list are removed from the dataset; an empty list removes all labels.',
  ),
})

export type SetDatasetLabelsRequestBody = typeof SetDatasetLabelsRequestBodySchema.infer

export const SetExperimentTagRequestBodySchema = type({
  name: IdentifierSchema.describe(
    "The name of the tag to assign, e.g. 'baseline'. If another experiment on the same dataset already owns this tag, the tag is moved to this experiment.",
  ),
  'description?': type('string | null').describe(
    'An optional description of the tag (replaces any existing description)',
  ),
})

export type SetExperimentTagRequestBody = typeof SetExperimentTagRequestBodySchema.infer

export const SetExperimentTagResponseBodySchema = type({ data: ExperimentTagSchema })

export type SetExperimentTagResponseBody = typeof SetExperimentTagResponseBodySchema.infer

export const SetProjectAnnotationConfigsRequestBodySchema = type({
  annotation_config_ids: type('string[]').describe(
    'The complete set of annotation configuration GlobalIDs that should be assigned to the project. Configs not in this list are unassigned; an empty list clears all assignments.',
  ),
})

export type SetProjectAnnotationConfigsRequestBody =
  typeof SetProjectAnnotationConfigsRequestBodySchema.infer

export const SetProjectAnnotationConfigsResponseBodySchema = type({
  data: type(
    type(
      type(type(CategoricalAnnotationConfigSchema).and({ type: "'CATEGORICAL'" })).or(
        type(ContinuousAnnotationConfigSchema).and({ type: "'CONTINUOUS'" }),
      ),
    ).or(type(FreeformAnnotationConfigSchema).and({ type: "'FREEFORM'" })),
  ).array(),
  next_cursor: 'string | null',
})

export type SetProjectAnnotationConfigsResponseBody =
  typeof SetProjectAnnotationConfigsResponseBodySchema.infer

export const SetProjectRetentionPolicyRequestBodySchema = type({
  policy_id: type('string | null').describe(
    'The ID (GlobalID) of an existing trace retention policy to assign, or null to reset the project to the default policy.',
  ),
})

export type SetProjectRetentionPolicyRequestBody =
  typeof SetProjectRetentionPolicyRequestBodySchema.infer

export const SetProjectRetentionPolicyResponseBodySchema = type({
  data: ProjectRetentionPolicyDataSchema,
})

export type SetProjectRetentionPolicyResponseBody =
  typeof SetProjectRetentionPolicyResponseBodySchema.infer

export const SpanAnnotationSchema = type({
  id: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  source: "'API' | 'APP'",
  user_id: 'string | null',
  name: type('string').describe('The name of the annotation'),
  annotator_kind: type("'LLM' | 'CODE' | 'HUMAN' | 'DECISION' | 'AGENT'").describe(
    'The kind of annotator used for the annotation',
  ),
  'result?': type(AnnotationResultSchema).or('null').describe('The result of the annotation'),
  'metadata?': type('unknown | null').describe('Metadata for the annotation'),
  'identifier?': type('string').describe(
    'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
  ),
  span_id: type('string').describe('OpenTelemetry Span ID (hex format w/o 0x prefix)'),
})

export type SpanAnnotation = typeof SpanAnnotationSchema.infer

export const SpanAnnotationsResponseBodySchema = type({
  data: type(SpanAnnotationSchema).array(),
  next_cursor: 'string | null',
})

export type SpanAnnotationsResponseBody = typeof SpanAnnotationsResponseBodySchema.infer

export const SpansResponseBodySchema = type({
  data: type(SpanSchema).array(),
  next_cursor: 'string | null',
})

export type SpansResponseBody = typeof SpansResponseBodySchema.infer

export const SubmitAgentSessionToolApprovalsRequestBodySchema = type({
  toolApprovals: type(type(ToolApprovalSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'Answers to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Resending a persisted answer is a no-op; an answer that reverses one, or that matches no call awaiting approval, is rejected with HTTP 409 and code ``agent_session_tool_approvals_conflict``.',
    ),
  lastMessageId: type('string').describe(
    "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
  ),
}).describe('Persist answered tool approvals without continuing the turn.')

export type SubmitAgentSessionToolApprovalsRequestBody =
  typeof SubmitAgentSessionToolApprovalsRequestBodySchema.infer

export const SubmitAgentSessionToolApprovalsResponseBodySchema = type({
  data: PhoenixUIMessageSchema,
}).describe('The trailing assistant message with the submitted approvals applied.')

export type SubmitAgentSessionToolApprovalsResponseBody =
  typeof SubmitAgentSessionToolApprovalsResponseBodySchema.infer

export const SubmitAgentSessionToolOutputsRequestBodySchema = type({
  toolOutputs: type(
    type(
      type(
        type(
          type(PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema).or(
            PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
          ),
        ).or(PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema),
      ).or(PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      'Client tool results for pending calls on the trailing assistant message, matched by ``toolCallId``. Resending a persisted output verbatim is a no-op; an output that differs from the persisted result or matches no call is rejected with HTTP 409 and code ``agent_session_tool_outputs_conflict``.',
    ),
  lastMessageId: type('string').describe(
    "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
  ),
}).describe('Persist resolved client tool outputs without continuing the turn.')

export type SubmitAgentSessionToolOutputsRequestBody =
  typeof SubmitAgentSessionToolOutputsRequestBodySchema.infer

export const SubmitAgentSessionToolOutputsResponseBodySchema = type({
  data: PhoenixUIMessageSchema,
}).describe('The trailing assistant message with the submitted outputs applied.')

export type SubmitAgentSessionToolOutputsResponseBody =
  typeof SubmitAgentSessionToolOutputsResponseBodySchema.infer

export const TraceAnnotationSchema = type({
  id: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  source: "'API' | 'APP'",
  user_id: 'string | null',
  name: type('string').describe('The name of the annotation'),
  annotator_kind: type("'LLM' | 'CODE' | 'HUMAN' | 'DECISION' | 'AGENT'").describe(
    'The kind of annotator used for the annotation',
  ),
  'result?': type(AnnotationResultSchema).or('null').describe('The result of the annotation'),
  'metadata?': type('unknown | null').describe('Metadata for the annotation'),
  'identifier?': type('string').describe(
    'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
  ),
  trace_id: type('string').describe('OpenTelemetry Trace ID (hex format w/o 0x prefix)'),
})

export type TraceAnnotation = typeof TraceAnnotationSchema.infer

export const TraceAnnotationsResponseBodySchema = type({
  data: type(TraceAnnotationSchema).array(),
  next_cursor: 'string | null',
})

export type TraceAnnotationsResponseBody = typeof TraceAnnotationsResponseBodySchema.infer

export const TransferTracesDataSchema = type({
  transferred_trace_count: type('number.integer').describe(
    'The number of traces that were moved to the destination project.',
  ),
  destination_project_id: type('string').describe(
    'The ID (GlobalID) of the project the traces were moved to.',
  ),
})

export type TransferTracesData = typeof TransferTracesDataSchema.infer

export const TransferTracesRequestBodySchema = type({
  trace_identifiers: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'The traces to transfer. Each identifier is either a trace ID (GlobalID) or an OpenTelemetry trace_id (hex string). Must be non-empty, and all traces must currently belong to the same source project.',
    ),
  destination_project_identifier: type('string').describe(
    'The destination project: either project ID (GlobalID) or project name.',
  ),
})

export type TransferTracesRequestBody = typeof TransferTracesRequestBodySchema.infer

export const TransferTracesResponseBodySchema = type({ data: TransferTracesDataSchema })

export type TransferTracesResponseBody = typeof TransferTracesResponseBodySchema.infer

export const UpdateAnnotationConfigResponseBodySchema = type({
  data: type(
    type(type(CategoricalAnnotationConfigSchema).and({ type: "'CATEGORICAL'" })).or(
      type(ContinuousAnnotationConfigSchema).and({ type: "'CONTINUOUS'" }),
    ),
  ).or(type(FreeformAnnotationConfigSchema).and({ type: "'FREEFORM'" })),
})

export type UpdateAnnotationConfigResponseBody =
  typeof UpdateAnnotationConfigResponseBodySchema.infer

export const UpdateDatasetLabelRequestBodySchema = type({
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe('New name for the label (null is rejected; name is required)'),
  'color?': type(
    type('string')
      .and(/^#([0-9a-f]{6})$/)
      .describe("A lowercase six-digit hex color code (e.g. '#00cc88')"),
  )
    .or('null')
    .describe('New lowercase hex color code for the label (null is rejected)'),
  'description?': type('string | null').describe(
    'New description for the label (null clears the description)',
  ),
}).describe('Fields to update on a dataset label. Omit a field to leave it unchanged.')

export type UpdateDatasetLabelRequestBody = typeof UpdateDatasetLabelRequestBodySchema.infer

export const UpdateDatasetLabelResponseBodySchema = type({ data: DatasetLabelSchema })

export type UpdateDatasetLabelResponseBody = typeof UpdateDatasetLabelResponseBodySchema.infer

export const UpdateDatasetSplitRequestBodySchema = type({
  'name?': type('string | null').describe('A new unique name for the split.'),
  'description?': type('string | null').describe('A new description, or null to clear it.'),
  'color?': type('string | null').describe('A new hex color for the split.'),
  'metadata?': type('unknown | null').describe(
    'New JSON metadata that replaces the existing metadata.',
  ),
  'add_example_ids?': type('string[]').describe(
    'Dataset example identifiers (GlobalIDs or user-provided IDs) to add to the split. Each example must belong to this dataset. Adding an example already in the split is a no-op.',
  ),
  'remove_example_ids?': type('string[]').describe(
    'Dataset example identifiers (GlobalIDs or user-provided IDs) to remove from the split.',
  ),
})

export type UpdateDatasetSplitRequestBody = typeof UpdateDatasetSplitRequestBodySchema.infer

export const UpdateDatasetSplitResponseBodySchema = type({ data: DatasetSplitSchema })

export type UpdateDatasetSplitResponseBody = typeof UpdateDatasetSplitResponseBodySchema.infer

export const UpdateExperimentRequestBodySchema = type({
  'name?': type('string | null').describe(
    'New name for the experiment (null is rejected; name is required)',
  ),
  'description?': type('string | null').describe(
    'New description for the experiment (null clears the description)',
  ),
  'metadata?': type('unknown | null').describe(
    'New metadata object for the experiment (replaces the existing metadata as a whole; null is rejected)',
  ),
}).describe('Fields to update on an experiment. Omit a field to leave it unchanged.')

export type UpdateExperimentRequestBody = typeof UpdateExperimentRequestBodySchema.infer

export const UpdateExperimentResponseBodySchema = type({ data: ExperimentSchema })

export type UpdateExperimentResponseBody = typeof UpdateExperimentResponseBodySchema.infer

export const UpdateProjectRequestBodySchema = type({ 'description?': 'string | null' })

export type UpdateProjectRequestBody = typeof UpdateProjectRequestBodySchema.infer

export const UpdateProjectResponseBodySchema = type({ data: ProjectSchema })

export type UpdateProjectResponseBody = typeof UpdateProjectResponseBodySchema.infer

export const UploadDatasetDataSchema = type({
  dataset_id: 'string',
  version_id: 'string',
  num_created_examples: 'number.integer',
  num_updated_examples: 'number.integer',
  num_deleted_examples: 'number.integer',
})

export type UploadDatasetData = typeof UploadDatasetDataSchema.infer

export const UploadDatasetResponseBodySchema = type({ data: UploadDatasetDataSchema })

export type UploadDatasetResponseBody = typeof UploadDatasetResponseBodySchema.infer

export const UpsertExperimentEvaluationRequestBodySchema = type({
  experiment_run_id: type('string').describe('The ID of the experiment run being evaluated'),
  name: type('string').describe('The name of the evaluation'),
  annotator_kind: type("'LLM' | 'CODE' | 'HUMAN' | 'DECISION' | 'AGENT'").describe(
    'The kind of annotator used for the evaluation',
  ),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the evaluation in ISO format'),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of the evaluation in ISO format'),
  'result?': type(ExperimentEvaluationResultSchema)
    .or('null')
    .describe('The result of the evaluation. Either result or error must be provided.'),
  'error?': type('string | null').describe(
    'Error message if the evaluation encountered an error. Either result or error must be provided.',
  ),
  'metadata?': type('unknown | null').describe('Metadata for the evaluation'),
  'trace_id?': type('string | null').describe('Optional trace ID for tracking'),
})

export type UpsertExperimentEvaluationRequestBody =
  typeof UpsertExperimentEvaluationRequestBodySchema.infer

export const UpsertExperimentEvaluationResponseBodyDataSchema = type({
  id: type('string').describe('The ID of the upserted experiment evaluation'),
})

export type UpsertExperimentEvaluationResponseBodyData =
  typeof UpsertExperimentEvaluationResponseBodyDataSchema.infer

export const UpsertExperimentEvaluationResponseBodySchema = type({
  data: UpsertExperimentEvaluationResponseBodyDataSchema,
})

export type UpsertExperimentEvaluationResponseBody =
  typeof UpsertExperimentEvaluationResponseBodySchema.infer

export const UpsertOrDeleteSecretsRequestSchema = type({
  secrets: type(SecretKeyValueSchema).array(),
}).describe('Request body for the PUT /secrets endpoint.')

export type UpsertOrDeleteSecretsRequest = typeof UpsertOrDeleteSecretsRequestSchema.infer

export const AgentErrorDataSchema = type({ errorText: 'string', '+': 'reject' }).describe(
  'Payload of the durable ``data-error`` part persisted for protocol errors.',
)

export type AgentErrorData = typeof AgentErrorDataSchema.infer

export const AgentErrorChunkSchema = type({
  'type?': "'data-error'",
  'id?': 'string | null',
  data: AgentErrorDataSchema,
  'transient?': 'boolean | null',
  '+': 'reject',
}).describe(
  'Durable data part paired with a standard protocol ``error`` chunk.\n\nStandard ``error`` chunks are transient: the reducer routes them to error\ncallbacks without adding a message part, so they vanish from persisted\ntranscripts. Pairing each one with this ``data-error`` part records the\nerror durably in the message for persistence, reload, and subagents.',
)

export type AgentErrorChunk = typeof AgentErrorChunkSchema.infer

export const PhoenixToolCallCallbackProviderMetadataSchema = type({
  toolExecutionEnvironment: "'client' | 'server'",
  'toolInputEmittedAt?': 'string | null',
  'clientStartedAt?': 'string | null',
  'clientEndedAt?': 'string | null',
  'outcome?': "'interrupted' | null",
  '+': 'reject',
}).describe(
  'Shape of the ``phoenix`` namespace the browser returns in\n``callProviderMetadata`` on resolved tool parts: the server-stamped fields\nplus browser-recorded execution timings.',
)

export type PhoenixToolCallCallbackProviderMetadata =
  typeof PhoenixToolCallCallbackProviderMetadataSchema.infer

export const PhoenixToolCallProviderMetadataSchema = type({
  toolExecutionEnvironment: "'client' | 'server'",
  'toolInputEmittedAt?': 'string | null',
  '+': 'reject',
}).describe(
  'Payload Phoenix stamps under the ``phoenix`` namespace of Vercel AI\n``providerMetadata`` on tool-call chunks (``tool-input-start`` and\n``tool-input-available``).',
)

export type PhoenixToolCallProviderMetadata = typeof PhoenixToolCallProviderMetadataSchema.infer

export const SessionSummaryChunkSchema = type({
  'type?': "'data-session-summary'",
  'id?': 'string | null',
  data: 'string',
  'transient?': 'true',
  '+': 'reject',
}).describe(
  "Transient ``data-session-summary`` stream chunk: the LLM-generated\nsession title, emitted on any turn that starts with the session still\nuntitled. Being transient, it reaches the client's ``onData`` callback\nbut is never appended to the message parts.\n\nSee the Vercel AI SDK data stream protocol:\n    - Data parts: https://ai-sdk.dev/docs/ai-sdk-ui/stream-protocol#data-parts\n    - Transient parts: https://ai-sdk.dev/docs/ai-sdk-ui/streaming-data#transient-data-parts-ephemeral",
)

export type SessionSummaryChunk = typeof SessionSummaryChunkSchema.infer

export const TranscriptPersistedDataSchema = type({ messageId: 'string' })

export type TranscriptPersistedData = typeof TranscriptPersistedDataSchema.infer

export const TranscriptPersistedChunkSchema = type({
  'type?': "'data-transcript-persisted'",
  'id?': 'string | null',
  data: TranscriptPersistedDataSchema,
  'transient?': 'true',
  '+': 'reject',
}).describe('Confirms that a streamed assistant message is durable.')

export type TranscriptPersistedChunk = typeof TranscriptPersistedChunkSchema.infer

export const getV1AnnotationConfigsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination (base64-encoded annotation config ID)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('Maximum number of configs to return'),
    })['~standard'],
  },
  response: { '~standard': GetAnnotationConfigsResponseBodySchema['~standard'] },
})

export const postV1AnnotationConfigsHandler = defineHandler({
  json: { '~standard': CreateAnnotationConfigDataSchema['~standard'] },
  response: { '~standard': CreateAnnotationConfigResponseBodySchema['~standard'] },
})

export const getV1AnnotationConfigsConfigIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      config_identifier: type('string').describe('ID or name of the annotation configuration'),
    })['~standard'],
  },
  response: { '~standard': GetAnnotationConfigResponseBodySchema['~standard'] },
})

export const putV1AnnotationConfigsConfigIdHandler = defineHandler({
  param: {
    '~standard': type({ config_id: type('string').describe('ID of the annotation configuration') })[
      '~standard'
    ],
  },
  json: { '~standard': CreateAnnotationConfigDataSchema['~standard'] },
  response: { '~standard': UpdateAnnotationConfigResponseBodySchema['~standard'] },
})

export const deleteV1AnnotationConfigsConfigIdHandler = defineHandler({
  param: {
    '~standard': type({ config_id: type('string').describe('ID of the annotation configuration') })[
      '~standard'
    ],
  },
  response: { '~standard': DeleteAnnotationConfigResponseBodySchema['~standard'] },
})

export const getV1ProjectsProjectIdentifierAnnotationConfigsHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination (base64-encoded annotation config ID)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('Maximum number of configs to return'),
    })['~standard'],
  },
  response: { '~standard': GetProjectAnnotationConfigsResponseBodySchema['~standard'] },
})

export const putV1ProjectsProjectIdentifierAnnotationConfigsHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name.',
      ),
    })['~standard'],
  },
  json: { '~standard': SetProjectAnnotationConfigsRequestBodySchema['~standard'] },
  response: { '~standard': SetProjectAnnotationConfigsResponseBodySchema['~standard'] },
})

export const putV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierHandler = defineHandler(
  {
    param: {
      '~standard': type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name.',
        ),
        config_identifier: type('string').describe(
          'The annotation configuration identifier: either ID or name.',
        ),
      })['~standard'],
    },
    response: { '~standard': AssignAnnotationConfigToProjectResponseBodySchema['~standard'] },
  },
)

export const deleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierHandler =
  defineHandler({
    param: {
      '~standard': type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name.',
        ),
        config_identifier: type('string').describe(
          'The annotation configuration identifier: either ID or name.',
        ),
      })['~standard'],
    },
  })

export const getV1ProjectsProjectIdentifierSpanAnnotationsHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'span_ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Optional list of span ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            ),
        ).or('null'),
      ),
      'identifier?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  ).array(),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `span_ids` must be supplied. When combined with `span_ids`, results are the AND-intersection of both filters.',
            ),
        ).or('null'),
      ),
      'include_annotation_names?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            ),
        ).or('null'),
      ),
      'exclude_annotation_names?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Optional list of annotation names to exclude from results.'),
        ).or('null'),
      ),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('A cursor for pagination'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 10000')
        .describe('The maximum number of annotations to return in a single request'),
    })['~standard'],
  },
  response: { '~standard': SpanAnnotationsResponseBodySchema['~standard'] },
})

export const deleteV1ProjectsProjectIdentifierSpanAnnotationsHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
        ),
      'identifier?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
        ),
      'annotator_kind?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'LLM' | 'CODE' | 'HUMAN' | 'DECISION' | 'AGENT'"),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
        ),
      'start_time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
        ),
      'end_time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
        ),
      'delete_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
        ),
    })['~standard'],
  },
})

export const getV1ProjectsProjectIdentifierTraceAnnotationsHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'trace_ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Optional list of trace ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            ),
        ).or('null'),
      ),
      'identifier?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  ).array(),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `trace_ids` must be supplied. When combined with `trace_ids`, results are the AND-intersection of both filters.',
            ),
        ).or('null'),
      ),
      'include_annotation_names?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            ),
        ).or('null'),
      ),
      'exclude_annotation_names?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Optional list of annotation names to exclude from results.'),
        ).or('null'),
      ),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('A cursor for pagination'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 10000')
        .describe('The maximum number of annotations to return in a single request'),
    })['~standard'],
  },
  response: { '~standard': TraceAnnotationsResponseBodySchema['~standard'] },
})

export const deleteV1ProjectsProjectIdentifierTraceAnnotationsHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
        ),
      'identifier?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
        ),
      'annotator_kind?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'LLM' | 'CODE' | 'HUMAN' | 'DECISION' | 'AGENT'"),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
        ),
      'start_time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
        ),
      'end_time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
        ),
      'delete_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
        ),
    })['~standard'],
  },
})

export const getV1ProjectsProjectIdentifierSessionAnnotationsHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'session_ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Optional list of session ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            ),
        ).or('null'),
      ),
      'identifier?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  ).array(),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `session_ids` must be supplied. When combined with `session_ids`, results are the AND-intersection of both filters.',
            ),
        ).or('null'),
      ),
      'include_annotation_names?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            ),
        ).or('null'),
      ),
      'exclude_annotation_names?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Optional list of annotation names to exclude from results.'),
        ).or('null'),
      ),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('A cursor for pagination'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 10000')
        .describe('The maximum number of annotations to return in a single request'),
    })['~standard'],
  },
  response: { '~standard': SessionAnnotationsResponseBodySchema['~standard'] },
})

export const deleteV1ProjectsProjectIdentifierSessionAnnotationsHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
        ),
      'identifier?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
        ),
      'annotator_kind?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'LLM' | 'CODE' | 'HUMAN' | 'DECISION' | 'AGENT'"),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
        ),
      'start_time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
        ),
      'end_time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
        ),
      'delete_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
        ),
    })['~standard'],
  },
})

export const getV1DatasetLabelsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination (a dataset label GlobalID)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('The max number of dataset labels to return at a time.'),
    })['~standard'],
  },
  response: { '~standard': GetDatasetLabelsResponseBodySchema['~standard'] },
})

export const postV1DatasetLabelsHandler = defineHandler({
  json: { '~standard': CreateDatasetLabelRequestBodySchema['~standard'] },
  response: { '~standard': CreateDatasetLabelResponseBodySchema['~standard'] },
})

export const getV1DatasetLabelsLabelIdHandler = defineHandler({
  param: {
    '~standard': type({ label_id: type('string').describe('The ID of the dataset label') })[
      '~standard'
    ],
  },
  response: { '~standard': GetDatasetLabelResponseBodySchema['~standard'] },
})

export const deleteV1DatasetLabelsLabelIdHandler = defineHandler({
  param: {
    '~standard': type({ label_id: type('string').describe('The ID of the dataset label') })[
      '~standard'
    ],
  },
})

export const patchV1DatasetLabelsLabelIdHandler = defineHandler({
  param: {
    '~standard': type({ label_id: type('string').describe('The ID of the dataset label') })[
      '~standard'
    ],
  },
  json: { '~standard': UpdateDatasetLabelRequestBodySchema['~standard'] },
  response: { '~standard': UpdateDatasetLabelResponseBodySchema['~standard'] },
})

export const getV1DatasetsDatasetIdentifierLabelsHandler = defineHandler({
  param: {
    '~standard': type({
      dataset_identifier: type('string').describe(
        'The dataset identifier: either the dataset ID (GlobalID) or its name.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListDatasetLabelsForDatasetResponseBodySchema['~standard'] },
})

export const putV1DatasetsDatasetIdentifierLabelsHandler = defineHandler({
  param: {
    '~standard': type({
      dataset_identifier: type('string').describe(
        'The dataset identifier: either the dataset ID (GlobalID) or its name.',
      ),
    })['~standard'],
  },
  json: { '~standard': SetDatasetLabelsRequestBodySchema['~standard'] },
  response: { '~standard': SetDatasetLabelsForDatasetResponseBodySchema['~standard'] },
})

export const putV1DatasetsDatasetIdentifierLabelsLabelIdHandler = defineHandler({
  param: {
    '~standard': type({
      dataset_identifier: type('string').describe(
        'The dataset identifier: either the dataset ID (GlobalID) or its name.',
      ),
      label_id: type('string').describe('The ID of the dataset label to apply'),
    })['~standard'],
  },
  response: { '~standard': AddDatasetLabelToDatasetResponseBodySchema['~standard'] },
})

export const deleteV1DatasetsDatasetIdentifierLabelsLabelIdHandler = defineHandler({
  param: {
    '~standard': type({
      dataset_identifier: type('string').describe(
        'The dataset identifier: either the dataset ID (GlobalID) or its name.',
      ),
      label_id: type('string').describe('The ID of the dataset label to remove'),
    })['~standard'],
  },
})

export const getV1DatasetsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination'),
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('An optional dataset name to filter by'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('The max number of datasets to return at a time.'),
    })['~standard'],
  },
  response: { '~standard': ListDatasetsResponseBodySchema['~standard'] },
})

export const getV1DatasetsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the dataset') })['~standard'],
  },
  response: { '~standard': GetDatasetResponseBodySchema['~standard'] },
})

export const deleteV1DatasetsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the dataset to delete.') })[
      '~standard'
    ],
  },
})

export const getV1DatasetsIdVersionsHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the dataset') })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('The max number of dataset versions to return at a time'),
    })['~standard'],
  },
  response: { '~standard': ListDatasetVersionsResponseBodySchema['~standard'] },
})

export const postV1DatasetsUploadHandler = defineHandler({
  query: {
    '~standard': type({
      'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, fulfill request synchronously and return JSON containing dataset_id.'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'action?': "'create' | 'append' | 'update'",
      name: 'string',
      'description?': 'string',
      'input_keys[]': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'output_keys[]': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'metadata_keys[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'split_keys[]?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'Deprecated: use split_key instead. Column names for auto-assigning examples to splits',
        ),
      'split_key?': type('string').describe(
        'Single column name containing split names (plain string or JSON list) per row',
      ),
      'flatten_keys[]?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'Column names whose object values should be flattened into their selected bucket',
        ),
      'span_id_key?': type('string').describe(
        'Column name for span IDs to link examples back to spans',
      ),
      'example_id_key?': type('string').describe(
        'Column name containing stable IDs for examples. When provided, examples with matching IDs are updated in place when their content changes.',
      ),
      file: 'File',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'action?': "'create' | 'append' | 'update'",
      name: 'string',
      'description?': 'string',
      inputs: type(type({})).array(),
      'outputs?': type(type({})).array(),
      'metadata?': type(type({})).array(),
      'splits?': type('string | string[] | null')
        .array()
        .describe('Split per example: string, string array, or null'),
      'span_ids?': type('string | null')
        .array()
        .describe('Span IDs to link examples back to spans'),
      'example_ids?': type('string | null')
        .array()
        .describe(
          "Optional example ID per example. If provided, it is used as the example's stable public ID.",
        ),
    })['~standard'],
  },
  response: { '~standard': type(UploadDatasetResponseBodySchema).or('null')['~standard'] },
})

export const getV1DatasetsIdExamplesHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the dataset') })['~standard'],
  },
  query: {
    '~standard': type({
      'version_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'The ID of the dataset version (if omitted, returns data from the latest version)',
        ),
      'split?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('List of dataset split identifiers (GlobalIDs or names) to filter by'),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': ListDatasetExamplesResponseBodySchema['~standard'] },
})

export const deleteV1DatasetsIdExamplesHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the dataset') })['~standard'],
  },
  query: {
    '~standard': type({
      example_ids: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 100')),
        )
        .describe(
          'Identifiers of the examples to delete: dataset example IDs (GlobalIDs) or user-provided IDs. To delete more examples, send more requests.',
        ),
    })['~standard'],
  },
})

export const getV1DatasetsDatasetIdentifierSplitsHandler = defineHandler({
  param: {
    '~standard': type({
      dataset_identifier: type('string').describe(
        'The dataset identifier: either dataset ID or dataset name.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 1000')
        .describe('The max number of dataset splits to return at a time.'),
    })['~standard'],
  },
  response: { '~standard': ListDatasetSplitsResponseBodySchema['~standard'] },
})

export const postV1DatasetsDatasetIdentifierSplitsHandler = defineHandler({
  param: {
    '~standard': type({
      dataset_identifier: type('string').describe(
        'The dataset identifier: either dataset ID or dataset name.',
      ),
    })['~standard'],
  },
  json: { '~standard': CreateDatasetSplitRequestBodySchema['~standard'] },
  response: { '~standard': CreateDatasetSplitResponseBodySchema['~standard'] },
})

export const deleteV1DatasetsDatasetIdentifierSplitsSplitIdHandler = defineHandler({
  param: {
    '~standard': type({
      dataset_identifier: type('string').describe(
        'The dataset identifier: either dataset ID or dataset name.',
      ),
      split_id: type('string').describe('The ID (GlobalID) of the dataset split.'),
    })['~standard'],
  },
})

export const patchV1DatasetsDatasetIdentifierSplitsSplitIdHandler = defineHandler({
  param: {
    '~standard': type({
      dataset_identifier: type('string').describe(
        'The dataset identifier: either dataset ID or dataset name.',
      ),
      split_id: type('string').describe('The ID (GlobalID) of the dataset split.'),
    })['~standard'],
  },
  json: { '~standard': UpdateDatasetSplitRequestBodySchema['~standard'] },
  response: { '~standard': UpdateDatasetSplitResponseBodySchema['~standard'] },
})

export const getV1DatasetsIdCsvHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the dataset') })['~standard'],
  },
  query: {
    '~standard': type({
      'version_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'The ID of the dataset version (if omitted, returns data from the latest version)',
        ),
    })['~standard'],
  },
})

export const getV1DatasetsIdJsonlHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the dataset') })['~standard'],
  },
  query: {
    '~standard': type({
      'version_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'The ID of the dataset version (if omitted, returns data from the latest version)',
        ),
    })['~standard'],
  },
})

export const getV1DatasetsIdJsonlOpenaiFtHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the dataset') })['~standard'],
  },
  query: {
    '~standard': type({
      'version_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'The ID of the dataset version (if omitted, returns data from the latest version)',
        ),
    })['~standard'],
  },
})

export const getV1DatasetsIdJsonlOpenaiEvalsHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the dataset') })['~standard'],
  },
  query: {
    '~standard': type({
      'version_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'The ID of the dataset version (if omitted, returns data from the latest version)',
        ),
    })['~standard'],
  },
})

export const getV1DatasetsDatasetIdExperimentsHandler = defineHandler({
  param: { '~standard': type({ dataset_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination (base64-encoded experiment ID)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('The max number of experiments to return at a time.'),
    })['~standard'],
  },
  response: { '~standard': ListExperimentsResponseBodySchema['~standard'] },
})

export const postV1DatasetsDatasetIdExperimentsHandler = defineHandler({
  param: { '~standard': type({ dataset_id: 'string' })['~standard'] },
  json: { '~standard': CreateExperimentRequestBodySchema['~standard'] },
  response: { '~standard': CreateExperimentResponseBodySchema['~standard'] },
})

export const getV1ExperimentsExperimentIdHandler = defineHandler({
  param: { '~standard': type({ experiment_id: 'string' })['~standard'] },
  response: { '~standard': GetExperimentResponseBodySchema['~standard'] },
})

export const deleteV1ExperimentsExperimentIdHandler = defineHandler({
  param: { '~standard': type({ experiment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'delete_project?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, also delete the project associated with the experiment that contains traces and spans for the experiment tasks.',
        ),
    })['~standard'],
  },
})

export const patchV1ExperimentsExperimentIdHandler = defineHandler({
  param: { '~standard': type({ experiment_id: 'string' })['~standard'] },
  json: { '~standard': UpdateExperimentRequestBodySchema['~standard'] },
  response: { '~standard': UpdateExperimentResponseBodySchema['~standard'] },
})

export const getV1ExperimentsExperimentIdIncompleteRunsHandler = defineHandler({
  param: { '~standard': type({ experiment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('Maximum number of examples with incomplete runs to return'),
    })['~standard'],
  },
  response: { '~standard': GetIncompleteExperimentRunsResponseBodySchema['~standard'] },
})

export const getV1ExperimentsExperimentIdJsonHandler = defineHandler({
  param: { '~standard': type({ experiment_id: 'string' })['~standard'] },
})

export const getV1ExperimentsExperimentIdCsvHandler = defineHandler({
  param: { '~standard': type({ experiment_id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getV1ExperimentsExperimentIdTagsHandler = defineHandler({
  param: {
    '~standard': type({ experiment_id: type('string').describe('The ID of the experiment') })[
      '~standard'
    ],
  },
  response: { '~standard': ListExperimentTagsResponseBodySchema['~standard'] },
})

export const postV1ExperimentsExperimentIdTagsHandler = defineHandler({
  param: {
    '~standard': type({ experiment_id: type('string').describe('The ID of the experiment') })[
      '~standard'
    ],
  },
  json: { '~standard': SetExperimentTagRequestBodySchema['~standard'] },
  response: { '~standard': SetExperimentTagResponseBodySchema['~standard'] },
})

export const deleteV1ExperimentsExperimentIdTagsTagIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      experiment_id: type('string').describe('The ID of the experiment'),
      tag_identifier: type('string').describe('The node ID or name of the tag to remove'),
    })['~standard'],
  },
})

export const getV1ExperimentsExperimentIdRunsHandler = defineHandler({
  param: { '~standard': type({ experiment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination (base64-encoded experiment run ID)'),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer > 0'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'The max number of experiment runs to return at a time. If not specified, returns all results.',
            ),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': ListExperimentRunsResponseBodySchema['~standard'] },
})

export const postV1ExperimentsExperimentIdRunsHandler = defineHandler({
  param: { '~standard': type({ experiment_id: 'string' })['~standard'] },
  json: { '~standard': CreateExperimentRunRequestBodySchema['~standard'] },
  response: { '~standard': CreateExperimentRunResponseBodySchema['~standard'] },
})

export const getV1ExperimentsExperimentIdIncompleteEvaluationsHandler = defineHandler({
  param: { '~standard': type({ experiment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'evaluation_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Evaluation names to check'),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('Maximum number of runs with incomplete evaluations to return'),
    })['~standard'],
  },
  response: { '~standard': GetIncompleteEvaluationsResponseBodySchema['~standard'] },
})

export const postV1ExperimentEvaluationsHandler = defineHandler({
  json: { '~standard': UpsertExperimentEvaluationRequestBodySchema['~standard'] },
  response: { '~standard': UpsertExperimentEvaluationResponseBodySchema['~standard'] },
})

export const getV1ProjectsProjectIdentifierTracesHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'start_time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Inclusive lower bound on trace start time (ISO 8601)'),
      'end_time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Exclusive upper bound on trace start time (ISO 8601)'),
      'sort?': type("'start_time' | 'latency_ms'").describe('Sort field'),
      'order?': type("'asc' | 'desc'").describe('Sort direction'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 1000')
        .describe('Maximum number of traces to return'),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Pagination cursor returned by a previous request'),
      'include_spans?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, include full span details for each trace. This significantly increases response size and query latency, especially with large page sizes. Prefer fetching spans lazily for individual traces when possible.',
        ),
      'session_identifier?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'List of session identifiers to filter traces by. Each value can be either a session_id string or a session GlobalID. Only traces belonging to the specified sessions will be returned.',
            ),
        ).or('null'),
      ),
      'error?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Deprecated: use `filter=error_count > 0` or `filter=error_count == 0`. Filter by trace error status. If true, only return traces that contain at least one span with `status_code == ERROR`. If false, only return traces with no errored spans. If omitted, traces are not filtered by error status.',
            ),
        ).or('null'),
      ),
      'min_latency_ms?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .to('number >= 0'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Inclusive lower bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms >= N`.',
            ),
        ).or('null'),
      ),
      'max_latency_ms?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .to('number >= 0'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Inclusive upper bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms <= N`.',
            ),
        ).or('null'),
      ),
      'filter?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Trace filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Combined with other filters using AND. Empty expressions do not filter. Invalid expressions return 400.',
        ),
    })['~standard'],
  },
  response: { '~standard': GetTracesResponseBodySchema['~standard'] },
})

export const deleteV1ProjectsProjectIdentifierTracesHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      start_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Required inclusive lower bound on trace start time (ISO 8601).'),
      end_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Required exclusive upper bound on trace start time (ISO 8601).'),
    })['~standard'],
  },
})

export const postV1TraceAnnotationsHandler = defineHandler({
  query: {
    '~standard': type({
      'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, fulfill request synchronously.'),
    })['~standard'],
  },
  json: { '~standard': AnnotateTracesRequestBodySchema['~standard'] },
  response: { '~standard': AnnotateTracesResponseBodySchema['~standard'] },
})

export const postV1TraceNotesHandler = defineHandler({
  json: { '~standard': CreateTraceNoteRequestBodySchema['~standard'] },
  response: { '~standard': CreateTraceNoteResponseBodySchema['~standard'] },
})

export const postV1TracesTransferHandler = defineHandler({
  json: { '~standard': TransferTracesRequestBodySchema['~standard'] },
  response: { '~standard': TransferTracesResponseBodySchema['~standard'] },
})

export const deleteV1TracesTraceIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      trace_identifier: type('string').describe(
        'The trace identifier: either a relay GlobalID or OpenTelemetry trace_id',
      ),
    })['~standard'],
  },
})

export const getV1ProjectsProjectIdentifierSpansOtlpv1Handler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Pagination cursor: the next_cursor of a previous response with the same sort'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 1000')
        .describe('Maximum number of spans to return'),
      'sort?': type(
        "'id' | 'start_time' | 'end_time' | 'latency_ms' | 'name' | 'cumulative_llm_token_count_total' | 'status_code'",
      ).describe("Sort field. 'id' orders by insertion; every other field breaks ties by id."),
      'order?': type("'asc' | 'desc'").describe('Sort direction'),
      'start_time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Inclusive lower bound time'),
      'end_time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Exclusive upper bound time'),
      'trace_id?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by one or more trace IDs'),
        ).or('null'),
      ),
      'span_id?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by one or more span IDs'),
        ).or('null'),
      ),
      'parent_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by parent span ID. Use "null" to get root spans only.'),
      'name?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by span name(s)'),
        ).or('null'),
      ),
      'status_code?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by status code(s). Values: OK, ERROR, UNSET'),
        ).or('null'),
      ),
      'attribute?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
            ),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': OtlpSpansResponseBodySchema['~standard'] },
})

export const getV1ProjectsProjectIdentifierSpansHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Pagination cursor: the next_cursor of a previous response with the same sort'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 1000')
        .describe('Maximum number of spans to return'),
      'sort?': type(
        "'id' | 'start_time' | 'end_time' | 'latency_ms' | 'name' | 'cumulative_llm_token_count_total' | 'status_code'",
      ).describe("Sort field. 'id' orders by insertion; every other field breaks ties by id."),
      'order?': type("'asc' | 'desc'").describe('Sort direction'),
      'start_time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Inclusive lower bound time'),
      'end_time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Exclusive upper bound time'),
      'trace_id?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by one or more trace IDs'),
        ).or('null'),
      ),
      'span_id?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by one or more span IDs'),
        ).or('null'),
      ),
      'parent_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by parent span ID. Use "null" to get root spans only.'),
      'name?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by span name(s)'),
        ).or('null'),
      ),
      'span_kind?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Filter by span kind(s). Values: LLM, CHAIN, TOOL, RETRIEVER, EMBEDDING, AGENT, RERANKER, GUARDRAIL, EVALUATOR, DECISION, UNKNOWN',
            ),
        ).or('null'),
      ),
      'status_code?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by status code(s). Values: OK, ERROR, UNSET'),
        ).or('null'),
      ),
      'attribute?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
            ),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': SpansResponseBodySchema['~standard'] },
})

export const postV1ProjectsProjectIdentifierSpansHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      ),
    })['~standard'],
  },
  json: { '~standard': CreateSpansRequestBodySchema['~standard'] },
  response: { '~standard': CreateSpansResponseBodySchema['~standard'] },
})

export const postV1SpanAnnotationsHandler = defineHandler({
  query: {
    '~standard': type({
      'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, fulfill request synchronously.'),
    })['~standard'],
  },
  json: { '~standard': AnnotateSpansRequestBodySchema['~standard'] },
  response: { '~standard': AnnotateSpansResponseBodySchema['~standard'] },
})

export const postV1SpanNotesHandler = defineHandler({
  json: { '~standard': CreateSpanNoteRequestBodySchema['~standard'] },
  response: { '~standard': CreateSpanNoteResponseBodySchema['~standard'] },
})

export const getV1SpansSpanIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      span_identifier: type('string').describe(
        'The span identifier: either a Global ID or OpenTelemetry span_id',
      ),
    })['~standard'],
  },
  response: { '~standard': GetSpanResponseBodySchema['~standard'] },
})

export const deleteV1SpansSpanIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      span_identifier: type('string').describe(
        'The span identifier: either a Global ID or OpenTelemetry span_id',
      ),
    })['~standard'],
  },
})

export const getV1PromptsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination (base64-encoded prompt ID)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('The max number of prompts to return at a time.'),
    })['~standard'],
  },
  response: { '~standard': GetPromptsResponseBodySchema['~standard'] },
})

export const postV1PromptsHandler = defineHandler({
  json: { '~standard': CreatePromptRequestBodySchema['~standard'] },
  response: { '~standard': CreatePromptResponseBodySchema['~standard'] },
})

export const getV1PromptsPromptIdentifierVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      prompt_identifier: type('string').describe('The identifier of the prompt, i.e. name or ID.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination (base64-encoded promptVersion ID)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('The max number of prompt versions to return at a time.'),
    })['~standard'],
  },
  response: { '~standard': GetPromptVersionsResponseBodySchema['~standard'] },
})

export const postV1PromptsPromptIdentifierVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      prompt_identifier: type('string').describe('The identifier of the prompt, i.e. name or ID.'),
    })['~standard'],
  },
  json: { '~standard': CreatePromptVersionRequestBodySchema['~standard'] },
  response: { '~standard': CreatePromptVersionResponseBodySchema['~standard'] },
})

export const getV1PromptVersionsPromptVersionIdHandler = defineHandler({
  param: {
    '~standard': type({
      prompt_version_id: type('string').describe('The ID of the prompt version.'),
    })['~standard'],
  },
  response: { '~standard': GetPromptResponseBodySchema['~standard'] },
})

export const getV1PromptsPromptIdentifierTagsTagNameHandler = defineHandler({
  param: {
    '~standard': type({
      prompt_identifier: type('string').describe('The identifier of the prompt, i.e. name or ID.'),
      tag_name: type('string').describe('The tag of the prompt version'),
    })['~standard'],
  },
  response: { '~standard': GetPromptResponseBodySchema['~standard'] },
})

export const getV1PromptsPromptIdentifierLatestHandler = defineHandler({
  param: {
    '~standard': type({
      prompt_identifier: type('string').describe('The identifier of the prompt, i.e. name or ID.'),
    })['~standard'],
  },
  response: { '~standard': GetPromptResponseBodySchema['~standard'] },
})

export const getV1PromptVersionsPromptVersionIdTagsHandler = defineHandler({
  param: {
    '~standard': type({
      prompt_version_id: type('string').describe('The ID of the prompt version.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination (base64-encoded promptVersionTag ID)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('The max number of tags to return at a time.'),
    })['~standard'],
  },
  response: { '~standard': GetPromptVersionTagsResponseBodySchema['~standard'] },
})

export const postV1PromptVersionsPromptVersionIdTagsHandler = defineHandler({
  param: {
    '~standard': type({
      prompt_version_id: type('string').describe('The ID of the prompt version.'),
    })['~standard'],
  },
  json: { '~standard': PromptVersionTagDataSchema['~standard'] },
})

export const deleteV1PromptVersionsPromptVersionIdTagsTagNameHandler = defineHandler({
  param: {
    '~standard': type({
      prompt_version_id: type('string').describe('The ID of the prompt version.'),
      tag_name: type('string').describe('The name of the tag to delete.'),
    })['~standard'],
  },
})

export const deleteV1PromptsPromptIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      prompt_identifier: type('string').describe('The identifier of the prompt, i.e. name or ID.'),
    })['~standard'],
  },
})

export const patchV1PromptsPromptIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      prompt_identifier: type('string').describe('The identifier of the prompt, i.e. name or ID.'),
    })['~standard'],
  },
  json: { '~standard': PatchPromptRequestBodySchema['~standard'] },
  response: { '~standard': PatchPromptResponseBodySchema['~standard'] },
})

export const getV1ProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination (project ID)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('The max number of projects to return at a time.'),
      'include_experiment_projects?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Include experiment projects in the response. Experiment projects are created from running experiments.',
        ),
      'include_dataset_evaluator_projects?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Include dataset evaluator projects in the response. Dataset evaluator projects are created when running experiments with persisted evaluators.',
        ),
      'name_contains?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Return only projects whose name contains this substring (case-insensitive).'),
    })['~standard'],
  },
  response: { '~standard': GetProjectsResponseBodySchema['~standard'] },
})

export const postV1ProjectsHandler = defineHandler({
  json: { '~standard': CreateProjectRequestBodySchema['~standard'] },
  response: { '~standard': CreateProjectResponseBodySchema['~standard'] },
})

export const getV1ProjectsProjectIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetProjectResponseBodySchema['~standard'] },
})

export const putV1ProjectsProjectIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      ),
    })['~standard'],
  },
  json: { '~standard': UpdateProjectRequestBodySchema['~standard'] },
  response: { '~standard': UpdateProjectResponseBodySchema['~standard'] },
})

export const deleteV1ProjectsProjectIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      ),
    })['~standard'],
  },
})

export const patchV1ProjectsProjectIdentifierRetentionHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name.',
      ),
    })['~standard'],
  },
  json: { '~standard': SetProjectRetentionPolicyRequestBodySchema['~standard'] },
  response: { '~standard': SetProjectRetentionPolicyResponseBodySchema['~standard'] },
})

export const getV1ModelProvidersHandler = defineHandler({
  response: { '~standard': GetModelProvidersResponseBodySchema['~standard'] },
})

export const getV1CustomModelProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination (custom provider ID)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 1000')
        .describe('The max number of custom providers to return at a time (at most 1000).'),
    })['~standard'],
  },
  response: { '~standard': GetCustomModelProvidersResponseBodySchema['~standard'] },
})

export const getV1SessionsSessionIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      session_identifier: type('string').describe(
        'The session identifier: either a GlobalID or user-provided session_id string.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetSessionResponseBodySchema['~standard'] },
})

export const deleteV1SessionsSessionIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      session_identifier: type('string').describe(
        'The session identifier: either a GlobalID or user-provided session_id string.',
      ),
    })['~standard'],
  },
})

export const postV1SessionsDeleteHandler = defineHandler({
  json: { '~standard': DeleteSessionsRequestBodySchema['~standard'] },
})

export const getV1ProjectsProjectIdentifierSessionsHandler = defineHandler({
  param: {
    '~standard': type({
      project_identifier: type('string').describe(
        'The project identifier: either project ID or project name.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination (session ID)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('The max number of sessions to return at a time.'),
      'order?': type("'asc' | 'desc'").describe(
        "Sort order by ID: 'asc' (ascending) or 'desc' (descending).",
      ),
      'filter?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Session filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Empty expressions do not filter. Invalid expressions return 400.',
        ),
    })['~standard'],
  },
  response: { '~standard': GetSessionsResponseBodySchema['~standard'] },
})

export const postV1SessionAnnotationsHandler = defineHandler({
  query: {
    '~standard': type({
      'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, fulfill request synchronously.'),
    })['~standard'],
  },
  json: { '~standard': AnnotateSessionsRequestBodySchema['~standard'] },
  response: { '~standard': AnnotateSessionsResponseBodySchema['~standard'] },
})

export const postV1SessionNotesHandler = defineHandler({
  json: { '~standard': CreateSessionNoteRequestBodySchema['~standard'] },
  response: { '~standard': CreateSessionNoteResponseBodySchema['~standard'] },
})

export const postV1DocumentAnnotationsHandler = defineHandler({
  query: {
    '~standard': type({
      'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If set to true, the annotations are inserted synchronously.'),
    })['~standard'],
  },
  json: { '~standard': AnnotateSpanDocumentsRequestBodySchema['~standard'] },
  response: { '~standard': AnnotateSpanDocumentsResponseBodySchema['~standard'] },
})

export const getV1UserHandler = defineHandler({
  response: { '~standard': GetViewerResponseBodySchema['~standard'] },
})

export const getV1UsersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Cursor for pagination (base64-encoded user ID)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('The max number of users to return at a time.'),
    })['~standard'],
  },
  response: { '~standard': GetUsersResponseBodySchema['~standard'] },
})

export const postV1UsersHandler = defineHandler({
  json: { '~standard': CreateUserRequestBodySchema['~standard'] },
  response: { '~standard': CreateUserResponseBodySchema['~standard'] },
})

export const deleteV1UsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').describe("The GlobalID of the user (e.g. 'VXNlcjox')."),
    })['~standard'],
  },
})

export const putV1SecretsHandler = defineHandler({
  json: { '~standard': UpsertOrDeleteSecretsRequestSchema['~standard'] },
  response: { '~standard': ResponseBodyUpsertOrDeleteSecretsResultSchema['~standard'] },
})

export const getV1UserApiKeysHandler = defineHandler({
  response: { '~standard': GetApiKeysResponseBodySchema['~standard'] },
})

export const postV1UserApiKeysHandler = defineHandler({
  json: { '~standard': CreateApiKeyRequestBodySchema['~standard'] },
  response: { '~standard': CreateApiKeyResponseBodySchema['~standard'] },
})

export const getV1UsersApiKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination (a UserApiKey GlobalID).'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 1000')
        .describe('The maximum number of API keys to return (at most 1000).'),
    })['~standard'],
  },
  response: { '~standard': GetAllUserApiKeysResponseBodySchema['~standard'] },
})

export const deleteV1UserApiKeysApiKeyIdHandler = defineHandler({
  param: {
    '~standard': type({ api_key_id: type('string').describe('The GlobalID of the API key.') })[
      '~standard'
    ],
  },
})

export const getV1SystemApiKeysHandler = defineHandler({
  response: { '~standard': GetApiKeysResponseBodySchema['~standard'] },
})

export const postV1SystemApiKeysHandler = defineHandler({
  json: { '~standard': CreateApiKeyRequestBodySchema['~standard'] },
  response: { '~standard': CreateApiKeyResponseBodySchema['~standard'] },
})

export const deleteV1SystemApiKeysApiKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      api_key_id: type('string').describe('The GlobalID of the system API key.'),
    })['~standard'],
  },
})

export const postV1ChatCompletionsHandler = defineHandler({
  json: { '~standard': CreateChatCompletionRequestBodySchema['~standard'] },
  response: { '~standard': ChatCompletionSchema['~standard'] },
})

export const getV1AgentSessionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Opaque pagination cursor.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 100'),
    })['~standard'],
  },
  response: { '~standard': ListAgentSessionsResponseBodySchema['~standard'] },
})

export const postV1AgentSessionsHandler = defineHandler({
  json: { '~standard': CreateAgentSessionRequestBodySchema['~standard'] },
  response: { '~standard': CreateAgentSessionResponseBodySchema['~standard'] },
})

export const getV1AgentSessionsSessionIdHandler = defineHandler({
  param: { '~standard': type({ session_id: 'string' })['~standard'] },
  response: { '~standard': GetAgentSessionResponseBodySchema['~standard'] },
})

export const patchV1AgentSessionsSessionIdHandler = defineHandler({
  param: { '~standard': type({ session_id: 'string' })['~standard'] },
  json: { '~standard': PatchAgentSessionRequestBodySchema['~standard'] },
  response: { '~standard': PatchAgentSessionResponseBodySchema['~standard'] },
})

export const getV1AgentSessionsSessionIdMessagesHandler = defineHandler({
  param: { '~standard': type({ session_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Opaque pagination cursor.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 1000'),
    })['~standard'],
  },
  response: { '~standard': ListAgentSessionMessagesResponseBodySchema['~standard'] },
})

export const postV1AgentSessionsSessionIdCompactHandler = defineHandler({
  param: { '~standard': type({ session_id: 'string' })['~standard'] },
  json: { '~standard': CompactAgentSessionRequestBodySchema['~standard'] },
  response: { '~standard': CompactAgentSessionResponseBodySchema['~standard'] },
})

export const postV1AgentSessionsSessionIdToolOutputsHandler = defineHandler({
  param: { '~standard': type({ session_id: 'string' })['~standard'] },
  json: { '~standard': SubmitAgentSessionToolOutputsRequestBodySchema['~standard'] },
  response: { '~standard': SubmitAgentSessionToolOutputsResponseBodySchema['~standard'] },
})

export const postV1AgentSessionsSessionIdToolApprovalsHandler = defineHandler({
  param: { '~standard': type({ session_id: 'string' })['~standard'] },
  json: { '~standard': SubmitAgentSessionToolApprovalsRequestBodySchema['~standard'] },
  response: { '~standard': SubmitAgentSessionToolApprovalsResponseBodySchema['~standard'] },
})

export const postV1AgentSessionsSessionIdChatHandler = defineHandler({
  param: { '~standard': type({ session_id: 'string' })['~standard'] },
  json: { '~standard': ChatRequestBodySchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postAuthLoginHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getAuthLogoutHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const postAuthRefreshHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const postAuthPasswordResetEmailHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const postAuthPasswordResetHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const postAuthLdapLoginHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getOauth2IdpNameLoginHandler = defineHandler({
  param: {
    '~standard': type({
      idp_name: type('string')
        .and(/[a-z0-9_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'returnUrl?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postOauth2IdpNameLoginHandler = defineHandler({
  param: {
    '~standard': type({
      idp_name: type('string')
        .and(/[a-z0-9_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'returnUrl?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getOauth2IdpNameTokensHandler = defineHandler({
  param: {
    '~standard': type({
      idp_name: type('string')
        .and(/[a-z0-9_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      state: 'string',
      'code?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'error?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'error_description?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  cookie: {
    '~standard': type({
      'phoenix-oauth2-state': 'string',
      'phoenix-oauth2-login-context?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'phoenix-oauth2-nonce': 'string',
      'phoenix-oauth2-code-verifier?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postAgentsServerSessionsSessionIdChatHandler = defineHandler({
  param: { '~standard': type({ session_id: 'string' })['~standard'] },
  json: { '~standard': LegacyChatRequestSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getArizePhoenixVersionHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getHealthzHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getReadyzHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})
