import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DatasetLabelSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]),
  color: z.string(),
})

export type DatasetLabel = z.infer<typeof DatasetLabelSchema>

export const AddDatasetLabelToDatasetResponseBodySchema = z.object({ data: DatasetLabelSchema })

export type AddDatasetLabelToDatasetResponseBody = z.infer<
  typeof AddDatasetLabelToDatasetResponseBodySchema
>

export const CustomProviderModelSelectionSchema = z
  .object({ providerType: z.literal('custom'), providerId: z.string(), modelName: z.string() })
  .meta({ description: 'Chat against a stored custom provider record.' })

export type CustomProviderModelSelection = z.infer<typeof CustomProviderModelSelectionSchema>

export const ModelProviderSchema = z.enum([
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
])

export type ModelProvider = z.infer<typeof ModelProviderSchema>

export const BuiltInProviderModelSelectionSchema = z
  .object({
    providerType: z.literal('builtin'),
    provider: ModelProviderSchema,
    modelName: z.string(),
  })
  .meta({
    description:
      'Chat against a Phoenix built-in provider.\n\nCredentials and connection details (base URL, Azure endpoint, AWS\nregion) are resolved from the secret store first and the process\nenvironment second.',
  })

export type BuiltInProviderModelSelection = z.infer<typeof BuiltInProviderModelSelectionSchema>

export const AgentModelSelectionSchema = z.xor([
  z.intersection(
    CustomProviderModelSelectionSchema,
    z.object({ providerType: z.literal('custom') }),
  ),
  z.intersection(
    BuiltInProviderModelSelectionSchema,
    z.object({ providerType: z.literal('builtin') }),
  ),
])

export type AgentModelSelection = z.infer<typeof AgentModelSelectionSchema>

export const AgentSessionConflictErrorSchema = z
  .object({
    code: z
      .enum([
        'agent_session_busy',
        'agent_session_model_stale',
        'agent_session_messages_stale',
        'agent_session_tool_outputs_conflict',
        'agent_session_tool_approvals_conflict',
        'agent_session_already_compact',
        'agent_session_compaction_conflict',
      ])
      .meta({ description: 'Machine-readable reason the request conflicted.' }),
    message: z
      .union([z.string(), z.null()])
      .meta({ description: 'Optional human-readable elaboration on the conflict.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Body of every HTTP 409 returned by the agent session routes.\n\n- ``agent_session_busy``: another turn holds the session's turn lock.\n- ``agent_session_model_stale``: the request asserted a model the session\n  is no longer set to; refetch the session before retrying.\n- ``agent_session_messages_stale``: the send's ``lastMessageId`` no longer\n  matches the persisted transcript — another client appended; refetch the\n  transcript and retry.\n- ``agent_session_tool_outputs_conflict``: the submitted ``toolOutputs`` do\n  not match the transcript's trailing assistant message (no trailing\n  assistant message to continue, an unknown ``toolCallId``, or a tool-name\n  mismatch). Unlike ``agent_session_messages_stale`` this is not a\n  concurrent-writer race but an inconsistent request; fix the client\n  rather than retrying.\n- ``agent_session_tool_approvals_conflict``: the submitted ``toolApprovals``\n  do not match the transcript's trailing assistant message (no trailing\n  assistant message to answer, an unknown ``toolCallId``, a call that is\n  not awaiting approval, or a reversal of an already-persisted answer).\n  Like the tool-output conflict this is an inconsistent request rather than\n  a concurrent-writer race; fix the client rather than retrying.\n- ``agent_session_already_compact``: there are no complete turns to\n  compact — either nothing new has finished since the transcript's latest\n  checkpoint, or a concurrent request's checkpoint already covers them.\n  Not retryable; the conversation is as compact as it can get.\n- ``agent_session_compaction_conflict``: the conversation changed while it\n  was being compacted; retry.",
  })

export type AgentSessionConflictError = z.infer<typeof AgentSessionConflictErrorSchema>

export const AgentSessionDataSchema = z.object({
  id: z.string(),
  title: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  is_ephemeral: z.boolean(),
  model: AgentModelSelectionSchema,
  is_active: z
    .boolean()
    .meta({
      description:
        'Whether a response is currently streaming on this session, i.e. its lock has a live (non-stale) heartbeat.',
    }),
  last_message_id: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'The message ID of the most recently persisted transcript message, or null for an empty transcript.',
    })
    .exactOptional(),
})

export type AgentSessionData = z.infer<typeof AgentSessionDataSchema>

export const AgentSessionSummarySchema = z.object({
  id: z.string(),
  title: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  is_ephemeral: z.boolean(),
})

export type AgentSessionSummary = z.infer<typeof AgentSessionSummarySchema>

export const AnnotationResultSchema = z.object({
  label: z
    .union([z.string(), z.null()])
    .meta({ description: 'The label assigned by the annotation' })
    .exactOptional(),
  score: z
    .union([z.number(), z.null()])
    .meta({ description: 'The score assigned by the annotation' })
    .exactOptional(),
  explanation: z
    .union([z.string(), z.null()])
    .meta({ description: 'Explanation of the annotation result' })
    .exactOptional(),
})

export type AnnotationResult = z.infer<typeof AnnotationResultSchema>

export const SessionAnnotationDataSchema = z.object({
  name: z.string().meta({ description: 'The name of the annotation' }),
  annotator_kind: z
    .enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'])
    .meta({ description: 'The kind of annotator used for the annotation' }),
  result: z
    .union([AnnotationResultSchema, z.null()])
    .meta({ description: 'The result of the annotation' })
    .exactOptional(),
  metadata: z
    .union([z.any(), z.null()])
    .meta({ description: 'Metadata for the annotation' })
    .exactOptional(),
  identifier: z
    .string()
    .default('')
    .meta({
      description:
        'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
    })
    .exactOptional(),
  session_id: z.string().meta({ description: 'Session ID' }),
})

export type SessionAnnotationData = z.infer<typeof SessionAnnotationDataSchema>

export const AnnotateSessionsRequestBodySchema = z.object({
  data: z.array(SessionAnnotationDataSchema),
})

export type AnnotateSessionsRequestBody = z.infer<typeof AnnotateSessionsRequestBodySchema>

export const InsertedSessionAnnotationSchema = z.object({
  id: z.string().meta({ description: 'The ID of the inserted session annotation' }),
})

export type InsertedSessionAnnotation = z.infer<typeof InsertedSessionAnnotationSchema>

export const AnnotateSessionsResponseBodySchema = z.object({
  data: z.array(InsertedSessionAnnotationSchema),
})

export type AnnotateSessionsResponseBody = z.infer<typeof AnnotateSessionsResponseBodySchema>

export const SpanDocumentAnnotationDataSchema = z.object({
  name: z.string().meta({ description: 'The name of the annotation' }),
  annotator_kind: z
    .enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'])
    .meta({ description: 'The kind of annotator used for the annotation' }),
  result: z
    .union([AnnotationResultSchema, z.null()])
    .meta({ description: 'The result of the annotation' })
    .exactOptional(),
  metadata: z
    .union([z.any(), z.null()])
    .meta({ description: 'Metadata for the annotation' })
    .exactOptional(),
  identifier: z
    .string()
    .default('')
    .meta({
      description:
        'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
    })
    .exactOptional(),
  span_id: z.string().meta({ description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)' }),
  document_position: z
    .int()
    .meta({
      description: 'A 0 based index of the document. E.x. the first document during retrieval is 0',
    }),
})

export type SpanDocumentAnnotationData = z.infer<typeof SpanDocumentAnnotationDataSchema>

export const AnnotateSpanDocumentsRequestBodySchema = z.object({
  data: z.array(SpanDocumentAnnotationDataSchema),
})

export type AnnotateSpanDocumentsRequestBody = z.infer<
  typeof AnnotateSpanDocumentsRequestBodySchema
>

export const InsertedSpanDocumentAnnotationSchema = z.object({
  id: z.string().meta({ description: 'The ID of the inserted span document annotation' }),
})

export type InsertedSpanDocumentAnnotation = z.infer<typeof InsertedSpanDocumentAnnotationSchema>

export const AnnotateSpanDocumentsResponseBodySchema = z.object({
  data: z.array(InsertedSpanDocumentAnnotationSchema),
})

export type AnnotateSpanDocumentsResponseBody = z.infer<
  typeof AnnotateSpanDocumentsResponseBodySchema
>

export const SpanAnnotationDataSchema = z.object({
  name: z.string().meta({ description: 'The name of the annotation' }),
  annotator_kind: z
    .enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'])
    .meta({ description: 'The kind of annotator used for the annotation' }),
  result: z
    .union([AnnotationResultSchema, z.null()])
    .meta({ description: 'The result of the annotation' })
    .exactOptional(),
  metadata: z
    .union([z.any(), z.null()])
    .meta({ description: 'Metadata for the annotation' })
    .exactOptional(),
  identifier: z
    .string()
    .default('')
    .meta({
      description:
        'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
    })
    .exactOptional(),
  span_id: z.string().meta({ description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)' }),
})

export type SpanAnnotationData = z.infer<typeof SpanAnnotationDataSchema>

export const AnnotateSpansRequestBodySchema = z.object({ data: z.array(SpanAnnotationDataSchema) })

export type AnnotateSpansRequestBody = z.infer<typeof AnnotateSpansRequestBodySchema>

export const InsertedSpanAnnotationSchema = z.object({
  id: z.string().meta({ description: 'The ID of the inserted span annotation' }),
})

export type InsertedSpanAnnotation = z.infer<typeof InsertedSpanAnnotationSchema>

export const AnnotateSpansResponseBodySchema = z.object({
  data: z.array(InsertedSpanAnnotationSchema),
})

export type AnnotateSpansResponseBody = z.infer<typeof AnnotateSpansResponseBodySchema>

export const TraceAnnotationDataSchema = z.object({
  name: z.string().meta({ description: 'The name of the annotation' }),
  annotator_kind: z
    .enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'])
    .meta({ description: 'The kind of annotator used for the annotation' }),
  result: z
    .union([AnnotationResultSchema, z.null()])
    .meta({ description: 'The result of the annotation' })
    .exactOptional(),
  metadata: z
    .union([z.any(), z.null()])
    .meta({ description: 'Metadata for the annotation' })
    .exactOptional(),
  identifier: z
    .string()
    .default('')
    .meta({
      description:
        'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
    })
    .exactOptional(),
  trace_id: z.string().meta({ description: 'OpenTelemetry Trace ID (hex format w/o 0x prefix)' }),
})

export type TraceAnnotationData = z.infer<typeof TraceAnnotationDataSchema>

export const AnnotateTracesRequestBodySchema = z.object({
  data: z
    .array(TraceAnnotationDataSchema)
    .meta({ description: 'The trace annotations to be upserted' }),
})

export type AnnotateTracesRequestBody = z.infer<typeof AnnotateTracesRequestBodySchema>

export const InsertedTraceAnnotationSchema = z.object({
  id: z.string().meta({ description: 'The ID of the inserted trace annotation' }),
})

export type InsertedTraceAnnotation = z.infer<typeof InsertedTraceAnnotationSchema>

export const AnnotateTracesResponseBodySchema = z.object({
  data: z.array(InsertedTraceAnnotationSchema),
})

export type AnnotateTracesResponseBody = z.infer<typeof AnnotateTracesResponseBodySchema>

export const AnonymousUserSchema = z.object({ auth_method: z.literal('ANONYMOUS') })

export type AnonymousUser = z.infer<typeof AnonymousUserSchema>

export const ApiKeySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  expires_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
})

export type ApiKey = z.infer<typeof ApiKeySchema>

export const ApiKeyDataSchema = z.object({
  name: z.string().meta({ description: 'A human-readable name for the API key.' }),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'An optional description of what the API key is for.' })
    .exactOptional(),
  expires_at: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'When the API key expires. The key never expires when omitted.' })
    .exactOptional(),
})

export type ApiKeyData = z.infer<typeof ApiKeyDataSchema>

export const ApiKeyUserSchema = z.object({
  id: z.string(),
  username: z.string(),
  email: z.union([z.string(), z.null()]),
})

export type ApiKeyUser = z.infer<typeof ApiKeyUserSchema>

export const AppContextSchema = z
  .strictObject({ type: z.literal('app'), currentDateTime: z.string(), timeZone: z.string() })
  .meta({ description: 'Per-turn browser clock context for resolving relative time requests.' })

export type AppContext = z.infer<typeof AppContextSchema>

export const OptimizationDirectionSchema = z.enum(['MINIMIZE', 'MAXIMIZE', 'NONE'])

export type OptimizationDirection = z.infer<typeof OptimizationDirectionSchema>

export const CategoricalAnnotationValueSchema = z.object({
  label: z.string(),
  score: z.union([z.number(), z.null()]).exactOptional(),
})

export type CategoricalAnnotationValue = z.infer<typeof CategoricalAnnotationValueSchema>

export const CategoricalAnnotationConfigSchema = z.object({
  name: z.string(),
  type: z.literal('CATEGORICAL'),
  description: z.union([z.string(), z.null()]).exactOptional(),
  optimization_direction: OptimizationDirectionSchema,
  values: z.array(CategoricalAnnotationValueSchema),
  id: z.string(),
})

export type CategoricalAnnotationConfig = z.infer<typeof CategoricalAnnotationConfigSchema>

export const ContinuousAnnotationConfigSchema = z.object({
  name: z.string(),
  type: z.literal('CONTINUOUS'),
  description: z.union([z.string(), z.null()]).exactOptional(),
  optimization_direction: OptimizationDirectionSchema,
  lower_bound: z.union([z.number(), z.null()]).exactOptional(),
  upper_bound: z.union([z.number(), z.null()]).exactOptional(),
  id: z.string(),
})

export type ContinuousAnnotationConfig = z.infer<typeof ContinuousAnnotationConfigSchema>

export const FreeformAnnotationConfigSchema = z.object({
  name: z.string(),
  type: z.literal('FREEFORM'),
  description: z.union([z.string(), z.null()]).exactOptional(),
  optimization_direction: z.union([OptimizationDirectionSchema, z.null()]).exactOptional(),
  threshold: z.union([z.number(), z.null()]).exactOptional(),
  lower_bound: z.union([z.number(), z.null()]).exactOptional(),
  upper_bound: z.union([z.number(), z.null()]).exactOptional(),
  id: z.string(),
})

export type FreeformAnnotationConfig = z.infer<typeof FreeformAnnotationConfigSchema>

export const AssignAnnotationConfigToProjectResponseBodySchema = z.object({
  data: z.xor([
    z.intersection(CategoricalAnnotationConfigSchema, z.object({ type: z.literal('CATEGORICAL') })),
    z.intersection(ContinuousAnnotationConfigSchema, z.object({ type: z.literal('CONTINUOUS') })),
    z.intersection(FreeformAnnotationConfigSchema, z.object({ type: z.literal('FREEFORM') })),
  ]),
})

export type AssignAnnotationConfigToProjectResponseBody = z.infer<
  typeof AssignAnnotationConfigToProjectResponseBodySchema
>

export const AssistantMessageMetadataUsageTokensSchema = z.strictObject({
  prompt: z.int(),
  completion: z.int(),
  total: z.int(),
})

export type AssistantMessageMetadataUsageTokens = z.infer<
  typeof AssistantMessageMetadataUsageTokensSchema
>

export const AssistantMessageMetadataUsageCacheTokenDetailsSchema = z
  .strictObject({ cacheRead: z.int(), cacheWrite: z.int() })
  .meta({
    description:
      "Prompt-cache token counts, mounted as the usage payload's\n``prompt_details`` because cached tokens are a breakdown of the prompt.",
  })

export type AssistantMessageMetadataUsageCacheTokenDetails = z.infer<
  typeof AssistantMessageMetadataUsageCacheTokenDetailsSchema
>

export const AssistantMessageMetadataUsageSchema = z.strictObject({
  tokens: AssistantMessageMetadataUsageTokensSchema,
  promptDetails: z
    .union([AssistantMessageMetadataUsageCacheTokenDetailsSchema, z.null()])
    .exactOptional(),
})

export type AssistantMessageMetadataUsage = z.infer<typeof AssistantMessageMetadataUsageSchema>

export const BuiltInModelProviderSchema = z.object({
  provider: ModelProviderSchema.meta({
    description:
      "The provider family identifier, accepted wherever a built-in model provider is specified (e.g. 'OPENAI').",
  }),
  name: z
    .string()
    .meta({ description: "The human-readable name of the provider family (e.g. 'OpenAI')." }),
})

export type BuiltInModelProvider = z.infer<typeof BuiltInModelProviderSchema>

export const CategoricalAnnotationConfigDataSchema = z.object({
  name: z.string(),
  type: z.literal('CATEGORICAL'),
  description: z.union([z.string(), z.null()]).exactOptional(),
  optimization_direction: OptimizationDirectionSchema,
  values: z.array(CategoricalAnnotationValueSchema),
})

export type CategoricalAnnotationConfigData = z.infer<typeof CategoricalAnnotationConfigDataSchema>

export const ChatCompletionMessageSchema = z.object({
  role: z.literal('assistant').default('assistant').exactOptional(),
  content: z.string(),
})

export type ChatCompletionMessage = z.infer<typeof ChatCompletionMessageSchema>

export const ChatCompletionChoiceSchema = z.object({
  index: z.int().default(0).exactOptional(),
  message: ChatCompletionMessageSchema,
  finish_reason: z.string(),
})

export type ChatCompletionChoice = z.infer<typeof ChatCompletionChoiceSchema>

export const ChatCompletionUsagePromptTokensDetailsSchema = z.object({ cached_tokens: z.int() })

export type ChatCompletionUsagePromptTokensDetails = z.infer<
  typeof ChatCompletionUsagePromptTokensDetailsSchema
>

export const ChatCompletionUsageSchema = z.object({
  prompt_tokens: z.int(),
  completion_tokens: z.int(),
  total_tokens: z.int(),
  prompt_tokens_details: z
    .union([ChatCompletionUsagePromptTokensDetailsSchema, z.null()])
    .exactOptional(),
})

export type ChatCompletionUsage = z.infer<typeof ChatCompletionUsageSchema>

export const ChatCompletionSchema = z.object({
  id: z.string(),
  object: z.literal('chat.completion').default('chat.completion').exactOptional(),
  created: z.int(),
  model: z.string(),
  choices: z.array(ChatCompletionChoiceSchema),
  usage: ChatCompletionUsageSchema,
})

export type ChatCompletion = z.infer<typeof ChatCompletionSchema>

export const ChatCompletionErrorDetailSchema = z.object({
  message: z.string(),
  type: z.string(),
  param: z.union([z.string(), z.null()]).exactOptional(),
  code: z.union([z.string(), z.null()]).exactOptional(),
})

export type ChatCompletionErrorDetail = z.infer<typeof ChatCompletionErrorDetailSchema>

export const ChatCompletionErrorResponseSchema = z.object({
  error: ChatCompletionErrorDetailSchema,
})

export type ChatCompletionErrorResponse = z.infer<typeof ChatCompletionErrorResponseSchema>

export const ChatCompletionTextPartSchema = z.object({ type: z.literal('text'), text: z.string() })

export type ChatCompletionTextPart = z.infer<typeof ChatCompletionTextPartSchema>

export const ChatCompletionRequestMessageSchema = z.object({
  role: z.enum(['system', 'developer', 'user', 'assistant']),
  content: z.union([z.string(), z.array(ChatCompletionTextPartSchema)]),
})

export type ChatCompletionRequestMessage = z.infer<typeof ChatCompletionRequestMessageSchema>

export const ChatCompletionStreamOptionsSchema = z.object({
  include_usage: z.boolean().default(false).exactOptional(),
})

export type ChatCompletionStreamOptions = z.infer<typeof ChatCompletionStreamOptionsSchema>

export const ProjectUIContextSchema = z.strictObject({
  type: z.literal('project'),
  projectNodeId: z.string(),
  spanFilter: z.union([z.string(), z.null()]).exactOptional(),
})

export type ProjectUIContext = z.infer<typeof ProjectUIContextSchema>

export const TraceUIContextSchema = z.strictObject({
  type: z.literal('trace'),
  projectNodeId: z.string(),
  otelTraceId: z.string().regex(/^[0-9a-f]{32}$/),
})

export type TraceUIContext = z.infer<typeof TraceUIContextSchema>

export const SessionUIContextSchema = z.strictObject({
  type: z.literal('session'),
  projectNodeId: z.string(),
  sessionNodeId: z.string(),
})

export type SessionUIContext = z.infer<typeof SessionUIContextSchema>

export const PromptUIContextSchema = z.strictObject({
  type: z.literal('prompt'),
  promptNodeId: z.string(),
})

export type PromptUIContext = z.infer<typeof PromptUIContextSchema>

export const PromptVersionUIContextSchema = z.strictObject({
  type: z.literal('prompt_version'),
  promptNodeId: z.string(),
  promptVersionNodeId: z.string(),
})

export type PromptVersionUIContext = z.infer<typeof PromptVersionUIContextSchema>

export const SpanUIContextSchema = z.strictObject({
  type: z.literal('span'),
  projectNodeId: z.union([z.string(), z.null()]).exactOptional(),
  spanNodeId: z.union([z.string(), z.null()]).exactOptional(),
  otelSpanId: z.union([z.string().regex(/^[0-9a-f]{16}$/), z.null()]).exactOptional(),
})

export type SpanUIContext = z.infer<typeof SpanUIContextSchema>

export const PlaygroundExperimentScaffoldUIContextSchema = z.strictObject({
  name: z.union([z.string(), z.null()]).exactOptional(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  hasMetadata: z.boolean().default(false).exactOptional(),
})

export type PlaygroundExperimentScaffoldUIContext = z.infer<
  typeof PlaygroundExperimentScaffoldUIContextSchema
>

export const PlaygroundBuiltinModelUIContextSchema = z.strictObject({
  type: z.literal('builtin').default('builtin').exactOptional(),
  provider: z.string(),
  modelName: z.string(),
})

export type PlaygroundBuiltinModelUIContext = z.infer<typeof PlaygroundBuiltinModelUIContextSchema>

export const PlaygroundCustomProviderModelUIContextSchema = z.strictObject({
  type: z.literal('custom').default('custom').exactOptional(),
  customProviderId: z.string(),
  customProviderName: z.string(),
  provider: z.string(),
  modelName: z.string(),
})

export type PlaygroundCustomProviderModelUIContext = z.infer<
  typeof PlaygroundCustomProviderModelUIContextSchema
>

export const PlaygroundInstanceUIContextSchema = z.strictObject({
  instanceId: z.int(),
  model: z
    .union([
      z.xor([
        z.intersection(
          PlaygroundBuiltinModelUIContextSchema,
          z.object({ type: z.literal('builtin') }),
        ),
        z.intersection(
          PlaygroundCustomProviderModelUIContextSchema,
          z.object({ type: z.literal('custom') }),
        ),
      ]),
      z.null(),
    ])
    .exactOptional(),
  experimentId: z.union([z.string(), z.null()]).exactOptional(),
})

export type PlaygroundInstanceUIContext = z.infer<typeof PlaygroundInstanceUIContextSchema>

export const PlaygroundEvaluatorUIContextSchema = z.strictObject({
  datasetEvaluatorId: z.string(),
  name: z.string(),
  kind: z.enum(['LLM', 'CODE', 'BUILTIN']),
  isBuiltin: z.boolean(),
  isApplied: z.boolean(),
})

export type PlaygroundEvaluatorUIContext = z.infer<typeof PlaygroundEvaluatorUIContextSchema>

export const PlaygroundUIContextSchema = z.strictObject({
  type: z.literal('playground'),
  recordExperiments: z.boolean().default(true).exactOptional(),
  repetitions: z.int().default(1).exactOptional(),
  nextExperimentScaffold: z
    .union([PlaygroundExperimentScaffoldUIContextSchema, z.null()])
    .exactOptional(),
  instances: z.array(PlaygroundInstanceUIContextSchema).exactOptional(),
  evaluators: z.array(PlaygroundEvaluatorUIContextSchema).exactOptional(),
})

export type PlaygroundUIContext = z.infer<typeof PlaygroundUIContextSchema>

export const CodeEvaluatorUIContextSchema = z.strictObject({
  type: z.literal('code_evaluator'),
  evaluatorNodeId: z.union([z.string(), z.null()]).exactOptional(),
})

export type CodeEvaluatorUIContext = z.infer<typeof CodeEvaluatorUIContextSchema>

export const LlmEvaluatorUIContextSchema = z.strictObject({
  type: z.literal('llm_evaluator'),
  evaluatorNodeId: z.union([z.string(), z.null()]).exactOptional(),
})

export type LlmEvaluatorUIContext = z.infer<typeof LlmEvaluatorUIContextSchema>

export const DatasetUIContextSchema = z.strictObject({
  type: z.literal('dataset'),
  datasetNodeId: z.string(),
  datasetVersionNodeId: z.union([z.string(), z.null()]).exactOptional(),
})

export type DatasetUIContext = z.infer<typeof DatasetUIContextSchema>

export const GraphQLContextSchema = z
  .strictObject({ type: z.literal('graphql'), mutationsEnabled: z.boolean() })
  .meta({ description: 'Deprecated GraphQL mutations opt-in.', deprecated: true })

export type GraphQLContext = z.infer<typeof GraphQLContextSchema>

export const WebAccessContextSchema = z
  .strictObject({ type: z.literal('web_access'), enabled: z.boolean() })
  .meta({ description: "User's per-turn request to expose web search / fetch tools." })

export type WebAccessContext = z.infer<typeof WebAccessContextSchema>

export const SubagentsContextSchema = z
  .strictObject({ type: z.literal('subagents'), enabled: z.boolean() })
  .meta({ description: "User's per-turn request to expose the subagent-spawning tool." })

export type SubagentsContext = z.infer<typeof SubagentsContextSchema>

export const ChatContextSchema = z
  .xor([
    z.intersection(AppContextSchema, z.object({ type: z.literal('app') })),
    z.intersection(ProjectUIContextSchema, z.object({ type: z.literal('project') })),
    z.intersection(TraceUIContextSchema, z.object({ type: z.literal('trace') })),
    z.intersection(SessionUIContextSchema, z.object({ type: z.literal('session') })),
    z.intersection(PromptUIContextSchema, z.object({ type: z.literal('prompt') })),
    z.intersection(PromptVersionUIContextSchema, z.object({ type: z.literal('prompt_version') })),
    z.intersection(SpanUIContextSchema, z.object({ type: z.literal('span') })),
    z.intersection(PlaygroundUIContextSchema, z.object({ type: z.literal('playground') })),
    z.intersection(CodeEvaluatorUIContextSchema, z.object({ type: z.literal('code_evaluator') })),
    z.intersection(LlmEvaluatorUIContextSchema, z.object({ type: z.literal('llm_evaluator') })),
    z.intersection(DatasetUIContextSchema, z.object({ type: z.literal('dataset') })),
    z.intersection(GraphQLContextSchema, z.object({ type: z.literal('graphql') })),
    z.intersection(WebAccessContextSchema, z.object({ type: z.literal('web_access') })),
    z.intersection(SubagentsContextSchema, z.object({ type: z.literal('subagents') })),
  ])
  .meta({ description: 'Discriminated union of every UI-state context the agent understands.' })

export type ChatContext = z.infer<typeof ChatContextSchema>

export const TurnTraceContextSchema = z
  .strictObject({
    traceId: z.string().regex(/^[0-9a-f]{32}$/),
    rootSpanId: z.string().regex(/^[0-9a-f]{16}$/),
    startedAt: z.iso.datetime({ offset: true }),
  })
  .meta({ description: "The trace identity a turn's spans are parented to." })

export type TurnTraceContext = z.infer<typeof TurnTraceContextSchema>

export const PhoenixAssistantMessageMetadataSchema = z
  .strictObject({
    type: z.literal('assistant'),
    sessionId: z.string(),
    turnTraceContext: z.union([TurnTraceContextSchema, z.null()]).exactOptional(),
    usage: z.union([AssistantMessageMetadataUsageSchema, z.null()]).exactOptional(),
    interrupted: z.boolean().default(false).exactOptional(),
  })
  .meta({ description: 'The ``phoenix`` metadata namespace of an assistant message.' })

export type PhoenixAssistantMessageMetadata = z.infer<typeof PhoenixAssistantMessageMetadataSchema>

export const UIContextsSchema = z.strictObject({
  project: z.union([ProjectUIContextSchema, z.null()]).exactOptional(),
  trace: z.union([TraceUIContextSchema, z.null()]).exactOptional(),
  session: z.union([SessionUIContextSchema, z.null()]).exactOptional(),
  span: z.union([SpanUIContextSchema, z.null()]).exactOptional(),
  prompt: z.union([PromptUIContextSchema, z.null()]).exactOptional(),
  promptVersion: z.union([PromptVersionUIContextSchema, z.null()]).exactOptional(),
  dataset: z.union([DatasetUIContextSchema, z.null()]).exactOptional(),
  playground: z.union([PlaygroundUIContextSchema, z.null()]).exactOptional(),
  codeEvaluator: z.union([CodeEvaluatorUIContextSchema, z.null()]).exactOptional(),
  llmEvaluator: z.union([LlmEvaluatorUIContextSchema, z.null()]).exactOptional(),
})

export type UIContexts = z.infer<typeof UIContextsSchema>

export const PhoenixUserMessageMetadataSchema = z
  .strictObject({
    type: z.literal('user'),
    currentDateTime: z.string().max(128),
    timeZone: z.string().max(128),
    isCompactionMessage: z.boolean().default(false).exactOptional(),
    uiContexts: z.union([UIContextsSchema, z.null()]).exactOptional(),
    editPermission: z.enum(['manual', 'bypass']).default('manual').exactOptional(),
  })
  .meta({
    description:
      'The ``phoenix`` metadata namespace the browser attaches to outgoing\nuser messages.',
  })

export type PhoenixUserMessageMetadata = z.infer<typeof PhoenixUserMessageMetadataSchema>

export const PydanticAIMessageMetadataSchema = z
  .strictObject({
    timestamp: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  })
  .meta({
    description:
      "Local pin of pydantic-ai's message-level ``pydantic_ai`` metadata\nnamespace (its private ``_PydanticAIMessageMetadata``), merged into the\nassistant metadata by the stream's metadata chunk.",
  })

export type PydanticAIMessageMetadata = z.infer<typeof PydanticAIMessageMetadataSchema>

export const MessageMetadataSchema = z
  .strictObject({
    phoenix: z
      .union([
        z.xor([
          z.intersection(
            PhoenixAssistantMessageMetadataSchema,
            z.object({ type: z.literal('assistant') }),
          ),
          z.intersection(PhoenixUserMessageMetadataSchema, z.object({ type: z.literal('user') })),
        ]),
        z.null(),
      ])
      .exactOptional(),
    pydantic_ai: z.union([PydanticAIMessageMetadataSchema, z.null()]).exactOptional(),
  })
  .meta({ description: '``UIMessage.metadata`` as a registry of namespaces.' })

export type MessageMetadata = z.infer<typeof MessageMetadataSchema>

export const TextUIPartSchema = z
  .strictObject({
    type: z.literal('text').default('text').exactOptional(),
    text: z.string(),
    state: z.union([z.enum(['streaming', 'done']), z.null()]).exactOptional(),
    providerMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  })
  .meta({ description: 'A text part of a message.' })

export type TextUIPart = z.infer<typeof TextUIPartSchema>

export const ReasoningUIPartSchema = z
  .strictObject({
    type: z.literal('reasoning').default('reasoning').exactOptional(),
    id: z.union([z.string(), z.null()]).exactOptional(),
    text: z.string(),
    state: z.union([z.enum(['streaming', 'done']), z.null()]).exactOptional(),
    providerMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  })
  .meta({ description: 'A reasoning part of a message.' })

export type ReasoningUIPart = z.infer<typeof ReasoningUIPartSchema>

export const ToolApprovalRequestedSchema = z
  .strictObject({ id: z.string() })
  .meta({ description: 'Tool approval in requested state (awaiting user response).' })

export type ToolApprovalRequested = z.infer<typeof ToolApprovalRequestedSchema>

export const ToolApprovalRespondedSchema = z
  .strictObject({
    id: z.string(),
    approved: z.boolean(),
    reason: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Tool approval in responded state (user has approved or denied).' })

export type ToolApprovalResponded = z.infer<typeof ToolApprovalRespondedSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema = z
  .strictObject({
    type: z.string().regex(/^tool-/),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('input-streaming').default('input-streaming').exactOptional(),
    input: z.union([z.any(), z.null()]).exactOptional(),
    rawInput: z.union([z.string(), z.null()]).exactOptional(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Tool part in input-streaming state.' })

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPart = z.infer<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema
>

export const ToolInputAvailablePartSchema = z
  .strictObject({
    type: z.string().regex(/^tool-/),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('input-available').default('input-available').exactOptional(),
    input: z.union([z.any(), z.null()]).exactOptional(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Tool part in input-available state.' })

export type ToolInputAvailablePart = z.infer<typeof ToolInputAvailablePartSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema = z
  .strictObject({
    type: z.string().regex(/^tool-/),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('output-available').default('output-available').exactOptional(),
    input: z.union([z.any(), z.null()]).exactOptional(),
    output: z.union([z.any(), z.null()]).exactOptional(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    resultProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    preliminary: z.union([z.boolean(), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Tool part in output-available state.' })

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePart = z.infer<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema
>

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema = z
  .strictObject({
    type: z.string().regex(/^tool-/),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('output-error').default('output-error').exactOptional(),
    input: z.union([z.any(), z.null()]).exactOptional(),
    rawInput: z.union([z.any(), z.null()]).exactOptional(),
    errorText: z.string(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    resultProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Tool part in output-error state.' })

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPart = z.infer<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema
>

export const ToolApprovalRequestedPartSchema = z
  .strictObject({
    type: z.string().regex(/^tool-/),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('approval-requested').default('approval-requested').exactOptional(),
    input: z.union([z.any(), z.null()]).exactOptional(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Tool part in approval-requested state (awaiting user decision).' })

export type ToolApprovalRequestedPart = z.infer<typeof ToolApprovalRequestedPartSchema>

export const ToolApprovalRespondedPartSchema = z
  .strictObject({
    type: z.string().regex(/^tool-/),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('approval-responded').default('approval-responded').exactOptional(),
    input: z.union([z.any(), z.null()]).exactOptional(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({
    description: 'Tool part in approval-responded state (user approved/denied, execution pending).',
  })

export type ToolApprovalRespondedPart = z.infer<typeof ToolApprovalRespondedPartSchema>

export const ToolOutputDeniedPartSchema = z
  .strictObject({
    type: z.string().regex(/^tool-/),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('output-denied').default('output-denied').exactOptional(),
    input: z.union([z.any(), z.null()]).exactOptional(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Tool part in output-denied state (tool was denied, terminal state).' })

export type ToolOutputDeniedPart = z.infer<typeof ToolOutputDeniedPartSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema = z
  .strictObject({
    type: z.literal('dynamic-tool').default('dynamic-tool').exactOptional(),
    toolName: z.string(),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('input-streaming').default('input-streaming').exactOptional(),
    input: z.union([z.any(), z.null()]).exactOptional(),
    rawInput: z.union([z.string(), z.null()]).exactOptional(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Dynamic tool part in input-streaming state.' })

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPart = z.infer<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema
>

export const DynamicToolInputAvailablePartSchema = z
  .strictObject({
    type: z.literal('dynamic-tool').default('dynamic-tool').exactOptional(),
    toolName: z.string(),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('input-available').default('input-available').exactOptional(),
    input: z.any(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Dynamic tool part in input-available state.' })

export type DynamicToolInputAvailablePart = z.infer<typeof DynamicToolInputAvailablePartSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema = z
  .strictObject({
    type: z.literal('dynamic-tool').default('dynamic-tool').exactOptional(),
    toolName: z.string(),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('output-available').default('output-available').exactOptional(),
    input: z.any(),
    output: z.any(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    resultProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    preliminary: z.union([z.boolean(), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Dynamic tool part in output-available state.' })

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePart = z.infer<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema
>

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema = z
  .strictObject({
    type: z.literal('dynamic-tool').default('dynamic-tool').exactOptional(),
    toolName: z.string(),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('output-error').default('output-error').exactOptional(),
    input: z.any(),
    errorText: z.string(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    resultProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Dynamic tool part in output-error state.' })

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPart = z.infer<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema
>

export const DynamicToolApprovalRequestedPartSchema = z
  .strictObject({
    type: z.literal('dynamic-tool').default('dynamic-tool').exactOptional(),
    toolName: z.string(),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('approval-requested').default('approval-requested').exactOptional(),
    input: z.any(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Dynamic tool part in approval-requested state (awaiting user decision).' })

export type DynamicToolApprovalRequestedPart = z.infer<
  typeof DynamicToolApprovalRequestedPartSchema
>

export const DynamicToolApprovalRespondedPartSchema = z
  .strictObject({
    type: z.literal('dynamic-tool').default('dynamic-tool').exactOptional(),
    toolName: z.string(),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('approval-responded').default('approval-responded').exactOptional(),
    input: z.any(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({
    description:
      'Dynamic tool part in approval-responded state (user approved/denied, execution pending).',
  })

export type DynamicToolApprovalRespondedPart = z.infer<
  typeof DynamicToolApprovalRespondedPartSchema
>

export const DynamicToolOutputDeniedPartSchema = z
  .strictObject({
    type: z.literal('dynamic-tool').default('dynamic-tool').exactOptional(),
    toolName: z.string(),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('output-denied').default('output-denied').exactOptional(),
    input: z.any(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({
    description: 'Dynamic tool part in output-denied state (tool was denied, terminal state).',
  })

export type DynamicToolOutputDeniedPart = z.infer<typeof DynamicToolOutputDeniedPartSchema>

export const SourceUrlUIPartSchema = z
  .strictObject({
    type: z.literal('source-url').default('source-url').exactOptional(),
    sourceId: z.string(),
    url: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    providerMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  })
  .meta({ description: 'A source part of a message.' })

export type SourceUrlUIPart = z.infer<typeof SourceUrlUIPartSchema>

export const SourceDocumentUIPartSchema = z
  .strictObject({
    type: z.literal('source-document').default('source-document').exactOptional(),
    sourceId: z.string(),
    mediaType: z.string(),
    title: z.string(),
    filename: z.union([z.string(), z.null()]).exactOptional(),
    providerMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  })
  .meta({ description: 'A document source part of a message.' })

export type SourceDocumentUIPart = z.infer<typeof SourceDocumentUIPartSchema>

export const FileUIPartSchema = z
  .strictObject({
    type: z.literal('file').default('file').exactOptional(),
    mediaType: z.string(),
    filename: z.union([z.string(), z.null()]).exactOptional(),
    url: z.string(),
    providerMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  })
  .meta({ description: 'A file part of a message.' })

export type FileUIPart = z.infer<typeof FileUIPartSchema>

export const DataUIPartSchema = z
  .strictObject({
    type: z.string().regex(/^data-/),
    id: z.union([z.string(), z.null()]).exactOptional(),
    data: z.any(),
  })
  .meta({ description: 'Data part with dynamic type based on data name.' })

export type DataUIPart = z.infer<typeof DataUIPartSchema>

export const StepStartUIPartSchema = z
  .strictObject({ type: z.literal('step-start').default('step-start').exactOptional() })
  .meta({ description: 'A step boundary part of a message.' })

export type StepStartUIPart = z.infer<typeof StepStartUIPartSchema>

export const PhoenixUIMessageSchema = z
  .strictObject({
    id: z.string(),
    role: z.enum(['system', 'user', 'assistant']),
    metadata: z.union([MessageMetadataSchema, z.null()]).exactOptional(),
    parts: z.array(
      z.union([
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
  })
  .meta({ description: '``UIMessage`` with metadata narrowed to the Phoenix wire shapes.' })

export type PhoenixUIMessage = z.infer<typeof PhoenixUIMessageSchema>

export const ToolApprovalSchema = z
  .object({
    toolCallId: z.string(),
    approved: z.boolean().meta({ description: 'Whether the user approved the tool call.' }),
  })
  .meta({ description: "A user's response to a tool call awaiting approval." })

export type ToolApproval = z.infer<typeof ToolApprovalSchema>

export const ChatRequestCredentialSchema = z
  .object({
    key: z
      .literal('GITHUB_PERSONAL_ACCESS_TOKEN')
      .meta({ description: "The credential's secret-key name." }),
    value: z.string().meta({ writeOnly: true }),
  })
  .meta({
    description:
      'One client-held credential riding the request for the duration of a turn.\n\nThe value is ephemeral: it is injected server-side as transport auth for\nthe matching integration and is never persisted, traced, or echoed. It is\ntop-level on the request body — never part of the message — so it cannot\nreach the session transcript.',
  })

export type ChatRequestCredential = z.infer<typeof ChatRequestCredentialSchema>

export const ChatRequestBodySchema = z
  .object({
    headless: z
      .boolean()
      .meta({
        description:
          'Whether a headless client (terminal or scripted) is driving the turn, as opposed to the browser assistant. Selects the agent configuration the turn runs on.',
      }),
    contexts: z.array(ChatContextSchema).exactOptional(),
    editPermission: z.enum(['manual', 'bypass']).default('manual').exactOptional(),
    requestedSkills: z
      .array(z.string())
      .meta({
        description:
          "Skills the user explicitly requested via the prompt's slash-command affordance. The server force-loads each available skill by injecting a synthetic load_skill tool call/result at the tail of the message history. Unknown or context-unavailable names are ignored.",
      })
      .exactOptional(),
    model: AgentModelSelectionSchema.meta({
      description:
        "The model the client believes the session is set to. This is a precondition, not an instruction: the turn always runs on the session's persisted selection, and a mismatch is rejected with HTTP 409 and code ``agent_session_model_stale`` rather than silently running on — or switching to — an unexpected model. Change the session's model with ``PATCH .../agent_sessions/{session_id}``.",
    }),
    trigger: z.literal('submit-message').default('submit-message').exactOptional(),
    id: z.string(),
    message: z
      .union([PhoenixUIMessageSchema, z.null()])
      .meta({
        description:
          "The turn's new user message to append. May be omitted for client-tool continuation, where ``toolOutputs`` resolve the trailing assistant message's pending tool calls instead.",
      })
      .exactOptional(),
    toolOutputs: z
      .array(
        z.union([
          PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
          PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
          PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
          PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
        ]),
      )
      .meta({
        description:
          "Client-executed tool results for pending tool calls on the transcript's trailing assistant message, matched by ``toolCallId``. Submitted alone they continue the assistant turn; submitted with ``message`` they resolve dangling tool calls before the new user turn runs.",
      })
      .exactOptional(),
    toolApprovals: z
      .array(ToolApprovalSchema)
      .meta({
        description:
          'Responses to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Cannot be combined with ``message``.',
      })
      .exactOptional(),
    lastMessageId: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'The id of the last transcript message the client has rendered, used for optimistic concurrency. Omit when the session has no messages; required (and validated against the persisted transcript) once it does. On mismatch the server rejects the send with HTTP 409 and code ``agent_session_messages_stale`` — the client should refetch the session before retrying.',
      })
      .exactOptional(),
    credentials: z
      .array(ChatRequestCredentialSchema)
      .meta({
        description:
          "Client-held credentials for optional integrations (e.g. the user's own GitHub personal access token under the key ``GITHUB_PERSONAL_ACCESS_TOKEN``), used only for the duration of the turn and never persisted. Unknown keys are rejected.",
      })
      .exactOptional(),
    recordLocalTraces: z.boolean().default(false).exactOptional(),
    exportRemoteTraces: z.boolean().default(false).exactOptional(),
    instrumentUserId: z
      .boolean()
      .default(false)
      .meta({
        description:
          "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Assistant chat submit request payload.' })

export type ChatRequestBody = z.infer<typeof ChatRequestBodySchema>

export const CompactAgentSessionRequestBodySchema = z
  .object({
    model: AgentModelSelectionSchema.meta({
      description:
        "The model the client believes the session is set to. As on the chat route this is a precondition: the summary is generated with the session's persisted selection, and a mismatch is rejected with HTTP 409 and code ``agent_session_model_stale``.",
    }),
  })
  .meta({ description: 'Request a model-generated checkpoint for a persisted conversation.' })

export type CompactAgentSessionRequestBody = z.infer<typeof CompactAgentSessionRequestBodySchema>

export const CompactAgentSessionResponseBodySchema = z
  .object({ data: PhoenixUIMessageSchema })
  .meta({
    description:
      "The checkpoint message this request created. A 200 always means a new\ncheckpoint was persisted; every other outcome is an HTTP 409 whose body's\n``code`` says why (see ``AgentSessionConflictError``).",
  })

export type CompactAgentSessionResponseBody = z.infer<typeof CompactAgentSessionResponseBodySchema>

export const ContinuousAnnotationConfigDataSchema = z.object({
  name: z.string(),
  type: z.literal('CONTINUOUS'),
  description: z.union([z.string(), z.null()]).exactOptional(),
  optimization_direction: OptimizationDirectionSchema,
  lower_bound: z.union([z.number(), z.null()]).exactOptional(),
  upper_bound: z.union([z.number(), z.null()]).exactOptional(),
})

export type ContinuousAnnotationConfigData = z.infer<typeof ContinuousAnnotationConfigDataSchema>

export const CreateAgentSessionRequestBodySchema = z
  .object({
    model: AgentModelSelectionSchema,
    title: z
      .string()
      .max(100)
      .default('')
      .meta({ description: 'Optional initial title.' })
      .exactOptional(),
    is_ephemeral: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the session should expire after a period of inactivity.' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for creating a persisted agent session.' })

export type CreateAgentSessionRequestBody = z.infer<typeof CreateAgentSessionRequestBodySchema>

export const CreatedAgentSessionSchema = z.object({
  id: z
    .string()
    .meta({ description: "The session's GlobalID — the ``session_id`` the chat route expects." }),
})

export type CreatedAgentSession = z.infer<typeof CreatedAgentSessionSchema>

export const CreateAgentSessionResponseBodySchema = z.object({ data: CreatedAgentSessionSchema })

export type CreateAgentSessionResponseBody = z.infer<typeof CreateAgentSessionResponseBodySchema>

export const FreeformAnnotationConfigDataSchema = z.object({
  name: z.string(),
  type: z.literal('FREEFORM'),
  description: z.union([z.string(), z.null()]).exactOptional(),
  optimization_direction: z.union([OptimizationDirectionSchema, z.null()]).exactOptional(),
  threshold: z.union([z.number(), z.null()]).exactOptional(),
  lower_bound: z.union([z.number(), z.null()]).exactOptional(),
  upper_bound: z.union([z.number(), z.null()]).exactOptional(),
})

export type FreeformAnnotationConfigData = z.infer<typeof FreeformAnnotationConfigDataSchema>

export const CreateAnnotationConfigDataSchema = z.xor([
  z.intersection(
    CategoricalAnnotationConfigDataSchema,
    z.object({ type: z.literal('CATEGORICAL') }),
  ),
  z.intersection(ContinuousAnnotationConfigDataSchema, z.object({ type: z.literal('CONTINUOUS') })),
  z.intersection(FreeformAnnotationConfigDataSchema, z.object({ type: z.literal('FREEFORM') })),
])

export type CreateAnnotationConfigData = z.infer<typeof CreateAnnotationConfigDataSchema>

export const CreateAnnotationConfigResponseBodySchema = z.object({
  data: z.xor([
    z.intersection(CategoricalAnnotationConfigSchema, z.object({ type: z.literal('CATEGORICAL') })),
    z.intersection(ContinuousAnnotationConfigSchema, z.object({ type: z.literal('CONTINUOUS') })),
    z.intersection(FreeformAnnotationConfigSchema, z.object({ type: z.literal('FREEFORM') })),
  ]),
})

export type CreateAnnotationConfigResponseBody = z.infer<
  typeof CreateAnnotationConfigResponseBodySchema
>

export const CreateApiKeyRequestBodySchema = z.object({ data: ApiKeyDataSchema })

export type CreateApiKeyRequestBody = z.infer<typeof CreateApiKeyRequestBodySchema>

export const CreatedApiKeySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  expires_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  key: z
    .string()
    .meta({
      description:
        'The API key. This is the only time it is returned; it cannot be recovered from the listing endpoints.',
    }),
})

export type CreatedApiKey = z.infer<typeof CreatedApiKeySchema>

export const CreateApiKeyResponseBodySchema = z.object({ data: CreatedApiKeySchema })

export type CreateApiKeyResponseBody = z.infer<typeof CreateApiKeyResponseBodySchema>

export const CreateChatCompletionRequestBodySchema = z
  .object({
    model: z
      .string()
      .meta({
        description:
          "Model must be '{provider}:{model_name}' for a built-in provider (one of anthropic, aws, azure_openai, cerebras, deepseek, fireworks, google, groq, meta, minimax, moonshot, ollama, openai, perplexity, together, xai, zai) or 'custom:{provider_id}:{model_name}' for a stored custom provider, e.g. 'openai:gpt-4o' or 'anthropic:claude-sonnet-4-5'.",
      }),
    messages: z.array(ChatCompletionRequestMessageSchema).min(1),
    stream: z.boolean().default(false).exactOptional(),
    temperature: z.union([z.number(), z.null()]).exactOptional(),
    top_p: z.union([z.number(), z.null()]).exactOptional(),
    max_tokens: z.union([z.int(), z.null()]).exactOptional(),
    max_completion_tokens: z.union([z.int(), z.null()]).exactOptional(),
    stop: z.union([z.string(), z.array(z.string()), z.null()]).exactOptional(),
    frequency_penalty: z.union([z.number(), z.null()]).exactOptional(),
    presence_penalty: z.union([z.number(), z.null()]).exactOptional(),
    seed: z.union([z.int(), z.null()]).exactOptional(),
    n: z.union([z.int(), z.null()]).exactOptional(),
    stream_options: z.union([ChatCompletionStreamOptionsSchema, z.null()]).exactOptional(),
    tools: z.union([z.array(z.any()), z.null()]).exactOptional(),
    tool_choice: z.union([z.any(), z.null()]).exactOptional(),
    response_format: z.union([z.any(), z.null()]).exactOptional(),
  })
  .meta({
    examples: [
      {
        messages: [
          { content: 'You are a helpful assistant.', role: 'system' },
          { content: 'Say hello.', role: 'user' },
        ],
        model: 'openai:gpt-4o',
      },
    ],
  })

export type CreateChatCompletionRequestBody = z.infer<typeof CreateChatCompletionRequestBodySchema>

export const CreateDatasetLabelRequestBodySchema = z.object({
  name: z.string().min(1).meta({ description: 'The name of the dataset label' }),
  color: z
    .string()
    .regex(/^#([0-9a-f]{6})$/)
    .meta({ description: "A lowercase hex color code (e.g. '#00cc88') used to display the label" }),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'An optional description of the dataset label' })
    .exactOptional(),
})

export type CreateDatasetLabelRequestBody = z.infer<typeof CreateDatasetLabelRequestBodySchema>

export const CreateDatasetLabelResponseBodySchema = z.object({ data: DatasetLabelSchema })

export type CreateDatasetLabelResponseBody = z.infer<typeof CreateDatasetLabelResponseBodySchema>

export const CreateDatasetSplitRequestBodySchema = z.object({
  name: z.string().meta({ description: 'A unique name for the split.' }),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'An optional description of the split.' })
    .exactOptional(),
  color: z
    .union([z.string(), z.null()])
    .meta({
      description: 'An optional hex color for the split (e.g. #33c5e8). Omit for a default.',
    })
    .exactOptional(),
  metadata: z.any().meta({ description: 'Arbitrary JSON metadata for the split.' }).exactOptional(),
  example_ids: z
    .array(z.string())
    .meta({
      description:
        'Optional dataset example identifiers (GlobalIDs or user-provided IDs) to seed the split with. Each example must belong to this dataset. Omit to create an empty split.',
    })
    .exactOptional(),
})

export type CreateDatasetSplitRequestBody = z.infer<typeof CreateDatasetSplitRequestBodySchema>

export const DatasetSplitSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]),
  color: z.string(),
  metadata: z.any(),
  example_count: z.int(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
})

export type DatasetSplit = z.infer<typeof DatasetSplitSchema>

export const CreateDatasetSplitResponseBodySchema = z.object({ data: DatasetSplitSchema })

export type CreateDatasetSplitResponseBody = z.infer<typeof CreateDatasetSplitResponseBodySchema>

export const CreateExperimentRequestBodySchema = z
  .object({
    name: z
      .union([z.string(), z.null()])
      .meta({ description: 'Name of the experiment (if omitted, a random name will be generated)' })
      .exactOptional(),
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'An optional description of the experiment' })
      .exactOptional(),
    metadata: z
      .union([z.any(), z.null()])
      .meta({ description: 'Metadata for the experiment' })
      .exactOptional(),
    version_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'ID of the dataset version over which the experiment will be run (if omitted, the latest version will be used)',
      })
      .exactOptional(),
    splits: z
      .union([z.array(z.string()), z.null()])
      .meta({ description: 'List of dataset split identifiers (GlobalIDs or names) to filter by' })
      .exactOptional(),
    repetitions: z
      .int()
      .default(1)
      .meta({ description: 'Number of times the experiment should be repeated for each example' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the experiment to be created' })

export type CreateExperimentRequestBody = z.infer<typeof CreateExperimentRequestBodySchema>

export const ExperimentSchema = z.object({
  id: z.string().meta({ description: 'The ID of the experiment' }),
  dataset_id: z
    .string()
    .meta({ description: 'The ID of the dataset associated with the experiment' }),
  dataset_version_id: z
    .string()
    .meta({ description: 'The ID of the dataset version associated with the experiment' }),
  name: z.string().meta({ description: 'The name of the experiment' }),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'The description of the experiment' }),
  repetitions: z.int().gt(0).meta({ description: 'Number of times the experiment is repeated' }),
  metadata: z.any().meta({ description: 'Metadata of the experiment' }),
  project_name: z
    .union([z.string(), z.null()])
    .meta({ description: 'The name of the project associated with the experiment' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The creation timestamp of the experiment' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The last update timestamp of the experiment' }),
  example_count: z.int().meta({ description: 'Number of examples in the experiment' }),
  successful_run_count: z
    .int()
    .meta({ description: 'Number of successful runs in the experiment' }),
  failed_run_count: z.int().meta({ description: 'Number of failed runs in the experiment' }),
  missing_run_count: z
    .int()
    .meta({ description: 'Number of missing (not yet executed) runs in the experiment' }),
})

export type Experiment = z.infer<typeof ExperimentSchema>

export const CreateExperimentResponseBodySchema = z.object({ data: ExperimentSchema })

export type CreateExperimentResponseBody = z.infer<typeof CreateExperimentResponseBodySchema>

export const CreateExperimentRunRequestBodySchema = z.object({
  dataset_example_id: z
    .string()
    .meta({ description: 'The ID of the dataset example used in the experiment run' }),
  output: z.any().meta({ description: 'The output of the experiment task' }),
  repetition_number: z
    .int()
    .gt(0)
    .meta({ description: 'The repetition number of the experiment run' }),
  start_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start time of the experiment run' }),
  end_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end time of the experiment run' }),
  trace_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The ID of the corresponding trace (if one exists)' })
    .exactOptional(),
  error: z
    .union([z.string(), z.null()])
    .meta({ description: 'Optional error message if the experiment run encountered an error' })
    .exactOptional(),
})

export type CreateExperimentRunRequestBody = z.infer<typeof CreateExperimentRunRequestBodySchema>

export const CreateExperimentRunResponseBodyDataSchema = z.object({
  id: z.string().meta({ description: 'The ID of the newly created experiment run' }),
})

export type CreateExperimentRunResponseBodyData = z.infer<
  typeof CreateExperimentRunResponseBodyDataSchema
>

export const CreateExperimentRunResponseBodySchema = z.object({
  data: CreateExperimentRunResponseBodyDataSchema,
})

export type CreateExperimentRunResponseBody = z.infer<typeof CreateExperimentRunResponseBodySchema>

export const CreateProjectRequestBodySchema = z.object({
  name: z.string().min(1),
  description: z.union([z.string(), z.null()]).exactOptional(),
})

export type CreateProjectRequestBody = z.infer<typeof CreateProjectRequestBodySchema>

export const ProjectSchema = z.object({
  name: z.string().min(1),
  description: z.union([z.string(), z.null()]).exactOptional(),
  id: z.string(),
})

export type Project = z.infer<typeof ProjectSchema>

export const CreateProjectResponseBodySchema = z.object({ data: ProjectSchema })

export type CreateProjectResponseBody = z.infer<typeof CreateProjectResponseBodySchema>

export const IdentifierSchema = z.string().regex(/^[a-z0-9]([_a-z0-9-]*[a-z0-9])?$/)

export type Identifier = z.infer<typeof IdentifierSchema>

export const PromptDataSchema = z.object({
  name: IdentifierSchema,
  description: z.union([z.string(), z.null()]).exactOptional(),
  source_prompt_id: z.union([z.string(), z.null()]).exactOptional(),
  metadata: z.union([z.any(), z.null()]).exactOptional(),
})

export type PromptData = z.infer<typeof PromptDataSchema>

export const TextContentPartSchema = z.strictObject({ type: z.literal('text'), text: z.string() })

export type TextContentPart = z.infer<typeof TextContentPartSchema>

export const ToolCallFunctionSchema = z.strictObject({
  type: z.literal('function'),
  name: z.string(),
  arguments: z.string(),
})

export type ToolCallFunction = z.infer<typeof ToolCallFunctionSchema>

export const ToolCallContentPartSchema = z.strictObject({
  type: z.literal('tool_call'),
  tool_call_id: z.string(),
  tool_call: z.xor([
    z.intersection(ToolCallFunctionSchema, z.object({ type: z.literal('function') })),
  ]),
})

export type ToolCallContentPart = z.infer<typeof ToolCallContentPartSchema>

export const ToolResultContentPartSchema = z.strictObject({
  type: z.literal('tool_result'),
  tool_call_id: z.string(),
  tool_result: z.union([
    z.boolean(),
    z.int(),
    z.number(),
    z.string(),
    z.any(),
    z.array(z.any()),
    z.null(),
  ]),
})

export type ToolResultContentPart = z.infer<typeof ToolResultContentPartSchema>

export const PromptMessageSchema = z.strictObject({
  role: z.enum(['user', 'assistant', 'model', 'ai', 'tool', 'system', 'developer']),
  content: z.union([
    z.string(),
    z
      .array(
        z.xor([
          z.intersection(TextContentPartSchema, z.object({ type: z.literal('text') })),
          z.intersection(ToolCallContentPartSchema, z.object({ type: z.literal('tool_call') })),
          z.intersection(ToolResultContentPartSchema, z.object({ type: z.literal('tool_result') })),
        ]),
      )
      .min(1),
  ]),
})

export type PromptMessage = z.infer<typeof PromptMessageSchema>

export const PromptChatTemplateSchema = z.strictObject({
  type: z.literal('chat'),
  messages: z.array(PromptMessageSchema),
})

export type PromptChatTemplate = z.infer<typeof PromptChatTemplateSchema>

export const PromptStringTemplateSchema = z.strictObject({
  type: z.literal('string'),
  template: z.string(),
})

export type PromptStringTemplate = z.infer<typeof PromptStringTemplateSchema>

export const PromptTemplateTypeSchema = z.enum(['STR', 'CHAT'])

export type PromptTemplateType = z.infer<typeof PromptTemplateTypeSchema>

export const PromptTemplateFormatSchema = z.enum(['MUSTACHE', 'F_STRING', 'NONE'])

export type PromptTemplateFormat = z.infer<typeof PromptTemplateFormatSchema>

export const PromptOpenAIInvocationParametersContentSchema = z.strictObject({
  temperature: z.number().exactOptional(),
  max_tokens: z.int().exactOptional(),
  max_completion_tokens: z.int().exactOptional(),
  frequency_penalty: z.number().exactOptional(),
  presence_penalty: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  seed: z.int().exactOptional(),
  stop: z.array(z.string()).exactOptional(),
  reasoning_effort: z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']).exactOptional(),
  extra_body: z.any().exactOptional(),
})

export type PromptOpenAIInvocationParametersContent = z.infer<
  typeof PromptOpenAIInvocationParametersContentSchema
>

export const PromptOpenAIInvocationParametersSchema = z.strictObject({
  type: z.literal('openai'),
  openai: PromptOpenAIInvocationParametersContentSchema,
})

export type PromptOpenAIInvocationParameters = z.infer<
  typeof PromptOpenAIInvocationParametersSchema
>

export const PromptAzureOpenAIInvocationParametersContentSchema = z.strictObject({
  temperature: z.number().exactOptional(),
  max_tokens: z.int().exactOptional(),
  max_completion_tokens: z.int().exactOptional(),
  frequency_penalty: z.number().exactOptional(),
  presence_penalty: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  seed: z.int().exactOptional(),
  stop: z.array(z.string()).exactOptional(),
  reasoning_effort: z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']).exactOptional(),
  extra_body: z.any().exactOptional(),
})

export type PromptAzureOpenAIInvocationParametersContent = z.infer<
  typeof PromptAzureOpenAIInvocationParametersContentSchema
>

export const PromptAzureOpenAIInvocationParametersSchema = z.strictObject({
  type: z.literal('azure_openai'),
  azure_openai: PromptAzureOpenAIInvocationParametersContentSchema,
})

export type PromptAzureOpenAIInvocationParameters = z.infer<
  typeof PromptAzureOpenAIInvocationParametersSchema
>

export const PromptAnthropicOutputConfigSchema = z.strictObject({
  effort: z.enum(['low', 'medium', 'high', 'xhigh', 'max']).exactOptional(),
})

export type PromptAnthropicOutputConfig = z.infer<typeof PromptAnthropicOutputConfigSchema>

export const PromptAnthropicThinkingConfigDisabledSchema = z.strictObject({
  type: z.literal('disabled'),
})

export type PromptAnthropicThinkingConfigDisabled = z.infer<
  typeof PromptAnthropicThinkingConfigDisabledSchema
>

export const PromptAnthropicThinkingConfigEnabledSchema = z.strictObject({
  type: z.literal('enabled'),
  budget_tokens: z.int().min(1024),
  display: z.enum(['summarized', 'omitted']).exactOptional(),
})

export type PromptAnthropicThinkingConfigEnabled = z.infer<
  typeof PromptAnthropicThinkingConfigEnabledSchema
>

export const PromptAnthropicThinkingConfigAdaptiveSchema = z.strictObject({
  type: z.literal('adaptive'),
  display: z.enum(['summarized', 'omitted']).exactOptional(),
})

export type PromptAnthropicThinkingConfigAdaptive = z.infer<
  typeof PromptAnthropicThinkingConfigAdaptiveSchema
>

export const PromptAnthropicInvocationParametersContentSchema = z.strictObject({
  max_tokens: z.int(),
  temperature: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  stop_sequences: z.array(z.string()).exactOptional(),
  output_config: PromptAnthropicOutputConfigSchema.exactOptional(),
  thinking: z
    .xor([
      z.intersection(
        PromptAnthropicThinkingConfigDisabledSchema,
        z.object({ type: z.literal('disabled') }),
      ),
      z.intersection(
        PromptAnthropicThinkingConfigEnabledSchema,
        z.object({ type: z.literal('enabled') }),
      ),
      z.intersection(
        PromptAnthropicThinkingConfigAdaptiveSchema,
        z.object({ type: z.literal('adaptive') }),
      ),
    ])
    .exactOptional(),
  extra_body: z.any().exactOptional(),
})

export type PromptAnthropicInvocationParametersContent = z.infer<
  typeof PromptAnthropicInvocationParametersContentSchema
>

export const PromptAnthropicInvocationParametersSchema = z.strictObject({
  type: z.literal('anthropic'),
  anthropic: PromptAnthropicInvocationParametersContentSchema,
})

export type PromptAnthropicInvocationParameters = z.infer<
  typeof PromptAnthropicInvocationParametersSchema
>

export const PromptGoogleThinkingConfigSchema = z.strictObject({
  thinking_budget: z.int().exactOptional(),
  thinking_level: z.enum(['minimal', 'low', 'medium', 'high']).exactOptional(),
  include_thoughts: z.boolean().exactOptional(),
})

export type PromptGoogleThinkingConfig = z.infer<typeof PromptGoogleThinkingConfigSchema>

export const PromptGoogleInvocationParametersContentSchema = z.strictObject({
  temperature: z.number().exactOptional(),
  max_output_tokens: z.int().exactOptional(),
  stop_sequences: z.array(z.string()).exactOptional(),
  presence_penalty: z.number().exactOptional(),
  frequency_penalty: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  top_k: z.int().exactOptional(),
  thinking_config: PromptGoogleThinkingConfigSchema.exactOptional(),
})

export type PromptGoogleInvocationParametersContent = z.infer<
  typeof PromptGoogleInvocationParametersContentSchema
>

export const PromptGoogleInvocationParametersSchema = z.strictObject({
  type: z.literal('google'),
  google: PromptGoogleInvocationParametersContentSchema,
})

export type PromptGoogleInvocationParameters = z.infer<
  typeof PromptGoogleInvocationParametersSchema
>

export const PromptDeepSeekInvocationParametersContentSchema = z.strictObject({
  temperature: z.number().exactOptional(),
  max_tokens: z.int().exactOptional(),
  max_completion_tokens: z.int().exactOptional(),
  frequency_penalty: z.number().exactOptional(),
  presence_penalty: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  seed: z.int().exactOptional(),
  stop: z.array(z.string()).exactOptional(),
  reasoning_effort: z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']).exactOptional(),
  extra_body: z.any().exactOptional(),
})

export type PromptDeepSeekInvocationParametersContent = z.infer<
  typeof PromptDeepSeekInvocationParametersContentSchema
>

export const PromptDeepSeekInvocationParametersSchema = z.strictObject({
  type: z.literal('deepseek'),
  deepseek: PromptDeepSeekInvocationParametersContentSchema,
})

export type PromptDeepSeekInvocationParameters = z.infer<
  typeof PromptDeepSeekInvocationParametersSchema
>

export const PromptXAIInvocationParametersContentSchema = z.strictObject({
  temperature: z.number().exactOptional(),
  max_tokens: z.int().exactOptional(),
  max_completion_tokens: z.int().exactOptional(),
  frequency_penalty: z.number().exactOptional(),
  presence_penalty: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  seed: z.int().exactOptional(),
  stop: z.array(z.string()).exactOptional(),
  reasoning_effort: z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']).exactOptional(),
  extra_body: z.any().exactOptional(),
})

export type PromptXAIInvocationParametersContent = z.infer<
  typeof PromptXAIInvocationParametersContentSchema
>

export const PromptXAIInvocationParametersSchema = z.strictObject({
  type: z.literal('xai'),
  xai: PromptXAIInvocationParametersContentSchema,
})

export type PromptXAIInvocationParameters = z.infer<typeof PromptXAIInvocationParametersSchema>

export const PromptOllamaInvocationParametersContentSchema = z.strictObject({
  temperature: z.number().exactOptional(),
  max_tokens: z.int().exactOptional(),
  max_completion_tokens: z.int().exactOptional(),
  frequency_penalty: z.number().exactOptional(),
  presence_penalty: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  seed: z.int().exactOptional(),
  stop: z.array(z.string()).exactOptional(),
  reasoning_effort: z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']).exactOptional(),
  extra_body: z.any().exactOptional(),
})

export type PromptOllamaInvocationParametersContent = z.infer<
  typeof PromptOllamaInvocationParametersContentSchema
>

export const PromptOllamaInvocationParametersSchema = z.strictObject({
  type: z.literal('ollama'),
  ollama: PromptOllamaInvocationParametersContentSchema,
})

export type PromptOllamaInvocationParameters = z.infer<
  typeof PromptOllamaInvocationParametersSchema
>

export const PromptAwsInvocationParametersContentSchema = z.strictObject({
  max_tokens: z.int().exactOptional(),
  temperature: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  stop_sequences: z.array(z.string()).exactOptional(),
})

export type PromptAwsInvocationParametersContent = z.infer<
  typeof PromptAwsInvocationParametersContentSchema
>

export const PromptAwsInvocationParametersSchema = z.strictObject({
  type: z.literal('aws'),
  aws: PromptAwsInvocationParametersContentSchema,
})

export type PromptAwsInvocationParameters = z.infer<typeof PromptAwsInvocationParametersSchema>

export const PromptCerebrasInvocationParametersContentSchema = z.strictObject({
  temperature: z.number().exactOptional(),
  max_tokens: z.int().exactOptional(),
  max_completion_tokens: z.int().exactOptional(),
  frequency_penalty: z.number().exactOptional(),
  presence_penalty: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  seed: z.int().exactOptional(),
  stop: z.array(z.string()).exactOptional(),
  reasoning_effort: z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']).exactOptional(),
  extra_body: z.any().exactOptional(),
})

export type PromptCerebrasInvocationParametersContent = z.infer<
  typeof PromptCerebrasInvocationParametersContentSchema
>

export const PromptCerebrasInvocationParametersSchema = z.strictObject({
  type: z.literal('cerebras'),
  cerebras: PromptCerebrasInvocationParametersContentSchema,
})

export type PromptCerebrasInvocationParameters = z.infer<
  typeof PromptCerebrasInvocationParametersSchema
>

export const PromptFireworksInvocationParametersContentSchema = z.strictObject({
  temperature: z.number().exactOptional(),
  max_tokens: z.int().exactOptional(),
  max_completion_tokens: z.int().exactOptional(),
  frequency_penalty: z.number().exactOptional(),
  presence_penalty: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  seed: z.int().exactOptional(),
  stop: z.array(z.string()).exactOptional(),
  reasoning_effort: z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']).exactOptional(),
  extra_body: z.any().exactOptional(),
})

export type PromptFireworksInvocationParametersContent = z.infer<
  typeof PromptFireworksInvocationParametersContentSchema
>

export const PromptFireworksInvocationParametersSchema = z.strictObject({
  type: z.literal('fireworks'),
  fireworks: PromptFireworksInvocationParametersContentSchema,
})

export type PromptFireworksInvocationParameters = z.infer<
  typeof PromptFireworksInvocationParametersSchema
>

export const PromptGroqInvocationParametersContentSchema = z.strictObject({
  temperature: z.number().exactOptional(),
  max_tokens: z.int().exactOptional(),
  max_completion_tokens: z.int().exactOptional(),
  frequency_penalty: z.number().exactOptional(),
  presence_penalty: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  seed: z.int().exactOptional(),
  stop: z.array(z.string()).exactOptional(),
  reasoning_effort: z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']).exactOptional(),
  extra_body: z.any().exactOptional(),
})

export type PromptGroqInvocationParametersContent = z.infer<
  typeof PromptGroqInvocationParametersContentSchema
>

export const PromptGroqInvocationParametersSchema = z.strictObject({
  type: z.literal('groq'),
  groq: PromptGroqInvocationParametersContentSchema,
})

export type PromptGroqInvocationParameters = z.infer<typeof PromptGroqInvocationParametersSchema>

export const PromptMoonshotInvocationParametersContentSchema = z.strictObject({
  temperature: z.number().exactOptional(),
  max_tokens: z.int().exactOptional(),
  max_completion_tokens: z.int().exactOptional(),
  frequency_penalty: z.number().exactOptional(),
  presence_penalty: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  seed: z.int().exactOptional(),
  stop: z.array(z.string()).exactOptional(),
  reasoning_effort: z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']).exactOptional(),
  extra_body: z.any().exactOptional(),
})

export type PromptMoonshotInvocationParametersContent = z.infer<
  typeof PromptMoonshotInvocationParametersContentSchema
>

export const PromptMoonshotInvocationParametersSchema = z.strictObject({
  type: z.literal('moonshot'),
  moonshot: PromptMoonshotInvocationParametersContentSchema,
})

export type PromptMoonshotInvocationParameters = z.infer<
  typeof PromptMoonshotInvocationParametersSchema
>

export const PromptPerplexityInvocationParametersContentSchema = z.strictObject({
  temperature: z.number().exactOptional(),
  max_tokens: z.int().exactOptional(),
  max_completion_tokens: z.int().exactOptional(),
  frequency_penalty: z.number().exactOptional(),
  presence_penalty: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  seed: z.int().exactOptional(),
  stop: z.array(z.string()).exactOptional(),
  reasoning_effort: z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']).exactOptional(),
  extra_body: z.any().exactOptional(),
})

export type PromptPerplexityInvocationParametersContent = z.infer<
  typeof PromptPerplexityInvocationParametersContentSchema
>

export const PromptPerplexityInvocationParametersSchema = z.strictObject({
  type: z.literal('perplexity'),
  perplexity: PromptPerplexityInvocationParametersContentSchema,
})

export type PromptPerplexityInvocationParameters = z.infer<
  typeof PromptPerplexityInvocationParametersSchema
>

export const PromptTogetherInvocationParametersContentSchema = z.strictObject({
  temperature: z.number().exactOptional(),
  max_tokens: z.int().exactOptional(),
  max_completion_tokens: z.int().exactOptional(),
  frequency_penalty: z.number().exactOptional(),
  presence_penalty: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  seed: z.int().exactOptional(),
  stop: z.array(z.string()).exactOptional(),
  reasoning_effort: z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']).exactOptional(),
  extra_body: z.any().exactOptional(),
})

export type PromptTogetherInvocationParametersContent = z.infer<
  typeof PromptTogetherInvocationParametersContentSchema
>

export const PromptTogetherInvocationParametersSchema = z.strictObject({
  type: z.literal('together'),
  together: PromptTogetherInvocationParametersContentSchema,
})

export type PromptTogetherInvocationParameters = z.infer<
  typeof PromptTogetherInvocationParametersSchema
>

export const PromptZAIInvocationParametersContentSchema = z.strictObject({
  temperature: z.number().exactOptional(),
  max_tokens: z.int().exactOptional(),
  max_completion_tokens: z.int().exactOptional(),
  frequency_penalty: z.number().exactOptional(),
  presence_penalty: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  seed: z.int().exactOptional(),
  stop: z.array(z.string()).exactOptional(),
  reasoning_effort: z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']).exactOptional(),
  extra_body: z.any().exactOptional(),
})

export type PromptZAIInvocationParametersContent = z.infer<
  typeof PromptZAIInvocationParametersContentSchema
>

export const PromptZAIInvocationParametersSchema = z.strictObject({
  type: z.literal('zai'),
  zai: PromptZAIInvocationParametersContentSchema,
})

export type PromptZAIInvocationParameters = z.infer<typeof PromptZAIInvocationParametersSchema>

export const PromptMetaInvocationParametersContentSchema = z.strictObject({
  temperature: z.number().exactOptional(),
  max_tokens: z.int().exactOptional(),
  max_completion_tokens: z.int().exactOptional(),
  frequency_penalty: z.number().exactOptional(),
  presence_penalty: z.number().exactOptional(),
  top_p: z.number().exactOptional(),
  seed: z.int().exactOptional(),
  stop: z.array(z.string()).exactOptional(),
  reasoning_effort: z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']).exactOptional(),
  extra_body: z.any().exactOptional(),
})

export type PromptMetaInvocationParametersContent = z.infer<
  typeof PromptMetaInvocationParametersContentSchema
>

export const PromptMetaInvocationParametersSchema = z.strictObject({
  type: z.literal('meta'),
  meta: PromptMetaInvocationParametersContentSchema,
})

export type PromptMetaInvocationParameters = z.infer<typeof PromptMetaInvocationParametersSchema>

export const PromptToolFunctionDefinitionSchema = z.strictObject({
  name: z.string(),
  description: z.string().exactOptional(),
  parameters: z.any().exactOptional(),
  strict: z.boolean().exactOptional(),
})

export type PromptToolFunctionDefinition = z.infer<typeof PromptToolFunctionDefinitionSchema>

export const PromptToolFunctionSchema = z.strictObject({
  type: z.literal('function'),
  function: PromptToolFunctionDefinitionSchema,
})

export type PromptToolFunction = z.infer<typeof PromptToolFunctionSchema>

export const PromptToolRawSchema = z.strictObject({ type: z.literal('raw'), raw: z.any() })

export type PromptToolRaw = z.infer<typeof PromptToolRawSchema>

export const PromptToolChoiceNoneSchema = z.strictObject({ type: z.literal('none') })

export type PromptToolChoiceNone = z.infer<typeof PromptToolChoiceNoneSchema>

export const PromptToolChoiceZeroOrMoreSchema = z.strictObject({ type: z.literal('zero_or_more') })

export type PromptToolChoiceZeroOrMore = z.infer<typeof PromptToolChoiceZeroOrMoreSchema>

export const PromptToolChoiceOneOrMoreSchema = z.strictObject({ type: z.literal('one_or_more') })

export type PromptToolChoiceOneOrMore = z.infer<typeof PromptToolChoiceOneOrMoreSchema>

export const PromptToolChoiceSpecificFunctionToolSchema = z.strictObject({
  type: z.literal('specific_function'),
  function_name: z.string(),
})

export type PromptToolChoiceSpecificFunctionTool = z.infer<
  typeof PromptToolChoiceSpecificFunctionToolSchema
>

export const PromptToolsSchema = z.strictObject({
  type: z.literal('tools'),
  tools: z
    .array(
      z.xor([
        z.intersection(PromptToolFunctionSchema, z.object({ type: z.literal('function') })),
        z.intersection(PromptToolRawSchema, z.object({ type: z.literal('raw') })),
      ]),
    )
    .min(1),
  tool_choice: z
    .xor([
      z.intersection(PromptToolChoiceNoneSchema, z.object({ type: z.literal('none') })),
      z.intersection(
        PromptToolChoiceZeroOrMoreSchema,
        z.object({ type: z.literal('zero_or_more') }),
      ),
      z.intersection(PromptToolChoiceOneOrMoreSchema, z.object({ type: z.literal('one_or_more') })),
      z.intersection(
        PromptToolChoiceSpecificFunctionToolSchema,
        z.object({ type: z.literal('specific_function') }),
      ),
    ])
    .exactOptional(),
  disable_parallel_tool_calls: z.boolean().exactOptional(),
})

export type PromptTools = z.infer<typeof PromptToolsSchema>

export const PromptResponseFormatJSONSchemaDefinitionSchema = z.strictObject({
  name: z.string(),
  description: z.string().exactOptional(),
  schema: z.any().exactOptional(),
  strict: z.boolean().exactOptional(),
})

export type PromptResponseFormatJSONSchemaDefinition = z.infer<
  typeof PromptResponseFormatJSONSchemaDefinitionSchema
>

export const PromptResponseFormatJSONSchemaSchema = z.strictObject({
  type: z.literal('json_schema'),
  json_schema: PromptResponseFormatJSONSchemaDefinitionSchema,
})

export type PromptResponseFormatJSONSchema = z.infer<typeof PromptResponseFormatJSONSchemaSchema>

export const PromptVersionDataSchema = z.object({
  description: z.union([z.string(), z.null()]).exactOptional(),
  metadata: z
    .any()
    .meta({ description: 'Arbitrary JSON metadata for the prompt version.' })
    .exactOptional(),
  model_provider: ModelProviderSchema,
  model_name: z.string(),
  template: z.xor([
    z.intersection(PromptChatTemplateSchema, z.object({ type: z.literal('chat') })),
    z.intersection(PromptStringTemplateSchema, z.object({ type: z.literal('string') })),
  ]),
  template_type: PromptTemplateTypeSchema,
  template_format: PromptTemplateFormatSchema,
  invocation_parameters: z.xor([
    z.intersection(PromptOpenAIInvocationParametersSchema, z.object({ type: z.literal('openai') })),
    z.intersection(
      PromptAzureOpenAIInvocationParametersSchema,
      z.object({ type: z.literal('azure_openai') }),
    ),
    z.intersection(
      PromptAnthropicInvocationParametersSchema,
      z.object({ type: z.literal('anthropic') }),
    ),
    z.intersection(PromptGoogleInvocationParametersSchema, z.object({ type: z.literal('google') })),
    z.intersection(
      PromptDeepSeekInvocationParametersSchema,
      z.object({ type: z.literal('deepseek') }),
    ),
    z.intersection(PromptXAIInvocationParametersSchema, z.object({ type: z.literal('xai') })),
    z.intersection(PromptOllamaInvocationParametersSchema, z.object({ type: z.literal('ollama') })),
    z.intersection(PromptAwsInvocationParametersSchema, z.object({ type: z.literal('aws') })),
    z.intersection(
      PromptCerebrasInvocationParametersSchema,
      z.object({ type: z.literal('cerebras') }),
    ),
    z.intersection(
      PromptFireworksInvocationParametersSchema,
      z.object({ type: z.literal('fireworks') }),
    ),
    z.intersection(PromptGroqInvocationParametersSchema, z.object({ type: z.literal('groq') })),
    z.intersection(
      PromptMoonshotInvocationParametersSchema,
      z.object({ type: z.literal('moonshot') }),
    ),
    z.intersection(
      PromptPerplexityInvocationParametersSchema,
      z.object({ type: z.literal('perplexity') }),
    ),
    z.intersection(
      PromptTogetherInvocationParametersSchema,
      z.object({ type: z.literal('together') }),
    ),
    z.intersection(PromptZAIInvocationParametersSchema, z.object({ type: z.literal('zai') })),
    z.intersection(PromptMetaInvocationParametersSchema, z.object({ type: z.literal('meta') })),
  ]),
  tools: z.union([PromptToolsSchema, z.null()]).exactOptional(),
  response_format: z
    .union([
      z.xor([
        z.intersection(
          PromptResponseFormatJSONSchemaSchema,
          z.object({ type: z.literal('json_schema') }),
        ),
      ]),
      z.null(),
    ])
    .exactOptional(),
})

export type PromptVersionData = z.infer<typeof PromptVersionDataSchema>

export const CreatePromptRequestBodySchema = z.object({
  prompt: PromptDataSchema,
  version: PromptVersionDataSchema,
})

export type CreatePromptRequestBody = z.infer<typeof CreatePromptRequestBodySchema>

export const PromptVersionSchema = z.object({
  description: z.union([z.string(), z.null()]).exactOptional(),
  metadata: z
    .any()
    .meta({ description: 'Arbitrary JSON metadata for the prompt version.' })
    .exactOptional(),
  model_provider: ModelProviderSchema,
  model_name: z.string(),
  template: z.xor([
    z.intersection(PromptChatTemplateSchema, z.object({ type: z.literal('chat') })),
    z.intersection(PromptStringTemplateSchema, z.object({ type: z.literal('string') })),
  ]),
  template_type: PromptTemplateTypeSchema,
  template_format: PromptTemplateFormatSchema,
  invocation_parameters: z.xor([
    z.intersection(PromptOpenAIInvocationParametersSchema, z.object({ type: z.literal('openai') })),
    z.intersection(
      PromptAzureOpenAIInvocationParametersSchema,
      z.object({ type: z.literal('azure_openai') }),
    ),
    z.intersection(
      PromptAnthropicInvocationParametersSchema,
      z.object({ type: z.literal('anthropic') }),
    ),
    z.intersection(PromptGoogleInvocationParametersSchema, z.object({ type: z.literal('google') })),
    z.intersection(
      PromptDeepSeekInvocationParametersSchema,
      z.object({ type: z.literal('deepseek') }),
    ),
    z.intersection(PromptXAIInvocationParametersSchema, z.object({ type: z.literal('xai') })),
    z.intersection(PromptOllamaInvocationParametersSchema, z.object({ type: z.literal('ollama') })),
    z.intersection(PromptAwsInvocationParametersSchema, z.object({ type: z.literal('aws') })),
    z.intersection(
      PromptCerebrasInvocationParametersSchema,
      z.object({ type: z.literal('cerebras') }),
    ),
    z.intersection(
      PromptFireworksInvocationParametersSchema,
      z.object({ type: z.literal('fireworks') }),
    ),
    z.intersection(PromptGroqInvocationParametersSchema, z.object({ type: z.literal('groq') })),
    z.intersection(
      PromptMoonshotInvocationParametersSchema,
      z.object({ type: z.literal('moonshot') }),
    ),
    z.intersection(
      PromptPerplexityInvocationParametersSchema,
      z.object({ type: z.literal('perplexity') }),
    ),
    z.intersection(
      PromptTogetherInvocationParametersSchema,
      z.object({ type: z.literal('together') }),
    ),
    z.intersection(PromptZAIInvocationParametersSchema, z.object({ type: z.literal('zai') })),
    z.intersection(PromptMetaInvocationParametersSchema, z.object({ type: z.literal('meta') })),
  ]),
  tools: z.union([PromptToolsSchema, z.null()]).exactOptional(),
  response_format: z
    .union([
      z.xor([
        z.intersection(
          PromptResponseFormatJSONSchemaSchema,
          z.object({ type: z.literal('json_schema') }),
        ),
      ]),
      z.null(),
    ])
    .exactOptional(),
  id: z.string(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The creation timestamp of the prompt version.' }),
})

export type PromptVersion = z.infer<typeof PromptVersionSchema>

export const CreatePromptResponseBodySchema = z.object({ data: PromptVersionSchema })

export type CreatePromptResponseBody = z.infer<typeof CreatePromptResponseBodySchema>

export const PromptVersionTagDataSchema = z.object({
  name: IdentifierSchema,
  description: z.union([z.string(), z.null()]).exactOptional(),
})

export type PromptVersionTagData = z.infer<typeof PromptVersionTagDataSchema>

export const CreatePromptVersionRequestBodySchema = z.object({
  version: PromptVersionDataSchema,
  tags: z.union([z.array(PromptVersionTagDataSchema), z.null()]).exactOptional(),
})

export type CreatePromptVersionRequestBody = z.infer<typeof CreatePromptVersionRequestBodySchema>

export const CreatePromptVersionResponseBodySchema = z.object({ data: PromptVersionSchema })

export type CreatePromptVersionResponseBody = z.infer<typeof CreatePromptVersionResponseBodySchema>

export const SessionNoteDataSchema = z.object({
  session_id: z.string().min(1).meta({ description: 'Session ID' }),
  note: z.string().min(1).meta({ description: 'The note text to add to the session' }),
  identifier: z
    .string()
    .default('')
    .meta({
      description:
        "Optional caller-supplied identifier. When non-empty, the note is upserted on (session_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-session-note:<uuid>' identifier so each call appends a new note.",
    })
    .exactOptional(),
})

export type SessionNoteData = z.infer<typeof SessionNoteDataSchema>

export const CreateSessionNoteRequestBodySchema = z.object({ data: SessionNoteDataSchema })

export type CreateSessionNoteRequestBody = z.infer<typeof CreateSessionNoteRequestBodySchema>

export const CreateSessionNoteResponseBodySchema = z.object({
  data: InsertedSessionAnnotationSchema,
})

export type CreateSessionNoteResponseBody = z.infer<typeof CreateSessionNoteResponseBodySchema>

export const SpanNoteDataSchema = z.object({
  span_id: z
    .string()
    .min(1)
    .meta({ description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)' }),
  note: z.string().min(1).meta({ description: 'The note text to add to the span' }),
  identifier: z
    .string()
    .default('')
    .meta({
      description:
        "Optional caller-supplied identifier. When non-empty, the note is upserted on (span_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-span-note:<uuid>' identifier so each call appends a new note.",
    })
    .exactOptional(),
})

export type SpanNoteData = z.infer<typeof SpanNoteDataSchema>

export const CreateSpanNoteRequestBodySchema = z.object({ data: SpanNoteDataSchema })

export type CreateSpanNoteRequestBody = z.infer<typeof CreateSpanNoteRequestBodySchema>

export const CreateSpanNoteResponseBodySchema = z.object({ data: InsertedSpanAnnotationSchema })

export type CreateSpanNoteResponseBody = z.infer<typeof CreateSpanNoteResponseBodySchema>

export const SpanContextSchema = z
  .object({
    trace_id: z.string().meta({ description: 'OpenTelemetry trace ID' }),
    span_id: z.string().meta({ description: 'OpenTelemetry span ID' }),
  })
  .meta({
    examples: [{ span_id: '1a2b3c4d5e6f7a8b', trace_id: 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4' }],
  })

export type SpanContext = z.infer<typeof SpanContextSchema>

export const SpanEventSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the event' }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the event occurred (must be timezone-aware)' }),
    attributes: z.any().meta({ description: 'Event attributes' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        attributes: { 'exception.message': 'Connection refused' },
        name: 'exception',
        timestamp: '2024-01-01T12:00:00Z',
      },
    ],
  })

export type SpanEvent = z.infer<typeof SpanEventSchema>

export const SpanSchema = z
  .object({
    id: z
      .string()
      .default('')
      .meta({ description: 'Span Global ID, distinct from the OpenTelemetry span ID' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the span operation' }),
    context: SpanContextSchema.meta({
      description: 'Span context containing trace_id and span_id',
    }),
    span_kind: z.string().meta({ description: 'Type of work that the span encapsulates' }),
    parent_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'OpenTelemetry span ID of the parent span' })
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Start time of the span (must be timezone-aware)' }),
    end_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'End time of the span (must be timezone-aware)' }),
    status_code: z.string().meta({ description: 'Status code of the span' }),
    status_message: z.string().default('').meta({ description: 'Status message' }).exactOptional(),
    attributes: z.any().meta({ description: 'Span attributes' }).exactOptional(),
    events: z.array(SpanEventSchema).meta({ description: 'Span events' }).exactOptional(),
  })
  .meta({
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
  })

export type Span = z.infer<typeof SpanSchema>

export const CreateSpansRequestBodySchema = z.object({ data: z.array(SpanSchema) })

export type CreateSpansRequestBody = z.infer<typeof CreateSpansRequestBodySchema>

export const CreateSpansResponseBodySchema = z.object({
  total_received: z.int().meta({ description: 'Total number of spans received' }),
  total_queued: z.int().meta({ description: 'Number of spans successfully queued for insertion' }),
})

export type CreateSpansResponseBody = z.infer<typeof CreateSpansResponseBodySchema>

export const TraceNoteDataSchema = z.object({
  trace_id: z
    .string()
    .min(1)
    .meta({ description: 'OpenTelemetry Trace ID (hex format w/o 0x prefix)' }),
  note: z.string().min(1).meta({ description: 'The note text to add to the trace' }),
  identifier: z
    .string()
    .default('')
    .meta({
      description:
        "Optional caller-supplied identifier. When non-empty, the note is upserted on (trace_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-trace-note:<uuid>' identifier so each call appends a new note.",
    })
    .exactOptional(),
})

export type TraceNoteData = z.infer<typeof TraceNoteDataSchema>

export const CreateTraceNoteRequestBodySchema = z.object({ data: TraceNoteDataSchema })

export type CreateTraceNoteRequestBody = z.infer<typeof CreateTraceNoteRequestBodySchema>

export const CreateTraceNoteResponseBodySchema = z.object({ data: InsertedTraceAnnotationSchema })

export type CreateTraceNoteResponseBody = z.infer<typeof CreateTraceNoteResponseBodySchema>

export const LocalUserDataSchema = z.object({
  email: z.string(),
  username: z.string(),
  role: z.enum(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: z.literal('LOCAL'),
  password: z.string().exactOptional(),
})

export type LocalUserData = z.infer<typeof LocalUserDataSchema>

export const OAuth2UserDataSchema = z.object({
  email: z.string(),
  username: z.string(),
  role: z.enum(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: z.literal('OAUTH2'),
  oauth2_client_id: z.string().exactOptional(),
  oauth2_user_id: z.string().exactOptional(),
})

export type OAuth2UserData = z.infer<typeof OAuth2UserDataSchema>

export const LDAPUserDataSchema = z.object({
  email: z.string(),
  username: z.string(),
  role: z.enum(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: z.literal('LDAP'),
})

export type LDAPUserData = z.infer<typeof LDAPUserDataSchema>

export const CreateUserRequestBodySchema = z.object({
  user: z.xor([
    z.intersection(LocalUserDataSchema, z.object({ auth_method: z.literal('LOCAL') })),
    z.intersection(OAuth2UserDataSchema, z.object({ auth_method: z.literal('OAUTH2') })),
    z.intersection(LDAPUserDataSchema, z.object({ auth_method: z.literal('LDAP') })),
  ]),
  send_welcome_email: z.boolean().default(true).exactOptional(),
})

export type CreateUserRequestBody = z.infer<typeof CreateUserRequestBodySchema>

export const LocalUserSchema = z.object({
  id: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  email: z.string(),
  username: z.string(),
  role: z.enum(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: z.literal('LOCAL'),
  password: z.string().exactOptional(),
  password_needs_reset: z.boolean(),
})

export type LocalUser = z.infer<typeof LocalUserSchema>

export const OAuth2UserSchema = z.object({
  id: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  email: z.string(),
  username: z.string(),
  role: z.enum(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: z.literal('OAUTH2'),
  oauth2_client_id: z.string().exactOptional(),
  oauth2_user_id: z.string().exactOptional(),
  profile_picture_url: z.string().exactOptional(),
})

export type OAuth2User = z.infer<typeof OAuth2UserSchema>

export const LDAPUserSchema = z.object({
  id: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  email: z.string(),
  username: z.string(),
  role: z.enum(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: z.literal('LDAP'),
})

export type LDAPUser = z.infer<typeof LDAPUserSchema>

export const CreateUserResponseBodySchema = z.object({
  data: z.xor([
    z.intersection(LocalUserSchema, z.object({ auth_method: z.literal('LOCAL') })),
    z.intersection(OAuth2UserSchema, z.object({ auth_method: z.literal('OAUTH2') })),
    z.intersection(LDAPUserSchema, z.object({ auth_method: z.literal('LDAP') })),
  ]),
})

export type CreateUserResponseBody = z.infer<typeof CreateUserResponseBodySchema>

export const CustomModelProviderSchema = z.object({
  id: z.string().meta({ description: 'The ID of the custom provider.' }),
  name: z.string().meta({ description: 'The unique name of the custom provider.' }),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'An optional description of the custom provider.' })
    .exactOptional(),
  provider: z
    .string()
    .meta({
      description:
        'The free-form provider label recorded on the custom provider. Unlike the `provider` of a built-in family, this is not drawn from a fixed set.',
    }),
  sdk: z
    .enum(['openai', 'azure_openai', 'anthropic', 'google_genai', 'aws_bedrock'])
    .meta({ description: 'The SDK used to communicate with the custom provider.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time the custom provider was created.' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time the custom provider was last updated.' }),
})

export type CustomModelProvider = z.infer<typeof CustomModelProviderSchema>

export const DatasetSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]),
  metadata: z.any(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  example_count: z.int(),
})

export type Dataset = z.infer<typeof DatasetSchema>

export const DatasetExampleSourceSchema = z.object({
  span_id: z.string(),
  span_node_id: z.string(),
})

export type DatasetExampleSource = z.infer<typeof DatasetExampleSourceSchema>

export const DatasetExampleSchema = z.object({
  id: z.string(),
  node_id: z.string(),
  input: z.any(),
  output: z.any(),
  metadata: z.any(),
  updated_at: z.iso.datetime({ offset: true }),
  source: z.union([DatasetExampleSourceSchema, z.null()]).exactOptional(),
})

export type DatasetExample = z.infer<typeof DatasetExampleSchema>

export const DatasetVersionSchema = z.object({
  version_id: z.string(),
  description: z.union([z.string(), z.null()]),
  metadata: z.any(),
  created_at: z.iso.datetime({ offset: true }),
})

export type DatasetVersion = z.infer<typeof DatasetVersionSchema>

export const DatasetWithExampleCountSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]),
  metadata: z.any(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  example_count: z.int(),
})

export type DatasetWithExampleCount = z.infer<typeof DatasetWithExampleCountSchema>

export const DeleteAnnotationConfigResponseBodySchema = z.object({
  data: z.xor([
    z.intersection(CategoricalAnnotationConfigSchema, z.object({ type: z.literal('CATEGORICAL') })),
    z.intersection(ContinuousAnnotationConfigSchema, z.object({ type: z.literal('CONTINUOUS') })),
    z.intersection(FreeformAnnotationConfigSchema, z.object({ type: z.literal('FREEFORM') })),
  ]),
})

export type DeleteAnnotationConfigResponseBody = z.infer<
  typeof DeleteAnnotationConfigResponseBodySchema
>

export const DeleteSessionsRequestBodySchema = z.object({
  session_identifiers: z
    .array(z.string())
    .meta({
      description:
        'List of session identifiers to delete. All identifiers must be the same type: either all GlobalIDs or all user-provided session_id strings.',
    }),
})

export type DeleteSessionsRequestBody = z.infer<typeof DeleteSessionsRequestBodySchema>

export const ExperimentEvaluationResultSchema = z.object({
  label: z
    .union([z.string(), z.null()])
    .meta({ description: 'The label assigned by the evaluation' })
    .exactOptional(),
  score: z
    .union([z.number(), z.null()])
    .meta({ description: 'The score assigned by the evaluation' })
    .exactOptional(),
  explanation: z
    .union([z.string(), z.null()])
    .meta({ description: 'Explanation of the evaluation result' })
    .exactOptional(),
})

export type ExperimentEvaluationResult = z.infer<typeof ExperimentEvaluationResultSchema>

export const ExperimentRunSchema = z.object({
  dataset_example_id: z
    .string()
    .meta({ description: 'The ID of the dataset example used in the experiment run' }),
  output: z.any().meta({ description: 'The output of the experiment task' }),
  repetition_number: z
    .int()
    .gt(0)
    .meta({ description: 'The repetition number of the experiment run' }),
  start_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start time of the experiment run' }),
  end_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end time of the experiment run' }),
  trace_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'The ID of the corresponding trace (if one exists)' })
    .exactOptional(),
  error: z
    .union([z.string(), z.null()])
    .meta({ description: 'Optional error message if the experiment run encountered an error' })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the experiment run' }),
  experiment_id: z.string().meta({ description: 'The ID of the experiment' }),
})

export type ExperimentRun = z.infer<typeof ExperimentRunSchema>

export const ExperimentTagSchema = z.object({
  id: z.string().meta({ description: 'The node ID of the tag' }),
  name: z.string().meta({ description: 'The name of the tag' }),
  description: z.union([z.string(), z.null()]).meta({ description: 'The description of the tag' }),
})

export type ExperimentTag = z.infer<typeof ExperimentTagSchema>

export const GetAgentSessionResponseBodySchema = z.object({ data: AgentSessionDataSchema })

export type GetAgentSessionResponseBody = z.infer<typeof GetAgentSessionResponseBodySchema>

export const UserApiKeySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  expires_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  user: ApiKeyUserSchema,
})

export type UserApiKey = z.infer<typeof UserApiKeySchema>

export const GetAllUserApiKeysResponseBodySchema = z.object({
  data: z.array(UserApiKeySchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type GetAllUserApiKeysResponseBody = z.infer<typeof GetAllUserApiKeysResponseBodySchema>

export const GetAnnotationConfigResponseBodySchema = z.object({
  data: z.xor([
    z.intersection(CategoricalAnnotationConfigSchema, z.object({ type: z.literal('CATEGORICAL') })),
    z.intersection(ContinuousAnnotationConfigSchema, z.object({ type: z.literal('CONTINUOUS') })),
    z.intersection(FreeformAnnotationConfigSchema, z.object({ type: z.literal('FREEFORM') })),
  ]),
})

export type GetAnnotationConfigResponseBody = z.infer<typeof GetAnnotationConfigResponseBodySchema>

export const GetAnnotationConfigsResponseBodySchema = z.object({
  data: z.array(
    z.xor([
      z.intersection(
        CategoricalAnnotationConfigSchema,
        z.object({ type: z.literal('CATEGORICAL') }),
      ),
      z.intersection(ContinuousAnnotationConfigSchema, z.object({ type: z.literal('CONTINUOUS') })),
      z.intersection(FreeformAnnotationConfigSchema, z.object({ type: z.literal('FREEFORM') })),
    ]),
  ),
  next_cursor: z.union([z.string(), z.null()]),
})

export type GetAnnotationConfigsResponseBody = z.infer<
  typeof GetAnnotationConfigsResponseBodySchema
>

export const GetApiKeysResponseBodySchema = z.object({ data: z.array(ApiKeySchema) })

export type GetApiKeysResponseBody = z.infer<typeof GetApiKeysResponseBodySchema>

export const GetCustomModelProvidersResponseBodySchema = z.object({
  data: z.array(CustomModelProviderSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type GetCustomModelProvidersResponseBody = z.infer<
  typeof GetCustomModelProvidersResponseBodySchema
>

export const GetDatasetLabelResponseBodySchema = z.object({ data: DatasetLabelSchema })

export type GetDatasetLabelResponseBody = z.infer<typeof GetDatasetLabelResponseBodySchema>

export const GetDatasetLabelsResponseBodySchema = z.object({
  data: z.array(DatasetLabelSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type GetDatasetLabelsResponseBody = z.infer<typeof GetDatasetLabelsResponseBodySchema>

export const GetDatasetResponseBodySchema = z.object({ data: DatasetWithExampleCountSchema })

export type GetDatasetResponseBody = z.infer<typeof GetDatasetResponseBodySchema>

export const GetExperimentResponseBodySchema = z.object({ data: ExperimentSchema })

export type GetExperimentResponseBody = z.infer<typeof GetExperimentResponseBodySchema>

export const IncompleteExperimentEvaluationSchema = z
  .object({
    experiment_run: ExperimentRunSchema.meta({ description: 'The experiment run' }),
    dataset_example: DatasetExampleSchema.meta({ description: 'The dataset example' }),
    evaluation_names: z
      .array(z.string())
      .meta({
        description: 'List of evaluation names that are incomplete (either missing or failed)',
      }),
  })
  .meta({ description: 'Information about an experiment run with incomplete evaluations' })

export type IncompleteExperimentEvaluation = z.infer<typeof IncompleteExperimentEvaluationSchema>

export const GetIncompleteEvaluationsResponseBodySchema = z.object({
  data: z.array(IncompleteExperimentEvaluationSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type GetIncompleteEvaluationsResponseBody = z.infer<
  typeof GetIncompleteEvaluationsResponseBodySchema
>

export const IncompleteExperimentRunSchema = z
  .object({
    dataset_example: DatasetExampleSchema.meta({ description: 'The dataset example' }),
    repetition_numbers: z
      .array(z.int())
      .meta({ description: 'List of repetition numbers that need to be run' }),
  })
  .meta({ description: 'Information about incomplete runs for a dataset example' })

export type IncompleteExperimentRun = z.infer<typeof IncompleteExperimentRunSchema>

export const GetIncompleteExperimentRunsResponseBodySchema = z.object({
  data: z.array(IncompleteExperimentRunSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type GetIncompleteExperimentRunsResponseBody = z.infer<
  typeof GetIncompleteExperimentRunsResponseBodySchema
>

export const GetModelProvidersResponseBodySchema = z.object({
  data: z.array(BuiltInModelProviderSchema),
})

export type GetModelProvidersResponseBody = z.infer<typeof GetModelProvidersResponseBodySchema>

export const GetProjectAnnotationConfigsResponseBodySchema = z.object({
  data: z.array(
    z.xor([
      z.intersection(
        CategoricalAnnotationConfigSchema,
        z.object({ type: z.literal('CATEGORICAL') }),
      ),
      z.intersection(ContinuousAnnotationConfigSchema, z.object({ type: z.literal('CONTINUOUS') })),
      z.intersection(FreeformAnnotationConfigSchema, z.object({ type: z.literal('FREEFORM') })),
    ]),
  ),
  next_cursor: z.union([z.string(), z.null()]),
})

export type GetProjectAnnotationConfigsResponseBody = z.infer<
  typeof GetProjectAnnotationConfigsResponseBodySchema
>

export const GetProjectResponseBodySchema = z.object({ data: ProjectSchema })

export type GetProjectResponseBody = z.infer<typeof GetProjectResponseBodySchema>

export const GetProjectsResponseBodySchema = z.object({
  data: z.array(ProjectSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type GetProjectsResponseBody = z.infer<typeof GetProjectsResponseBodySchema>

export const GetPromptResponseBodySchema = z.object({ data: PromptVersionSchema })

export type GetPromptResponseBody = z.infer<typeof GetPromptResponseBodySchema>

export const PromptVersionTagSchema = z.object({
  name: IdentifierSchema,
  description: z.union([z.string(), z.null()]).exactOptional(),
  id: z.string(),
})

export type PromptVersionTag = z.infer<typeof PromptVersionTagSchema>

export const GetPromptVersionTagsResponseBodySchema = z.object({
  data: z.array(PromptVersionTagSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type GetPromptVersionTagsResponseBody = z.infer<
  typeof GetPromptVersionTagsResponseBodySchema
>

export const GetPromptVersionsResponseBodySchema = z.object({
  data: z.array(PromptVersionSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type GetPromptVersionsResponseBody = z.infer<typeof GetPromptVersionsResponseBodySchema>

export const PromptSchema = z.object({
  name: IdentifierSchema,
  description: z.union([z.string(), z.null()]).exactOptional(),
  source_prompt_id: z.union([z.string(), z.null()]).exactOptional(),
  metadata: z.union([z.any(), z.null()]).exactOptional(),
  id: z.string(),
})

export type Prompt = z.infer<typeof PromptSchema>

export const GetPromptsResponseBodySchema = z.object({
  data: z.array(PromptSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type GetPromptsResponseBody = z.infer<typeof GetPromptsResponseBodySchema>

export const SessionTraceDataSchema = z.object({
  id: z.string(),
  trace_id: z.string(),
  start_time: z.iso.datetime({ offset: true }),
  end_time: z.iso.datetime({ offset: true }),
})

export type SessionTraceData = z.infer<typeof SessionTraceDataSchema>

export const SessionDataSchema = z.object({
  id: z.string(),
  session_id: z.string(),
  project_id: z.string(),
  start_time: z.iso.datetime({ offset: true }),
  end_time: z.iso.datetime({ offset: true }),
  traces: z.array(SessionTraceDataSchema),
  token_count_prompt: z
    .int()
    .default(0)
    .meta({ description: 'Cumulative prompt token count across all spans in the session.' })
    .exactOptional(),
  token_count_completion: z
    .int()
    .default(0)
    .meta({ description: 'Cumulative completion token count across all spans in the session.' })
    .exactOptional(),
  token_count_total: z
    .int()
    .default(0)
    .meta({
      description:
        'Cumulative total token count across all spans in the session (prompt + completion).',
    })
    .exactOptional(),
})

export type SessionData = z.infer<typeof SessionDataSchema>

export const GetSessionResponseBodySchema = z.object({ data: SessionDataSchema })

export type GetSessionResponseBody = z.infer<typeof GetSessionResponseBodySchema>

export const GetSessionsResponseBodySchema = z.object({
  data: z.array(SessionDataSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type GetSessionsResponseBody = z.infer<typeof GetSessionsResponseBodySchema>

export const GetSpanResponseBodySchema = z.object({ data: SpanSchema })

export type GetSpanResponseBody = z.infer<typeof GetSpanResponseBodySchema>

export const TraceSpanDataSchema = z.object({
  id: z.string(),
  span_id: z.string(),
  parent_id: z.union([z.string(), z.null()]),
  name: z.string(),
  span_kind: z.string(),
  status_code: z.string(),
  start_time: z.iso.datetime({ offset: true }),
  end_time: z.iso.datetime({ offset: true }),
})

export type TraceSpanData = z.infer<typeof TraceSpanDataSchema>

export const TraceDataSchema = z.object({
  id: z.string(),
  trace_id: z.string(),
  project_id: z.string(),
  start_time: z.iso.datetime({ offset: true }),
  end_time: z.iso.datetime({ offset: true }),
  token_count_prompt: z
    .int()
    .default(0)
    .meta({ description: 'Cumulative prompt token count across all spans in the trace.' })
    .exactOptional(),
  token_count_completion: z
    .int()
    .default(0)
    .meta({ description: 'Cumulative completion token count across all spans in the trace.' })
    .exactOptional(),
  token_count_total: z
    .int()
    .default(0)
    .meta({
      description:
        'Cumulative total token count across all spans in the trace (prompt + completion).',
    })
    .exactOptional(),
  spans: z.union([z.array(TraceSpanDataSchema), z.null()]).exactOptional(),
})

export type TraceData = z.infer<typeof TraceDataSchema>

export const GetTracesResponseBodySchema = z.object({
  data: z.array(TraceDataSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type GetTracesResponseBody = z.infer<typeof GetTracesResponseBodySchema>

export const GetUsersResponseBodySchema = z.object({
  data: z.array(
    z.xor([
      z.intersection(LocalUserSchema, z.object({ auth_method: z.literal('LOCAL') })),
      z.intersection(OAuth2UserSchema, z.object({ auth_method: z.literal('OAUTH2') })),
      z.intersection(LDAPUserSchema, z.object({ auth_method: z.literal('LDAP') })),
    ]),
  ),
  next_cursor: z.union([z.string(), z.null()]),
})

export type GetUsersResponseBody = z.infer<typeof GetUsersResponseBodySchema>

export const GetViewerResponseBodySchema = z.object({
  data: z.xor([
    z.intersection(LocalUserSchema, z.object({ auth_method: z.literal('LOCAL') })),
    z.intersection(OAuth2UserSchema, z.object({ auth_method: z.literal('OAUTH2') })),
    z.intersection(LDAPUserSchema, z.object({ auth_method: z.literal('LDAP') })),
    z.intersection(AnonymousUserSchema, z.object({ auth_method: z.literal('ANONYMOUS') })),
  ]),
})

export type GetViewerResponseBody = z.infer<typeof GetViewerResponseBodySchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.union([z.string(), z.int()])),
  msg: z.string(),
  type: z.string(),
  input: z.any().exactOptional(),
  ctx: z.object({}).exactOptional(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const LegacyAssistantMessageMetadataSchema = z
  .looseObject({
    type: z.literal('assistant').default('assistant').exactOptional(),
    sessionId: z.string(),
    turnTraceContext: z.union([TurnTraceContextSchema, z.null()]).exactOptional(),
    usage: z.union([AssistantMessageMetadataUsageSchema, z.null()]).exactOptional(),
    interrupted: z.boolean().default(false).exactOptional(),
  })
  .meta({
    description: 'Legacy transcripts predate the ``type`` discriminator, so default it here.',
  })

export type LegacyAssistantMessageMetadata = z.infer<typeof LegacyAssistantMessageMetadataSchema>

export const PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema = z
  .strictObject({
    type: z.string().regex(/^tool-/),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('input-streaming').default('input-streaming').exactOptional(),
    input: z.union([z.any(), z.null()]).exactOptional(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Tool part in input-streaming state.' })

export type PydanticAiUiVercelAiRequestTypesToolInputStreamingPart = z.infer<
  typeof PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema
>

export const PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema = z
  .strictObject({
    type: z.string().regex(/^tool-/),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('output-available').default('output-available').exactOptional(),
    input: z.union([z.any(), z.null()]).exactOptional(),
    output: z.union([z.any(), z.null()]).exactOptional(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    preliminary: z.union([z.boolean(), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Tool part in output-available state.' })

export type PydanticAiUiVercelAiRequestTypesToolOutputAvailablePart = z.infer<
  typeof PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema
>

export const PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema = z
  .strictObject({
    type: z.string().regex(/^tool-/),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('output-error').default('output-error').exactOptional(),
    input: z.union([z.any(), z.null()]).exactOptional(),
    rawInput: z.union([z.any(), z.null()]).exactOptional(),
    errorText: z.string(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Tool part in output-error state.' })

export type PydanticAiUiVercelAiRequestTypesToolOutputErrorPart = z.infer<
  typeof PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema
>

export const PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema = z
  .strictObject({
    type: z.literal('dynamic-tool').default('dynamic-tool').exactOptional(),
    toolName: z.string(),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('input-streaming').default('input-streaming').exactOptional(),
    input: z.union([z.any(), z.null()]).exactOptional(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Dynamic tool part in input-streaming state.' })

export type PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPart = z.infer<
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema
>

export const PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema = z
  .strictObject({
    type: z.literal('dynamic-tool').default('dynamic-tool').exactOptional(),
    toolName: z.string(),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('output-available').default('output-available').exactOptional(),
    input: z.any(),
    output: z.any(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    preliminary: z.union([z.boolean(), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Dynamic tool part in output-available state.' })

export type PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePart = z.infer<
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema
>

export const PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema = z
  .strictObject({
    type: z.literal('dynamic-tool').default('dynamic-tool').exactOptional(),
    toolName: z.string(),
    toolCallId: z.string(),
    title: z.union([z.string(), z.null()]).exactOptional(),
    state: z.literal('output-error').default('output-error').exactOptional(),
    input: z.any(),
    errorText: z.string(),
    providerExecuted: z.union([z.boolean(), z.null()]).exactOptional(),
    callProviderMetadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    approval: z
      .union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, z.null()])
      .exactOptional(),
  })
  .meta({ description: 'Dynamic tool part in output-error state.' })

export type PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPart = z.infer<
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema
>

export const LegacyAssistantMetadataUIMessageSchema = z
  .strictObject({
    id: z.string(),
    role: z.enum(['system', 'user', 'assistant']),
    metadata: z.union([LegacyAssistantMessageMetadataSchema, z.null()]).exactOptional(),
    parts: z.array(
      z.union([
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
  })
  .meta({
    description: '``UIMessage`` with ``metadata`` narrowed to ``PhoenixAssistantMessageMetadata``.',
  })

export type LegacyAssistantMetadataUIMessage = z.infer<
  typeof LegacyAssistantMetadataUIMessageSchema
>

export const LegacyChatRegenerateMessageSchema = z
  .looseObject({
    trigger: z.literal('regenerate-message'),
    id: z.string(),
    messages: z.array(LegacyAssistantMetadataUIMessageSchema),
    messageId: z.union([z.string(), z.null()]).exactOptional(),
    ingestTraces: z.boolean().default(false).exactOptional(),
    exportRemoteTraces: z.boolean().default(false).exactOptional(),
    attachUserId: z
      .boolean()
      .default(false)
      .meta({
        description:
          "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
      })
      .exactOptional(),
    contexts: z.array(ChatContextSchema).exactOptional(),
    editPermission: z.enum(['manual', 'bypass']).default('manual').exactOptional(),
    requestedSkills: z
      .array(z.string())
      .meta({
        description:
          "Skills the user explicitly requested via the prompt's slash-command affordance. Ignored by this legacy route.",
      })
      .exactOptional(),
    model: AgentModelSelectionSchema,
  })
  .meta({ description: 'Regenerate message extended with Phoenix-specific fields.' })

export type LegacyChatRegenerateMessage = z.infer<typeof LegacyChatRegenerateMessageSchema>

export const LegacyChatSubmitMessageSchema = z
  .looseObject({
    trigger: z.literal('submit-message').default('submit-message').exactOptional(),
    id: z.string(),
    messages: z.array(LegacyAssistantMetadataUIMessageSchema),
    ingestTraces: z.boolean().default(false).exactOptional(),
    exportRemoteTraces: z.boolean().default(false).exactOptional(),
    attachUserId: z
      .boolean()
      .default(false)
      .meta({
        description:
          "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
      })
      .exactOptional(),
    contexts: z.array(ChatContextSchema).exactOptional(),
    editPermission: z.enum(['manual', 'bypass']).default('manual').exactOptional(),
    requestedSkills: z
      .array(z.string())
      .meta({
        description:
          "Skills the user explicitly requested via the prompt's slash-command affordance. Ignored by this legacy route.",
      })
      .exactOptional(),
    model: AgentModelSelectionSchema,
  })
  .meta({ description: 'Submit message extended with Phoenix-specific fields.' })

export type LegacyChatSubmitMessage = z.infer<typeof LegacyChatSubmitMessageSchema>

export const LegacyChatRequestSchema = z
  .xor([
    z.intersection(
      LegacyChatSubmitMessageSchema,
      z.object({ trigger: z.literal('submit-message') }),
    ),
    z.intersection(
      LegacyChatRegenerateMessageSchema,
      z.object({ trigger: z.literal('regenerate-message') }),
    ),
  ])
  .meta({ description: 'Discriminated union of legacy chat request payloads.' })

export type LegacyChatRequest = z.infer<typeof LegacyChatRequestSchema>

export const ListAgentSessionMessagesResponseBodySchema = z.object({
  data: z.array(PhoenixUIMessageSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type ListAgentSessionMessagesResponseBody = z.infer<
  typeof ListAgentSessionMessagesResponseBodySchema
>

export const ListAgentSessionsResponseBodySchema = z.object({
  data: z.array(AgentSessionSummarySchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type ListAgentSessionsResponseBody = z.infer<typeof ListAgentSessionsResponseBodySchema>

export const ListDatasetExamplesDataSchema = z.object({
  dataset_id: z.string(),
  version_id: z.string(),
  filtered_splits: z.array(z.string()).exactOptional(),
  examples: z.array(DatasetExampleSchema),
})

export type ListDatasetExamplesData = z.infer<typeof ListDatasetExamplesDataSchema>

export const ListDatasetExamplesResponseBodySchema = z.object({
  data: ListDatasetExamplesDataSchema,
})

export type ListDatasetExamplesResponseBody = z.infer<typeof ListDatasetExamplesResponseBodySchema>

export const ListDatasetLabelsForDatasetResponseBodySchema = z.object({
  data: z.array(DatasetLabelSchema),
})

export type ListDatasetLabelsForDatasetResponseBody = z.infer<
  typeof ListDatasetLabelsForDatasetResponseBodySchema
>

export const ListDatasetSplitsResponseBodySchema = z.object({
  data: z.array(DatasetSplitSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type ListDatasetSplitsResponseBody = z.infer<typeof ListDatasetSplitsResponseBodySchema>

export const ListDatasetVersionsResponseBodySchema = z.object({
  data: z.array(DatasetVersionSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type ListDatasetVersionsResponseBody = z.infer<typeof ListDatasetVersionsResponseBodySchema>

export const ListDatasetsResponseBodySchema = z.object({
  data: z.array(DatasetSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type ListDatasetsResponseBody = z.infer<typeof ListDatasetsResponseBodySchema>

export const ListExperimentRunsResponseBodySchema = z.object({
  data: z.array(ExperimentRunSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type ListExperimentRunsResponseBody = z.infer<typeof ListExperimentRunsResponseBodySchema>

export const ListExperimentTagsResponseBodySchema = z.object({ data: z.array(ExperimentTagSchema) })

export type ListExperimentTagsResponseBody = z.infer<typeof ListExperimentTagsResponseBodySchema>

export const ListExperimentsResponseBodySchema = z.object({
  data: z.array(ExperimentSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type ListExperimentsResponseBody = z.infer<typeof ListExperimentsResponseBodySchema>

export const OtlpDoubleValueSchema = z.enum(['Infinity', '-Infinity', 'NaN'])

export type OtlpDoubleValue = z.infer<typeof OtlpDoubleValueSchema>

type OtlpAnyValueType = {
  array_value?: z.infer<typeof OtlpArrayValueSchema> | null
  bool_value?: boolean | null
  bytes_value?: string | null
  double_value?: number | z.infer<typeof OtlpDoubleValueSchema> | string | null
  int_value?: number | string | null
  kvlist_value?: null
  string_value?: string | null
}

export const OtlpAnyValueSchema: z.ZodType<OtlpAnyValueType> = z.strictObject({
  array_value: z.union([z.lazy(() => OtlpArrayValueSchema), z.null()]).exactOptional(),
  bool_value: z.union([z.boolean(), z.null()]).exactOptional(),
  bytes_value: z.union([z.string().regex(/^[A-Za-z0-9+\/]*={0,2}$/), z.null()]).exactOptional(),
  double_value: z.union([z.number(), OtlpDoubleValueSchema, z.string(), z.null()]).exactOptional(),
  int_value: z
    .union([
      z.int().min(-9223372036854776000).lt(9223372036854776000),
      z.string().regex(/^-?[0-9]+$/),
      z.null(),
    ])
    .exactOptional(),
  kvlist_value: z.null().exactOptional(),
  string_value: z.union([z.string(), z.null()]).exactOptional(),
})

export type OtlpAnyValue = z.infer<typeof OtlpAnyValueSchema>

type OtlpArrayValueType = { values?: z.infer<typeof OtlpAnyValueSchema>[] | null }

export const OtlpArrayValueSchema: z.ZodType<OtlpArrayValueType> = z.strictObject({
  values: z
    .union([z.array(z.lazy(() => OtlpAnyValueSchema)), z.null()])
    .meta({ description: 'Array of values. The array may be empty (contain 0 elements).' })
    .exactOptional(),
})

export type OtlpArrayValue = z.infer<typeof OtlpArrayValueSchema>

export const OtlpKeyValueSchema = z.strictObject({
  key: z.union([z.string(), z.null()]).exactOptional(),
  value: z.union([OtlpAnyValueSchema, z.null()]).exactOptional(),
})

export type OtlpKeyValue = z.infer<typeof OtlpKeyValueSchema>

export const OtlpEventSchema = z.strictObject({
  attributes: z
    .union([z.array(OtlpKeyValueSchema), z.null()])
    .meta({
      description:
        'attributes is a collection of attribute key/value pairs on the event. Attribute keys MUST be unique (it is not allowed to have more than one attribute with the same key).',
    })
    .exactOptional(),
  dropped_attributes_count: z
    .union([z.int().min(0).max(4294967295), z.null()])
    .meta({
      description:
        'dropped_attributes_count is the number of dropped attributes. If the value is 0, then no attributes were dropped.',
    })
    .exactOptional(),
  name: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'name of the event. This field is semantically required to be set to non-empty string.',
    })
    .exactOptional(),
  time_unix_nano: z
    .union([z.int().min(0).lt(18446744073709552000), z.string().regex(/^[0-9]+$/), z.null()])
    .meta({
      description:
        'time_unix_nano is the time the event occurred. Value is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.',
    })
    .exactOptional(),
})

export type OtlpEvent = z.infer<typeof OtlpEventSchema>

export const OtlpKindSchema = z.enum([
  'SPAN_KIND_UNSPECIFIED',
  'SPAN_KIND_INTERNAL',
  'SPAN_KIND_SERVER',
  'SPAN_KIND_CLIENT',
  'SPAN_KIND_PRODUCER',
  'SPAN_KIND_CONSUMER',
])

export type OtlpKind = z.infer<typeof OtlpKindSchema>

export const OtlpStatusSchema = z.strictObject({
  code: z
    .union([z.int().min(-2147483648).max(2147483647), z.null()])
    .meta({ description: 'The status code.' })
    .exactOptional(),
  message: z
    .union([z.string(), z.null()])
    .meta({ description: 'A developer-facing human readable error message.' })
    .exactOptional(),
})

export type OtlpStatus = z.infer<typeof OtlpStatusSchema>

export const OtlpSpanSchema = z.strictObject({
  attributes: z
    .union([z.array(OtlpKeyValueSchema), z.null()])
    .meta({
      description:
        'attributes is a collection of key/value pairs. Note, global attributes like server name can be set using the resource API. Examples of attributes:\n\n    "/http/user_agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_2) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/71.0.3578.98 Safari/537.36"\n    "/http/server_latency": 300\n    "example.com/myattribute": true\n    "example.com/score": 10.239\n\nThe OpenTelemetry API specification further restricts the allowed value types:\nhttps://github.com/open-telemetry/opentelemetry-specification/blob/main/specification/common/README.md#attribute\nAttribute keys MUST be unique (it is not allowed to have more than one attribute with the same key).',
    })
    .exactOptional(),
  dropped_attributes_count: z
    .union([z.int().min(0).max(4294967295), z.null()])
    .meta({
      description:
        'dropped_attributes_count is the number of attributes that were discarded. Attributes can be discarded because their keys are too long or because there are too many attributes. If this value is 0, then no attributes were dropped.',
    })
    .exactOptional(),
  dropped_events_count: z
    .union([z.int().min(0).max(4294967295), z.null()])
    .meta({
      description:
        'dropped_events_count is the number of dropped events. If the value is 0, then no events were dropped.',
    })
    .exactOptional(),
  dropped_links_count: z
    .union([z.int().min(0).max(4294967295), z.null()])
    .meta({
      description:
        'dropped_links_count is the number of dropped links after the maximum size was enforced. If this value is 0, then no links were dropped.',
    })
    .exactOptional(),
  end_time_unix_nano: z
    .union([z.int().min(0).lt(18446744073709552000), z.string().regex(/^[0-9]+$/), z.null()])
    .meta({
      description:
        'end_time_unix_nano is the end time of the span. On the client side, this is the time kept by the local machine where the span execution ends. On the server side, this is the time when the server application handler stops running.\nValue is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.\n\nThis field is semantically required and it is expected that end_time >= start_time.',
    })
    .exactOptional(),
  events: z
    .union([z.array(OtlpEventSchema), z.null()])
    .meta({ description: 'events is a collection of Event items. A span with no events is valid.' })
    .exactOptional(),
  flags: z
    .union([z.int().min(0).max(4294967295), z.null()])
    .meta({
      description:
        "Flags, a bit field.\n\nBits 0-7 (8 least significant bits) are the trace flags as defined in W3C Trace Context specification. To read the 8-bit W3C trace flag, use `flags & SPAN_FLAGS_TRACE_FLAGS_MASK`.\n\nSee https://www.w3.org/TR/trace-context-2/#trace-flags for the flag definitions.\n\nBits 8 and 9 represent the 3 states of whether a span's parent is remote. The states are (unknown, is not remote, is remote).\nTo read whether the value is known, use `(flags & SPAN_FLAGS_CONTEXT_HAS_IS_REMOTE_MASK) != 0`.\nTo read whether the span is remote, use `(flags & SPAN_FLAGS_CONTEXT_IS_REMOTE_MASK) != 0`.\n\nWhen creating span messages, if the message is logically forwarded from another source with an equivalent flags fields (i.e., usually another OTLP span message), the field SHOULD be copied as-is. If creating from a source that does not have an equivalent flags field (such as a runtime representation of an OpenTelemetry span), the high 22 bits MUST be set to zero.\nReaders MUST NOT assume that bits 10-31 (22 most significant bits) will be zero.\n\n[Optional].",
    })
    .exactOptional(),
  kind: z
    .union([OtlpKindSchema, z.int().min(-2147483648).max(2147483647), z.null()])
    .default('SPAN_KIND_INTERNAL')
    .meta({
      description:
        'Distinguishes between spans generated in a particular context. For example, two spans with the same name may be distinguished using `CLIENT` (caller) and `SERVER` (callee) to identify queueing latency associated with the span.',
    })
    .exactOptional(),
  links: z.null().exactOptional(),
  name: z
    .union([z.string(), z.null()])
    .meta({
      description:
        "A description of the span's operation.\n\nFor example, the name can be a qualified method name or a file name and a line number where the operation is called. A best practice is to use the same display name at the same call point in an application. This makes it easier to correlate spans in different traces.\n\nThis field is semantically required to be set to non-empty string. Empty value is equivalent to an unknown span name.\n\nThis field is required.",
    })
    .exactOptional(),
  parent_span_id: z
    .union([z.string().regex(/^[A-Za-z0-9+\/]*={0,2}$/), z.null()])
    .meta({
      description:
        "The `span_id` of this span's parent span. If this is a root span, then this field must be empty. The ID is an 8-byte array.",
    })
    .exactOptional(),
  span_id: z
    .union([z.string().regex(/^[A-Za-z0-9+\/]*={0,2}$/), z.null()])
    .meta({
      description:
        'A unique identifier for a span within a trace, assigned when the span is created. The ID is an 8-byte array. An ID with all zeroes OR of length other than 8 bytes is considered invalid (empty string in OTLP/JSON is zero-length and thus is also invalid).\n\nThis field is required.',
    })
    .exactOptional(),
  start_time_unix_nano: z
    .union([z.int().min(0).lt(18446744073709552000), z.string().regex(/^[0-9]+$/), z.null()])
    .meta({
      description:
        "start_time_unix_nano is the start time of the span. On the client side, this is the time kept by the local machine where the span execution starts. On the server side, this is the time when the server's application handler starts running.\nValue is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.\n\nThis field is semantically required and it is expected that end_time >= start_time.",
    })
    .exactOptional(),
  status: z
    .union([OtlpStatusSchema, z.null()])
    .meta({
      description:
        "An optional final status for this span. Semantically when Status isn't set, it means span's status code is unset, i.e. assume STATUS_CODE_UNSET (code = 0).",
    })
    .exactOptional(),
  trace_id: z
    .union([z.string().regex(/^[A-Za-z0-9+\/]*={0,2}$/), z.null()])
    .meta({
      description:
        'A unique identifier for a trace. All spans from the same trace share the same `trace_id`. The ID is a 16-byte array. An ID with all zeroes OR of length other than 16 bytes is considered invalid (empty string in OTLP/JSON is zero-length and thus is also invalid).\n\nThis field is required.',
    })
    .exactOptional(),
  trace_state: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'trace_state conveys information about request position in multiple distributed tracing graphs. It is a trace_state in w3c-trace-context format: https://www.w3.org/TR/trace-context/#tracestate-header\nSee also https://github.com/w3c/distributed-tracing for more details about this field.',
    })
    .exactOptional(),
})

export type OtlpSpan = z.infer<typeof OtlpSpanSchema>

export const OtlpSpansResponseBodySchema = z
  .object({ data: z.array(OtlpSpanSchema), next_cursor: z.union([z.string(), z.null()]) })
  .meta({ description: 'Paginated response where each span follows OTLP JSON structure.' })

export type OtlpSpansResponseBody = z.infer<typeof OtlpSpansResponseBodySchema>

export const PatchAgentSessionRequestBodySchema = z
  .object({
    title: z.string().max(100).meta({ description: 'New title for the session' }).exactOptional(),
    model: AgentModelSelectionSchema.meta({
      description: 'New model selection for the session',
    }).exactOptional(),
  })
  .meta({
    description: 'Fields to update on a persisted session. Omit a field to leave it unchanged.',
  })

export type PatchAgentSessionRequestBody = z.infer<typeof PatchAgentSessionRequestBodySchema>

export const PatchAgentSessionResponseBodySchema = z.object({ data: AgentSessionDataSchema })

export type PatchAgentSessionResponseBody = z.infer<typeof PatchAgentSessionResponseBodySchema>

export const PatchPromptRequestBodySchema = z
  .object({
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'New description for the prompt (null clears the description)' })
      .exactOptional(),
    metadata: z
      .any()
      .meta({
        description:
          'New metadata object for the prompt (replaces the existing metadata as a whole)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Fields to update on a prompt. Omit a field to leave it unchanged.' })

export type PatchPromptRequestBody = z.infer<typeof PatchPromptRequestBodySchema>

export const PatchPromptResponseBodySchema = z.object({ data: PromptSchema })

export type PatchPromptResponseBody = z.infer<typeof PatchPromptResponseBodySchema>

export const ProjectRetentionPolicyDataSchema = z.object({
  project_id: z.string(),
  policy_id: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'The retention policy the project now uses, or null when the project falls back to the default policy.',
    }),
})

export type ProjectRetentionPolicyData = z.infer<typeof ProjectRetentionPolicyDataSchema>

export const UpsertOrDeleteSecretsResultSchema = z
  .object({ upserted_keys: z.array(z.string()), deleted_keys: z.array(z.string()) })
  .meta({ description: 'Result payload listing which keys were upserted and which were deleted.' })

export type UpsertOrDeleteSecretsResult = z.infer<typeof UpsertOrDeleteSecretsResultSchema>

export const ResponseBodyUpsertOrDeleteSecretsResultSchema = z.object({
  data: UpsertOrDeleteSecretsResultSchema,
})

export type ResponseBodyUpsertOrDeleteSecretsResult = z.infer<
  typeof ResponseBodyUpsertOrDeleteSecretsResultSchema
>

export const SecretKeyValueSchema = z
  .object({
    key: z.string(),
    value: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Provide a string to create or update the secret, or explicit null to delete it. This field is required; omitting it returns 422.',
      }),
  })
  .meta({ description: 'A single secret entry specifying a key and a required nullable value.' })

export type SecretKeyValue = z.infer<typeof SecretKeyValueSchema>

export const SessionAnnotationSchema = z.object({
  id: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  source: z.enum(['API', 'APP']),
  user_id: z.union([z.string(), z.null()]),
  name: z.string().meta({ description: 'The name of the annotation' }),
  annotator_kind: z
    .enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'])
    .meta({ description: 'The kind of annotator used for the annotation' }),
  result: z
    .union([AnnotationResultSchema, z.null()])
    .meta({ description: 'The result of the annotation' })
    .exactOptional(),
  metadata: z
    .union([z.any(), z.null()])
    .meta({ description: 'Metadata for the annotation' })
    .exactOptional(),
  identifier: z
    .string()
    .default('')
    .meta({
      description:
        'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
    })
    .exactOptional(),
  session_id: z.string().meta({ description: 'Session ID' }),
})

export type SessionAnnotation = z.infer<typeof SessionAnnotationSchema>

export const SessionAnnotationsResponseBodySchema = z.object({
  data: z.array(SessionAnnotationSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type SessionAnnotationsResponseBody = z.infer<typeof SessionAnnotationsResponseBodySchema>

export const SetDatasetLabelsForDatasetResponseBodySchema = z.object({
  data: z.array(DatasetLabelSchema),
})

export type SetDatasetLabelsForDatasetResponseBody = z.infer<
  typeof SetDatasetLabelsForDatasetResponseBodySchema
>

export const SetDatasetLabelsRequestBodySchema = z.object({
  dataset_label_ids: z
    .array(z.string())
    .meta({
      description:
        'The complete set of dataset label GlobalIDs to apply to the dataset. Labels not in this list are removed from the dataset; an empty list removes all labels.',
    })
    .exactOptional(),
})

export type SetDatasetLabelsRequestBody = z.infer<typeof SetDatasetLabelsRequestBodySchema>

export const SetExperimentTagRequestBodySchema = z.object({
  name: IdentifierSchema.meta({
    description:
      "The name of the tag to assign, e.g. 'baseline'. If another experiment on the same dataset already owns this tag, the tag is moved to this experiment.",
  }),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'An optional description of the tag (replaces any existing description)' })
    .exactOptional(),
})

export type SetExperimentTagRequestBody = z.infer<typeof SetExperimentTagRequestBodySchema>

export const SetExperimentTagResponseBodySchema = z.object({ data: ExperimentTagSchema })

export type SetExperimentTagResponseBody = z.infer<typeof SetExperimentTagResponseBodySchema>

export const SetProjectAnnotationConfigsRequestBodySchema = z.object({
  annotation_config_ids: z
    .array(z.string())
    .meta({
      description:
        'The complete set of annotation configuration GlobalIDs that should be assigned to the project. Configs not in this list are unassigned; an empty list clears all assignments.',
    }),
})

export type SetProjectAnnotationConfigsRequestBody = z.infer<
  typeof SetProjectAnnotationConfigsRequestBodySchema
>

export const SetProjectAnnotationConfigsResponseBodySchema = z.object({
  data: z.array(
    z.xor([
      z.intersection(
        CategoricalAnnotationConfigSchema,
        z.object({ type: z.literal('CATEGORICAL') }),
      ),
      z.intersection(ContinuousAnnotationConfigSchema, z.object({ type: z.literal('CONTINUOUS') })),
      z.intersection(FreeformAnnotationConfigSchema, z.object({ type: z.literal('FREEFORM') })),
    ]),
  ),
  next_cursor: z.union([z.string(), z.null()]),
})

export type SetProjectAnnotationConfigsResponseBody = z.infer<
  typeof SetProjectAnnotationConfigsResponseBodySchema
>

export const SetProjectRetentionPolicyRequestBodySchema = z.object({
  policy_id: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'The ID (GlobalID) of an existing trace retention policy to assign, or null to reset the project to the default policy.',
    }),
})

export type SetProjectRetentionPolicyRequestBody = z.infer<
  typeof SetProjectRetentionPolicyRequestBodySchema
>

export const SetProjectRetentionPolicyResponseBodySchema = z.object({
  data: ProjectRetentionPolicyDataSchema,
})

export type SetProjectRetentionPolicyResponseBody = z.infer<
  typeof SetProjectRetentionPolicyResponseBodySchema
>

export const SpanAnnotationSchema = z.object({
  id: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  source: z.enum(['API', 'APP']),
  user_id: z.union([z.string(), z.null()]),
  name: z.string().meta({ description: 'The name of the annotation' }),
  annotator_kind: z
    .enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'])
    .meta({ description: 'The kind of annotator used for the annotation' }),
  result: z
    .union([AnnotationResultSchema, z.null()])
    .meta({ description: 'The result of the annotation' })
    .exactOptional(),
  metadata: z
    .union([z.any(), z.null()])
    .meta({ description: 'Metadata for the annotation' })
    .exactOptional(),
  identifier: z
    .string()
    .default('')
    .meta({
      description:
        'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
    })
    .exactOptional(),
  span_id: z.string().meta({ description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)' }),
})

export type SpanAnnotation = z.infer<typeof SpanAnnotationSchema>

export const SpanAnnotationsResponseBodySchema = z.object({
  data: z.array(SpanAnnotationSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type SpanAnnotationsResponseBody = z.infer<typeof SpanAnnotationsResponseBodySchema>

export const SpansResponseBodySchema = z.object({
  data: z.array(SpanSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type SpansResponseBody = z.infer<typeof SpansResponseBodySchema>

export const SubmitAgentSessionToolApprovalsRequestBodySchema = z
  .object({
    toolApprovals: z
      .array(ToolApprovalSchema)
      .min(1)
      .meta({
        description:
          'Answers to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Resending a persisted answer is a no-op; an answer that reverses one, or that matches no call awaiting approval, is rejected with HTTP 409 and code ``agent_session_tool_approvals_conflict``.',
      }),
    lastMessageId: z
      .string()
      .meta({
        description:
          "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
      }),
  })
  .meta({ description: 'Persist answered tool approvals without continuing the turn.' })

export type SubmitAgentSessionToolApprovalsRequestBody = z.infer<
  typeof SubmitAgentSessionToolApprovalsRequestBodySchema
>

export const SubmitAgentSessionToolApprovalsResponseBodySchema = z
  .object({ data: PhoenixUIMessageSchema })
  .meta({ description: 'The trailing assistant message with the submitted approvals applied.' })

export type SubmitAgentSessionToolApprovalsResponseBody = z.infer<
  typeof SubmitAgentSessionToolApprovalsResponseBodySchema
>

export const SubmitAgentSessionToolOutputsRequestBodySchema = z
  .object({
    toolOutputs: z
      .array(
        z.union([
          PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
          PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
          PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
          PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
        ]),
      )
      .min(1)
      .meta({
        description:
          'Client tool results for pending calls on the trailing assistant message, matched by ``toolCallId``. Resending a persisted output verbatim is a no-op; an output that differs from the persisted result or matches no call is rejected with HTTP 409 and code ``agent_session_tool_outputs_conflict``.',
      }),
    lastMessageId: z
      .string()
      .meta({
        description:
          "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
      }),
  })
  .meta({ description: 'Persist resolved client tool outputs without continuing the turn.' })

export type SubmitAgentSessionToolOutputsRequestBody = z.infer<
  typeof SubmitAgentSessionToolOutputsRequestBodySchema
>

export const SubmitAgentSessionToolOutputsResponseBodySchema = z
  .object({ data: PhoenixUIMessageSchema })
  .meta({ description: 'The trailing assistant message with the submitted outputs applied.' })

export type SubmitAgentSessionToolOutputsResponseBody = z.infer<
  typeof SubmitAgentSessionToolOutputsResponseBodySchema
>

export const TraceAnnotationSchema = z.object({
  id: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  source: z.enum(['API', 'APP']),
  user_id: z.union([z.string(), z.null()]),
  name: z.string().meta({ description: 'The name of the annotation' }),
  annotator_kind: z
    .enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'])
    .meta({ description: 'The kind of annotator used for the annotation' }),
  result: z
    .union([AnnotationResultSchema, z.null()])
    .meta({ description: 'The result of the annotation' })
    .exactOptional(),
  metadata: z
    .union([z.any(), z.null()])
    .meta({ description: 'Metadata for the annotation' })
    .exactOptional(),
  identifier: z
    .string()
    .default('')
    .meta({
      description:
        'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
    })
    .exactOptional(),
  trace_id: z.string().meta({ description: 'OpenTelemetry Trace ID (hex format w/o 0x prefix)' }),
})

export type TraceAnnotation = z.infer<typeof TraceAnnotationSchema>

export const TraceAnnotationsResponseBodySchema = z.object({
  data: z.array(TraceAnnotationSchema),
  next_cursor: z.union([z.string(), z.null()]),
})

export type TraceAnnotationsResponseBody = z.infer<typeof TraceAnnotationsResponseBodySchema>

export const TransferTracesDataSchema = z.object({
  transferred_trace_count: z
    .int()
    .meta({ description: 'The number of traces that were moved to the destination project.' }),
  destination_project_id: z
    .string()
    .meta({ description: 'The ID (GlobalID) of the project the traces were moved to.' }),
})

export type TransferTracesData = z.infer<typeof TransferTracesDataSchema>

export const TransferTracesRequestBodySchema = z.object({
  trace_identifiers: z
    .array(z.string())
    .min(1)
    .meta({
      description:
        'The traces to transfer. Each identifier is either a trace ID (GlobalID) or an OpenTelemetry trace_id (hex string). Must be non-empty, and all traces must currently belong to the same source project.',
    }),
  destination_project_identifier: z
    .string()
    .meta({
      description: 'The destination project: either project ID (GlobalID) or project name.',
    }),
})

export type TransferTracesRequestBody = z.infer<typeof TransferTracesRequestBodySchema>

export const TransferTracesResponseBodySchema = z.object({ data: TransferTracesDataSchema })

export type TransferTracesResponseBody = z.infer<typeof TransferTracesResponseBodySchema>

export const UpdateAnnotationConfigResponseBodySchema = z.object({
  data: z.xor([
    z.intersection(CategoricalAnnotationConfigSchema, z.object({ type: z.literal('CATEGORICAL') })),
    z.intersection(ContinuousAnnotationConfigSchema, z.object({ type: z.literal('CONTINUOUS') })),
    z.intersection(FreeformAnnotationConfigSchema, z.object({ type: z.literal('FREEFORM') })),
  ]),
})

export type UpdateAnnotationConfigResponseBody = z.infer<
  typeof UpdateAnnotationConfigResponseBodySchema
>

export const UpdateDatasetLabelRequestBodySchema = z
  .object({
    name: z
      .union([z.string().min(1), z.null()])
      .meta({ description: 'New name for the label (null is rejected; name is required)' })
      .exactOptional(),
    color: z
      .union([
        z
          .string()
          .regex(/^#([0-9a-f]{6})$/)
          .meta({ description: "A lowercase six-digit hex color code (e.g. '#00cc88')" }),
        z.null(),
      ])
      .meta({ description: 'New lowercase hex color code for the label (null is rejected)' })
      .exactOptional(),
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'New description for the label (null clears the description)' })
      .exactOptional(),
  })
  .meta({ description: 'Fields to update on a dataset label. Omit a field to leave it unchanged.' })

export type UpdateDatasetLabelRequestBody = z.infer<typeof UpdateDatasetLabelRequestBodySchema>

export const UpdateDatasetLabelResponseBodySchema = z.object({ data: DatasetLabelSchema })

export type UpdateDatasetLabelResponseBody = z.infer<typeof UpdateDatasetLabelResponseBodySchema>

export const UpdateDatasetSplitRequestBodySchema = z.object({
  name: z
    .union([z.string(), z.null()])
    .meta({ description: 'A new unique name for the split.' })
    .exactOptional(),
  description: z
    .union([z.string(), z.null()])
    .meta({ description: 'A new description, or null to clear it.' })
    .exactOptional(),
  color: z
    .union([z.string(), z.null()])
    .meta({ description: 'A new hex color for the split.' })
    .exactOptional(),
  metadata: z
    .union([z.any(), z.null()])
    .meta({ description: 'New JSON metadata that replaces the existing metadata.' })
    .exactOptional(),
  add_example_ids: z
    .array(z.string())
    .meta({
      description:
        'Dataset example identifiers (GlobalIDs or user-provided IDs) to add to the split. Each example must belong to this dataset. Adding an example already in the split is a no-op.',
    })
    .exactOptional(),
  remove_example_ids: z
    .array(z.string())
    .meta({
      description:
        'Dataset example identifiers (GlobalIDs or user-provided IDs) to remove from the split.',
    })
    .exactOptional(),
})

export type UpdateDatasetSplitRequestBody = z.infer<typeof UpdateDatasetSplitRequestBodySchema>

export const UpdateDatasetSplitResponseBodySchema = z.object({ data: DatasetSplitSchema })

export type UpdateDatasetSplitResponseBody = z.infer<typeof UpdateDatasetSplitResponseBodySchema>

export const UpdateExperimentRequestBodySchema = z
  .object({
    name: z
      .union([z.string(), z.null()])
      .meta({ description: 'New name for the experiment (null is rejected; name is required)' })
      .exactOptional(),
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'New description for the experiment (null clears the description)' })
      .exactOptional(),
    metadata: z
      .union([z.any(), z.null()])
      .meta({
        description:
          'New metadata object for the experiment (replaces the existing metadata as a whole; null is rejected)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Fields to update on an experiment. Omit a field to leave it unchanged.' })

export type UpdateExperimentRequestBody = z.infer<typeof UpdateExperimentRequestBodySchema>

export const UpdateExperimentResponseBodySchema = z.object({ data: ExperimentSchema })

export type UpdateExperimentResponseBody = z.infer<typeof UpdateExperimentResponseBodySchema>

export const UpdateProjectRequestBodySchema = z.object({
  description: z.union([z.string(), z.null()]).exactOptional(),
})

export type UpdateProjectRequestBody = z.infer<typeof UpdateProjectRequestBodySchema>

export const UpdateProjectResponseBodySchema = z.object({ data: ProjectSchema })

export type UpdateProjectResponseBody = z.infer<typeof UpdateProjectResponseBodySchema>

export const UploadDatasetDataSchema = z.object({
  dataset_id: z.string(),
  version_id: z.string(),
  num_created_examples: z.int(),
  num_updated_examples: z.int(),
  num_deleted_examples: z.int(),
})

export type UploadDatasetData = z.infer<typeof UploadDatasetDataSchema>

export const UploadDatasetResponseBodySchema = z.object({ data: UploadDatasetDataSchema })

export type UploadDatasetResponseBody = z.infer<typeof UploadDatasetResponseBodySchema>

export const UpsertExperimentEvaluationRequestBodySchema = z.object({
  experiment_run_id: z
    .string()
    .meta({ description: 'The ID of the experiment run being evaluated' }),
  name: z.string().meta({ description: 'The name of the evaluation' }),
  annotator_kind: z
    .enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT'])
    .meta({ description: 'The kind of annotator used for the evaluation' }),
  start_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start time of the evaluation in ISO format' }),
  end_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end time of the evaluation in ISO format' }),
  result: z
    .union([ExperimentEvaluationResultSchema, z.null()])
    .meta({ description: 'The result of the evaluation. Either result or error must be provided.' })
    .exactOptional(),
  error: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Error message if the evaluation encountered an error. Either result or error must be provided.',
    })
    .exactOptional(),
  metadata: z
    .union([z.any(), z.null()])
    .meta({ description: 'Metadata for the evaluation' })
    .exactOptional(),
  trace_id: z
    .union([z.string(), z.null()])
    .meta({ description: 'Optional trace ID for tracking' })
    .exactOptional(),
})

export type UpsertExperimentEvaluationRequestBody = z.infer<
  typeof UpsertExperimentEvaluationRequestBodySchema
>

export const UpsertExperimentEvaluationResponseBodyDataSchema = z.object({
  id: z.string().meta({ description: 'The ID of the upserted experiment evaluation' }),
})

export type UpsertExperimentEvaluationResponseBodyData = z.infer<
  typeof UpsertExperimentEvaluationResponseBodyDataSchema
>

export const UpsertExperimentEvaluationResponseBodySchema = z.object({
  data: UpsertExperimentEvaluationResponseBodyDataSchema,
})

export type UpsertExperimentEvaluationResponseBody = z.infer<
  typeof UpsertExperimentEvaluationResponseBodySchema
>

export const UpsertOrDeleteSecretsRequestSchema = z
  .object({ secrets: z.array(SecretKeyValueSchema) })
  .meta({ description: 'Request body for the PUT /secrets endpoint.' })

export type UpsertOrDeleteSecretsRequest = z.infer<typeof UpsertOrDeleteSecretsRequestSchema>

export const AgentErrorDataSchema = z
  .strictObject({ errorText: z.string() })
  .meta({
    description: 'Payload of the durable ``data-error`` part persisted for protocol errors.',
  })

export type AgentErrorData = z.infer<typeof AgentErrorDataSchema>

export const AgentErrorChunkSchema = z
  .strictObject({
    type: z.literal('data-error').default('data-error').exactOptional(),
    id: z.union([z.string(), z.null()]).default(null).exactOptional(),
    data: AgentErrorDataSchema,
    transient: z.union([z.boolean(), z.null()]).default(null).exactOptional(),
  })
  .meta({
    description:
      'Durable data part paired with a standard protocol ``error`` chunk.\n\nStandard ``error`` chunks are transient: the reducer routes them to error\ncallbacks without adding a message part, so they vanish from persisted\ntranscripts. Pairing each one with this ``data-error`` part records the\nerror durably in the message for persistence, reload, and subagents.',
  })

export type AgentErrorChunk = z.infer<typeof AgentErrorChunkSchema>

export const PhoenixToolCallCallbackProviderMetadataSchema = z
  .strictObject({
    toolExecutionEnvironment: z.enum(['client', 'server']),
    toolInputEmittedAt: z.union([z.string(), z.null()]).default(null).exactOptional(),
    clientStartedAt: z.union([z.string(), z.null()]).default(null).exactOptional(),
    clientEndedAt: z.union([z.string(), z.null()]).default(null).exactOptional(),
    outcome: z
      .union([z.literal('interrupted'), z.null()])
      .default(null)
      .exactOptional(),
  })
  .meta({
    description:
      'Shape of the ``phoenix`` namespace the browser returns in\n``callProviderMetadata`` on resolved tool parts: the server-stamped fields\nplus browser-recorded execution timings.',
  })

export type PhoenixToolCallCallbackProviderMetadata = z.infer<
  typeof PhoenixToolCallCallbackProviderMetadataSchema
>

export const PhoenixToolCallProviderMetadataSchema = z
  .strictObject({
    toolExecutionEnvironment: z.enum(['client', 'server']),
    toolInputEmittedAt: z.union([z.string(), z.null()]).default(null).exactOptional(),
  })
  .meta({
    description:
      'Payload Phoenix stamps under the ``phoenix`` namespace of Vercel AI\n``providerMetadata`` on tool-call chunks (``tool-input-start`` and\n``tool-input-available``).',
  })

export type PhoenixToolCallProviderMetadata = z.infer<typeof PhoenixToolCallProviderMetadataSchema>

export const SessionSummaryChunkSchema = z
  .strictObject({
    type: z.literal('data-session-summary').default('data-session-summary').exactOptional(),
    id: z.union([z.string(), z.null()]).default(null).exactOptional(),
    data: z.string(),
    transient: z.literal(true).default(true).exactOptional(),
  })
  .meta({
    description:
      "Transient ``data-session-summary`` stream chunk: the LLM-generated\nsession title, emitted on any turn that starts with the session still\nuntitled. Being transient, it reaches the client's ``onData`` callback\nbut is never appended to the message parts.\n\nSee the Vercel AI SDK data stream protocol:\n    - Data parts: https://ai-sdk.dev/docs/ai-sdk-ui/stream-protocol#data-parts\n    - Transient parts: https://ai-sdk.dev/docs/ai-sdk-ui/streaming-data#transient-data-parts-ephemeral",
  })

export type SessionSummaryChunk = z.infer<typeof SessionSummaryChunkSchema>

export const TranscriptPersistedDataSchema = z.object({ messageId: z.string() })

export type TranscriptPersistedData = z.infer<typeof TranscriptPersistedDataSchema>

export const TranscriptPersistedChunkSchema = z
  .strictObject({
    type: z
      .literal('data-transcript-persisted')
      .default('data-transcript-persisted')
      .exactOptional(),
    id: z.union([z.string(), z.null()]).default(null).exactOptional(),
    data: TranscriptPersistedDataSchema,
    transient: z.literal(true).default(true).exactOptional(),
  })
  .meta({ description: 'Confirms that a streamed assistant message is durable.' })

export type TranscriptPersistedChunk = z.infer<typeof TranscriptPersistedChunkSchema>

export const getV1AnnotationConfigsHandler = defineHandler({
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination (base64-encoded annotation config ID)' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(100)
      .meta({ description: 'Maximum number of configs to return' })
      .exactOptional(),
  }),
  response: GetAnnotationConfigsResponseBodySchema,
})

export const postV1AnnotationConfigsHandler = defineHandler({
  json: CreateAnnotationConfigDataSchema,
  response: CreateAnnotationConfigResponseBodySchema,
})

export const getV1AnnotationConfigsConfigIdentifierHandler = defineHandler({
  param: z.object({
    config_identifier: z
      .string()
      .meta({ description: 'ID or name of the annotation configuration' }),
  }),
  response: GetAnnotationConfigResponseBodySchema,
})

export const putV1AnnotationConfigsConfigIdHandler = defineHandler({
  param: z.object({
    config_id: z.string().meta({ description: 'ID of the annotation configuration' }),
  }),
  json: CreateAnnotationConfigDataSchema,
  response: UpdateAnnotationConfigResponseBodySchema,
})

export const deleteV1AnnotationConfigsConfigIdHandler = defineHandler({
  param: z.object({
    config_id: z.string().meta({ description: 'ID of the annotation configuration' }),
  }),
  response: DeleteAnnotationConfigResponseBodySchema,
})

export const getV1ProjectsProjectIdentifierAnnotationConfigsHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({ description: 'The project identifier: either project ID or project name.' }),
  }),
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination (base64-encoded annotation config ID)' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(100)
      .meta({ description: 'Maximum number of configs to return' })
      .exactOptional(),
  }),
  response: GetProjectAnnotationConfigsResponseBodySchema,
})

export const putV1ProjectsProjectIdentifierAnnotationConfigsHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({ description: 'The project identifier: either project ID or project name.' }),
  }),
  json: SetProjectAnnotationConfigsRequestBodySchema,
  response: SetProjectAnnotationConfigsResponseBodySchema,
})

export const putV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierHandler = defineHandler(
  {
    param: z.object({
      project_identifier: z
        .string()
        .meta({ description: 'The project identifier: either project ID or project name.' }),
      config_identifier: z
        .string()
        .meta({ description: 'The annotation configuration identifier: either ID or name.' }),
    }),
    response: AssignAnnotationConfigToProjectResponseBodySchema,
  },
)

export const deleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierHandler =
  defineHandler({
    param: z.object({
      project_identifier: z
        .string()
        .meta({ description: 'The project identifier: either project ID or project name.' }),
      config_identifier: z
        .string()
        .meta({ description: 'The annotation configuration identifier: either ID or name.' }),
    }),
  })

export const getV1ProjectsProjectIdentifierSpanAnnotationsHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({
        description:
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
  }),
  query: z.object({
    span_ids: z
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
              'Optional list of span ids to fetch annotations for. If omitted, `identifier` must be supplied.',
          })
          .nullable(),
      )
      .exactOptional(),
    identifier: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().min(1)),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `span_ids` must be supplied. When combined with `span_ids`, results are the AND-intersection of both filters.',
          })
          .nullable(),
      )
      .exactOptional(),
    include_annotation_names: z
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
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
          })
          .nullable(),
      )
      .exactOptional(),
    exclude_annotation_names: z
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
          .meta({ description: 'Optional list of annotation names to exclude from results.' })
          .nullable(),
      )
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'A cursor for pagination' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(10000),
      )
      .default(10)
      .meta({ description: 'The maximum number of annotations to return in a single request' })
      .exactOptional(),
  }),
  response: SpanAnnotationsResponseBodySchema,
})

export const deleteV1ProjectsProjectIdentifierSpanAnnotationsHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({
        description:
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
  }),
  query: z.object({
    name: z
      .union([z.string().min(1), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
      })
      .exactOptional(),
    identifier: z
      .union([z.string().min(1), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
      })
      .exactOptional(),
    annotator_kind: z
      .union([
        z.enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
      })
      .exactOptional(),
    start_time: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
      })
      .exactOptional(),
    end_time: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
      })
      .exactOptional(),
    delete_all: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
      })
      .exactOptional(),
  }),
})

export const getV1ProjectsProjectIdentifierTraceAnnotationsHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({
        description:
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
  }),
  query: z.object({
    trace_ids: z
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
              'Optional list of trace ids to fetch annotations for. If omitted, `identifier` must be supplied.',
          })
          .nullable(),
      )
      .exactOptional(),
    identifier: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().min(1)),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `trace_ids` must be supplied. When combined with `trace_ids`, results are the AND-intersection of both filters.',
          })
          .nullable(),
      )
      .exactOptional(),
    include_annotation_names: z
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
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
          })
          .nullable(),
      )
      .exactOptional(),
    exclude_annotation_names: z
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
          .meta({ description: 'Optional list of annotation names to exclude from results.' })
          .nullable(),
      )
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'A cursor for pagination' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(10000),
      )
      .default(10)
      .meta({ description: 'The maximum number of annotations to return in a single request' })
      .exactOptional(),
  }),
  response: TraceAnnotationsResponseBodySchema,
})

export const deleteV1ProjectsProjectIdentifierTraceAnnotationsHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({
        description:
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
  }),
  query: z.object({
    name: z
      .union([z.string().min(1), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
      })
      .exactOptional(),
    identifier: z
      .union([z.string().min(1), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
      })
      .exactOptional(),
    annotator_kind: z
      .union([
        z.enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
      })
      .exactOptional(),
    start_time: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
      })
      .exactOptional(),
    end_time: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
      })
      .exactOptional(),
    delete_all: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
      })
      .exactOptional(),
  }),
})

export const getV1ProjectsProjectIdentifierSessionAnnotationsHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({
        description:
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
  }),
  query: z.object({
    session_ids: z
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
              'Optional list of session ids to fetch annotations for. If omitted, `identifier` must be supplied.',
          })
          .nullable(),
      )
      .exactOptional(),
    identifier: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().min(1)),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `session_ids` must be supplied. When combined with `session_ids`, results are the AND-intersection of both filters.',
          })
          .nullable(),
      )
      .exactOptional(),
    include_annotation_names: z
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
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
          })
          .nullable(),
      )
      .exactOptional(),
    exclude_annotation_names: z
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
          .meta({ description: 'Optional list of annotation names to exclude from results.' })
          .nullable(),
      )
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'A cursor for pagination' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(10000),
      )
      .default(10)
      .meta({ description: 'The maximum number of annotations to return in a single request' })
      .exactOptional(),
  }),
  response: SessionAnnotationsResponseBodySchema,
})

export const deleteV1ProjectsProjectIdentifierSessionAnnotationsHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({
        description:
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
  }),
  query: z.object({
    name: z
      .union([z.string().min(1), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
      })
      .exactOptional(),
    identifier: z
      .union([z.string().min(1), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
      })
      .exactOptional(),
    annotator_kind: z
      .union([
        z.enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
      })
      .exactOptional(),
    start_time: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
      })
      .exactOptional(),
    end_time: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({
        description:
          'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
      })
      .exactOptional(),
    delete_all: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
      })
      .exactOptional(),
  }),
})

export const getV1DatasetLabelsHandler = defineHandler({
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination (a dataset label GlobalID)' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(100)
      .meta({ description: 'The max number of dataset labels to return at a time.' })
      .exactOptional(),
  }),
  response: GetDatasetLabelsResponseBodySchema,
})

export const postV1DatasetLabelsHandler = defineHandler({
  json: CreateDatasetLabelRequestBodySchema,
  response: CreateDatasetLabelResponseBodySchema,
})

export const getV1DatasetLabelsLabelIdHandler = defineHandler({
  param: z.object({ label_id: z.string().meta({ description: 'The ID of the dataset label' }) }),
  response: GetDatasetLabelResponseBodySchema,
})

export const deleteV1DatasetLabelsLabelIdHandler = defineHandler({
  param: z.object({ label_id: z.string().meta({ description: 'The ID of the dataset label' }) }),
})

export const patchV1DatasetLabelsLabelIdHandler = defineHandler({
  param: z.object({ label_id: z.string().meta({ description: 'The ID of the dataset label' }) }),
  json: UpdateDatasetLabelRequestBodySchema,
  response: UpdateDatasetLabelResponseBodySchema,
})

export const getV1DatasetsDatasetIdentifierLabelsHandler = defineHandler({
  param: z.object({
    dataset_identifier: z
      .string()
      .meta({
        description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
      }),
  }),
  response: ListDatasetLabelsForDatasetResponseBodySchema,
})

export const putV1DatasetsDatasetIdentifierLabelsHandler = defineHandler({
  param: z.object({
    dataset_identifier: z
      .string()
      .meta({
        description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
      }),
  }),
  json: SetDatasetLabelsRequestBodySchema,
  response: SetDatasetLabelsForDatasetResponseBodySchema,
})

export const putV1DatasetsDatasetIdentifierLabelsLabelIdHandler = defineHandler({
  param: z.object({
    dataset_identifier: z
      .string()
      .meta({
        description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
      }),
    label_id: z.string().meta({ description: 'The ID of the dataset label to apply' }),
  }),
  response: AddDatasetLabelToDatasetResponseBodySchema,
})

export const deleteV1DatasetsDatasetIdentifierLabelsLabelIdHandler = defineHandler({
  param: z.object({
    dataset_identifier: z
      .string()
      .meta({
        description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
      }),
    label_id: z.string().meta({ description: 'The ID of the dataset label to remove' }),
  }),
})

export const getV1DatasetsHandler = defineHandler({
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination' })
      .exactOptional(),
    name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'An optional dataset name to filter by' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(10)
      .meta({ description: 'The max number of datasets to return at a time.' })
      .exactOptional(),
  }),
  response: ListDatasetsResponseBodySchema,
})

export const getV1DatasetsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The ID of the dataset' }) }),
  response: GetDatasetResponseBodySchema,
})

export const deleteV1DatasetsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The ID of the dataset to delete.' }) }),
})

export const getV1DatasetsIdVersionsHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The ID of the dataset' }) }),
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(10)
      .meta({ description: 'The max number of dataset versions to return at a time' })
      .exactOptional(),
  }),
  response: ListDatasetVersionsResponseBodySchema,
})

export const postV1DatasetsUploadHandler = defineHandler({
  query: z.object({
    sync: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'If true, fulfill request synchronously and return JSON containing dataset_id.',
      })
      .exactOptional(),
  }),
  form: z.object({
    action: z.enum(['create', 'append', 'update']).exactOptional(),
    name: z.string(),
    description: z.string().exactOptional(),
    'input_keys[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    'output_keys[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    'metadata_keys[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'split_keys[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'Deprecated: use split_key instead. Column names for auto-assigning examples to splits',
      })
      .exactOptional(),
    split_key: z
      .string()
      .meta({
        description:
          'Single column name containing split names (plain string or JSON list) per row',
      })
      .exactOptional(),
    'flatten_keys[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'Column names whose object values should be flattened into their selected bucket',
      })
      .exactOptional(),
    span_id_key: z
      .string()
      .meta({ description: 'Column name for span IDs to link examples back to spans' })
      .exactOptional(),
    example_id_key: z
      .string()
      .meta({
        description:
          'Column name containing stable IDs for examples. When provided, examples with matching IDs are updated in place when their content changes.',
      })
      .exactOptional(),
    file: z.file(),
  }),
  json: z.object({
    action: z.enum(['create', 'append', 'update']).exactOptional(),
    name: z.string(),
    description: z.string().exactOptional(),
    inputs: z.array(z.object({})),
    outputs: z.array(z.object({})).exactOptional(),
    metadata: z.array(z.object({})).exactOptional(),
    splits: z
      .array(z.xor([z.string(), z.array(z.string()), z.null()]))
      .meta({ description: 'Split per example: string, string array, or null' })
      .exactOptional(),
    span_ids: z
      .array(z.xor([z.string(), z.null()]))
      .meta({ description: 'Span IDs to link examples back to spans' })
      .exactOptional(),
    example_ids: z
      .array(z.xor([z.string(), z.null()]))
      .meta({
        description:
          "Optional example ID per example. If provided, it is used as the example's stable public ID.",
      })
      .exactOptional(),
  }),
  response: z.union([UploadDatasetResponseBodySchema, z.null()]),
})

export const getV1DatasetsIdExamplesHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The ID of the dataset' }) }),
  query: z.object({
    version_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'The ID of the dataset version (if omitted, returns data from the latest version)',
      })
      .exactOptional(),
    split: z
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
            description: 'List of dataset split identifiers (GlobalIDs or names) to filter by',
          })
          .nullable(),
      )
      .exactOptional(),
  }),
  response: ListDatasetExamplesResponseBodySchema,
})

export const deleteV1DatasetsIdExamplesHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The ID of the dataset' }) }),
  query: z.object({
    example_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(100),
      )
      .meta({
        description:
          'Identifiers of the examples to delete: dataset example IDs (GlobalIDs) or user-provided IDs. To delete more examples, send more requests.',
      }),
  }),
})

export const getV1DatasetsDatasetIdentifierSplitsHandler = defineHandler({
  param: z.object({
    dataset_identifier: z
      .string()
      .meta({ description: 'The dataset identifier: either dataset ID or dataset name.' }),
  }),
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(1000),
      )
      .default(10)
      .meta({ description: 'The max number of dataset splits to return at a time.' })
      .exactOptional(),
  }),
  response: ListDatasetSplitsResponseBodySchema,
})

export const postV1DatasetsDatasetIdentifierSplitsHandler = defineHandler({
  param: z.object({
    dataset_identifier: z
      .string()
      .meta({ description: 'The dataset identifier: either dataset ID or dataset name.' }),
  }),
  json: CreateDatasetSplitRequestBodySchema,
  response: CreateDatasetSplitResponseBodySchema,
})

export const deleteV1DatasetsDatasetIdentifierSplitsSplitIdHandler = defineHandler({
  param: z.object({
    dataset_identifier: z
      .string()
      .meta({ description: 'The dataset identifier: either dataset ID or dataset name.' }),
    split_id: z.string().meta({ description: 'The ID (GlobalID) of the dataset split.' }),
  }),
})

export const patchV1DatasetsDatasetIdentifierSplitsSplitIdHandler = defineHandler({
  param: z.object({
    dataset_identifier: z
      .string()
      .meta({ description: 'The dataset identifier: either dataset ID or dataset name.' }),
    split_id: z.string().meta({ description: 'The ID (GlobalID) of the dataset split.' }),
  }),
  json: UpdateDatasetSplitRequestBodySchema,
  response: UpdateDatasetSplitResponseBodySchema,
})

export const getV1DatasetsIdCsvHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The ID of the dataset' }) }),
  query: z.object({
    version_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'The ID of the dataset version (if omitted, returns data from the latest version)',
      })
      .exactOptional(),
  }),
})

export const getV1DatasetsIdJsonlHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The ID of the dataset' }) }),
  query: z.object({
    version_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'The ID of the dataset version (if omitted, returns data from the latest version)',
      })
      .exactOptional(),
  }),
})

export const getV1DatasetsIdJsonlOpenaiFtHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The ID of the dataset' }) }),
  query: z.object({
    version_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'The ID of the dataset version (if omitted, returns data from the latest version)',
      })
      .exactOptional(),
  }),
})

export const getV1DatasetsIdJsonlOpenaiEvalsHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The ID of the dataset' }) }),
  query: z.object({
    version_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'The ID of the dataset version (if omitted, returns data from the latest version)',
      })
      .exactOptional(),
  }),
})

export const getV1DatasetsDatasetIdExperimentsHandler = defineHandler({
  param: z.object({ dataset_id: z.string() }),
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination (base64-encoded experiment ID)' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(50)
      .meta({ description: 'The max number of experiments to return at a time.' })
      .exactOptional(),
  }),
  response: ListExperimentsResponseBodySchema,
})

export const postV1DatasetsDatasetIdExperimentsHandler = defineHandler({
  param: z.object({ dataset_id: z.string() }),
  json: CreateExperimentRequestBodySchema,
  response: CreateExperimentResponseBodySchema,
})

export const getV1ExperimentsExperimentIdHandler = defineHandler({
  param: z.object({ experiment_id: z.string() }),
  response: GetExperimentResponseBodySchema,
})

export const deleteV1ExperimentsExperimentIdHandler = defineHandler({
  param: z.object({ experiment_id: z.string() }),
  query: z.object({
    delete_project: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'If true, also delete the project associated with the experiment that contains traces and spans for the experiment tasks.',
      })
      .exactOptional(),
  }),
})

export const patchV1ExperimentsExperimentIdHandler = defineHandler({
  param: z.object({ experiment_id: z.string() }),
  json: UpdateExperimentRequestBodySchema,
  response: UpdateExperimentResponseBodySchema,
})

export const getV1ExperimentsExperimentIdIncompleteRunsHandler = defineHandler({
  param: z.object({ experiment_id: z.string() }),
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(50)
      .meta({ description: 'Maximum number of examples with incomplete runs to return' })
      .exactOptional(),
  }),
  response: GetIncompleteExperimentRunsResponseBodySchema,
})

export const getV1ExperimentsExperimentIdJsonHandler = defineHandler({
  param: z.object({ experiment_id: z.string() }),
})

export const getV1ExperimentsExperimentIdCsvHandler = defineHandler({
  param: z.object({ experiment_id: z.string() }),
  response: z.any(),
})

export const getV1ExperimentsExperimentIdTagsHandler = defineHandler({
  param: z.object({ experiment_id: z.string().meta({ description: 'The ID of the experiment' }) }),
  response: ListExperimentTagsResponseBodySchema,
})

export const postV1ExperimentsExperimentIdTagsHandler = defineHandler({
  param: z.object({ experiment_id: z.string().meta({ description: 'The ID of the experiment' }) }),
  json: SetExperimentTagRequestBodySchema,
  response: SetExperimentTagResponseBodySchema,
})

export const deleteV1ExperimentsExperimentIdTagsTagIdentifierHandler = defineHandler({
  param: z.object({
    experiment_id: z.string().meta({ description: 'The ID of the experiment' }),
    tag_identifier: z.string().meta({ description: 'The node ID or name of the tag to remove' }),
  }),
})

export const getV1ExperimentsExperimentIdRunsHandler = defineHandler({
  param: z.object({ experiment_id: z.string() }),
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination (base64-encoded experiment run ID)' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().gt(0),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'The max number of experiment runs to return at a time. If not specified, returns all results.',
          })
          .nullable(),
      )
      .exactOptional(),
  }),
  response: ListExperimentRunsResponseBodySchema,
})

export const postV1ExperimentsExperimentIdRunsHandler = defineHandler({
  param: z.object({ experiment_id: z.string() }),
  json: CreateExperimentRunRequestBodySchema,
  response: CreateExperimentRunResponseBodySchema,
})

export const getV1ExperimentsExperimentIdIncompleteEvaluationsHandler = defineHandler({
  param: z.object({ experiment_id: z.string() }),
  query: z.object({
    evaluation_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .meta({ description: 'Evaluation names to check' })
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(50)
      .meta({ description: 'Maximum number of runs with incomplete evaluations to return' })
      .exactOptional(),
  }),
  response: GetIncompleteEvaluationsResponseBodySchema,
})

export const postV1ExperimentEvaluationsHandler = defineHandler({
  json: UpsertExperimentEvaluationRequestBodySchema,
  response: UpsertExperimentEvaluationResponseBodySchema,
})

export const getV1ProjectsProjectIdentifierTracesHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({ description: 'The project identifier: either project ID or project name.' }),
  }),
  query: z.object({
    start_time: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Inclusive lower bound on trace start time (ISO 8601)' })
      .exactOptional(),
    end_time: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Exclusive upper bound on trace start time (ISO 8601)' })
      .exactOptional(),
    sort: z
      .enum(['start_time', 'latency_ms'])
      .default('start_time')
      .meta({ description: 'Sort field' })
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({ description: 'Sort direction' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(1000),
      )
      .default(100)
      .meta({ description: 'Maximum number of traces to return' })
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Pagination cursor returned by a previous request' })
      .exactOptional(),
    include_spans: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'If true, include full span details for each trace. This significantly increases response size and query latency, especially with large page sizes. Prefer fetching spans lazily for individual traces when possible.',
      })
      .exactOptional(),
    session_identifier: z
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
              'List of session identifiers to filter traces by. Each value can be either a session_id string or a session GlobalID. Only traces belonging to the specified sessions will be returned.',
          })
          .nullable(),
      )
      .exactOptional(),
    error: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Deprecated: use `filter=error_count > 0` or `filter=error_count == 0`. Filter by trace error status. If true, only return traces that contain at least one span with `status_code == ERROR`. If false, only return traces with no errored spans. If omitted, traces are not filtered by error status.',
            deprecated: true,
          })
          .nullable(),
      )
      .exactOptional(),
    min_latency_ms: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number().min(0),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Inclusive lower bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms >= N`.',
            deprecated: true,
          })
          .nullable(),
      )
      .exactOptional(),
    max_latency_ms: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number().min(0),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Inclusive upper bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms <= N`.',
            deprecated: true,
          })
          .nullable(),
      )
      .exactOptional(),
    filter: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Trace filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Combined with other filters using AND. Empty expressions do not filter. Invalid expressions return 400.',
      })
      .exactOptional(),
  }),
  response: GetTracesResponseBodySchema,
})

export const deleteV1ProjectsProjectIdentifierTracesHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({ description: 'The project identifier: either project ID or project name.' }),
  }),
  query: z.object({
    start_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Required inclusive lower bound on trace start time (ISO 8601).' }),
    end_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Required exclusive upper bound on trace start time (ISO 8601).' }),
  }),
})

export const postV1TraceAnnotationsHandler = defineHandler({
  query: z.object({
    sync: z
      .stringbool()
      .default(false)
      .meta({ description: 'If true, fulfill request synchronously.' })
      .exactOptional(),
  }),
  json: AnnotateTracesRequestBodySchema,
  response: AnnotateTracesResponseBodySchema,
})

export const postV1TraceNotesHandler = defineHandler({
  json: CreateTraceNoteRequestBodySchema,
  response: CreateTraceNoteResponseBodySchema,
})

export const postV1TracesTransferHandler = defineHandler({
  json: TransferTracesRequestBodySchema,
  response: TransferTracesResponseBodySchema,
})

export const deleteV1TracesTraceIdentifierHandler = defineHandler({
  param: z.object({
    trace_identifier: z
      .string()
      .meta({
        description: 'The trace identifier: either a relay GlobalID or OpenTelemetry trace_id',
      }),
  }),
})

export const getV1ProjectsProjectIdentifierSpansOtlpv1Handler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({
        description:
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
  }),
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: 'Pagination cursor: the next_cursor of a previous response with the same sort',
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(1000),
      )
      .default(100)
      .meta({ description: 'Maximum number of spans to return' })
      .exactOptional(),
    sort: z
      .enum([
        'id',
        'start_time',
        'end_time',
        'latency_ms',
        'name',
        'cumulative_llm_token_count_total',
        'status_code',
      ])
      .default('id')
      .meta({
        description: "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
      })
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({ description: 'Sort direction' })
      .exactOptional(),
    start_time: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Inclusive lower bound time' })
      .exactOptional(),
    end_time: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Exclusive upper bound time' })
      .exactOptional(),
    trace_id: z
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
          .meta({ description: 'Filter by one or more trace IDs' })
          .nullable(),
      )
      .exactOptional(),
    span_id: z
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
          .meta({ description: 'Filter by one or more span IDs' })
          .nullable(),
      )
      .exactOptional(),
    parent_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter by parent span ID. Use "null" to get root spans only.' })
      .exactOptional(),
    name: z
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
          .meta({ description: 'Filter by span name(s)' })
          .nullable(),
      )
      .exactOptional(),
    status_code: z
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
          .meta({ description: 'Filter by status code(s). Values: OK, ERROR, UNSET' })
          .nullable(),
      )
      .exactOptional(),
    attribute: z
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
              'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
          })
          .nullable(),
      )
      .exactOptional(),
  }),
  response: OtlpSpansResponseBodySchema,
})

export const getV1ProjectsProjectIdentifierSpansHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({
        description:
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
  }),
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: 'Pagination cursor: the next_cursor of a previous response with the same sort',
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(1000),
      )
      .default(100)
      .meta({ description: 'Maximum number of spans to return' })
      .exactOptional(),
    sort: z
      .enum([
        'id',
        'start_time',
        'end_time',
        'latency_ms',
        'name',
        'cumulative_llm_token_count_total',
        'status_code',
      ])
      .default('id')
      .meta({
        description: "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
      })
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({ description: 'Sort direction' })
      .exactOptional(),
    start_time: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Inclusive lower bound time' })
      .exactOptional(),
    end_time: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .meta({ description: 'Exclusive upper bound time' })
      .exactOptional(),
    trace_id: z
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
          .meta({ description: 'Filter by one or more trace IDs' })
          .nullable(),
      )
      .exactOptional(),
    span_id: z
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
          .meta({ description: 'Filter by one or more span IDs' })
          .nullable(),
      )
      .exactOptional(),
    parent_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter by parent span ID. Use "null" to get root spans only.' })
      .exactOptional(),
    name: z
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
          .meta({ description: 'Filter by span name(s)' })
          .nullable(),
      )
      .exactOptional(),
    span_kind: z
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
              'Filter by span kind(s). Values: LLM, CHAIN, TOOL, RETRIEVER, EMBEDDING, AGENT, RERANKER, GUARDRAIL, EVALUATOR, DECISION, UNKNOWN',
          })
          .nullable(),
      )
      .exactOptional(),
    status_code: z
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
          .meta({ description: 'Filter by status code(s). Values: OK, ERROR, UNSET' })
          .nullable(),
      )
      .exactOptional(),
    attribute: z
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
              'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
          })
          .nullable(),
      )
      .exactOptional(),
  }),
  response: SpansResponseBodySchema,
})

export const postV1ProjectsProjectIdentifierSpansHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({
        description:
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
  }),
  json: CreateSpansRequestBodySchema,
  response: CreateSpansResponseBodySchema,
})

export const postV1SpanAnnotationsHandler = defineHandler({
  query: z.object({
    sync: z
      .stringbool()
      .default(false)
      .meta({ description: 'If true, fulfill request synchronously.' })
      .exactOptional(),
  }),
  json: AnnotateSpansRequestBodySchema,
  response: AnnotateSpansResponseBodySchema,
})

export const postV1SpanNotesHandler = defineHandler({
  json: CreateSpanNoteRequestBodySchema,
  response: CreateSpanNoteResponseBodySchema,
})

export const getV1SpansSpanIdentifierHandler = defineHandler({
  param: z.object({
    span_identifier: z
      .string()
      .meta({ description: 'The span identifier: either a Global ID or OpenTelemetry span_id' }),
  }),
  response: GetSpanResponseBodySchema,
})

export const deleteV1SpansSpanIdentifierHandler = defineHandler({
  param: z.object({
    span_identifier: z
      .string()
      .meta({ description: 'The span identifier: either a Global ID or OpenTelemetry span_id' }),
  }),
})

export const getV1PromptsHandler = defineHandler({
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination (base64-encoded prompt ID)' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(100)
      .meta({ description: 'The max number of prompts to return at a time.' })
      .exactOptional(),
  }),
  response: GetPromptsResponseBodySchema,
})

export const postV1PromptsHandler = defineHandler({
  json: CreatePromptRequestBodySchema,
  response: CreatePromptResponseBodySchema,
})

export const getV1PromptsPromptIdentifierVersionsHandler = defineHandler({
  param: z.object({
    prompt_identifier: z
      .string()
      .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
  }),
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination (base64-encoded promptVersion ID)' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(100)
      .meta({ description: 'The max number of prompt versions to return at a time.' })
      .exactOptional(),
  }),
  response: GetPromptVersionsResponseBodySchema,
})

export const postV1PromptsPromptIdentifierVersionsHandler = defineHandler({
  param: z.object({
    prompt_identifier: z
      .string()
      .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
  }),
  json: CreatePromptVersionRequestBodySchema,
  response: CreatePromptVersionResponseBodySchema,
})

export const getV1PromptVersionsPromptVersionIdHandler = defineHandler({
  param: z.object({
    prompt_version_id: z.string().meta({ description: 'The ID of the prompt version.' }),
  }),
  response: GetPromptResponseBodySchema,
})

export const getV1PromptsPromptIdentifierTagsTagNameHandler = defineHandler({
  param: z.object({
    prompt_identifier: z
      .string()
      .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
    tag_name: z.string().meta({ description: 'The tag of the prompt version' }),
  }),
  response: GetPromptResponseBodySchema,
})

export const getV1PromptsPromptIdentifierLatestHandler = defineHandler({
  param: z.object({
    prompt_identifier: z
      .string()
      .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
  }),
  response: GetPromptResponseBodySchema,
})

export const getV1PromptVersionsPromptVersionIdTagsHandler = defineHandler({
  param: z.object({
    prompt_version_id: z.string().meta({ description: 'The ID of the prompt version.' }),
  }),
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination (base64-encoded promptVersionTag ID)' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(100)
      .meta({ description: 'The max number of tags to return at a time.' })
      .exactOptional(),
  }),
  response: GetPromptVersionTagsResponseBodySchema,
})

export const postV1PromptVersionsPromptVersionIdTagsHandler = defineHandler({
  param: z.object({
    prompt_version_id: z.string().meta({ description: 'The ID of the prompt version.' }),
  }),
  json: PromptVersionTagDataSchema,
})

export const deleteV1PromptVersionsPromptVersionIdTagsTagNameHandler = defineHandler({
  param: z.object({
    prompt_version_id: z.string().meta({ description: 'The ID of the prompt version.' }),
    tag_name: z.string().meta({ description: 'The name of the tag to delete.' }),
  }),
})

export const deleteV1PromptsPromptIdentifierHandler = defineHandler({
  param: z.object({
    prompt_identifier: z
      .string()
      .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
  }),
})

export const patchV1PromptsPromptIdentifierHandler = defineHandler({
  param: z.object({
    prompt_identifier: z
      .string()
      .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
  }),
  json: PatchPromptRequestBodySchema,
  response: PatchPromptResponseBodySchema,
})

export const getV1ProjectsHandler = defineHandler({
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination (project ID)' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(100)
      .meta({ description: 'The max number of projects to return at a time.' })
      .exactOptional(),
    include_experiment_projects: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Include experiment projects in the response. Experiment projects are created from running experiments.',
      })
      .exactOptional(),
    include_dataset_evaluator_projects: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Include dataset evaluator projects in the response. Dataset evaluator projects are created when running experiments with persisted evaluators.',
      })
      .exactOptional(),
    name_contains: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: 'Return only projects whose name contains this substring (case-insensitive).',
      })
      .exactOptional(),
  }),
  response: GetProjectsResponseBodySchema,
})

export const postV1ProjectsHandler = defineHandler({
  json: CreateProjectRequestBodySchema,
  response: CreateProjectResponseBodySchema,
})

export const getV1ProjectsProjectIdentifierHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({
        description:
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
  }),
  response: GetProjectResponseBodySchema,
})

export const putV1ProjectsProjectIdentifierHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({
        description:
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
  }),
  json: UpdateProjectRequestBodySchema,
  response: UpdateProjectResponseBodySchema,
})

export const deleteV1ProjectsProjectIdentifierHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({
        description:
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
  }),
})

export const patchV1ProjectsProjectIdentifierRetentionHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({ description: 'The project identifier: either project ID or project name.' }),
  }),
  json: SetProjectRetentionPolicyRequestBodySchema,
  response: SetProjectRetentionPolicyResponseBodySchema,
})

export const getV1ModelProvidersHandler = defineHandler({
  response: GetModelProvidersResponseBodySchema,
})

export const getV1CustomModelProvidersHandler = defineHandler({
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination (custom provider ID)' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(1000),
      )
      .default(100)
      .meta({
        description: 'The max number of custom providers to return at a time (at most 1000).',
      })
      .exactOptional(),
  }),
  response: GetCustomModelProvidersResponseBodySchema,
})

export const getV1SessionsSessionIdentifierHandler = defineHandler({
  param: z.object({
    session_identifier: z
      .string()
      .meta({
        description:
          'The session identifier: either a GlobalID or user-provided session_id string.',
      }),
  }),
  response: GetSessionResponseBodySchema,
})

export const deleteV1SessionsSessionIdentifierHandler = defineHandler({
  param: z.object({
    session_identifier: z
      .string()
      .meta({
        description:
          'The session identifier: either a GlobalID or user-provided session_id string.',
      }),
  }),
})

export const postV1SessionsDeleteHandler = defineHandler({ json: DeleteSessionsRequestBodySchema })

export const getV1ProjectsProjectIdentifierSessionsHandler = defineHandler({
  param: z.object({
    project_identifier: z
      .string()
      .meta({ description: 'The project identifier: either project ID or project name.' }),
  }),
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination (session ID)' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(100)
      .meta({ description: 'The max number of sessions to return at a time.' })
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('asc')
      .meta({ description: "Sort order by ID: 'asc' (ascending) or 'desc' (descending)." })
      .exactOptional(),
    filter: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Session filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Empty expressions do not filter. Invalid expressions return 400.',
      })
      .exactOptional(),
  }),
  response: GetSessionsResponseBodySchema,
})

export const postV1SessionAnnotationsHandler = defineHandler({
  query: z.object({
    sync: z
      .stringbool()
      .default(false)
      .meta({ description: 'If true, fulfill request synchronously.' })
      .exactOptional(),
  }),
  json: AnnotateSessionsRequestBodySchema,
  response: AnnotateSessionsResponseBodySchema,
})

export const postV1SessionNotesHandler = defineHandler({
  json: CreateSessionNoteRequestBodySchema,
  response: CreateSessionNoteResponseBodySchema,
})

export const postV1DocumentAnnotationsHandler = defineHandler({
  query: z.object({
    sync: z
      .stringbool()
      .default(false)
      .meta({ description: 'If set to true, the annotations are inserted synchronously.' })
      .exactOptional(),
  }),
  json: AnnotateSpanDocumentsRequestBodySchema,
  response: AnnotateSpanDocumentsResponseBodySchema,
})

export const getV1UserHandler = defineHandler({ response: GetViewerResponseBodySchema })

export const getV1UsersHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Cursor for pagination (base64-encoded user ID)' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .default(100)
      .meta({ description: 'The max number of users to return at a time.' })
      .exactOptional(),
  }),
  response: GetUsersResponseBodySchema,
})

export const postV1UsersHandler = defineHandler({
  json: CreateUserRequestBodySchema,
  response: CreateUserResponseBodySchema,
})

export const deleteV1UsersUserIdHandler = defineHandler({
  param: z.object({
    user_id: z.string().meta({ description: "The GlobalID of the user (e.g. 'VXNlcjox')." }),
  }),
})

export const putV1SecretsHandler = defineHandler({
  json: UpsertOrDeleteSecretsRequestSchema,
  response: ResponseBodyUpsertOrDeleteSecretsResultSchema,
})

export const getV1UserApiKeysHandler = defineHandler({ response: GetApiKeysResponseBodySchema })

export const postV1UserApiKeysHandler = defineHandler({
  json: CreateApiKeyRequestBodySchema,
  response: CreateApiKeyResponseBodySchema,
})

export const getV1UsersApiKeysHandler = defineHandler({
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Cursor for pagination (a UserApiKey GlobalID).' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(1000),
      )
      .default(100)
      .meta({ description: 'The maximum number of API keys to return (at most 1000).' })
      .exactOptional(),
  }),
  response: GetAllUserApiKeysResponseBodySchema,
})

export const deleteV1UserApiKeysApiKeyIdHandler = defineHandler({
  param: z.object({ api_key_id: z.string().meta({ description: 'The GlobalID of the API key.' }) }),
})

export const getV1SystemApiKeysHandler = defineHandler({ response: GetApiKeysResponseBodySchema })

export const postV1SystemApiKeysHandler = defineHandler({
  json: CreateApiKeyRequestBodySchema,
  response: CreateApiKeyResponseBodySchema,
})

export const deleteV1SystemApiKeysApiKeyIdHandler = defineHandler({
  param: z.object({
    api_key_id: z.string().meta({ description: 'The GlobalID of the system API key.' }),
  }),
})

export const postV1ChatCompletionsHandler = defineHandler({
  json: CreateChatCompletionRequestBodySchema,
  response: ChatCompletionSchema,
})

export const getV1AgentSessionsHandler = defineHandler({
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Opaque pagination cursor.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(100),
      )
      .default(20)
      .exactOptional(),
  }),
  response: ListAgentSessionsResponseBodySchema,
})

export const postV1AgentSessionsHandler = defineHandler({
  json: CreateAgentSessionRequestBodySchema,
  response: CreateAgentSessionResponseBodySchema,
})

export const getV1AgentSessionsSessionIdHandler = defineHandler({
  param: z.object({ session_id: z.string() }),
  response: GetAgentSessionResponseBodySchema,
})

export const patchV1AgentSessionsSessionIdHandler = defineHandler({
  param: z.object({ session_id: z.string() }),
  json: PatchAgentSessionRequestBodySchema,
  response: PatchAgentSessionResponseBodySchema,
})

export const getV1AgentSessionsSessionIdMessagesHandler = defineHandler({
  param: z.object({ session_id: z.string() }),
  query: z.object({
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Opaque pagination cursor.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: ListAgentSessionMessagesResponseBodySchema,
})

export const postV1AgentSessionsSessionIdCompactHandler = defineHandler({
  param: z.object({ session_id: z.string() }),
  json: CompactAgentSessionRequestBodySchema,
  response: CompactAgentSessionResponseBodySchema,
})

export const postV1AgentSessionsSessionIdToolOutputsHandler = defineHandler({
  param: z.object({ session_id: z.string() }),
  json: SubmitAgentSessionToolOutputsRequestBodySchema,
  response: SubmitAgentSessionToolOutputsResponseBodySchema,
})

export const postV1AgentSessionsSessionIdToolApprovalsHandler = defineHandler({
  param: z.object({ session_id: z.string() }),
  json: SubmitAgentSessionToolApprovalsRequestBodySchema,
  response: SubmitAgentSessionToolApprovalsResponseBodySchema,
})

export const postV1AgentSessionsSessionIdChatHandler = defineHandler({
  param: z.object({ session_id: z.string() }),
  json: ChatRequestBodySchema,
  response: z.any(),
})

export const postAuthLoginHandler = defineHandler({ response: z.any() })

export const getAuthLogoutHandler = defineHandler({ response: z.any() })

export const postAuthRefreshHandler = defineHandler({ response: z.any() })

export const postAuthPasswordResetEmailHandler = defineHandler({ response: z.any() })

export const postAuthPasswordResetHandler = defineHandler({ response: z.any() })

export const postAuthLdapLoginHandler = defineHandler({ response: z.any() })

export const getOauth2IdpNameLoginHandler = defineHandler({
  param: z.object({
    idp_name: z
      .string()
      .regex(/[a-z0-9_]+/)
      .min(1),
  }),
  query: z.object({
    returnUrl: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: z.any(),
})

export const postOauth2IdpNameLoginHandler = defineHandler({
  param: z.object({
    idp_name: z
      .string()
      .regex(/[a-z0-9_]+/)
      .min(1),
  }),
  query: z.object({
    returnUrl: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: z.any(),
})

export const getOauth2IdpNameTokensHandler = defineHandler({
  param: z.object({
    idp_name: z
      .string()
      .regex(/[a-z0-9_]+/)
      .min(1),
  }),
  query: z.object({
    state: z.string(),
    code: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    error: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    error_description: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  cookie: z.object({
    'phoenix-oauth2-state': z.string(),
    'phoenix-oauth2-login-context': z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    'phoenix-oauth2-nonce': z.string(),
    'phoenix-oauth2-code-verifier': z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: z.any(),
})

export const postAgentsServerSessionsSessionIdChatHandler = defineHandler({
  param: z.object({ session_id: z.string() }),
  json: LegacyChatRequestSchema,
  response: z.any(),
})

export const getArizePhoenixVersionHandler = defineHandler({ response: z.any() })

export const getHealthzHandler = defineHandler({ response: z.any() })

export const getReadyzHandler = defineHandler({ response: z.any() })
