import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DatasetLabelSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.Union([Schema.String, Schema.Null]),
  color: Schema.String,
})

export type DatasetLabel = Schema.Schema.Type<typeof DatasetLabelSchema>

export const AddDatasetLabelToDatasetResponseBodySchema = Schema.Struct({
  data: DatasetLabelSchema,
})

export type AddDatasetLabelToDatasetResponseBody = Schema.Schema.Type<
  typeof AddDatasetLabelToDatasetResponseBodySchema
>

export const CustomProviderModelSelectionSchema = Schema.Struct({
  providerType: Schema.Literal('custom'),
  providerId: Schema.String,
  modelName: Schema.String,
}).annotate({ description: 'Chat against a stored custom provider record.' })

export type CustomProviderModelSelection = Schema.Schema.Type<
  typeof CustomProviderModelSelectionSchema
>

export const ModelProviderSchema = Schema.Literals([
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

export type ModelProvider = Schema.Schema.Type<typeof ModelProviderSchema>

export const BuiltInProviderModelSelectionSchema = Schema.Struct({
  providerType: Schema.Literal('builtin'),
  provider: ModelProviderSchema,
  modelName: Schema.String,
}).annotate({
  description:
    'Chat against a Phoenix built-in provider.\n\nCredentials and connection details (base URL, Azure endpoint, AWS\nregion) are resolved from the secret store first and the process\nenvironment second.',
})

export type BuiltInProviderModelSelection = Schema.Schema.Type<
  typeof BuiltInProviderModelSelectionSchema
>

export const AgentModelSelectionSchema = Schema.Union([
  (() => {
    const M0 = CustomProviderModelSelectionSchema
    const M1 = Schema.Struct({ providerType: Schema.Literal('custom') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = BuiltInProviderModelSelectionSchema
    const M1 = Schema.Struct({ providerType: Schema.Literal('builtin') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
])

export type AgentModelSelection = Schema.Schema.Type<typeof AgentModelSelectionSchema>

export const AgentSessionConflictErrorSchema = Schema.Struct({
  code: Schema.Literals([
    'agent_session_busy',
    'agent_session_model_stale',
    'agent_session_messages_stale',
    'agent_session_tool_outputs_conflict',
    'agent_session_tool_approvals_conflict',
    'agent_session_already_compact',
    'agent_session_compaction_conflict',
  ]).annotate({ description: 'Machine-readable reason the request conflicted.' }),
  message: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Optional human-readable elaboration on the conflict.',
    }),
  ),
}).annotate({
  description:
    "Body of every HTTP 409 returned by the agent session routes.\n\n- ``agent_session_busy``: another turn holds the session's turn lock.\n- ``agent_session_model_stale``: the request asserted a model the session\n  is no longer set to; refetch the session before retrying.\n- ``agent_session_messages_stale``: the send's ``lastMessageId`` no longer\n  matches the persisted transcript — another client appended; refetch the\n  transcript and retry.\n- ``agent_session_tool_outputs_conflict``: the submitted ``toolOutputs`` do\n  not match the transcript's trailing assistant message (no trailing\n  assistant message to continue, an unknown ``toolCallId``, or a tool-name\n  mismatch). Unlike ``agent_session_messages_stale`` this is not a\n  concurrent-writer race but an inconsistent request; fix the client\n  rather than retrying.\n- ``agent_session_tool_approvals_conflict``: the submitted ``toolApprovals``\n  do not match the transcript's trailing assistant message (no trailing\n  assistant message to answer, an unknown ``toolCallId``, a call that is\n  not awaiting approval, or a reversal of an already-persisted answer).\n  Like the tool-output conflict this is an inconsistent request rather than\n  a concurrent-writer race; fix the client rather than retrying.\n- ``agent_session_already_compact``: there are no complete turns to\n  compact — either nothing new has finished since the transcript's latest\n  checkpoint, or a concurrent request's checkpoint already covers them.\n  Not retryable; the conversation is as compact as it can get.\n- ``agent_session_compaction_conflict``: the conversation changed while it\n  was being compacted; retry.",
})

export type AgentSessionConflictError = Schema.Schema.Type<typeof AgentSessionConflictErrorSchema>

export const AgentSessionDataSchema = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  is_ephemeral: Schema.Boolean,
  model: AgentModelSelectionSchema,
  is_active: Schema.Boolean.annotate({
    description:
      'Whether a response is currently streaming on this session, i.e. its lock has a live (non-stale) heartbeat.',
  }),
  last_message_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'The message ID of the most recently persisted transcript message, or null for an empty transcript.',
    }),
  ),
})

export type AgentSessionData = Schema.Schema.Type<typeof AgentSessionDataSchema>

export const AgentSessionSummarySchema = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  is_ephemeral: Schema.Boolean,
})

export type AgentSessionSummary = Schema.Schema.Type<typeof AgentSessionSummarySchema>

export const AnnotationResultSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'The label assigned by the annotation',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Union([Schema.Number, Schema.Null]).annotate({
      description: 'The score assigned by the annotation',
    }),
  ),
  explanation: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Explanation of the annotation result',
    }),
  ),
})

export type AnnotationResult = Schema.Schema.Type<typeof AnnotationResultSchema>

export const SessionAnnotationDataSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the annotation' }),
  annotator_kind: Schema.Literals(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']).annotate({
    description: 'The kind of annotator used for the annotation',
  }),
  result: Schema.optionalKey(
    Schema.Union([AnnotationResultSchema, Schema.Null]).annotate({
      description: 'The result of the annotation',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Null]).annotate({
      description: 'Metadata for the annotation',
    }),
  ),
  identifier: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
  }),
  session_id: Schema.String.annotate({ description: 'Session ID' }),
})

export type SessionAnnotationData = Schema.Schema.Type<typeof SessionAnnotationDataSchema>

export const AnnotateSessionsRequestBodySchema = Schema.Struct({
  data: Schema.Array(SessionAnnotationDataSchema),
})

export type AnnotateSessionsRequestBody = Schema.Schema.Type<
  typeof AnnotateSessionsRequestBodySchema
>

export const InsertedSessionAnnotationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the inserted session annotation' }),
})

export type InsertedSessionAnnotation = Schema.Schema.Type<typeof InsertedSessionAnnotationSchema>

export const AnnotateSessionsResponseBodySchema = Schema.Struct({
  data: Schema.Array(InsertedSessionAnnotationSchema),
})

export type AnnotateSessionsResponseBody = Schema.Schema.Type<
  typeof AnnotateSessionsResponseBodySchema
>

export const SpanDocumentAnnotationDataSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the annotation' }),
  annotator_kind: Schema.Literals(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']).annotate({
    description: 'The kind of annotator used for the annotation',
  }),
  result: Schema.optionalKey(
    Schema.Union([AnnotationResultSchema, Schema.Null]).annotate({
      description: 'The result of the annotation',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Null]).annotate({
      description: 'Metadata for the annotation',
    }),
  ),
  identifier: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
  }),
  span_id: Schema.String.annotate({
    description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)',
  }),
  document_position: Schema.Number.check(Schema.isInt()).annotate({
    description: 'A 0 based index of the document. E.x. the first document during retrieval is 0',
  }),
})

export type SpanDocumentAnnotationData = Schema.Schema.Type<typeof SpanDocumentAnnotationDataSchema>

export const AnnotateSpanDocumentsRequestBodySchema = Schema.Struct({
  data: Schema.Array(SpanDocumentAnnotationDataSchema),
})

export type AnnotateSpanDocumentsRequestBody = Schema.Schema.Type<
  typeof AnnotateSpanDocumentsRequestBodySchema
>

export const InsertedSpanDocumentAnnotationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the inserted span document annotation' }),
})

export type InsertedSpanDocumentAnnotation = Schema.Schema.Type<
  typeof InsertedSpanDocumentAnnotationSchema
>

export const AnnotateSpanDocumentsResponseBodySchema = Schema.Struct({
  data: Schema.Array(InsertedSpanDocumentAnnotationSchema),
})

export type AnnotateSpanDocumentsResponseBody = Schema.Schema.Type<
  typeof AnnotateSpanDocumentsResponseBodySchema
>

export const SpanAnnotationDataSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the annotation' }),
  annotator_kind: Schema.Literals(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']).annotate({
    description: 'The kind of annotator used for the annotation',
  }),
  result: Schema.optionalKey(
    Schema.Union([AnnotationResultSchema, Schema.Null]).annotate({
      description: 'The result of the annotation',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Null]).annotate({
      description: 'Metadata for the annotation',
    }),
  ),
  identifier: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
  }),
  span_id: Schema.String.annotate({
    description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)',
  }),
})

export type SpanAnnotationData = Schema.Schema.Type<typeof SpanAnnotationDataSchema>

export const AnnotateSpansRequestBodySchema = Schema.Struct({
  data: Schema.Array(SpanAnnotationDataSchema),
})

export type AnnotateSpansRequestBody = Schema.Schema.Type<typeof AnnotateSpansRequestBodySchema>

export const InsertedSpanAnnotationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the inserted span annotation' }),
})

export type InsertedSpanAnnotation = Schema.Schema.Type<typeof InsertedSpanAnnotationSchema>

export const AnnotateSpansResponseBodySchema = Schema.Struct({
  data: Schema.Array(InsertedSpanAnnotationSchema),
})

export type AnnotateSpansResponseBody = Schema.Schema.Type<typeof AnnotateSpansResponseBodySchema>

export const TraceAnnotationDataSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the annotation' }),
  annotator_kind: Schema.Literals(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']).annotate({
    description: 'The kind of annotator used for the annotation',
  }),
  result: Schema.optionalKey(
    Schema.Union([AnnotationResultSchema, Schema.Null]).annotate({
      description: 'The result of the annotation',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Null]).annotate({
      description: 'Metadata for the annotation',
    }),
  ),
  identifier: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
  }),
  trace_id: Schema.String.annotate({
    description: 'OpenTelemetry Trace ID (hex format w/o 0x prefix)',
  }),
})

export type TraceAnnotationData = Schema.Schema.Type<typeof TraceAnnotationDataSchema>

export const AnnotateTracesRequestBodySchema = Schema.Struct({
  data: Schema.Array(TraceAnnotationDataSchema).annotate({
    description: 'The trace annotations to be upserted',
  }),
})

export type AnnotateTracesRequestBody = Schema.Schema.Type<typeof AnnotateTracesRequestBodySchema>

export const InsertedTraceAnnotationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the inserted trace annotation' }),
})

export type InsertedTraceAnnotation = Schema.Schema.Type<typeof InsertedTraceAnnotationSchema>

export const AnnotateTracesResponseBodySchema = Schema.Struct({
  data: Schema.Array(InsertedTraceAnnotationSchema),
})

export type AnnotateTracesResponseBody = Schema.Schema.Type<typeof AnnotateTracesResponseBodySchema>

export const AnonymousUserSchema = Schema.Struct({ auth_method: Schema.Literal('ANONYMOUS') })

export type AnonymousUser = Schema.Schema.Type<typeof AnonymousUserSchema>

export const ApiKeySchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expires_at: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]),
  ),
})

export type ApiKey = Schema.Schema.Type<typeof ApiKeySchema>

export const ApiKeyDataSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'A human-readable name for the API key.' }),
  description: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'An optional description of what the API key is for.',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]).annotate({ description: 'When the API key expires. The key never expires when omitted.' }),
  ),
})

export type ApiKeyData = Schema.Schema.Type<typeof ApiKeyDataSchema>

export const ApiKeyUserSchema = Schema.Struct({
  id: Schema.String,
  username: Schema.String,
  email: Schema.Union([Schema.String, Schema.Null]),
})

export type ApiKeyUser = Schema.Schema.Type<typeof ApiKeyUserSchema>

export const AppContextSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('app'),
    currentDateTime: Schema.String,
    timeZone: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'currentDateTime', 'timeZone'].includes(key)),
    ),
  )
  .annotate({ description: 'Per-turn browser clock context for resolving relative time requests.' })

export type AppContext = Schema.Schema.Type<typeof AppContextSchema>

export const OptimizationDirectionSchema = Schema.Literals(['MINIMIZE', 'MAXIMIZE', 'NONE'])

export type OptimizationDirection = Schema.Schema.Type<typeof OptimizationDirectionSchema>

export const CategoricalAnnotationValueSchema = Schema.Struct({
  label: Schema.String,
  score: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
})

export type CategoricalAnnotationValue = Schema.Schema.Type<typeof CategoricalAnnotationValueSchema>

export const CategoricalAnnotationConfigSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.Literal('CATEGORICAL'),
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  optimization_direction: OptimizationDirectionSchema,
  values: Schema.Array(CategoricalAnnotationValueSchema),
  id: Schema.String,
})

export type CategoricalAnnotationConfig = Schema.Schema.Type<
  typeof CategoricalAnnotationConfigSchema
>

export const ContinuousAnnotationConfigSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.Literal('CONTINUOUS'),
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  optimization_direction: OptimizationDirectionSchema,
  lower_bound: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  upper_bound: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  id: Schema.String,
})

export type ContinuousAnnotationConfig = Schema.Schema.Type<typeof ContinuousAnnotationConfigSchema>

export const FreeformAnnotationConfigSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.Literal('FREEFORM'),
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  optimization_direction: Schema.optionalKey(
    Schema.Union([OptimizationDirectionSchema, Schema.Null]),
  ),
  threshold: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  lower_bound: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  upper_bound: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  id: Schema.String,
})

export type FreeformAnnotationConfig = Schema.Schema.Type<typeof FreeformAnnotationConfigSchema>

export const AssignAnnotationConfigToProjectResponseBodySchema = Schema.Struct({
  data: Schema.Union([
    (() => {
      const M0 = CategoricalAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('CATEGORICAL') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = ContinuousAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('CONTINUOUS') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = FreeformAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('FREEFORM') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type AssignAnnotationConfigToProjectResponseBody = Schema.Schema.Type<
  typeof AssignAnnotationConfigToProjectResponseBodySchema
>

export const AssistantMessageMetadataUsageTokensSchema = Schema.StructWithRest(
  Schema.Struct({
    prompt: Schema.Number.check(Schema.isInt()),
    completion: Schema.Number.check(Schema.isInt()),
    total: Schema.Number.check(Schema.isInt()),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['prompt', 'completion', 'total'].includes(key)),
  ),
)

export type AssistantMessageMetadataUsageTokens = Schema.Schema.Type<
  typeof AssistantMessageMetadataUsageTokensSchema
>

export const AssistantMessageMetadataUsageCacheTokenDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    cacheRead: Schema.Number.check(Schema.isInt()),
    cacheWrite: Schema.Number.check(Schema.isInt()),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['cacheRead', 'cacheWrite'].includes(key)),
    ),
  )
  .annotate({
    description:
      "Prompt-cache token counts, mounted as the usage payload's\n``prompt_details`` because cached tokens are a breakdown of the prompt.",
  })

export type AssistantMessageMetadataUsageCacheTokenDetails = Schema.Schema.Type<
  typeof AssistantMessageMetadataUsageCacheTokenDetailsSchema
>

export const AssistantMessageMetadataUsageSchema = Schema.StructWithRest(
  Schema.Struct({
    tokens: AssistantMessageMetadataUsageTokensSchema,
    promptDetails: Schema.optionalKey(
      Schema.Union([AssistantMessageMetadataUsageCacheTokenDetailsSchema, Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['tokens', 'promptDetails'].includes(key)),
  ),
)

export type AssistantMessageMetadataUsage = Schema.Schema.Type<
  typeof AssistantMessageMetadataUsageSchema
>

export const BuiltInModelProviderSchema = Schema.Struct({
  provider: ModelProviderSchema.annotate({
    description:
      "The provider family identifier, accepted wherever a built-in model provider is specified (e.g. 'OPENAI').",
  }),
  name: Schema.String.annotate({
    description: "The human-readable name of the provider family (e.g. 'OpenAI').",
  }),
})

export type BuiltInModelProvider = Schema.Schema.Type<typeof BuiltInModelProviderSchema>

export const CategoricalAnnotationConfigDataSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.Literal('CATEGORICAL'),
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  optimization_direction: OptimizationDirectionSchema,
  values: Schema.Array(CategoricalAnnotationValueSchema),
})

export type CategoricalAnnotationConfigData = Schema.Schema.Type<
  typeof CategoricalAnnotationConfigDataSchema
>

export const ChatCompletionMessageSchema = Schema.Struct({
  role: Schema.Literal('assistant').pipe(Schema.withDecodingDefault(Effect.succeed('assistant'))),
  content: Schema.String,
})

export type ChatCompletionMessage = Schema.Schema.Type<typeof ChatCompletionMessageSchema>

export const ChatCompletionChoiceSchema = Schema.Struct({
  index: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  message: ChatCompletionMessageSchema,
  finish_reason: Schema.String,
})

export type ChatCompletionChoice = Schema.Schema.Type<typeof ChatCompletionChoiceSchema>

export const ChatCompletionUsagePromptTokensDetailsSchema = Schema.Struct({
  cached_tokens: Schema.Number.check(Schema.isInt()),
})

export type ChatCompletionUsagePromptTokensDetails = Schema.Schema.Type<
  typeof ChatCompletionUsagePromptTokensDetailsSchema
>

export const ChatCompletionUsageSchema = Schema.Struct({
  prompt_tokens: Schema.Number.check(Schema.isInt()),
  completion_tokens: Schema.Number.check(Schema.isInt()),
  total_tokens: Schema.Number.check(Schema.isInt()),
  prompt_tokens_details: Schema.optionalKey(
    Schema.Union([ChatCompletionUsagePromptTokensDetailsSchema, Schema.Null]),
  ),
})

export type ChatCompletionUsage = Schema.Schema.Type<typeof ChatCompletionUsageSchema>

export const ChatCompletionSchema = Schema.Struct({
  id: Schema.String,
  object: Schema.Literal('chat.completion').pipe(
    Schema.withDecodingDefault(Effect.succeed('chat.completion')),
  ),
  created: Schema.Number.check(Schema.isInt()),
  model: Schema.String,
  choices: Schema.Array(ChatCompletionChoiceSchema),
  usage: ChatCompletionUsageSchema,
})

export type ChatCompletion = Schema.Schema.Type<typeof ChatCompletionSchema>

export const ChatCompletionErrorDetailSchema = Schema.Struct({
  message: Schema.String,
  type: Schema.String,
  param: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  code: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
})

export type ChatCompletionErrorDetail = Schema.Schema.Type<typeof ChatCompletionErrorDetailSchema>

export const ChatCompletionErrorResponseSchema = Schema.Struct({
  error: ChatCompletionErrorDetailSchema,
})

export type ChatCompletionErrorResponse = Schema.Schema.Type<
  typeof ChatCompletionErrorResponseSchema
>

export const ChatCompletionTextPartSchema = Schema.Struct({
  type: Schema.Literal('text'),
  text: Schema.String,
})

export type ChatCompletionTextPart = Schema.Schema.Type<typeof ChatCompletionTextPartSchema>

export const ChatCompletionRequestMessageSchema = Schema.Struct({
  role: Schema.Literals(['system', 'developer', 'user', 'assistant']),
  content: Schema.Union([Schema.String, Schema.Array(ChatCompletionTextPartSchema)]),
})

export type ChatCompletionRequestMessage = Schema.Schema.Type<
  typeof ChatCompletionRequestMessageSchema
>

export const ChatCompletionStreamOptionsSchema = Schema.Struct({
  include_usage: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type ChatCompletionStreamOptions = Schema.Schema.Type<
  typeof ChatCompletionStreamOptionsSchema
>

export const ProjectUIContextSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('project'),
    projectNodeId: Schema.String,
    spanFilter: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'projectNodeId', 'spanFilter'].includes(key)),
  ),
)

export type ProjectUIContext = Schema.Schema.Type<typeof ProjectUIContextSchema>

export const TraceUIContextSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('trace'),
    projectNodeId: Schema.String,
    otelTraceId: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'projectNodeId', 'otelTraceId'].includes(key)),
  ),
)

export type TraceUIContext = Schema.Schema.Type<typeof TraceUIContextSchema>

export const SessionUIContextSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('session'),
    projectNodeId: Schema.String,
    sessionNodeId: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'projectNodeId', 'sessionNodeId'].includes(key)),
  ),
)

export type SessionUIContext = Schema.Schema.Type<typeof SessionUIContextSchema>

export const PromptUIContextSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('prompt'), promptNodeId: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'promptNodeId'].includes(key)),
  ),
)

export type PromptUIContext = Schema.Schema.Type<typeof PromptUIContextSchema>

export const PromptVersionUIContextSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('prompt_version'),
    promptNodeId: Schema.String,
    promptVersionNodeId: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['type', 'promptNodeId', 'promptVersionNodeId'].includes(key),
    ),
  ),
)

export type PromptVersionUIContext = Schema.Schema.Type<typeof PromptVersionUIContextSchema>

export const SpanUIContextSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('span'),
    projectNodeId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    spanNodeId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    otelSpanId: Schema.optionalKey(
      Schema.Union([Schema.String.check(Schema.isPattern(/^[0-9a-f]{16}$/)), Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['type', 'projectNodeId', 'spanNodeId', 'otelSpanId'].includes(key),
    ),
  ),
)

export type SpanUIContext = Schema.Schema.Type<typeof SpanUIContextSchema>

export const PlaygroundExperimentScaffoldUIContextSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    hasMetadata: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'description', 'hasMetadata'].includes(key)),
  ),
)

export type PlaygroundExperimentScaffoldUIContext = Schema.Schema.Type<
  typeof PlaygroundExperimentScaffoldUIContextSchema
>

export const PlaygroundBuiltinModelUIContextSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('builtin').pipe(Schema.withDecodingDefault(Effect.succeed('builtin'))),
    provider: Schema.String,
    modelName: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'provider', 'modelName'].includes(key)),
  ),
)

export type PlaygroundBuiltinModelUIContext = Schema.Schema.Type<
  typeof PlaygroundBuiltinModelUIContextSchema
>

export const PlaygroundCustomProviderModelUIContextSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('custom').pipe(Schema.withDecodingDefault(Effect.succeed('custom'))),
    customProviderId: Schema.String,
    customProviderName: Schema.String,
    provider: Schema.String,
    modelName: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['type', 'customProviderId', 'customProviderName', 'provider', 'modelName'].includes(key),
    ),
  ),
)

export type PlaygroundCustomProviderModelUIContext = Schema.Schema.Type<
  typeof PlaygroundCustomProviderModelUIContextSchema
>

export const PlaygroundInstanceUIContextSchema = Schema.StructWithRest(
  Schema.Struct({
    instanceId: Schema.Number.check(Schema.isInt()),
    model: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          (() => {
            const M0 = PlaygroundBuiltinModelUIContextSchema
            const M1 = Schema.Struct({ type: Schema.Literal('builtin') })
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
            const M0 = PlaygroundCustomProviderModelUIContextSchema
            const M1 = Schema.Struct({ type: Schema.Literal('custom') })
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
        Schema.Null,
      ]),
    ),
    experimentId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['instanceId', 'model', 'experimentId'].includes(key)),
  ),
)

export type PlaygroundInstanceUIContext = Schema.Schema.Type<
  typeof PlaygroundInstanceUIContextSchema
>

export const PlaygroundEvaluatorUIContextSchema = Schema.StructWithRest(
  Schema.Struct({
    datasetEvaluatorId: Schema.String,
    name: Schema.String,
    kind: Schema.Literals(['LLM', 'CODE', 'BUILTIN']),
    isBuiltin: Schema.Boolean,
    isApplied: Schema.Boolean,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['datasetEvaluatorId', 'name', 'kind', 'isBuiltin', 'isApplied'].includes(key),
    ),
  ),
)

export type PlaygroundEvaluatorUIContext = Schema.Schema.Type<
  typeof PlaygroundEvaluatorUIContextSchema
>

export const PlaygroundUIContextSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('playground'),
    recordExperiments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    repetitions: Schema.Number.check(Schema.isInt()).pipe(
      Schema.withDecodingDefault(Effect.succeed(1)),
    ),
    nextExperimentScaffold: Schema.optionalKey(
      Schema.Union([PlaygroundExperimentScaffoldUIContextSchema, Schema.Null]),
    ),
    instances: Schema.optionalKey(Schema.Array(PlaygroundInstanceUIContextSchema)),
    evaluators: Schema.optionalKey(Schema.Array(PlaygroundEvaluatorUIContextSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'type',
        'recordExperiments',
        'repetitions',
        'nextExperimentScaffold',
        'instances',
        'evaluators',
      ].includes(key),
    ),
  ),
)

export type PlaygroundUIContext = Schema.Schema.Type<typeof PlaygroundUIContextSchema>

export const CodeEvaluatorUIContextSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('code_evaluator'),
    evaluatorNodeId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'evaluatorNodeId'].includes(key)),
  ),
)

export type CodeEvaluatorUIContext = Schema.Schema.Type<typeof CodeEvaluatorUIContextSchema>

export const LlmEvaluatorUIContextSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('llm_evaluator'),
    evaluatorNodeId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'evaluatorNodeId'].includes(key)),
  ),
)

export type LlmEvaluatorUIContext = Schema.Schema.Type<typeof LlmEvaluatorUIContextSchema>

export const DatasetUIContextSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('dataset'),
    datasetNodeId: Schema.String,
    datasetVersionNodeId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['type', 'datasetNodeId', 'datasetVersionNodeId'].includes(key),
    ),
  ),
)

export type DatasetUIContext = Schema.Schema.Type<typeof DatasetUIContextSchema>

export const GraphQLContextSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('graphql'), mutationsEnabled: Schema.Boolean }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'mutationsEnabled'].includes(key)),
    ),
  )
  .annotate({ description: 'Deprecated GraphQL mutations opt-in.', jsonSchemaDeprecated: true })

export type GraphQLContext = Schema.Schema.Type<typeof GraphQLContextSchema>

export const WebAccessContextSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('web_access'), enabled: Schema.Boolean }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'enabled'].includes(key)),
    ),
  )
  .annotate({ description: "User's per-turn request to expose web search / fetch tools." })

export type WebAccessContext = Schema.Schema.Type<typeof WebAccessContextSchema>

export const SubagentsContextSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('subagents'), enabled: Schema.Boolean }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'enabled'].includes(key)),
    ),
  )
  .annotate({ description: "User's per-turn request to expose the subagent-spawning tool." })

export type SubagentsContext = Schema.Schema.Type<typeof SubagentsContextSchema>

export const ChatContextSchema = Schema.Union([
  (() => {
    const M0 = AppContextSchema
    const M1 = Schema.Struct({ type: Schema.Literal('app') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = ProjectUIContextSchema
    const M1 = Schema.Struct({ type: Schema.Literal('project') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = TraceUIContextSchema
    const M1 = Schema.Struct({ type: Schema.Literal('trace') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = SessionUIContextSchema
    const M1 = Schema.Struct({ type: Schema.Literal('session') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = PromptUIContextSchema
    const M1 = Schema.Struct({ type: Schema.Literal('prompt') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = PromptVersionUIContextSchema
    const M1 = Schema.Struct({ type: Schema.Literal('prompt_version') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = SpanUIContextSchema
    const M1 = Schema.Struct({ type: Schema.Literal('span') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = PlaygroundUIContextSchema
    const M1 = Schema.Struct({ type: Schema.Literal('playground') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = CodeEvaluatorUIContextSchema
    const M1 = Schema.Struct({ type: Schema.Literal('code_evaluator') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = LlmEvaluatorUIContextSchema
    const M1 = Schema.Struct({ type: Schema.Literal('llm_evaluator') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = DatasetUIContextSchema
    const M1 = Schema.Struct({ type: Schema.Literal('dataset') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = GraphQLContextSchema
    const M1 = Schema.Struct({ type: Schema.Literal('graphql') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = WebAccessContextSchema
    const M1 = Schema.Struct({ type: Schema.Literal('web_access') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = SubagentsContextSchema
    const M1 = Schema.Struct({ type: Schema.Literal('subagents') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: 'Discriminated union of every UI-state context the agent understands.' })

export type ChatContext = Schema.Schema.Type<typeof ChatContextSchema>

export const TurnTraceContextSchema = Schema.StructWithRest(
  Schema.Struct({
    traceId: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
    rootSpanId: Schema.String.check(Schema.isPattern(/^[0-9a-f]{16}$/)),
    startedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['traceId', 'rootSpanId', 'startedAt'].includes(key)),
    ),
  )
  .annotate({ description: "The trace identity a turn's spans are parented to." })

export type TurnTraceContext = Schema.Schema.Type<typeof TurnTraceContextSchema>

export const PhoenixAssistantMessageMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('assistant'),
    sessionId: Schema.String,
    turnTraceContext: Schema.optionalKey(Schema.Union([TurnTraceContextSchema, Schema.Null])),
    usage: Schema.optionalKey(Schema.Union([AssistantMessageMetadataUsageSchema, Schema.Null])),
    interrupted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'sessionId', 'turnTraceContext', 'usage', 'interrupted'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The ``phoenix`` metadata namespace of an assistant message.' })

export type PhoenixAssistantMessageMetadata = Schema.Schema.Type<
  typeof PhoenixAssistantMessageMetadataSchema
>

export const UIContextsSchema = Schema.StructWithRest(
  Schema.Struct({
    project: Schema.optionalKey(Schema.Union([ProjectUIContextSchema, Schema.Null])),
    trace: Schema.optionalKey(Schema.Union([TraceUIContextSchema, Schema.Null])),
    session: Schema.optionalKey(Schema.Union([SessionUIContextSchema, Schema.Null])),
    span: Schema.optionalKey(Schema.Union([SpanUIContextSchema, Schema.Null])),
    prompt: Schema.optionalKey(Schema.Union([PromptUIContextSchema, Schema.Null])),
    promptVersion: Schema.optionalKey(Schema.Union([PromptVersionUIContextSchema, Schema.Null])),
    dataset: Schema.optionalKey(Schema.Union([DatasetUIContextSchema, Schema.Null])),
    playground: Schema.optionalKey(Schema.Union([PlaygroundUIContextSchema, Schema.Null])),
    codeEvaluator: Schema.optionalKey(Schema.Union([CodeEvaluatorUIContextSchema, Schema.Null])),
    llmEvaluator: Schema.optionalKey(Schema.Union([LlmEvaluatorUIContextSchema, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'project',
        'trace',
        'session',
        'span',
        'prompt',
        'promptVersion',
        'dataset',
        'playground',
        'codeEvaluator',
        'llmEvaluator',
      ].includes(key),
    ),
  ),
)

export type UIContexts = Schema.Schema.Type<typeof UIContextsSchema>

export const PhoenixUserMessageMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('user'),
    currentDateTime: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
    timeZone: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
    isCompactionMessage: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    uiContexts: Schema.optionalKey(Schema.Union([UIContextsSchema, Schema.Null])),
    editPermission: Schema.Literals(['manual', 'bypass']).pipe(
      Schema.withDecodingDefault(Effect.succeed('manual')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'type',
          'currentDateTime',
          'timeZone',
          'isCompactionMessage',
          'uiContexts',
          'editPermission',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The ``phoenix`` metadata namespace the browser attaches to outgoing\nuser messages.',
  })

export type PhoenixUserMessageMetadata = Schema.Schema.Type<typeof PhoenixUserMessageMetadataSchema>

export const PydanticAIMessageMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    timestamp: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['timestamp'].includes(key))),
  )
  .annotate({
    description:
      "Local pin of pydantic-ai's message-level ``pydantic_ai`` metadata\nnamespace (its private ``_PydanticAIMessageMetadata``), merged into the\nassistant metadata by the stream's metadata chunk.",
  })

export type PydanticAIMessageMetadata = Schema.Schema.Type<typeof PydanticAIMessageMetadataSchema>

export const MessageMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    phoenix: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          (() => {
            const M0 = PhoenixAssistantMessageMetadataSchema
            const M1 = Schema.Struct({ type: Schema.Literal('assistant') })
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
            const M0 = PhoenixUserMessageMetadataSchema
            const M1 = Schema.Struct({ type: Schema.Literal('user') })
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
        Schema.Null,
      ]),
    ),
    pydantic_ai: Schema.optionalKey(Schema.Union([PydanticAIMessageMetadataSchema, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['phoenix', 'pydantic_ai'].includes(key)),
    ),
  )
  .annotate({ description: '``UIMessage.metadata`` as a registry of namespaces.' })

export type MessageMetadata = Schema.Schema.Type<typeof MessageMetadataSchema>

export const TextUIPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('text').pipe(Schema.withDecodingDefault(Effect.succeed('text'))),
    text: Schema.String,
    state: Schema.optionalKey(Schema.Union([Schema.Literals(['streaming', 'done']), Schema.Null])),
    providerMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'text', 'state', 'providerMetadata'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A text part of a message.' })

export type TextUIPart = Schema.Schema.Type<typeof TextUIPartSchema>

export const ReasoningUIPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('reasoning').pipe(Schema.withDecodingDefault(Effect.succeed('reasoning'))),
    id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    text: Schema.String,
    state: Schema.optionalKey(Schema.Union([Schema.Literals(['streaming', 'done']), Schema.Null])),
    providerMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'id', 'text', 'state', 'providerMetadata'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A reasoning part of a message.' })

export type ReasoningUIPart = Schema.Schema.Type<typeof ReasoningUIPartSchema>

export const ToolApprovalRequestedSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ description: 'Tool approval in requested state (awaiting user response).' })

export type ToolApprovalRequested = Schema.Schema.Type<typeof ToolApprovalRequestedSchema>

export const ToolApprovalRespondedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    approved: Schema.Boolean,
    reason: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'approved', 'reason'].includes(key)),
    ),
  )
  .annotate({ description: 'Tool approval in responded state (user has approved or denied).' })

export type ToolApprovalResponded = Schema.Schema.Type<typeof ToolApprovalRespondedSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema =
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.String.check(Schema.isPattern(/^tool-/)),
      toolCallId: Schema.String,
      title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      state: Schema.Literal('input-streaming').pipe(
        Schema.withDecodingDefault(Effect.succeed('input-streaming')),
      ),
      input: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
      rawInput: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
      callProviderMetadata: Schema.optionalKey(
        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
      ),
      approval: Schema.optionalKey(
        Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'type',
            'toolCallId',
            'title',
            'state',
            'input',
            'rawInput',
            'providerExecuted',
            'callProviderMetadata',
            'approval',
          ].includes(key),
        ),
      ),
    )
    .annotate({ description: 'Tool part in input-streaming state.' })

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPart = Schema.Schema.Type<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema
>

export const ToolInputAvailablePartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.check(Schema.isPattern(/^tool-/)),
    toolCallId: Schema.String,
    title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    state: Schema.Literal('input-available').pipe(
      Schema.withDecodingDefault(Effect.succeed('input-available')),
    ),
    input: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
    providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    callProviderMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    approval: Schema.optionalKey(
      Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'type',
          'toolCallId',
          'title',
          'state',
          'input',
          'providerExecuted',
          'callProviderMetadata',
          'approval',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Tool part in input-available state.' })

export type ToolInputAvailablePart = Schema.Schema.Type<typeof ToolInputAvailablePartSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema =
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.String.check(Schema.isPattern(/^tool-/)),
      toolCallId: Schema.String,
      title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      state: Schema.Literal('output-available').pipe(
        Schema.withDecodingDefault(Effect.succeed('output-available')),
      ),
      input: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
      output: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
      providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
      callProviderMetadata: Schema.optionalKey(
        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
      ),
      resultProviderMetadata: Schema.optionalKey(
        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
      ),
      preliminary: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
      approval: Schema.optionalKey(
        Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'type',
            'toolCallId',
            'title',
            'state',
            'input',
            'output',
            'providerExecuted',
            'callProviderMetadata',
            'resultProviderMetadata',
            'preliminary',
            'approval',
          ].includes(key),
        ),
      ),
    )
    .annotate({ description: 'Tool part in output-available state.' })

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePart =
  Schema.Schema.Type<
    typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema
  >

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema =
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.String.check(Schema.isPattern(/^tool-/)),
      toolCallId: Schema.String,
      title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      state: Schema.Literal('output-error').pipe(
        Schema.withDecodingDefault(Effect.succeed('output-error')),
      ),
      input: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
      rawInput: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
      errorText: Schema.String,
      providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
      callProviderMetadata: Schema.optionalKey(
        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
      ),
      resultProviderMetadata: Schema.optionalKey(
        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
      ),
      approval: Schema.optionalKey(
        Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'type',
            'toolCallId',
            'title',
            'state',
            'input',
            'rawInput',
            'errorText',
            'providerExecuted',
            'callProviderMetadata',
            'resultProviderMetadata',
            'approval',
          ].includes(key),
        ),
      ),
    )
    .annotate({ description: 'Tool part in output-error state.' })

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPart = Schema.Schema.Type<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema
>

export const ToolApprovalRequestedPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.check(Schema.isPattern(/^tool-/)),
    toolCallId: Schema.String,
    title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    state: Schema.Literal('approval-requested').pipe(
      Schema.withDecodingDefault(Effect.succeed('approval-requested')),
    ),
    input: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
    providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    callProviderMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    approval: Schema.optionalKey(
      Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'type',
          'toolCallId',
          'title',
          'state',
          'input',
          'providerExecuted',
          'callProviderMetadata',
          'approval',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Tool part in approval-requested state (awaiting user decision).' })

export type ToolApprovalRequestedPart = Schema.Schema.Type<typeof ToolApprovalRequestedPartSchema>

export const ToolApprovalRespondedPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.check(Schema.isPattern(/^tool-/)),
    toolCallId: Schema.String,
    title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    state: Schema.Literal('approval-responded').pipe(
      Schema.withDecodingDefault(Effect.succeed('approval-responded')),
    ),
    input: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
    providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    callProviderMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    approval: Schema.optionalKey(
      Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'type',
          'toolCallId',
          'title',
          'state',
          'input',
          'providerExecuted',
          'callProviderMetadata',
          'approval',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Tool part in approval-responded state (user approved/denied, execution pending).',
  })

export type ToolApprovalRespondedPart = Schema.Schema.Type<typeof ToolApprovalRespondedPartSchema>

export const ToolOutputDeniedPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.check(Schema.isPattern(/^tool-/)),
    toolCallId: Schema.String,
    title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    state: Schema.Literal('output-denied').pipe(
      Schema.withDecodingDefault(Effect.succeed('output-denied')),
    ),
    input: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
    providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    callProviderMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    approval: Schema.optionalKey(
      Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'type',
          'toolCallId',
          'title',
          'state',
          'input',
          'providerExecuted',
          'callProviderMetadata',
          'approval',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Tool part in output-denied state (tool was denied, terminal state).' })

export type ToolOutputDeniedPart = Schema.Schema.Type<typeof ToolOutputDeniedPartSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema =
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('dynamic-tool').pipe(
        Schema.withDecodingDefault(Effect.succeed('dynamic-tool')),
      ),
      toolName: Schema.String,
      toolCallId: Schema.String,
      title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      state: Schema.Literal('input-streaming').pipe(
        Schema.withDecodingDefault(Effect.succeed('input-streaming')),
      ),
      input: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
      rawInput: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
      callProviderMetadata: Schema.optionalKey(
        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
      ),
      approval: Schema.optionalKey(
        Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'type',
            'toolName',
            'toolCallId',
            'title',
            'state',
            'input',
            'rawInput',
            'providerExecuted',
            'callProviderMetadata',
            'approval',
          ].includes(key),
        ),
      ),
    )
    .annotate({ description: 'Dynamic tool part in input-streaming state.' })

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPart =
  Schema.Schema.Type<
    typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema
  >

export const DynamicToolInputAvailablePartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('dynamic-tool').pipe(
      Schema.withDecodingDefault(Effect.succeed('dynamic-tool')),
    ),
    toolName: Schema.String,
    toolCallId: Schema.String,
    title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    state: Schema.Literal('input-available').pipe(
      Schema.withDecodingDefault(Effect.succeed('input-available')),
    ),
    input: Schema.Unknown,
    providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    callProviderMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    approval: Schema.optionalKey(
      Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'type',
          'toolName',
          'toolCallId',
          'title',
          'state',
          'input',
          'providerExecuted',
          'callProviderMetadata',
          'approval',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Dynamic tool part in input-available state.' })

export type DynamicToolInputAvailablePart = Schema.Schema.Type<
  typeof DynamicToolInputAvailablePartSchema
>

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema =
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('dynamic-tool').pipe(
        Schema.withDecodingDefault(Effect.succeed('dynamic-tool')),
      ),
      toolName: Schema.String,
      toolCallId: Schema.String,
      title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      state: Schema.Literal('output-available').pipe(
        Schema.withDecodingDefault(Effect.succeed('output-available')),
      ),
      input: Schema.Unknown,
      output: Schema.Unknown,
      providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
      callProviderMetadata: Schema.optionalKey(
        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
      ),
      resultProviderMetadata: Schema.optionalKey(
        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
      ),
      preliminary: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
      approval: Schema.optionalKey(
        Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'type',
            'toolName',
            'toolCallId',
            'title',
            'state',
            'input',
            'output',
            'providerExecuted',
            'callProviderMetadata',
            'resultProviderMetadata',
            'preliminary',
            'approval',
          ].includes(key),
        ),
      ),
    )
    .annotate({ description: 'Dynamic tool part in output-available state.' })

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePart =
  Schema.Schema.Type<
    typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema
  >

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema =
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('dynamic-tool').pipe(
        Schema.withDecodingDefault(Effect.succeed('dynamic-tool')),
      ),
      toolName: Schema.String,
      toolCallId: Schema.String,
      title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      state: Schema.Literal('output-error').pipe(
        Schema.withDecodingDefault(Effect.succeed('output-error')),
      ),
      input: Schema.Unknown,
      errorText: Schema.String,
      providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
      callProviderMetadata: Schema.optionalKey(
        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
      ),
      resultProviderMetadata: Schema.optionalKey(
        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
      ),
      approval: Schema.optionalKey(
        Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'type',
            'toolName',
            'toolCallId',
            'title',
            'state',
            'input',
            'errorText',
            'providerExecuted',
            'callProviderMetadata',
            'resultProviderMetadata',
            'approval',
          ].includes(key),
        ),
      ),
    )
    .annotate({ description: 'Dynamic tool part in output-error state.' })

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPart =
  Schema.Schema.Type<
    typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema
  >

export const DynamicToolApprovalRequestedPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('dynamic-tool').pipe(
      Schema.withDecodingDefault(Effect.succeed('dynamic-tool')),
    ),
    toolName: Schema.String,
    toolCallId: Schema.String,
    title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    state: Schema.Literal('approval-requested').pipe(
      Schema.withDecodingDefault(Effect.succeed('approval-requested')),
    ),
    input: Schema.Unknown,
    providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    callProviderMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    approval: Schema.optionalKey(
      Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'type',
          'toolName',
          'toolCallId',
          'title',
          'state',
          'input',
          'providerExecuted',
          'callProviderMetadata',
          'approval',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Dynamic tool part in approval-requested state (awaiting user decision).',
  })

export type DynamicToolApprovalRequestedPart = Schema.Schema.Type<
  typeof DynamicToolApprovalRequestedPartSchema
>

export const DynamicToolApprovalRespondedPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('dynamic-tool').pipe(
      Schema.withDecodingDefault(Effect.succeed('dynamic-tool')),
    ),
    toolName: Schema.String,
    toolCallId: Schema.String,
    title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    state: Schema.Literal('approval-responded').pipe(
      Schema.withDecodingDefault(Effect.succeed('approval-responded')),
    ),
    input: Schema.Unknown,
    providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    callProviderMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    approval: Schema.optionalKey(
      Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'type',
          'toolName',
          'toolCallId',
          'title',
          'state',
          'input',
          'providerExecuted',
          'callProviderMetadata',
          'approval',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Dynamic tool part in approval-responded state (user approved/denied, execution pending).',
  })

export type DynamicToolApprovalRespondedPart = Schema.Schema.Type<
  typeof DynamicToolApprovalRespondedPartSchema
>

export const DynamicToolOutputDeniedPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('dynamic-tool').pipe(
      Schema.withDecodingDefault(Effect.succeed('dynamic-tool')),
    ),
    toolName: Schema.String,
    toolCallId: Schema.String,
    title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    state: Schema.Literal('output-denied').pipe(
      Schema.withDecodingDefault(Effect.succeed('output-denied')),
    ),
    input: Schema.Unknown,
    providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    callProviderMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    approval: Schema.optionalKey(
      Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'type',
          'toolName',
          'toolCallId',
          'title',
          'state',
          'input',
          'providerExecuted',
          'callProviderMetadata',
          'approval',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Dynamic tool part in output-denied state (tool was denied, terminal state).',
  })

export type DynamicToolOutputDeniedPart = Schema.Schema.Type<
  typeof DynamicToolOutputDeniedPartSchema
>

export const SourceUrlUIPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('source-url').pipe(
      Schema.withDecodingDefault(Effect.succeed('source-url')),
    ),
    sourceId: Schema.String,
    url: Schema.String,
    title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    providerMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'sourceId', 'url', 'title', 'providerMetadata'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A source part of a message.' })

export type SourceUrlUIPart = Schema.Schema.Type<typeof SourceUrlUIPartSchema>

export const SourceDocumentUIPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('source-document').pipe(
      Schema.withDecodingDefault(Effect.succeed('source-document')),
    ),
    sourceId: Schema.String,
    mediaType: Schema.String,
    title: Schema.String,
    filename: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    providerMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'sourceId', 'mediaType', 'title', 'filename', 'providerMetadata'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A document source part of a message.' })

export type SourceDocumentUIPart = Schema.Schema.Type<typeof SourceDocumentUIPartSchema>

export const FileUIPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('file').pipe(Schema.withDecodingDefault(Effect.succeed('file'))),
    mediaType: Schema.String,
    filename: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    url: Schema.String,
    providerMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'mediaType', 'filename', 'url', 'providerMetadata'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A file part of a message.' })

export type FileUIPart = Schema.Schema.Type<typeof FileUIPartSchema>

export const DataUIPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.check(Schema.isPattern(/^data-/)),
    id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    data: Schema.Unknown,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'id', 'data'].includes(key)),
    ),
  )
  .annotate({ description: 'Data part with dynamic type based on data name.' })

export type DataUIPart = Schema.Schema.Type<typeof DataUIPartSchema>

export const StepStartUIPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('step-start').pipe(
      Schema.withDecodingDefault(Effect.succeed('step-start')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
  .annotate({ description: 'A step boundary part of a message.' })

export type StepStartUIPart = Schema.Schema.Type<typeof StepStartUIPartSchema>

export const PhoenixUIMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    role: Schema.Literals(['system', 'user', 'assistant']),
    metadata: Schema.optionalKey(Schema.Union([MessageMetadataSchema, Schema.Null])),
    parts: Schema.Array(
      Schema.Union([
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'role', 'metadata', 'parts'].includes(key)),
    ),
  )
  .annotate({ description: '``UIMessage`` with metadata narrowed to the Phoenix wire shapes.' })

export type PhoenixUIMessage = Schema.Schema.Type<typeof PhoenixUIMessageSchema>

export const ToolApprovalSchema = Schema.Struct({
  toolCallId: Schema.String,
  approved: Schema.Boolean.annotate({ description: 'Whether the user approved the tool call.' }),
}).annotate({ description: "A user's response to a tool call awaiting approval." })

export type ToolApproval = Schema.Schema.Type<typeof ToolApprovalSchema>

export const ChatRequestCredentialSchema = Schema.Struct({
  key: Schema.Literal('GITHUB_PERSONAL_ACCESS_TOKEN').annotate({
    description: "The credential's secret-key name.",
  }),
  value: Schema.String.annotate({ writeOnly: true }),
}).annotate({
  description:
    'One client-held credential riding the request for the duration of a turn.\n\nThe value is ephemeral: it is injected server-side as transport auth for\nthe matching integration and is never persisted, traced, or echoed. It is\ntop-level on the request body — never part of the message — so it cannot\nreach the session transcript.',
})

export type ChatRequestCredential = Schema.Schema.Type<typeof ChatRequestCredentialSchema>

export const ChatRequestBodySchema = Schema.Struct({
  headless: Schema.Boolean.annotate({
    description:
      'Whether a headless client (terminal or scripted) is driving the turn, as opposed to the browser assistant. Selects the agent configuration the turn runs on.',
  }),
  contexts: Schema.optionalKey(Schema.Array(ChatContextSchema)),
  editPermission: Schema.Literals(['manual', 'bypass']).pipe(
    Schema.withDecodingDefault(Effect.succeed('manual')),
  ),
  requestedSkills: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Skills the user explicitly requested via the prompt's slash-command affordance. The server force-loads each available skill by injecting a synthetic load_skill tool call/result at the tail of the message history. Unknown or context-unavailable names are ignored.",
    }),
  ),
  model: AgentModelSelectionSchema.annotate({
    description:
      "The model the client believes the session is set to. This is a precondition, not an instruction: the turn always runs on the session's persisted selection, and a mismatch is rejected with HTTP 409 and code ``agent_session_model_stale`` rather than silently running on — or switching to — an unexpected model. Change the session's model with ``PATCH .../agent_sessions/{session_id}``.",
  }),
  trigger: Schema.Literal('submit-message').pipe(
    Schema.withDecodingDefault(Effect.succeed('submit-message')),
  ),
  id: Schema.String,
  message: Schema.optionalKey(
    Schema.Union([PhoenixUIMessageSchema, Schema.Null]).annotate({
      description:
        "The turn's new user message to append. May be omitted for client-tool continuation, where ``toolOutputs`` resolve the trailing assistant message's pending tool calls instead.",
    }),
  ),
  toolOutputs: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
      ]),
    ).annotate({
      description:
        "Client-executed tool results for pending tool calls on the transcript's trailing assistant message, matched by ``toolCallId``. Submitted alone they continue the assistant turn; submitted with ``message`` they resolve dangling tool calls before the new user turn runs.",
    }),
  ),
  toolApprovals: Schema.optionalKey(
    Schema.Array(ToolApprovalSchema).annotate({
      description:
        'Responses to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Cannot be combined with ``message``.',
    }),
  ),
  lastMessageId: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'The id of the last transcript message the client has rendered, used for optimistic concurrency. Omit when the session has no messages; required (and validated against the persisted transcript) once it does. On mismatch the server rejects the send with HTTP 409 and code ``agent_session_messages_stale`` — the client should refetch the session before retrying.',
    }),
  ),
  credentials: Schema.optionalKey(
    Schema.Array(ChatRequestCredentialSchema).annotate({
      description:
        "Client-held credentials for optional integrations (e.g. the user's own GitHub personal access token under the key ``GITHUB_PERSONAL_ACCESS_TOKEN``), used only for the duration of the turn and never persisted. Unknown keys are rejected.",
    }),
  ),
  recordLocalTraces: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  exportRemoteTraces: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  instrumentUserId: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
    },
  ),
}).annotate({ description: 'Assistant chat submit request payload.' })

export type ChatRequestBody = Schema.Schema.Type<typeof ChatRequestBodySchema>

export const CompactAgentSessionRequestBodySchema = Schema.Struct({
  model: AgentModelSelectionSchema.annotate({
    description:
      "The model the client believes the session is set to. As on the chat route this is a precondition: the summary is generated with the session's persisted selection, and a mismatch is rejected with HTTP 409 and code ``agent_session_model_stale``.",
  }),
}).annotate({ description: 'Request a model-generated checkpoint for a persisted conversation.' })

export type CompactAgentSessionRequestBody = Schema.Schema.Type<
  typeof CompactAgentSessionRequestBodySchema
>

export const CompactAgentSessionResponseBodySchema = Schema.Struct({
  data: PhoenixUIMessageSchema,
}).annotate({
  description:
    "The checkpoint message this request created. A 200 always means a new\ncheckpoint was persisted; every other outcome is an HTTP 409 whose body's\n``code`` says why (see ``AgentSessionConflictError``).",
})

export type CompactAgentSessionResponseBody = Schema.Schema.Type<
  typeof CompactAgentSessionResponseBodySchema
>

export const ContinuousAnnotationConfigDataSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.Literal('CONTINUOUS'),
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  optimization_direction: OptimizationDirectionSchema,
  lower_bound: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  upper_bound: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
})

export type ContinuousAnnotationConfigData = Schema.Schema.Type<
  typeof ContinuousAnnotationConfigDataSchema
>

export const CreateAgentSessionRequestBodySchema = Schema.Struct({
  model: AgentModelSelectionSchema,
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({ description: 'Optional initial title.' }),
  is_ephemeral: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the session should expire after a period of inactivity.',
  }),
}).annotate({ description: 'Request body for creating a persisted agent session.' })

export type CreateAgentSessionRequestBody = Schema.Schema.Type<
  typeof CreateAgentSessionRequestBodySchema
>

export const CreatedAgentSessionSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: "The session's GlobalID — the ``session_id`` the chat route expects.",
  }),
})

export type CreatedAgentSession = Schema.Schema.Type<typeof CreatedAgentSessionSchema>

export const CreateAgentSessionResponseBodySchema = Schema.Struct({
  data: CreatedAgentSessionSchema,
})

export type CreateAgentSessionResponseBody = Schema.Schema.Type<
  typeof CreateAgentSessionResponseBodySchema
>

export const FreeformAnnotationConfigDataSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.Literal('FREEFORM'),
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  optimization_direction: Schema.optionalKey(
    Schema.Union([OptimizationDirectionSchema, Schema.Null]),
  ),
  threshold: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  lower_bound: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  upper_bound: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
})

export type FreeformAnnotationConfigData = Schema.Schema.Type<
  typeof FreeformAnnotationConfigDataSchema
>

export const CreateAnnotationConfigDataSchema = Schema.Union([
  (() => {
    const M0 = CategoricalAnnotationConfigDataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('CATEGORICAL') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = ContinuousAnnotationConfigDataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('CONTINUOUS') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = FreeformAnnotationConfigDataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('FREEFORM') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
])

export type CreateAnnotationConfigData = Schema.Schema.Type<typeof CreateAnnotationConfigDataSchema>

export const CreateAnnotationConfigResponseBodySchema = Schema.Struct({
  data: Schema.Union([
    (() => {
      const M0 = CategoricalAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('CATEGORICAL') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = ContinuousAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('CONTINUOUS') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = FreeformAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('FREEFORM') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type CreateAnnotationConfigResponseBody = Schema.Schema.Type<
  typeof CreateAnnotationConfigResponseBodySchema
>

export const CreateApiKeyRequestBodySchema = Schema.Struct({ data: ApiKeyDataSchema })

export type CreateApiKeyRequestBody = Schema.Schema.Type<typeof CreateApiKeyRequestBodySchema>

export const CreatedApiKeySchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expires_at: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]),
  ),
  key: Schema.String.annotate({
    description:
      'The API key. This is the only time it is returned; it cannot be recovered from the listing endpoints.',
  }),
})

export type CreatedApiKey = Schema.Schema.Type<typeof CreatedApiKeySchema>

export const CreateApiKeyResponseBodySchema = Schema.Struct({ data: CreatedApiKeySchema })

export type CreateApiKeyResponseBody = Schema.Schema.Type<typeof CreateApiKeyResponseBodySchema>

export const CreateChatCompletionRequestBodySchema = Schema.Struct({
  model: Schema.String.annotate({
    description:
      "Model must be '{provider}:{model_name}' for a built-in provider (one of anthropic, aws, azure_openai, cerebras, deepseek, fireworks, google, groq, meta, minimax, moonshot, ollama, openai, perplexity, together, xai, zai) or 'custom:{provider_id}:{model_name}' for a stored custom provider, e.g. 'openai:gpt-4o' or 'anthropic:claude-sonnet-4-5'.",
  }),
  messages: Schema.Array(ChatCompletionRequestMessageSchema).check(Schema.isMinLength(1)),
  stream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  temperature: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  top_p: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  max_tokens: Schema.optionalKey(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null])),
  max_completion_tokens: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
  ),
  stop: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String), Schema.Null])),
  frequency_penalty: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  presence_penalty: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  seed: Schema.optionalKey(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null])),
  n: Schema.optionalKey(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null])),
  stream_options: Schema.optionalKey(
    Schema.Union([ChatCompletionStreamOptionsSchema, Schema.Null]),
  ),
  tools: Schema.optionalKey(Schema.Union([Schema.Array(Schema.Unknown), Schema.Null])),
  tool_choice: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
  response_format: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
}).annotate({
  jsonSchemaExamples: [
    {
      messages: [
        { content: 'You are a helpful assistant.', role: 'system' },
        { content: 'Say hello.', role: 'user' },
      ],
      model: 'openai:gpt-4o',
    },
  ],
})

export type CreateChatCompletionRequestBody = Schema.Schema.Type<
  typeof CreateChatCompletionRequestBodySchema
>

export const CreateDatasetLabelRequestBodySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The name of the dataset label' }),
  color: Schema.String.check(Schema.isPattern(/^#([0-9a-f]{6})$/)).annotate({
    description: "A lowercase hex color code (e.g. '#00cc88') used to display the label",
  }),
  description: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'An optional description of the dataset label',
    }),
  ),
})

export type CreateDatasetLabelRequestBody = Schema.Schema.Type<
  typeof CreateDatasetLabelRequestBodySchema
>

export const CreateDatasetLabelResponseBodySchema = Schema.Struct({ data: DatasetLabelSchema })

export type CreateDatasetLabelResponseBody = Schema.Schema.Type<
  typeof CreateDatasetLabelResponseBodySchema
>

export const CreateDatasetSplitRequestBodySchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'A unique name for the split.' }),
  description: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'An optional description of the split.',
    }),
  ),
  color: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'An optional hex color for the split (e.g. #33c5e8). Omit for a default.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Arbitrary JSON metadata for the split.' }),
  ),
  example_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional dataset example identifiers (GlobalIDs or user-provided IDs) to seed the split with. Each example must belong to this dataset. Omit to create an empty split.',
    }),
  ),
})

export type CreateDatasetSplitRequestBody = Schema.Schema.Type<
  typeof CreateDatasetSplitRequestBodySchema
>

export const DatasetSplitSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.Union([Schema.String, Schema.Null]),
  color: Schema.String,
  metadata: Schema.Unknown,
  example_count: Schema.Number.check(Schema.isInt()),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type DatasetSplit = Schema.Schema.Type<typeof DatasetSplitSchema>

export const CreateDatasetSplitResponseBodySchema = Schema.Struct({ data: DatasetSplitSchema })

export type CreateDatasetSplitResponseBody = Schema.Schema.Type<
  typeof CreateDatasetSplitResponseBodySchema
>

export const CreateExperimentRequestBodySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Name of the experiment (if omitted, a random name will be generated)',
    }),
  ),
  description: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'An optional description of the experiment',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Null]).annotate({
      description: 'Metadata for the experiment',
    }),
  ),
  version_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'ID of the dataset version over which the experiment will be run (if omitted, the latest version will be used)',
    }),
  ),
  splits: Schema.optionalKey(
    Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
      description: 'List of dataset split identifiers (GlobalIDs or names) to filter by',
    }),
  ),
  repetitions: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description: 'Number of times the experiment should be repeated for each example',
    }),
}).annotate({ description: 'Details of the experiment to be created' })

export type CreateExperimentRequestBody = Schema.Schema.Type<
  typeof CreateExperimentRequestBodySchema
>

export const ExperimentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the experiment' }),
  dataset_id: Schema.String.annotate({
    description: 'The ID of the dataset associated with the experiment',
  }),
  dataset_version_id: Schema.String.annotate({
    description: 'The ID of the dataset version associated with the experiment',
  }),
  name: Schema.String.annotate({ description: 'The name of the experiment' }),
  description: Schema.Union([Schema.String, Schema.Null]).annotate({
    description: 'The description of the experiment',
  }),
  repetitions: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
    description: 'Number of times the experiment is repeated',
  }),
  metadata: Schema.Unknown.annotate({ description: 'Metadata of the experiment' }),
  project_name: Schema.Union([Schema.String, Schema.Null]).annotate({
    description: 'The name of the project associated with the experiment',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The creation timestamp of the experiment' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The last update timestamp of the experiment' }),
  example_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of examples in the experiment',
  }),
  successful_run_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of successful runs in the experiment',
  }),
  failed_run_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of failed runs in the experiment',
  }),
  missing_run_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of missing (not yet executed) runs in the experiment',
  }),
})

export type Experiment = Schema.Schema.Type<typeof ExperimentSchema>

export const CreateExperimentResponseBodySchema = Schema.Struct({ data: ExperimentSchema })

export type CreateExperimentResponseBody = Schema.Schema.Type<
  typeof CreateExperimentResponseBodySchema
>

export const CreateExperimentRunRequestBodySchema = Schema.Struct({
  dataset_example_id: Schema.String.annotate({
    description: 'The ID of the dataset example used in the experiment run',
  }),
  output: Schema.Unknown.annotate({ description: 'The output of the experiment task' }),
  repetition_number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
    description: 'The repetition number of the experiment run',
  }),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The start time of the experiment run' }),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The end time of the experiment run' }),
  trace_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'The ID of the corresponding trace (if one exists)',
    }),
  ),
  error: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Optional error message if the experiment run encountered an error',
    }),
  ),
})

export type CreateExperimentRunRequestBody = Schema.Schema.Type<
  typeof CreateExperimentRunRequestBodySchema
>

export const CreateExperimentRunResponseBodyDataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the newly created experiment run' }),
})

export type CreateExperimentRunResponseBodyData = Schema.Schema.Type<
  typeof CreateExperimentRunResponseBodyDataSchema
>

export const CreateExperimentRunResponseBodySchema = Schema.Struct({
  data: CreateExperimentRunResponseBodyDataSchema,
})

export type CreateExperimentRunResponseBody = Schema.Schema.Type<
  typeof CreateExperimentRunResponseBodySchema
>

export const CreateProjectRequestBodySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
})

export type CreateProjectRequestBody = Schema.Schema.Type<typeof CreateProjectRequestBodySchema>

export const ProjectSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  id: Schema.String,
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const CreateProjectResponseBodySchema = Schema.Struct({ data: ProjectSchema })

export type CreateProjectResponseBody = Schema.Schema.Type<typeof CreateProjectResponseBodySchema>

export const IdentifierSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9]([_a-z0-9-]*[a-z0-9])?$/),
)

export type Identifier = Schema.Schema.Type<typeof IdentifierSchema>

export const PromptDataSchema = Schema.Struct({
  name: IdentifierSchema,
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  source_prompt_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  metadata: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
})

export type PromptData = Schema.Schema.Type<typeof PromptDataSchema>

export const TextContentPartSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('text'), text: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'text'].includes(key))),
)

export type TextContentPart = Schema.Schema.Type<typeof TextContentPartSchema>

export const ToolCallFunctionSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('function'),
    name: Schema.String,
    arguments: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'name', 'arguments'].includes(key)),
  ),
)

export type ToolCallFunction = Schema.Schema.Type<typeof ToolCallFunctionSchema>

export const ToolCallContentPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('tool_call'),
    tool_call_id: Schema.String,
    tool_call: Schema.Union([
      (() => {
        const M0 = ToolCallFunctionSchema
        const M1 = Schema.Struct({ type: Schema.Literal('function') })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    Object.keys(input).every((key) => ['type', 'tool_call_id', 'tool_call'].includes(key)),
  ),
)

export type ToolCallContentPart = Schema.Schema.Type<typeof ToolCallContentPartSchema>

export const ToolResultContentPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('tool_result'),
    tool_call_id: Schema.String,
    tool_result: Schema.Union([
      Schema.Boolean,
      Schema.Number.check(Schema.isInt()),
      Schema.Number,
      Schema.String,
      Schema.Unknown,
      Schema.Array(Schema.Unknown),
      Schema.Null,
    ]),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'tool_call_id', 'tool_result'].includes(key)),
  ),
)

export type ToolResultContentPart = Schema.Schema.Type<typeof ToolResultContentPartSchema>

export const PromptMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    role: Schema.Literals(['user', 'assistant', 'model', 'ai', 'tool', 'system', 'developer']),
    content: Schema.Union([
      Schema.String,
      Schema.Array(
        Schema.Union([
          (() => {
            const M0 = TextContentPartSchema
            const M1 = Schema.Struct({ type: Schema.Literal('text') })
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
            const M0 = ToolCallContentPartSchema
            const M1 = Schema.Struct({ type: Schema.Literal('tool_call') })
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
            const M0 = ToolResultContentPartSchema
            const M1 = Schema.Struct({ type: Schema.Literal('tool_result') })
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
      ).check(Schema.isMinLength(1)),
    ]),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['role', 'content'].includes(key)),
  ),
)

export type PromptMessage = Schema.Schema.Type<typeof PromptMessageSchema>

export const PromptChatTemplateSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('chat'), messages: Schema.Array(PromptMessageSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'messages'].includes(key)),
  ),
)

export type PromptChatTemplate = Schema.Schema.Type<typeof PromptChatTemplateSchema>

export const PromptStringTemplateSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('string'), template: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'template'].includes(key)),
  ),
)

export type PromptStringTemplate = Schema.Schema.Type<typeof PromptStringTemplateSchema>

export const PromptTemplateTypeSchema = Schema.Literals(['STR', 'CHAT'])

export type PromptTemplateType = Schema.Schema.Type<typeof PromptTemplateTypeSchema>

export const PromptTemplateFormatSchema = Schema.Literals(['MUSTACHE', 'F_STRING', 'NONE'])

export type PromptTemplateFormat = Schema.Schema.Type<typeof PromptTemplateFormatSchema>

export const PromptOpenAIInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    temperature: Schema.optionalKey(Schema.Number),
    max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    max_completion_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    frequency_penalty: Schema.optionalKey(Schema.Number),
    presence_penalty: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    seed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    stop: Schema.optionalKey(Schema.Array(Schema.String)),
    reasoning_effort: Schema.optionalKey(
      Schema.Literals(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    ),
    extra_body: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'temperature',
        'max_tokens',
        'max_completion_tokens',
        'frequency_penalty',
        'presence_penalty',
        'top_p',
        'seed',
        'stop',
        'reasoning_effort',
        'extra_body',
      ].includes(key),
    ),
  ),
)

export type PromptOpenAIInvocationParametersContent = Schema.Schema.Type<
  typeof PromptOpenAIInvocationParametersContentSchema
>

export const PromptOpenAIInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('openai'),
    openai: PromptOpenAIInvocationParametersContentSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'openai'].includes(key))),
)

export type PromptOpenAIInvocationParameters = Schema.Schema.Type<
  typeof PromptOpenAIInvocationParametersSchema
>

export const PromptAzureOpenAIInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    temperature: Schema.optionalKey(Schema.Number),
    max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    max_completion_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    frequency_penalty: Schema.optionalKey(Schema.Number),
    presence_penalty: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    seed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    stop: Schema.optionalKey(Schema.Array(Schema.String)),
    reasoning_effort: Schema.optionalKey(
      Schema.Literals(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    ),
    extra_body: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'temperature',
        'max_tokens',
        'max_completion_tokens',
        'frequency_penalty',
        'presence_penalty',
        'top_p',
        'seed',
        'stop',
        'reasoning_effort',
        'extra_body',
      ].includes(key),
    ),
  ),
)

export type PromptAzureOpenAIInvocationParametersContent = Schema.Schema.Type<
  typeof PromptAzureOpenAIInvocationParametersContentSchema
>

export const PromptAzureOpenAIInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('azure_openai'),
    azure_openai: PromptAzureOpenAIInvocationParametersContentSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'azure_openai'].includes(key)),
  ),
)

export type PromptAzureOpenAIInvocationParameters = Schema.Schema.Type<
  typeof PromptAzureOpenAIInvocationParametersSchema
>

export const PromptAnthropicOutputConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    effort: Schema.optionalKey(Schema.Literals(['low', 'medium', 'high', 'xhigh', 'max'])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['effort'].includes(key))))

export type PromptAnthropicOutputConfig = Schema.Schema.Type<
  typeof PromptAnthropicOutputConfigSchema
>

export const PromptAnthropicThinkingConfigDisabledSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('disabled') }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))

export type PromptAnthropicThinkingConfigDisabled = Schema.Schema.Type<
  typeof PromptAnthropicThinkingConfigDisabledSchema
>

export const PromptAnthropicThinkingConfigEnabledSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('enabled'),
    budget_tokens: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1024)),
    display: Schema.optionalKey(Schema.Literals(['summarized', 'omitted'])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'budget_tokens', 'display'].includes(key)),
  ),
)

export type PromptAnthropicThinkingConfigEnabled = Schema.Schema.Type<
  typeof PromptAnthropicThinkingConfigEnabledSchema
>

export const PromptAnthropicThinkingConfigAdaptiveSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('adaptive'),
    display: Schema.optionalKey(Schema.Literals(['summarized', 'omitted'])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'display'].includes(key)),
  ),
)

export type PromptAnthropicThinkingConfigAdaptive = Schema.Schema.Type<
  typeof PromptAnthropicThinkingConfigAdaptiveSchema
>

export const PromptAnthropicInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    max_tokens: Schema.Number.check(Schema.isInt()),
    temperature: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    stop_sequences: Schema.optionalKey(Schema.Array(Schema.String)),
    output_config: Schema.optionalKey(PromptAnthropicOutputConfigSchema),
    thinking: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = PromptAnthropicThinkingConfigDisabledSchema
          const M1 = Schema.Struct({ type: Schema.Literal('disabled') })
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
          const M0 = PromptAnthropicThinkingConfigEnabledSchema
          const M1 = Schema.Struct({ type: Schema.Literal('enabled') })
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
          const M0 = PromptAnthropicThinkingConfigAdaptiveSchema
          const M1 = Schema.Struct({ type: Schema.Literal('adaptive') })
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
    extra_body: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'max_tokens',
        'temperature',
        'top_p',
        'stop_sequences',
        'output_config',
        'thinking',
        'extra_body',
      ].includes(key),
    ),
  ),
)

export type PromptAnthropicInvocationParametersContent = Schema.Schema.Type<
  typeof PromptAnthropicInvocationParametersContentSchema
>

export const PromptAnthropicInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('anthropic'),
    anthropic: PromptAnthropicInvocationParametersContentSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'anthropic'].includes(key)),
  ),
)

export type PromptAnthropicInvocationParameters = Schema.Schema.Type<
  typeof PromptAnthropicInvocationParametersSchema
>

export const PromptGoogleThinkingConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    thinking_budget: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    thinking_level: Schema.optionalKey(Schema.Literals(['minimal', 'low', 'medium', 'high'])),
    include_thoughts: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['thinking_budget', 'thinking_level', 'include_thoughts'].includes(key),
    ),
  ),
)

export type PromptGoogleThinkingConfig = Schema.Schema.Type<typeof PromptGoogleThinkingConfigSchema>

export const PromptGoogleInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    temperature: Schema.optionalKey(Schema.Number),
    max_output_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    stop_sequences: Schema.optionalKey(Schema.Array(Schema.String)),
    presence_penalty: Schema.optionalKey(Schema.Number),
    frequency_penalty: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    top_k: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    thinking_config: Schema.optionalKey(PromptGoogleThinkingConfigSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'temperature',
        'max_output_tokens',
        'stop_sequences',
        'presence_penalty',
        'frequency_penalty',
        'top_p',
        'top_k',
        'thinking_config',
      ].includes(key),
    ),
  ),
)

export type PromptGoogleInvocationParametersContent = Schema.Schema.Type<
  typeof PromptGoogleInvocationParametersContentSchema
>

export const PromptGoogleInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('google'),
    google: PromptGoogleInvocationParametersContentSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'google'].includes(key))),
)

export type PromptGoogleInvocationParameters = Schema.Schema.Type<
  typeof PromptGoogleInvocationParametersSchema
>

export const PromptDeepSeekInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    temperature: Schema.optionalKey(Schema.Number),
    max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    max_completion_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    frequency_penalty: Schema.optionalKey(Schema.Number),
    presence_penalty: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    seed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    stop: Schema.optionalKey(Schema.Array(Schema.String)),
    reasoning_effort: Schema.optionalKey(
      Schema.Literals(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    ),
    extra_body: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'temperature',
        'max_tokens',
        'max_completion_tokens',
        'frequency_penalty',
        'presence_penalty',
        'top_p',
        'seed',
        'stop',
        'reasoning_effort',
        'extra_body',
      ].includes(key),
    ),
  ),
)

export type PromptDeepSeekInvocationParametersContent = Schema.Schema.Type<
  typeof PromptDeepSeekInvocationParametersContentSchema
>

export const PromptDeepSeekInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('deepseek'),
    deepseek: PromptDeepSeekInvocationParametersContentSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'deepseek'].includes(key)),
  ),
)

export type PromptDeepSeekInvocationParameters = Schema.Schema.Type<
  typeof PromptDeepSeekInvocationParametersSchema
>

export const PromptXAIInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    temperature: Schema.optionalKey(Schema.Number),
    max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    max_completion_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    frequency_penalty: Schema.optionalKey(Schema.Number),
    presence_penalty: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    seed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    stop: Schema.optionalKey(Schema.Array(Schema.String)),
    reasoning_effort: Schema.optionalKey(
      Schema.Literals(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    ),
    extra_body: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'temperature',
        'max_tokens',
        'max_completion_tokens',
        'frequency_penalty',
        'presence_penalty',
        'top_p',
        'seed',
        'stop',
        'reasoning_effort',
        'extra_body',
      ].includes(key),
    ),
  ),
)

export type PromptXAIInvocationParametersContent = Schema.Schema.Type<
  typeof PromptXAIInvocationParametersContentSchema
>

export const PromptXAIInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('xai'), xai: PromptXAIInvocationParametersContentSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'xai'].includes(key))),
)

export type PromptXAIInvocationParameters = Schema.Schema.Type<
  typeof PromptXAIInvocationParametersSchema
>

export const PromptOllamaInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    temperature: Schema.optionalKey(Schema.Number),
    max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    max_completion_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    frequency_penalty: Schema.optionalKey(Schema.Number),
    presence_penalty: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    seed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    stop: Schema.optionalKey(Schema.Array(Schema.String)),
    reasoning_effort: Schema.optionalKey(
      Schema.Literals(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    ),
    extra_body: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'temperature',
        'max_tokens',
        'max_completion_tokens',
        'frequency_penalty',
        'presence_penalty',
        'top_p',
        'seed',
        'stop',
        'reasoning_effort',
        'extra_body',
      ].includes(key),
    ),
  ),
)

export type PromptOllamaInvocationParametersContent = Schema.Schema.Type<
  typeof PromptOllamaInvocationParametersContentSchema
>

export const PromptOllamaInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('ollama'),
    ollama: PromptOllamaInvocationParametersContentSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'ollama'].includes(key))),
)

export type PromptOllamaInvocationParameters = Schema.Schema.Type<
  typeof PromptOllamaInvocationParametersSchema
>

export const PromptAwsInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    temperature: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    stop_sequences: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['max_tokens', 'temperature', 'top_p', 'stop_sequences'].includes(key),
    ),
  ),
)

export type PromptAwsInvocationParametersContent = Schema.Schema.Type<
  typeof PromptAwsInvocationParametersContentSchema
>

export const PromptAwsInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('aws'), aws: PromptAwsInvocationParametersContentSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'aws'].includes(key))),
)

export type PromptAwsInvocationParameters = Schema.Schema.Type<
  typeof PromptAwsInvocationParametersSchema
>

export const PromptCerebrasInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    temperature: Schema.optionalKey(Schema.Number),
    max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    max_completion_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    frequency_penalty: Schema.optionalKey(Schema.Number),
    presence_penalty: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    seed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    stop: Schema.optionalKey(Schema.Array(Schema.String)),
    reasoning_effort: Schema.optionalKey(
      Schema.Literals(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    ),
    extra_body: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'temperature',
        'max_tokens',
        'max_completion_tokens',
        'frequency_penalty',
        'presence_penalty',
        'top_p',
        'seed',
        'stop',
        'reasoning_effort',
        'extra_body',
      ].includes(key),
    ),
  ),
)

export type PromptCerebrasInvocationParametersContent = Schema.Schema.Type<
  typeof PromptCerebrasInvocationParametersContentSchema
>

export const PromptCerebrasInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('cerebras'),
    cerebras: PromptCerebrasInvocationParametersContentSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'cerebras'].includes(key)),
  ),
)

export type PromptCerebrasInvocationParameters = Schema.Schema.Type<
  typeof PromptCerebrasInvocationParametersSchema
>

export const PromptFireworksInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    temperature: Schema.optionalKey(Schema.Number),
    max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    max_completion_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    frequency_penalty: Schema.optionalKey(Schema.Number),
    presence_penalty: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    seed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    stop: Schema.optionalKey(Schema.Array(Schema.String)),
    reasoning_effort: Schema.optionalKey(
      Schema.Literals(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    ),
    extra_body: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'temperature',
        'max_tokens',
        'max_completion_tokens',
        'frequency_penalty',
        'presence_penalty',
        'top_p',
        'seed',
        'stop',
        'reasoning_effort',
        'extra_body',
      ].includes(key),
    ),
  ),
)

export type PromptFireworksInvocationParametersContent = Schema.Schema.Type<
  typeof PromptFireworksInvocationParametersContentSchema
>

export const PromptFireworksInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('fireworks'),
    fireworks: PromptFireworksInvocationParametersContentSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'fireworks'].includes(key)),
  ),
)

export type PromptFireworksInvocationParameters = Schema.Schema.Type<
  typeof PromptFireworksInvocationParametersSchema
>

export const PromptGroqInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    temperature: Schema.optionalKey(Schema.Number),
    max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    max_completion_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    frequency_penalty: Schema.optionalKey(Schema.Number),
    presence_penalty: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    seed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    stop: Schema.optionalKey(Schema.Array(Schema.String)),
    reasoning_effort: Schema.optionalKey(
      Schema.Literals(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    ),
    extra_body: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'temperature',
        'max_tokens',
        'max_completion_tokens',
        'frequency_penalty',
        'presence_penalty',
        'top_p',
        'seed',
        'stop',
        'reasoning_effort',
        'extra_body',
      ].includes(key),
    ),
  ),
)

export type PromptGroqInvocationParametersContent = Schema.Schema.Type<
  typeof PromptGroqInvocationParametersContentSchema
>

export const PromptGroqInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('groq'),
    groq: PromptGroqInvocationParametersContentSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'groq'].includes(key))),
)

export type PromptGroqInvocationParameters = Schema.Schema.Type<
  typeof PromptGroqInvocationParametersSchema
>

export const PromptMoonshotInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    temperature: Schema.optionalKey(Schema.Number),
    max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    max_completion_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    frequency_penalty: Schema.optionalKey(Schema.Number),
    presence_penalty: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    seed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    stop: Schema.optionalKey(Schema.Array(Schema.String)),
    reasoning_effort: Schema.optionalKey(
      Schema.Literals(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    ),
    extra_body: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'temperature',
        'max_tokens',
        'max_completion_tokens',
        'frequency_penalty',
        'presence_penalty',
        'top_p',
        'seed',
        'stop',
        'reasoning_effort',
        'extra_body',
      ].includes(key),
    ),
  ),
)

export type PromptMoonshotInvocationParametersContent = Schema.Schema.Type<
  typeof PromptMoonshotInvocationParametersContentSchema
>

export const PromptMoonshotInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('moonshot'),
    moonshot: PromptMoonshotInvocationParametersContentSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'moonshot'].includes(key)),
  ),
)

export type PromptMoonshotInvocationParameters = Schema.Schema.Type<
  typeof PromptMoonshotInvocationParametersSchema
>

export const PromptPerplexityInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    temperature: Schema.optionalKey(Schema.Number),
    max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    max_completion_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    frequency_penalty: Schema.optionalKey(Schema.Number),
    presence_penalty: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    seed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    stop: Schema.optionalKey(Schema.Array(Schema.String)),
    reasoning_effort: Schema.optionalKey(
      Schema.Literals(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    ),
    extra_body: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'temperature',
        'max_tokens',
        'max_completion_tokens',
        'frequency_penalty',
        'presence_penalty',
        'top_p',
        'seed',
        'stop',
        'reasoning_effort',
        'extra_body',
      ].includes(key),
    ),
  ),
)

export type PromptPerplexityInvocationParametersContent = Schema.Schema.Type<
  typeof PromptPerplexityInvocationParametersContentSchema
>

export const PromptPerplexityInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('perplexity'),
    perplexity: PromptPerplexityInvocationParametersContentSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'perplexity'].includes(key)),
  ),
)

export type PromptPerplexityInvocationParameters = Schema.Schema.Type<
  typeof PromptPerplexityInvocationParametersSchema
>

export const PromptTogetherInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    temperature: Schema.optionalKey(Schema.Number),
    max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    max_completion_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    frequency_penalty: Schema.optionalKey(Schema.Number),
    presence_penalty: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    seed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    stop: Schema.optionalKey(Schema.Array(Schema.String)),
    reasoning_effort: Schema.optionalKey(
      Schema.Literals(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    ),
    extra_body: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'temperature',
        'max_tokens',
        'max_completion_tokens',
        'frequency_penalty',
        'presence_penalty',
        'top_p',
        'seed',
        'stop',
        'reasoning_effort',
        'extra_body',
      ].includes(key),
    ),
  ),
)

export type PromptTogetherInvocationParametersContent = Schema.Schema.Type<
  typeof PromptTogetherInvocationParametersContentSchema
>

export const PromptTogetherInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('together'),
    together: PromptTogetherInvocationParametersContentSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'together'].includes(key)),
  ),
)

export type PromptTogetherInvocationParameters = Schema.Schema.Type<
  typeof PromptTogetherInvocationParametersSchema
>

export const PromptZAIInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    temperature: Schema.optionalKey(Schema.Number),
    max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    max_completion_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    frequency_penalty: Schema.optionalKey(Schema.Number),
    presence_penalty: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    seed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    stop: Schema.optionalKey(Schema.Array(Schema.String)),
    reasoning_effort: Schema.optionalKey(
      Schema.Literals(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    ),
    extra_body: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'temperature',
        'max_tokens',
        'max_completion_tokens',
        'frequency_penalty',
        'presence_penalty',
        'top_p',
        'seed',
        'stop',
        'reasoning_effort',
        'extra_body',
      ].includes(key),
    ),
  ),
)

export type PromptZAIInvocationParametersContent = Schema.Schema.Type<
  typeof PromptZAIInvocationParametersContentSchema
>

export const PromptZAIInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('zai'), zai: PromptZAIInvocationParametersContentSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'zai'].includes(key))),
)

export type PromptZAIInvocationParameters = Schema.Schema.Type<
  typeof PromptZAIInvocationParametersSchema
>

export const PromptMetaInvocationParametersContentSchema = Schema.StructWithRest(
  Schema.Struct({
    temperature: Schema.optionalKey(Schema.Number),
    max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    max_completion_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    frequency_penalty: Schema.optionalKey(Schema.Number),
    presence_penalty: Schema.optionalKey(Schema.Number),
    top_p: Schema.optionalKey(Schema.Number),
    seed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    stop: Schema.optionalKey(Schema.Array(Schema.String)),
    reasoning_effort: Schema.optionalKey(
      Schema.Literals(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    ),
    extra_body: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'temperature',
        'max_tokens',
        'max_completion_tokens',
        'frequency_penalty',
        'presence_penalty',
        'top_p',
        'seed',
        'stop',
        'reasoning_effort',
        'extra_body',
      ].includes(key),
    ),
  ),
)

export type PromptMetaInvocationParametersContent = Schema.Schema.Type<
  typeof PromptMetaInvocationParametersContentSchema
>

export const PromptMetaInvocationParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('meta'),
    meta: PromptMetaInvocationParametersContentSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'meta'].includes(key))),
)

export type PromptMetaInvocationParameters = Schema.Schema.Type<
  typeof PromptMetaInvocationParametersSchema
>

export const PromptToolFunctionDefinitionSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String,
    description: Schema.optionalKey(Schema.String),
    parameters: Schema.optionalKey(Schema.Unknown),
    strict: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['name', 'description', 'parameters', 'strict'].includes(key),
    ),
  ),
)

export type PromptToolFunctionDefinition = Schema.Schema.Type<
  typeof PromptToolFunctionDefinitionSchema
>

export const PromptToolFunctionSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('function'), function: PromptToolFunctionDefinitionSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'function'].includes(key)),
  ),
)

export type PromptToolFunction = Schema.Schema.Type<typeof PromptToolFunctionSchema>

export const PromptToolRawSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('raw'), raw: Schema.Unknown }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'raw'].includes(key))),
)

export type PromptToolRaw = Schema.Schema.Type<typeof PromptToolRawSchema>

export const PromptToolChoiceNoneSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('none') }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))

export type PromptToolChoiceNone = Schema.Schema.Type<typeof PromptToolChoiceNoneSchema>

export const PromptToolChoiceZeroOrMoreSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('zero_or_more') }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))

export type PromptToolChoiceZeroOrMore = Schema.Schema.Type<typeof PromptToolChoiceZeroOrMoreSchema>

export const PromptToolChoiceOneOrMoreSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('one_or_more') }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))

export type PromptToolChoiceOneOrMore = Schema.Schema.Type<typeof PromptToolChoiceOneOrMoreSchema>

export const PromptToolChoiceSpecificFunctionToolSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('specific_function'), function_name: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'function_name'].includes(key)),
  ),
)

export type PromptToolChoiceSpecificFunctionTool = Schema.Schema.Type<
  typeof PromptToolChoiceSpecificFunctionToolSchema
>

export const PromptToolsSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('tools'),
    tools: Schema.Array(
      Schema.Union([
        (() => {
          const M0 = PromptToolFunctionSchema
          const M1 = Schema.Struct({ type: Schema.Literal('function') })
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
          const M0 = PromptToolRawSchema
          const M1 = Schema.Struct({ type: Schema.Literal('raw') })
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
    ).check(Schema.isMinLength(1)),
    tool_choice: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = PromptToolChoiceNoneSchema
          const M1 = Schema.Struct({ type: Schema.Literal('none') })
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
          const M0 = PromptToolChoiceZeroOrMoreSchema
          const M1 = Schema.Struct({ type: Schema.Literal('zero_or_more') })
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
          const M0 = PromptToolChoiceOneOrMoreSchema
          const M1 = Schema.Struct({ type: Schema.Literal('one_or_more') })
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
          const M0 = PromptToolChoiceSpecificFunctionToolSchema
          const M1 = Schema.Struct({ type: Schema.Literal('specific_function') })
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
    disable_parallel_tool_calls: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['type', 'tools', 'tool_choice', 'disable_parallel_tool_calls'].includes(key),
    ),
  ),
)

export type PromptTools = Schema.Schema.Type<typeof PromptToolsSchema>

export const PromptResponseFormatJSONSchemaDefinitionSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String,
    description: Schema.optionalKey(Schema.String),
    schema: Schema.optionalKey(Schema.Unknown),
    strict: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'description', 'schema', 'strict'].includes(key)),
  ),
)

export type PromptResponseFormatJSONSchemaDefinition = Schema.Schema.Type<
  typeof PromptResponseFormatJSONSchemaDefinitionSchema
>

export const PromptResponseFormatJSONSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('json_schema'),
    json_schema: PromptResponseFormatJSONSchemaDefinitionSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'json_schema'].includes(key)),
  ),
)

export type PromptResponseFormatJSONSchema = Schema.Schema.Type<
  typeof PromptResponseFormatJSONSchemaSchema
>

export const PromptVersionDataSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Arbitrary JSON metadata for the prompt version.' }),
  ),
  model_provider: ModelProviderSchema,
  model_name: Schema.String,
  template: Schema.Union([
    (() => {
      const M0 = PromptChatTemplateSchema
      const M1 = Schema.Struct({ type: Schema.Literal('chat') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptStringTemplateSchema
      const M1 = Schema.Struct({ type: Schema.Literal('string') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  template_type: PromptTemplateTypeSchema,
  template_format: PromptTemplateFormatSchema,
  invocation_parameters: Schema.Union([
    (() => {
      const M0 = PromptOpenAIInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('openai') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptAzureOpenAIInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('azure_openai') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptAnthropicInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('anthropic') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptGoogleInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('google') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptDeepSeekInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('deepseek') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptXAIInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('xai') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptOllamaInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('ollama') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptAwsInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('aws') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptCerebrasInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('cerebras') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptFireworksInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('fireworks') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptGroqInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('groq') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptMoonshotInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('moonshot') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptPerplexityInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('perplexity') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptTogetherInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('together') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptZAIInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('zai') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptMetaInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('meta') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  tools: Schema.optionalKey(Schema.Union([PromptToolsSchema, Schema.Null])),
  response_format: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        (() => {
          const M0 = PromptResponseFormatJSONSchemaSchema
          const M1 = Schema.Struct({ type: Schema.Literal('json_schema') })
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
      Schema.Null,
    ]),
  ),
})

export type PromptVersionData = Schema.Schema.Type<typeof PromptVersionDataSchema>

export const CreatePromptRequestBodySchema = Schema.Struct({
  prompt: PromptDataSchema,
  version: PromptVersionDataSchema,
})

export type CreatePromptRequestBody = Schema.Schema.Type<typeof CreatePromptRequestBodySchema>

export const PromptVersionSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Arbitrary JSON metadata for the prompt version.' }),
  ),
  model_provider: ModelProviderSchema,
  model_name: Schema.String,
  template: Schema.Union([
    (() => {
      const M0 = PromptChatTemplateSchema
      const M1 = Schema.Struct({ type: Schema.Literal('chat') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptStringTemplateSchema
      const M1 = Schema.Struct({ type: Schema.Literal('string') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  template_type: PromptTemplateTypeSchema,
  template_format: PromptTemplateFormatSchema,
  invocation_parameters: Schema.Union([
    (() => {
      const M0 = PromptOpenAIInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('openai') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptAzureOpenAIInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('azure_openai') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptAnthropicInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('anthropic') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptGoogleInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('google') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptDeepSeekInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('deepseek') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptXAIInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('xai') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptOllamaInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('ollama') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptAwsInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('aws') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptCerebrasInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('cerebras') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptFireworksInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('fireworks') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptGroqInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('groq') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptMoonshotInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('moonshot') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptPerplexityInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('perplexity') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptTogetherInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('together') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptZAIInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('zai') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = PromptMetaInvocationParametersSchema
      const M1 = Schema.Struct({ type: Schema.Literal('meta') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  tools: Schema.optionalKey(Schema.Union([PromptToolsSchema, Schema.Null])),
  response_format: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        (() => {
          const M0 = PromptResponseFormatJSONSchemaSchema
          const M1 = Schema.Struct({ type: Schema.Literal('json_schema') })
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
      Schema.Null,
    ]),
  ),
  id: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The creation timestamp of the prompt version.' }),
})

export type PromptVersion = Schema.Schema.Type<typeof PromptVersionSchema>

export const CreatePromptResponseBodySchema = Schema.Struct({ data: PromptVersionSchema })

export type CreatePromptResponseBody = Schema.Schema.Type<typeof CreatePromptResponseBodySchema>

export const PromptVersionTagDataSchema = Schema.Struct({
  name: IdentifierSchema,
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
})

export type PromptVersionTagData = Schema.Schema.Type<typeof PromptVersionTagDataSchema>

export const CreatePromptVersionRequestBodySchema = Schema.Struct({
  version: PromptVersionDataSchema,
  tags: Schema.optionalKey(Schema.Union([Schema.Array(PromptVersionTagDataSchema), Schema.Null])),
})

export type CreatePromptVersionRequestBody = Schema.Schema.Type<
  typeof CreatePromptVersionRequestBodySchema
>

export const CreatePromptVersionResponseBodySchema = Schema.Struct({ data: PromptVersionSchema })

export type CreatePromptVersionResponseBody = Schema.Schema.Type<
  typeof CreatePromptVersionResponseBodySchema
>

export const SessionNoteDataSchema = Schema.Struct({
  session_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Session ID' }),
  note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The note text to add to the session' }),
  identifier: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      "Optional caller-supplied identifier. When non-empty, the note is upserted on (session_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-session-note:<uuid>' identifier so each call appends a new note.",
  }),
})

export type SessionNoteData = Schema.Schema.Type<typeof SessionNoteDataSchema>

export const CreateSessionNoteRequestBodySchema = Schema.Struct({ data: SessionNoteDataSchema })

export type CreateSessionNoteRequestBody = Schema.Schema.Type<
  typeof CreateSessionNoteRequestBodySchema
>

export const CreateSessionNoteResponseBodySchema = Schema.Struct({
  data: InsertedSessionAnnotationSchema,
})

export type CreateSessionNoteResponseBody = Schema.Schema.Type<
  typeof CreateSessionNoteResponseBodySchema
>

export const SpanNoteDataSchema = Schema.Struct({
  span_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)' }),
  note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The note text to add to the span' }),
  identifier: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      "Optional caller-supplied identifier. When non-empty, the note is upserted on (span_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-span-note:<uuid>' identifier so each call appends a new note.",
  }),
})

export type SpanNoteData = Schema.Schema.Type<typeof SpanNoteDataSchema>

export const CreateSpanNoteRequestBodySchema = Schema.Struct({ data: SpanNoteDataSchema })

export type CreateSpanNoteRequestBody = Schema.Schema.Type<typeof CreateSpanNoteRequestBodySchema>

export const CreateSpanNoteResponseBodySchema = Schema.Struct({
  data: InsertedSpanAnnotationSchema,
})

export type CreateSpanNoteResponseBody = Schema.Schema.Type<typeof CreateSpanNoteResponseBodySchema>

export const SpanContextSchema = Schema.Struct({
  trace_id: Schema.String.annotate({ description: 'OpenTelemetry trace ID' }),
  span_id: Schema.String.annotate({ description: 'OpenTelemetry span ID' }),
}).annotate({
  jsonSchemaExamples: [
    { span_id: '1a2b3c4d5e6f7a8b', trace_id: 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4' },
  ],
})

export type SpanContext = Schema.Schema.Type<typeof SpanContextSchema>

export const SpanEventSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the event' }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the event occurred (must be timezone-aware)' }),
  attributes: Schema.optionalKey(Schema.Unknown.annotate({ description: 'Event attributes' })),
}).annotate({
  jsonSchemaExamples: [
    {
      attributes: { 'exception.message': 'Connection refused' },
      name: 'exception',
      timestamp: '2024-01-01T12:00:00Z',
    },
  ],
})

export type SpanEvent = Schema.Schema.Type<typeof SpanEventSchema>

export const SpanSchema = Schema.Struct({
  id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'Span Global ID, distinct from the OpenTelemetry span ID',
  }),
  name: Schema.String.annotate({ description: 'Name of the span operation' }),
  context: SpanContextSchema.annotate({
    description: 'Span context containing trace_id and span_id',
  }),
  span_kind: Schema.String.annotate({ description: 'Type of work that the span encapsulates' }),
  parent_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'OpenTelemetry span ID of the parent span',
    }),
  ),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Start time of the span (must be timezone-aware)' }),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'End time of the span (must be timezone-aware)' }),
  status_code: Schema.String.annotate({ description: 'Status code of the span' }),
  status_message: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'Status message',
  }),
  attributes: Schema.optionalKey(Schema.Unknown.annotate({ description: 'Span attributes' })),
  events: Schema.optionalKey(
    Schema.Array(SpanEventSchema).annotate({ description: 'Span events' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type Span = Schema.Schema.Type<typeof SpanSchema>

export const CreateSpansRequestBodySchema = Schema.Struct({ data: Schema.Array(SpanSchema) })

export type CreateSpansRequestBody = Schema.Schema.Type<typeof CreateSpansRequestBodySchema>

export const CreateSpansResponseBodySchema = Schema.Struct({
  total_received: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of spans received',
  }),
  total_queued: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of spans successfully queued for insertion',
  }),
})

export type CreateSpansResponseBody = Schema.Schema.Type<typeof CreateSpansResponseBodySchema>

export const TraceNoteDataSchema = Schema.Struct({
  trace_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'OpenTelemetry Trace ID (hex format w/o 0x prefix)' }),
  note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The note text to add to the trace' }),
  identifier: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      "Optional caller-supplied identifier. When non-empty, the note is upserted on (trace_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-trace-note:<uuid>' identifier so each call appends a new note.",
  }),
})

export type TraceNoteData = Schema.Schema.Type<typeof TraceNoteDataSchema>

export const CreateTraceNoteRequestBodySchema = Schema.Struct({ data: TraceNoteDataSchema })

export type CreateTraceNoteRequestBody = Schema.Schema.Type<typeof CreateTraceNoteRequestBodySchema>

export const CreateTraceNoteResponseBodySchema = Schema.Struct({
  data: InsertedTraceAnnotationSchema,
})

export type CreateTraceNoteResponseBody = Schema.Schema.Type<
  typeof CreateTraceNoteResponseBodySchema
>

export const LocalUserDataSchema = Schema.Struct({
  email: Schema.String,
  username: Schema.String,
  role: Schema.Literals(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: Schema.Literal('LOCAL'),
  password: Schema.optionalKey(Schema.String),
})

export type LocalUserData = Schema.Schema.Type<typeof LocalUserDataSchema>

export const OAuth2UserDataSchema = Schema.Struct({
  email: Schema.String,
  username: Schema.String,
  role: Schema.Literals(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: Schema.Literal('OAUTH2'),
  oauth2_client_id: Schema.optionalKey(Schema.String),
  oauth2_user_id: Schema.optionalKey(Schema.String),
})

export type OAuth2UserData = Schema.Schema.Type<typeof OAuth2UserDataSchema>

export const LDAPUserDataSchema = Schema.Struct({
  email: Schema.String,
  username: Schema.String,
  role: Schema.Literals(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: Schema.Literal('LDAP'),
})

export type LDAPUserData = Schema.Schema.Type<typeof LDAPUserDataSchema>

export const CreateUserRequestBodySchema = Schema.Struct({
  user: Schema.Union([
    (() => {
      const M0 = LocalUserDataSchema
      const M1 = Schema.Struct({ auth_method: Schema.Literal('LOCAL') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = OAuth2UserDataSchema
      const M1 = Schema.Struct({ auth_method: Schema.Literal('OAUTH2') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = LDAPUserDataSchema
      const M1 = Schema.Struct({ auth_method: Schema.Literal('LDAP') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  send_welcome_email: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
})

export type CreateUserRequestBody = Schema.Schema.Type<typeof CreateUserRequestBodySchema>

export const LocalUserSchema = Schema.Struct({
  id: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  email: Schema.String,
  username: Schema.String,
  role: Schema.Literals(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: Schema.Literal('LOCAL'),
  password: Schema.optionalKey(Schema.String),
  password_needs_reset: Schema.Boolean,
})

export type LocalUser = Schema.Schema.Type<typeof LocalUserSchema>

export const OAuth2UserSchema = Schema.Struct({
  id: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  email: Schema.String,
  username: Schema.String,
  role: Schema.Literals(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: Schema.Literal('OAUTH2'),
  oauth2_client_id: Schema.optionalKey(Schema.String),
  oauth2_user_id: Schema.optionalKey(Schema.String),
  profile_picture_url: Schema.optionalKey(Schema.String),
})

export type OAuth2User = Schema.Schema.Type<typeof OAuth2UserSchema>

export const LDAPUserSchema = Schema.Struct({
  id: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  email: Schema.String,
  username: Schema.String,
  role: Schema.Literals(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: Schema.Literal('LDAP'),
})

export type LDAPUser = Schema.Schema.Type<typeof LDAPUserSchema>

export const CreateUserResponseBodySchema = Schema.Struct({
  data: Schema.Union([
    (() => {
      const M0 = LocalUserSchema
      const M1 = Schema.Struct({ auth_method: Schema.Literal('LOCAL') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = OAuth2UserSchema
      const M1 = Schema.Struct({ auth_method: Schema.Literal('OAUTH2') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = LDAPUserSchema
      const M1 = Schema.Struct({ auth_method: Schema.Literal('LDAP') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type CreateUserResponseBody = Schema.Schema.Type<typeof CreateUserResponseBodySchema>

export const CustomModelProviderSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the custom provider.' }),
  name: Schema.String.annotate({ description: 'The unique name of the custom provider.' }),
  description: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'An optional description of the custom provider.',
    }),
  ),
  provider: Schema.String.annotate({
    description:
      'The free-form provider label recorded on the custom provider. Unlike the `provider` of a built-in family, this is not drawn from a fixed set.',
  }),
  sdk: Schema.Literals([
    'openai',
    'azure_openai',
    'anthropic',
    'google_genai',
    'aws_bedrock',
  ]).annotate({ description: 'The SDK used to communicate with the custom provider.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time the custom provider was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time the custom provider was last updated.' }),
})

export type CustomModelProvider = Schema.Schema.Type<typeof CustomModelProviderSchema>

export const DatasetSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.Union([Schema.String, Schema.Null]),
  metadata: Schema.Unknown,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  example_count: Schema.Number.check(Schema.isInt()),
})

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const DatasetExampleSourceSchema = Schema.Struct({
  span_id: Schema.String,
  span_node_id: Schema.String,
})

export type DatasetExampleSource = Schema.Schema.Type<typeof DatasetExampleSourceSchema>

export const DatasetExampleSchema = Schema.Struct({
  id: Schema.String,
  node_id: Schema.String,
  input: Schema.Unknown,
  output: Schema.Unknown,
  metadata: Schema.Unknown,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  source: Schema.optionalKey(Schema.Union([DatasetExampleSourceSchema, Schema.Null])),
})

export type DatasetExample = Schema.Schema.Type<typeof DatasetExampleSchema>

export const DatasetVersionSchema = Schema.Struct({
  version_id: Schema.String,
  description: Schema.Union([Schema.String, Schema.Null]),
  metadata: Schema.Unknown,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type DatasetVersion = Schema.Schema.Type<typeof DatasetVersionSchema>

export const DatasetWithExampleCountSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.Union([Schema.String, Schema.Null]),
  metadata: Schema.Unknown,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  example_count: Schema.Number.check(Schema.isInt()),
})

export type DatasetWithExampleCount = Schema.Schema.Type<typeof DatasetWithExampleCountSchema>

export const DeleteAnnotationConfigResponseBodySchema = Schema.Struct({
  data: Schema.Union([
    (() => {
      const M0 = CategoricalAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('CATEGORICAL') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = ContinuousAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('CONTINUOUS') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = FreeformAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('FREEFORM') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DeleteAnnotationConfigResponseBody = Schema.Schema.Type<
  typeof DeleteAnnotationConfigResponseBodySchema
>

export const DeleteSessionsRequestBodySchema = Schema.Struct({
  session_identifiers: Schema.Array(Schema.String).annotate({
    description:
      'List of session identifiers to delete. All identifiers must be the same type: either all GlobalIDs or all user-provided session_id strings.',
  }),
})

export type DeleteSessionsRequestBody = Schema.Schema.Type<typeof DeleteSessionsRequestBodySchema>

export const ExperimentEvaluationResultSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'The label assigned by the evaluation',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Union([Schema.Number, Schema.Null]).annotate({
      description: 'The score assigned by the evaluation',
    }),
  ),
  explanation: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Explanation of the evaluation result',
    }),
  ),
})

export type ExperimentEvaluationResult = Schema.Schema.Type<typeof ExperimentEvaluationResultSchema>

export const ExperimentRunSchema = Schema.Struct({
  dataset_example_id: Schema.String.annotate({
    description: 'The ID of the dataset example used in the experiment run',
  }),
  output: Schema.Unknown.annotate({ description: 'The output of the experiment task' }),
  repetition_number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
    description: 'The repetition number of the experiment run',
  }),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The start time of the experiment run' }),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The end time of the experiment run' }),
  trace_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'The ID of the corresponding trace (if one exists)',
    }),
  ),
  error: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Optional error message if the experiment run encountered an error',
    }),
  ),
  id: Schema.String.annotate({ description: 'The ID of the experiment run' }),
  experiment_id: Schema.String.annotate({ description: 'The ID of the experiment' }),
})

export type ExperimentRun = Schema.Schema.Type<typeof ExperimentRunSchema>

export const ExperimentTagSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The node ID of the tag' }),
  name: Schema.String.annotate({ description: 'The name of the tag' }),
  description: Schema.Union([Schema.String, Schema.Null]).annotate({
    description: 'The description of the tag',
  }),
})

export type ExperimentTag = Schema.Schema.Type<typeof ExperimentTagSchema>

export const GetAgentSessionResponseBodySchema = Schema.Struct({ data: AgentSessionDataSchema })

export type GetAgentSessionResponseBody = Schema.Schema.Type<
  typeof GetAgentSessionResponseBodySchema
>

export const UserApiKeySchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expires_at: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]),
  ),
  user: ApiKeyUserSchema,
})

export type UserApiKey = Schema.Schema.Type<typeof UserApiKeySchema>

export const GetAllUserApiKeysResponseBodySchema = Schema.Struct({
  data: Schema.Array(UserApiKeySchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type GetAllUserApiKeysResponseBody = Schema.Schema.Type<
  typeof GetAllUserApiKeysResponseBodySchema
>

export const GetAnnotationConfigResponseBodySchema = Schema.Struct({
  data: Schema.Union([
    (() => {
      const M0 = CategoricalAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('CATEGORICAL') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = ContinuousAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('CONTINUOUS') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = FreeformAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('FREEFORM') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type GetAnnotationConfigResponseBody = Schema.Schema.Type<
  typeof GetAnnotationConfigResponseBodySchema
>

export const GetAnnotationConfigsResponseBodySchema = Schema.Struct({
  data: Schema.Array(
    Schema.Union([
      (() => {
        const M0 = CategoricalAnnotationConfigSchema
        const M1 = Schema.Struct({ type: Schema.Literal('CATEGORICAL') })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
        const M0 = ContinuousAnnotationConfigSchema
        const M1 = Schema.Struct({ type: Schema.Literal('CONTINUOUS') })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
        const M0 = FreeformAnnotationConfigSchema
        const M1 = Schema.Struct({ type: Schema.Literal('FREEFORM') })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type GetAnnotationConfigsResponseBody = Schema.Schema.Type<
  typeof GetAnnotationConfigsResponseBodySchema
>

export const GetApiKeysResponseBodySchema = Schema.Struct({ data: Schema.Array(ApiKeySchema) })

export type GetApiKeysResponseBody = Schema.Schema.Type<typeof GetApiKeysResponseBodySchema>

export const GetCustomModelProvidersResponseBodySchema = Schema.Struct({
  data: Schema.Array(CustomModelProviderSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type GetCustomModelProvidersResponseBody = Schema.Schema.Type<
  typeof GetCustomModelProvidersResponseBodySchema
>

export const GetDatasetLabelResponseBodySchema = Schema.Struct({ data: DatasetLabelSchema })

export type GetDatasetLabelResponseBody = Schema.Schema.Type<
  typeof GetDatasetLabelResponseBodySchema
>

export const GetDatasetLabelsResponseBodySchema = Schema.Struct({
  data: Schema.Array(DatasetLabelSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type GetDatasetLabelsResponseBody = Schema.Schema.Type<
  typeof GetDatasetLabelsResponseBodySchema
>

export const GetDatasetResponseBodySchema = Schema.Struct({ data: DatasetWithExampleCountSchema })

export type GetDatasetResponseBody = Schema.Schema.Type<typeof GetDatasetResponseBodySchema>

export const GetExperimentResponseBodySchema = Schema.Struct({ data: ExperimentSchema })

export type GetExperimentResponseBody = Schema.Schema.Type<typeof GetExperimentResponseBodySchema>

export const IncompleteExperimentEvaluationSchema = Schema.Struct({
  experiment_run: ExperimentRunSchema.annotate({ description: 'The experiment run' }),
  dataset_example: DatasetExampleSchema.annotate({ description: 'The dataset example' }),
  evaluation_names: Schema.Array(Schema.String).annotate({
    description: 'List of evaluation names that are incomplete (either missing or failed)',
  }),
}).annotate({ description: 'Information about an experiment run with incomplete evaluations' })

export type IncompleteExperimentEvaluation = Schema.Schema.Type<
  typeof IncompleteExperimentEvaluationSchema
>

export const GetIncompleteEvaluationsResponseBodySchema = Schema.Struct({
  data: Schema.Array(IncompleteExperimentEvaluationSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type GetIncompleteEvaluationsResponseBody = Schema.Schema.Type<
  typeof GetIncompleteEvaluationsResponseBodySchema
>

export const IncompleteExperimentRunSchema = Schema.Struct({
  dataset_example: DatasetExampleSchema.annotate({ description: 'The dataset example' }),
  repetition_numbers: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'List of repetition numbers that need to be run',
  }),
}).annotate({ description: 'Information about incomplete runs for a dataset example' })

export type IncompleteExperimentRun = Schema.Schema.Type<typeof IncompleteExperimentRunSchema>

export const GetIncompleteExperimentRunsResponseBodySchema = Schema.Struct({
  data: Schema.Array(IncompleteExperimentRunSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type GetIncompleteExperimentRunsResponseBody = Schema.Schema.Type<
  typeof GetIncompleteExperimentRunsResponseBodySchema
>

export const GetModelProvidersResponseBodySchema = Schema.Struct({
  data: Schema.Array(BuiltInModelProviderSchema),
})

export type GetModelProvidersResponseBody = Schema.Schema.Type<
  typeof GetModelProvidersResponseBodySchema
>

export const GetProjectAnnotationConfigsResponseBodySchema = Schema.Struct({
  data: Schema.Array(
    Schema.Union([
      (() => {
        const M0 = CategoricalAnnotationConfigSchema
        const M1 = Schema.Struct({ type: Schema.Literal('CATEGORICAL') })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
        const M0 = ContinuousAnnotationConfigSchema
        const M1 = Schema.Struct({ type: Schema.Literal('CONTINUOUS') })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
        const M0 = FreeformAnnotationConfigSchema
        const M1 = Schema.Struct({ type: Schema.Literal('FREEFORM') })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type GetProjectAnnotationConfigsResponseBody = Schema.Schema.Type<
  typeof GetProjectAnnotationConfigsResponseBodySchema
>

export const GetProjectResponseBodySchema = Schema.Struct({ data: ProjectSchema })

export type GetProjectResponseBody = Schema.Schema.Type<typeof GetProjectResponseBodySchema>

export const GetProjectsResponseBodySchema = Schema.Struct({
  data: Schema.Array(ProjectSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type GetProjectsResponseBody = Schema.Schema.Type<typeof GetProjectsResponseBodySchema>

export const GetPromptResponseBodySchema = Schema.Struct({ data: PromptVersionSchema })

export type GetPromptResponseBody = Schema.Schema.Type<typeof GetPromptResponseBodySchema>

export const PromptVersionTagSchema = Schema.Struct({
  name: IdentifierSchema,
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  id: Schema.String,
})

export type PromptVersionTag = Schema.Schema.Type<typeof PromptVersionTagSchema>

export const GetPromptVersionTagsResponseBodySchema = Schema.Struct({
  data: Schema.Array(PromptVersionTagSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type GetPromptVersionTagsResponseBody = Schema.Schema.Type<
  typeof GetPromptVersionTagsResponseBodySchema
>

export const GetPromptVersionsResponseBodySchema = Schema.Struct({
  data: Schema.Array(PromptVersionSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type GetPromptVersionsResponseBody = Schema.Schema.Type<
  typeof GetPromptVersionsResponseBodySchema
>

export const PromptSchema = Schema.Struct({
  name: IdentifierSchema,
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  source_prompt_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  metadata: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
  id: Schema.String,
})

export type Prompt = Schema.Schema.Type<typeof PromptSchema>

export const GetPromptsResponseBodySchema = Schema.Struct({
  data: Schema.Array(PromptSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type GetPromptsResponseBody = Schema.Schema.Type<typeof GetPromptsResponseBodySchema>

export const SessionTraceDataSchema = Schema.Struct({
  id: Schema.String,
  trace_id: Schema.String,
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type SessionTraceData = Schema.Schema.Type<typeof SessionTraceDataSchema>

export const SessionDataSchema = Schema.Struct({
  id: Schema.String,
  session_id: Schema.String,
  project_id: Schema.String,
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  traces: Schema.Array(SessionTraceDataSchema),
  token_count_prompt: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Cumulative prompt token count across all spans in the session.' }),
  token_count_completion: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'Cumulative completion token count across all spans in the session.',
    }),
  token_count_total: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'Cumulative total token count across all spans in the session (prompt + completion).',
    }),
})

export type SessionData = Schema.Schema.Type<typeof SessionDataSchema>

export const GetSessionResponseBodySchema = Schema.Struct({ data: SessionDataSchema })

export type GetSessionResponseBody = Schema.Schema.Type<typeof GetSessionResponseBodySchema>

export const GetSessionsResponseBodySchema = Schema.Struct({
  data: Schema.Array(SessionDataSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type GetSessionsResponseBody = Schema.Schema.Type<typeof GetSessionsResponseBodySchema>

export const GetSpanResponseBodySchema = Schema.Struct({ data: SpanSchema })

export type GetSpanResponseBody = Schema.Schema.Type<typeof GetSpanResponseBodySchema>

export const TraceSpanDataSchema = Schema.Struct({
  id: Schema.String,
  span_id: Schema.String,
  parent_id: Schema.Union([Schema.String, Schema.Null]),
  name: Schema.String,
  span_kind: Schema.String,
  status_code: Schema.String,
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type TraceSpanData = Schema.Schema.Type<typeof TraceSpanDataSchema>

export const TraceDataSchema = Schema.Struct({
  id: Schema.String,
  trace_id: Schema.String,
  project_id: Schema.String,
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  token_count_prompt: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Cumulative prompt token count across all spans in the trace.' }),
  token_count_completion: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Cumulative completion token count across all spans in the trace.' }),
  token_count_total: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'Cumulative total token count across all spans in the trace (prompt + completion).',
    }),
  spans: Schema.optionalKey(Schema.Union([Schema.Array(TraceSpanDataSchema), Schema.Null])),
})

export type TraceData = Schema.Schema.Type<typeof TraceDataSchema>

export const GetTracesResponseBodySchema = Schema.Struct({
  data: Schema.Array(TraceDataSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type GetTracesResponseBody = Schema.Schema.Type<typeof GetTracesResponseBodySchema>

export const GetUsersResponseBodySchema = Schema.Struct({
  data: Schema.Array(
    Schema.Union([
      (() => {
        const M0 = LocalUserSchema
        const M1 = Schema.Struct({ auth_method: Schema.Literal('LOCAL') })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
        const M0 = OAuth2UserSchema
        const M1 = Schema.Struct({ auth_method: Schema.Literal('OAUTH2') })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
        const M0 = LDAPUserSchema
        const M1 = Schema.Struct({ auth_method: Schema.Literal('LDAP') })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type GetUsersResponseBody = Schema.Schema.Type<typeof GetUsersResponseBodySchema>

export const GetViewerResponseBodySchema = Schema.Struct({
  data: Schema.Union([
    (() => {
      const M0 = LocalUserSchema
      const M1 = Schema.Struct({ auth_method: Schema.Literal('LOCAL') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = OAuth2UserSchema
      const M1 = Schema.Struct({ auth_method: Schema.Literal('OAUTH2') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = LDAPUserSchema
      const M1 = Schema.Struct({ auth_method: Schema.Literal('LDAP') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = AnonymousUserSchema
      const M1 = Schema.Struct({ auth_method: Schema.Literal('ANONYMOUS') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type GetViewerResponseBody = Schema.Schema.Type<typeof GetViewerResponseBodySchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  msg: Schema.String,
  type: Schema.String,
  input: Schema.optionalKey(Schema.Unknown),
  ctx: Schema.optionalKey(Schema.Struct({})),
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const LegacyAssistantMessageMetadataSchema = Schema.Struct({
  type: Schema.Literal('assistant').pipe(Schema.withDecodingDefault(Effect.succeed('assistant'))),
  sessionId: Schema.String,
  turnTraceContext: Schema.optionalKey(Schema.Union([TurnTraceContextSchema, Schema.Null])),
  usage: Schema.optionalKey(Schema.Union([AssistantMessageMetadataUsageSchema, Schema.Null])),
  interrupted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({
  description: 'Legacy transcripts predate the ``type`` discriminator, so default it here.',
})

export type LegacyAssistantMessageMetadata = Schema.Schema.Type<
  typeof LegacyAssistantMessageMetadataSchema
>

export const PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.check(Schema.isPattern(/^tool-/)),
    toolCallId: Schema.String,
    title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    state: Schema.Literal('input-streaming').pipe(
      Schema.withDecodingDefault(Effect.succeed('input-streaming')),
    ),
    input: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
    providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    callProviderMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    approval: Schema.optionalKey(
      Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'type',
          'toolCallId',
          'title',
          'state',
          'input',
          'providerExecuted',
          'callProviderMetadata',
          'approval',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Tool part in input-streaming state.' })

export type PydanticAiUiVercelAiRequestTypesToolInputStreamingPart = Schema.Schema.Type<
  typeof PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema
>

export const PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.check(Schema.isPattern(/^tool-/)),
    toolCallId: Schema.String,
    title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    state: Schema.Literal('output-available').pipe(
      Schema.withDecodingDefault(Effect.succeed('output-available')),
    ),
    input: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
    output: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
    providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    callProviderMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    preliminary: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    approval: Schema.optionalKey(
      Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'type',
          'toolCallId',
          'title',
          'state',
          'input',
          'output',
          'providerExecuted',
          'callProviderMetadata',
          'preliminary',
          'approval',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Tool part in output-available state.' })

export type PydanticAiUiVercelAiRequestTypesToolOutputAvailablePart = Schema.Schema.Type<
  typeof PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema
>

export const PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.check(Schema.isPattern(/^tool-/)),
    toolCallId: Schema.String,
    title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    state: Schema.Literal('output-error').pipe(
      Schema.withDecodingDefault(Effect.succeed('output-error')),
    ),
    input: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
    rawInput: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
    errorText: Schema.String,
    providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    callProviderMetadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    approval: Schema.optionalKey(
      Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'type',
          'toolCallId',
          'title',
          'state',
          'input',
          'rawInput',
          'errorText',
          'providerExecuted',
          'callProviderMetadata',
          'approval',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Tool part in output-error state.' })

export type PydanticAiUiVercelAiRequestTypesToolOutputErrorPart = Schema.Schema.Type<
  typeof PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema
>

export const PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema =
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('dynamic-tool').pipe(
        Schema.withDecodingDefault(Effect.succeed('dynamic-tool')),
      ),
      toolName: Schema.String,
      toolCallId: Schema.String,
      title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      state: Schema.Literal('input-streaming').pipe(
        Schema.withDecodingDefault(Effect.succeed('input-streaming')),
      ),
      input: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
      providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
      callProviderMetadata: Schema.optionalKey(
        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
      ),
      approval: Schema.optionalKey(
        Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'type',
            'toolName',
            'toolCallId',
            'title',
            'state',
            'input',
            'providerExecuted',
            'callProviderMetadata',
            'approval',
          ].includes(key),
        ),
      ),
    )
    .annotate({ description: 'Dynamic tool part in input-streaming state.' })

export type PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPart = Schema.Schema.Type<
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema
>

export const PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema =
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('dynamic-tool').pipe(
        Schema.withDecodingDefault(Effect.succeed('dynamic-tool')),
      ),
      toolName: Schema.String,
      toolCallId: Schema.String,
      title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      state: Schema.Literal('output-available').pipe(
        Schema.withDecodingDefault(Effect.succeed('output-available')),
      ),
      input: Schema.Unknown,
      output: Schema.Unknown,
      providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
      callProviderMetadata: Schema.optionalKey(
        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
      ),
      preliminary: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
      approval: Schema.optionalKey(
        Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'type',
            'toolName',
            'toolCallId',
            'title',
            'state',
            'input',
            'output',
            'providerExecuted',
            'callProviderMetadata',
            'preliminary',
            'approval',
          ].includes(key),
        ),
      ),
    )
    .annotate({ description: 'Dynamic tool part in output-available state.' })

export type PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePart = Schema.Schema.Type<
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema
>

export const PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema =
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('dynamic-tool').pipe(
        Schema.withDecodingDefault(Effect.succeed('dynamic-tool')),
      ),
      toolName: Schema.String,
      toolCallId: Schema.String,
      title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      state: Schema.Literal('output-error').pipe(
        Schema.withDecodingDefault(Effect.succeed('output-error')),
      ),
      input: Schema.Unknown,
      errorText: Schema.String,
      providerExecuted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
      callProviderMetadata: Schema.optionalKey(
        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
      ),
      approval: Schema.optionalKey(
        Schema.Union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, Schema.Null]),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'type',
            'toolName',
            'toolCallId',
            'title',
            'state',
            'input',
            'errorText',
            'providerExecuted',
            'callProviderMetadata',
            'approval',
          ].includes(key),
        ),
      ),
    )
    .annotate({ description: 'Dynamic tool part in output-error state.' })

export type PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPart = Schema.Schema.Type<
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema
>

export const LegacyAssistantMetadataUIMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    role: Schema.Literals(['system', 'user', 'assistant']),
    metadata: Schema.optionalKey(Schema.Union([LegacyAssistantMessageMetadataSchema, Schema.Null])),
    parts: Schema.Array(
      Schema.Union([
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'role', 'metadata', 'parts'].includes(key)),
    ),
  )
  .annotate({
    description: '``UIMessage`` with ``metadata`` narrowed to ``PhoenixAssistantMessageMetadata``.',
  })

export type LegacyAssistantMetadataUIMessage = Schema.Schema.Type<
  typeof LegacyAssistantMetadataUIMessageSchema
>

export const LegacyChatRegenerateMessageSchema = Schema.Struct({
  trigger: Schema.Literal('regenerate-message'),
  id: Schema.String,
  messages: Schema.Array(LegacyAssistantMetadataUIMessageSchema),
  messageId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  ingestTraces: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  exportRemoteTraces: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  attachUserId: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
  }),
  contexts: Schema.optionalKey(Schema.Array(ChatContextSchema)),
  editPermission: Schema.Literals(['manual', 'bypass']).pipe(
    Schema.withDecodingDefault(Effect.succeed('manual')),
  ),
  requestedSkills: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Skills the user explicitly requested via the prompt's slash-command affordance. Ignored by this legacy route.",
    }),
  ),
  model: AgentModelSelectionSchema,
}).annotate({ description: 'Regenerate message extended with Phoenix-specific fields.' })

export type LegacyChatRegenerateMessage = Schema.Schema.Type<
  typeof LegacyChatRegenerateMessageSchema
>

export const LegacyChatSubmitMessageSchema = Schema.Struct({
  trigger: Schema.Literal('submit-message').pipe(
    Schema.withDecodingDefault(Effect.succeed('submit-message')),
  ),
  id: Schema.String,
  messages: Schema.Array(LegacyAssistantMetadataUIMessageSchema),
  ingestTraces: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  exportRemoteTraces: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  attachUserId: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
  }),
  contexts: Schema.optionalKey(Schema.Array(ChatContextSchema)),
  editPermission: Schema.Literals(['manual', 'bypass']).pipe(
    Schema.withDecodingDefault(Effect.succeed('manual')),
  ),
  requestedSkills: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Skills the user explicitly requested via the prompt's slash-command affordance. Ignored by this legacy route.",
    }),
  ),
  model: AgentModelSelectionSchema,
}).annotate({ description: 'Submit message extended with Phoenix-specific fields.' })

export type LegacyChatSubmitMessage = Schema.Schema.Type<typeof LegacyChatSubmitMessageSchema>

export const LegacyChatRequestSchema = Schema.Union([
  (() => {
    const M0 = LegacyChatSubmitMessageSchema
    const M1 = Schema.Struct({ trigger: Schema.Literal('submit-message') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    const M0 = LegacyChatRegenerateMessageSchema
    const M1 = Schema.Struct({ trigger: Schema.Literal('regenerate-message') })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
]).annotate({ description: 'Discriminated union of legacy chat request payloads.' })

export type LegacyChatRequest = Schema.Schema.Type<typeof LegacyChatRequestSchema>

export const ListAgentSessionMessagesResponseBodySchema = Schema.Struct({
  data: Schema.Array(PhoenixUIMessageSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type ListAgentSessionMessagesResponseBody = Schema.Schema.Type<
  typeof ListAgentSessionMessagesResponseBodySchema
>

export const ListAgentSessionsResponseBodySchema = Schema.Struct({
  data: Schema.Array(AgentSessionSummarySchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type ListAgentSessionsResponseBody = Schema.Schema.Type<
  typeof ListAgentSessionsResponseBodySchema
>

export const ListDatasetExamplesDataSchema = Schema.Struct({
  dataset_id: Schema.String,
  version_id: Schema.String,
  filtered_splits: Schema.optionalKey(Schema.Array(Schema.String)),
  examples: Schema.Array(DatasetExampleSchema),
})

export type ListDatasetExamplesData = Schema.Schema.Type<typeof ListDatasetExamplesDataSchema>

export const ListDatasetExamplesResponseBodySchema = Schema.Struct({
  data: ListDatasetExamplesDataSchema,
})

export type ListDatasetExamplesResponseBody = Schema.Schema.Type<
  typeof ListDatasetExamplesResponseBodySchema
>

export const ListDatasetLabelsForDatasetResponseBodySchema = Schema.Struct({
  data: Schema.Array(DatasetLabelSchema),
})

export type ListDatasetLabelsForDatasetResponseBody = Schema.Schema.Type<
  typeof ListDatasetLabelsForDatasetResponseBodySchema
>

export const ListDatasetSplitsResponseBodySchema = Schema.Struct({
  data: Schema.Array(DatasetSplitSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type ListDatasetSplitsResponseBody = Schema.Schema.Type<
  typeof ListDatasetSplitsResponseBodySchema
>

export const ListDatasetVersionsResponseBodySchema = Schema.Struct({
  data: Schema.Array(DatasetVersionSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type ListDatasetVersionsResponseBody = Schema.Schema.Type<
  typeof ListDatasetVersionsResponseBodySchema
>

export const ListDatasetsResponseBodySchema = Schema.Struct({
  data: Schema.Array(DatasetSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type ListDatasetsResponseBody = Schema.Schema.Type<typeof ListDatasetsResponseBodySchema>

export const ListExperimentRunsResponseBodySchema = Schema.Struct({
  data: Schema.Array(ExperimentRunSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type ListExperimentRunsResponseBody = Schema.Schema.Type<
  typeof ListExperimentRunsResponseBodySchema
>

export const ListExperimentTagsResponseBodySchema = Schema.Struct({
  data: Schema.Array(ExperimentTagSchema),
})

export type ListExperimentTagsResponseBody = Schema.Schema.Type<
  typeof ListExperimentTagsResponseBodySchema
>

export const ListExperimentsResponseBodySchema = Schema.Struct({
  data: Schema.Array(ExperimentSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type ListExperimentsResponseBody = Schema.Schema.Type<
  typeof ListExperimentsResponseBodySchema
>

export const OtlpDoubleValueSchema = Schema.Literals(['Infinity', '-Infinity', 'NaN'])

export type OtlpDoubleValue = Schema.Schema.Type<typeof OtlpDoubleValueSchema>

type OtlpAnyValueType = {
  array_value?: Schema.Schema.Type<typeof OtlpArrayValueSchema> | null
  bool_value?: boolean | null
  bytes_value?: string | null
  double_value?: number | Schema.Schema.Type<typeof OtlpDoubleValueSchema> | string | null
  int_value?: number | string | null
  kvlist_value?: null
  string_value?: string | null
}

export const OtlpAnyValueSchema: Schema.Codec<OtlpAnyValueType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    array_value: Schema.optionalKey(
      Schema.Union([Schema.suspend(() => OtlpArrayValueSchema), Schema.Null]),
    ),
    bool_value: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    bytes_value: Schema.optionalKey(
      Schema.Union([Schema.String.check(Schema.isPattern(/^[A-Za-z0-9+\/]*={0,2}$/)), Schema.Null]),
    ),
    double_value: Schema.optionalKey(
      Schema.Union([Schema.Number, OtlpDoubleValueSchema, Schema.String, Schema.Null]),
    ),
    int_value: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-9223372036854776000),
          Schema.isLessThan(9223372036854776000),
        ),
        Schema.String.check(Schema.isPattern(/^-?[0-9]+$/)),
        Schema.Null,
      ]),
    ),
    kvlist_value: Schema.optionalKey(Schema.Null),
    string_value: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'array_value',
        'bool_value',
        'bytes_value',
        'double_value',
        'int_value',
        'kvlist_value',
        'string_value',
      ].includes(key),
    ),
  ),
)

export type OtlpAnyValue = Schema.Schema.Type<typeof OtlpAnyValueSchema>

type OtlpArrayValueType = {
  values?: readonly Schema.Schema.Type<typeof OtlpAnyValueSchema>[] | null
}

export const OtlpArrayValueSchema: Schema.Codec<OtlpArrayValueType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      values: Schema.optionalKey(
        Schema.Union([
          Schema.Array(Schema.suspend(() => OtlpAnyValueSchema)),
          Schema.Null,
        ]).annotate({
          description: 'Array of values. The array may be empty (contain 0 elements).',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['values'].includes(key))))

export type OtlpArrayValue = Schema.Schema.Type<typeof OtlpArrayValueSchema>

export const OtlpKeyValueSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    value: Schema.optionalKey(Schema.Union([OtlpAnyValueSchema, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'value'].includes(key))),
)

export type OtlpKeyValue = Schema.Schema.Type<typeof OtlpKeyValueSchema>

export const OtlpEventSchema = Schema.StructWithRest(
  Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Union([Schema.Array(OtlpKeyValueSchema), Schema.Null]).annotate({
        description:
          'attributes is a collection of attribute key/value pairs on the event. Attribute keys MUST be unique (it is not allowed to have more than one attribute with the same key).',
      }),
    ),
    dropped_attributes_count: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(4294967295),
        ),
        Schema.Null,
      ]).annotate({
        description:
          'dropped_attributes_count is the number of dropped attributes. If the value is 0, then no attributes were dropped.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          'name of the event. This field is semantically required to be set to non-empty string.',
      }),
    ),
    time_unix_nano: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThan(18446744073709552000),
        ),
        Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        Schema.Null,
      ]).annotate({
        description:
          'time_unix_nano is the time the event occurred. Value is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['attributes', 'dropped_attributes_count', 'name', 'time_unix_nano'].includes(key),
    ),
  ),
)

export type OtlpEvent = Schema.Schema.Type<typeof OtlpEventSchema>

export const OtlpKindSchema = Schema.Literals([
  'SPAN_KIND_UNSPECIFIED',
  'SPAN_KIND_INTERNAL',
  'SPAN_KIND_SERVER',
  'SPAN_KIND_CLIENT',
  'SPAN_KIND_PRODUCER',
  'SPAN_KIND_CONSUMER',
])

export type OtlpKind = Schema.Schema.Type<typeof OtlpKindSchema>

export const OtlpStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
        Schema.Null,
      ]).annotate({ description: 'The status code.' }),
    ),
    message: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'A developer-facing human readable error message.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['code', 'message'].includes(key)),
  ),
)

export type OtlpStatus = Schema.Schema.Type<typeof OtlpStatusSchema>

export const OtlpSpanSchema = Schema.StructWithRest(
  Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Union([Schema.Array(OtlpKeyValueSchema), Schema.Null]).annotate({
        description:
          'attributes is a collection of key/value pairs. Note, global attributes like server name can be set using the resource API. Examples of attributes:\n\n    "/http/user_agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_2) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/71.0.3578.98 Safari/537.36"\n    "/http/server_latency": 300\n    "example.com/myattribute": true\n    "example.com/score": 10.239\n\nThe OpenTelemetry API specification further restricts the allowed value types:\nhttps://github.com/open-telemetry/opentelemetry-specification/blob/main/specification/common/README.md#attribute\nAttribute keys MUST be unique (it is not allowed to have more than one attribute with the same key).',
      }),
    ),
    dropped_attributes_count: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(4294967295),
        ),
        Schema.Null,
      ]).annotate({
        description:
          'dropped_attributes_count is the number of attributes that were discarded. Attributes can be discarded because their keys are too long or because there are too many attributes. If this value is 0, then no attributes were dropped.',
      }),
    ),
    dropped_events_count: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(4294967295),
        ),
        Schema.Null,
      ]).annotate({
        description:
          'dropped_events_count is the number of dropped events. If the value is 0, then no events were dropped.',
      }),
    ),
    dropped_links_count: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(4294967295),
        ),
        Schema.Null,
      ]).annotate({
        description:
          'dropped_links_count is the number of dropped links after the maximum size was enforced. If this value is 0, then no links were dropped.',
      }),
    ),
    end_time_unix_nano: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThan(18446744073709552000),
        ),
        Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        Schema.Null,
      ]).annotate({
        description:
          'end_time_unix_nano is the end time of the span. On the client side, this is the time kept by the local machine where the span execution ends. On the server side, this is the time when the server application handler stops running.\nValue is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.\n\nThis field is semantically required and it is expected that end_time >= start_time.',
      }),
    ),
    events: Schema.optionalKey(
      Schema.Union([Schema.Array(OtlpEventSchema), Schema.Null]).annotate({
        description: 'events is a collection of Event items. A span with no events is valid.',
      }),
    ),
    flags: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(4294967295),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Flags, a bit field.\n\nBits 0-7 (8 least significant bits) are the trace flags as defined in W3C Trace Context specification. To read the 8-bit W3C trace flag, use `flags & SPAN_FLAGS_TRACE_FLAGS_MASK`.\n\nSee https://www.w3.org/TR/trace-context-2/#trace-flags for the flag definitions.\n\nBits 8 and 9 represent the 3 states of whether a span's parent is remote. The states are (unknown, is not remote, is remote).\nTo read whether the value is known, use `(flags & SPAN_FLAGS_CONTEXT_HAS_IS_REMOTE_MASK) != 0`.\nTo read whether the span is remote, use `(flags & SPAN_FLAGS_CONTEXT_IS_REMOTE_MASK) != 0`.\n\nWhen creating span messages, if the message is logically forwarded from another source with an equivalent flags fields (i.e., usually another OTLP span message), the field SHOULD be copied as-is. If creating from a source that does not have an equivalent flags field (such as a runtime representation of an OpenTelemetry span), the high 22 bits MUST be set to zero.\nReaders MUST NOT assume that bits 10-31 (22 most significant bits) will be zero.\n\n[Optional].",
      }),
    ),
    kind: Schema.Union([
      OtlpKindSchema,
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
      Schema.Null,
    ])
      .pipe(Schema.withDecodingDefault(Effect.succeed('SPAN_KIND_INTERNAL')))
      .annotate({
        description:
          'Distinguishes between spans generated in a particular context. For example, two spans with the same name may be distinguished using `CLIENT` (caller) and `SERVER` (callee) to identify queueing latency associated with the span.',
      }),
    links: Schema.optionalKey(Schema.Null),
    name: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "A description of the span's operation.\n\nFor example, the name can be a qualified method name or a file name and a line number where the operation is called. A best practice is to use the same display name at the same call point in an application. This makes it easier to correlate spans in different traces.\n\nThis field is semantically required to be set to non-empty string. Empty value is equivalent to an unknown span name.\n\nThis field is required.",
      }),
    ),
    parent_span_id: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isPattern(/^[A-Za-z0-9+\/]*={0,2}$/)),
        Schema.Null,
      ]).annotate({
        description:
          "The `span_id` of this span's parent span. If this is a root span, then this field must be empty. The ID is an 8-byte array.",
      }),
    ),
    span_id: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isPattern(/^[A-Za-z0-9+\/]*={0,2}$/)),
        Schema.Null,
      ]).annotate({
        description:
          'A unique identifier for a span within a trace, assigned when the span is created. The ID is an 8-byte array. An ID with all zeroes OR of length other than 8 bytes is considered invalid (empty string in OTLP/JSON is zero-length and thus is also invalid).\n\nThis field is required.',
      }),
    ),
    start_time_unix_nano: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThan(18446744073709552000),
        ),
        Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        Schema.Null,
      ]).annotate({
        description:
          "start_time_unix_nano is the start time of the span. On the client side, this is the time kept by the local machine where the span execution starts. On the server side, this is the time when the server's application handler starts running.\nValue is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.\n\nThis field is semantically required and it is expected that end_time >= start_time.",
      }),
    ),
    status: Schema.optionalKey(
      Schema.Union([OtlpStatusSchema, Schema.Null]).annotate({
        description:
          "An optional final status for this span. Semantically when Status isn't set, it means span's status code is unset, i.e. assume STATUS_CODE_UNSET (code = 0).",
      }),
    ),
    trace_id: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isPattern(/^[A-Za-z0-9+\/]*={0,2}$/)),
        Schema.Null,
      ]).annotate({
        description:
          'A unique identifier for a trace. All spans from the same trace share the same `trace_id`. The ID is a 16-byte array. An ID with all zeroes OR of length other than 16 bytes is considered invalid (empty string in OTLP/JSON is zero-length and thus is also invalid).\n\nThis field is required.',
      }),
    ),
    trace_state: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          'trace_state conveys information about request position in multiple distributed tracing graphs. It is a trace_state in w3c-trace-context format: https://www.w3.org/TR/trace-context/#tracestate-header\nSee also https://github.com/w3c/distributed-tracing for more details about this field.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'attributes',
        'dropped_attributes_count',
        'dropped_events_count',
        'dropped_links_count',
        'end_time_unix_nano',
        'events',
        'flags',
        'kind',
        'links',
        'name',
        'parent_span_id',
        'span_id',
        'start_time_unix_nano',
        'status',
        'trace_id',
        'trace_state',
      ].includes(key),
    ),
  ),
)

export type OtlpSpan = Schema.Schema.Type<typeof OtlpSpanSchema>

export const OtlpSpansResponseBodySchema = Schema.Struct({
  data: Schema.Array(OtlpSpanSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ description: 'Paginated response where each span follows OTLP JSON structure.' })

export type OtlpSpansResponseBody = Schema.Schema.Type<typeof OtlpSpansResponseBodySchema>

export const PatchAgentSessionRequestBodySchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'New title for the session' }),
  ),
  model: Schema.optionalKey(
    AgentModelSelectionSchema.annotate({ description: 'New model selection for the session' }),
  ),
}).annotate({
  description: 'Fields to update on a persisted session. Omit a field to leave it unchanged.',
})

export type PatchAgentSessionRequestBody = Schema.Schema.Type<
  typeof PatchAgentSessionRequestBodySchema
>

export const PatchAgentSessionResponseBodySchema = Schema.Struct({ data: AgentSessionDataSchema })

export type PatchAgentSessionResponseBody = Schema.Schema.Type<
  typeof PatchAgentSessionResponseBodySchema
>

export const PatchPromptRequestBodySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'New description for the prompt (null clears the description)',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'New metadata object for the prompt (replaces the existing metadata as a whole)',
    }),
  ),
}).annotate({ description: 'Fields to update on a prompt. Omit a field to leave it unchanged.' })

export type PatchPromptRequestBody = Schema.Schema.Type<typeof PatchPromptRequestBodySchema>

export const PatchPromptResponseBodySchema = Schema.Struct({ data: PromptSchema })

export type PatchPromptResponseBody = Schema.Schema.Type<typeof PatchPromptResponseBodySchema>

export const ProjectRetentionPolicyDataSchema = Schema.Struct({
  project_id: Schema.String,
  policy_id: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'The retention policy the project now uses, or null when the project falls back to the default policy.',
  }),
})

export type ProjectRetentionPolicyData = Schema.Schema.Type<typeof ProjectRetentionPolicyDataSchema>

export const UpsertOrDeleteSecretsResultSchema = Schema.Struct({
  upserted_keys: Schema.Array(Schema.String),
  deleted_keys: Schema.Array(Schema.String),
}).annotate({
  description: 'Result payload listing which keys were upserted and which were deleted.',
})

export type UpsertOrDeleteSecretsResult = Schema.Schema.Type<
  typeof UpsertOrDeleteSecretsResultSchema
>

export const ResponseBodyUpsertOrDeleteSecretsResultSchema = Schema.Struct({
  data: UpsertOrDeleteSecretsResultSchema,
})

export type ResponseBodyUpsertOrDeleteSecretsResult = Schema.Schema.Type<
  typeof ResponseBodyUpsertOrDeleteSecretsResultSchema
>

export const SecretKeyValueSchema = Schema.Struct({
  key: Schema.String,
  value: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Provide a string to create or update the secret, or explicit null to delete it. This field is required; omitting it returns 422.',
  }),
}).annotate({
  description: 'A single secret entry specifying a key and a required nullable value.',
})

export type SecretKeyValue = Schema.Schema.Type<typeof SecretKeyValueSchema>

export const SessionAnnotationSchema = Schema.Struct({
  id: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  source: Schema.Literals(['API', 'APP']),
  user_id: Schema.Union([Schema.String, Schema.Null]),
  name: Schema.String.annotate({ description: 'The name of the annotation' }),
  annotator_kind: Schema.Literals(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']).annotate({
    description: 'The kind of annotator used for the annotation',
  }),
  result: Schema.optionalKey(
    Schema.Union([AnnotationResultSchema, Schema.Null]).annotate({
      description: 'The result of the annotation',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Null]).annotate({
      description: 'Metadata for the annotation',
    }),
  ),
  identifier: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
  }),
  session_id: Schema.String.annotate({ description: 'Session ID' }),
})

export type SessionAnnotation = Schema.Schema.Type<typeof SessionAnnotationSchema>

export const SessionAnnotationsResponseBodySchema = Schema.Struct({
  data: Schema.Array(SessionAnnotationSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type SessionAnnotationsResponseBody = Schema.Schema.Type<
  typeof SessionAnnotationsResponseBodySchema
>

export const SetDatasetLabelsForDatasetResponseBodySchema = Schema.Struct({
  data: Schema.Array(DatasetLabelSchema),
})

export type SetDatasetLabelsForDatasetResponseBody = Schema.Schema.Type<
  typeof SetDatasetLabelsForDatasetResponseBodySchema
>

export const SetDatasetLabelsRequestBodySchema = Schema.Struct({
  dataset_label_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The complete set of dataset label GlobalIDs to apply to the dataset. Labels not in this list are removed from the dataset; an empty list removes all labels.',
    }),
  ),
})

export type SetDatasetLabelsRequestBody = Schema.Schema.Type<
  typeof SetDatasetLabelsRequestBodySchema
>

export const SetExperimentTagRequestBodySchema = Schema.Struct({
  name: IdentifierSchema.annotate({
    description:
      "The name of the tag to assign, e.g. 'baseline'. If another experiment on the same dataset already owns this tag, the tag is moved to this experiment.",
  }),
  description: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'An optional description of the tag (replaces any existing description)',
    }),
  ),
})

export type SetExperimentTagRequestBody = Schema.Schema.Type<
  typeof SetExperimentTagRequestBodySchema
>

export const SetExperimentTagResponseBodySchema = Schema.Struct({ data: ExperimentTagSchema })

export type SetExperimentTagResponseBody = Schema.Schema.Type<
  typeof SetExperimentTagResponseBodySchema
>

export const SetProjectAnnotationConfigsRequestBodySchema = Schema.Struct({
  annotation_config_ids: Schema.Array(Schema.String).annotate({
    description:
      'The complete set of annotation configuration GlobalIDs that should be assigned to the project. Configs not in this list are unassigned; an empty list clears all assignments.',
  }),
})

export type SetProjectAnnotationConfigsRequestBody = Schema.Schema.Type<
  typeof SetProjectAnnotationConfigsRequestBodySchema
>

export const SetProjectAnnotationConfigsResponseBodySchema = Schema.Struct({
  data: Schema.Array(
    Schema.Union([
      (() => {
        const M0 = CategoricalAnnotationConfigSchema
        const M1 = Schema.Struct({ type: Schema.Literal('CATEGORICAL') })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
        const M0 = ContinuousAnnotationConfigSchema
        const M1 = Schema.Struct({ type: Schema.Literal('CONTINUOUS') })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
        const M0 = FreeformAnnotationConfigSchema
        const M1 = Schema.Struct({ type: Schema.Literal('FREEFORM') })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type SetProjectAnnotationConfigsResponseBody = Schema.Schema.Type<
  typeof SetProjectAnnotationConfigsResponseBodySchema
>

export const SetProjectRetentionPolicyRequestBodySchema = Schema.Struct({
  policy_id: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'The ID (GlobalID) of an existing trace retention policy to assign, or null to reset the project to the default policy.',
  }),
})

export type SetProjectRetentionPolicyRequestBody = Schema.Schema.Type<
  typeof SetProjectRetentionPolicyRequestBodySchema
>

export const SetProjectRetentionPolicyResponseBodySchema = Schema.Struct({
  data: ProjectRetentionPolicyDataSchema,
})

export type SetProjectRetentionPolicyResponseBody = Schema.Schema.Type<
  typeof SetProjectRetentionPolicyResponseBodySchema
>

export const SpanAnnotationSchema = Schema.Struct({
  id: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  source: Schema.Literals(['API', 'APP']),
  user_id: Schema.Union([Schema.String, Schema.Null]),
  name: Schema.String.annotate({ description: 'The name of the annotation' }),
  annotator_kind: Schema.Literals(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']).annotate({
    description: 'The kind of annotator used for the annotation',
  }),
  result: Schema.optionalKey(
    Schema.Union([AnnotationResultSchema, Schema.Null]).annotate({
      description: 'The result of the annotation',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Null]).annotate({
      description: 'Metadata for the annotation',
    }),
  ),
  identifier: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
  }),
  span_id: Schema.String.annotate({
    description: 'OpenTelemetry Span ID (hex format w/o 0x prefix)',
  }),
})

export type SpanAnnotation = Schema.Schema.Type<typeof SpanAnnotationSchema>

export const SpanAnnotationsResponseBodySchema = Schema.Struct({
  data: Schema.Array(SpanAnnotationSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type SpanAnnotationsResponseBody = Schema.Schema.Type<
  typeof SpanAnnotationsResponseBodySchema
>

export const SpansResponseBodySchema = Schema.Struct({
  data: Schema.Array(SpanSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type SpansResponseBody = Schema.Schema.Type<typeof SpansResponseBodySchema>

export const SubmitAgentSessionToolApprovalsRequestBodySchema = Schema.Struct({
  toolApprovals: Schema.Array(ToolApprovalSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Answers to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Resending a persisted answer is a no-op; an answer that reverses one, or that matches no call awaiting approval, is rejected with HTTP 409 and code ``agent_session_tool_approvals_conflict``.',
    }),
  lastMessageId: Schema.String.annotate({
    description:
      "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
  }),
}).annotate({ description: 'Persist answered tool approvals without continuing the turn.' })

export type SubmitAgentSessionToolApprovalsRequestBody = Schema.Schema.Type<
  typeof SubmitAgentSessionToolApprovalsRequestBodySchema
>

export const SubmitAgentSessionToolApprovalsResponseBodySchema = Schema.Struct({
  data: PhoenixUIMessageSchema,
}).annotate({ description: 'The trailing assistant message with the submitted approvals applied.' })

export type SubmitAgentSessionToolApprovalsResponseBody = Schema.Schema.Type<
  typeof SubmitAgentSessionToolApprovalsResponseBodySchema
>

export const SubmitAgentSessionToolOutputsRequestBodySchema = Schema.Struct({
  toolOutputs: Schema.Array(
    Schema.Union([
      PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
      PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
      PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
      PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
    ]),
  )
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Client tool results for pending calls on the trailing assistant message, matched by ``toolCallId``. Resending a persisted output verbatim is a no-op; an output that differs from the persisted result or matches no call is rejected with HTTP 409 and code ``agent_session_tool_outputs_conflict``.',
    }),
  lastMessageId: Schema.String.annotate({
    description:
      "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
  }),
}).annotate({ description: 'Persist resolved client tool outputs without continuing the turn.' })

export type SubmitAgentSessionToolOutputsRequestBody = Schema.Schema.Type<
  typeof SubmitAgentSessionToolOutputsRequestBodySchema
>

export const SubmitAgentSessionToolOutputsResponseBodySchema = Schema.Struct({
  data: PhoenixUIMessageSchema,
}).annotate({ description: 'The trailing assistant message with the submitted outputs applied.' })

export type SubmitAgentSessionToolOutputsResponseBody = Schema.Schema.Type<
  typeof SubmitAgentSessionToolOutputsResponseBodySchema
>

export const TraceAnnotationSchema = Schema.Struct({
  id: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  source: Schema.Literals(['API', 'APP']),
  user_id: Schema.Union([Schema.String, Schema.Null]),
  name: Schema.String.annotate({ description: 'The name of the annotation' }),
  annotator_kind: Schema.Literals(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']).annotate({
    description: 'The kind of annotator used for the annotation',
  }),
  result: Schema.optionalKey(
    Schema.Union([AnnotationResultSchema, Schema.Null]).annotate({
      description: 'The result of the annotation',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Null]).annotate({
      description: 'Metadata for the annotation',
    }),
  ),
  identifier: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
  }),
  trace_id: Schema.String.annotate({
    description: 'OpenTelemetry Trace ID (hex format w/o 0x prefix)',
  }),
})

export type TraceAnnotation = Schema.Schema.Type<typeof TraceAnnotationSchema>

export const TraceAnnotationsResponseBodySchema = Schema.Struct({
  data: Schema.Array(TraceAnnotationSchema),
  next_cursor: Schema.Union([Schema.String, Schema.Null]),
})

export type TraceAnnotationsResponseBody = Schema.Schema.Type<
  typeof TraceAnnotationsResponseBodySchema
>

export const TransferTracesDataSchema = Schema.Struct({
  transferred_trace_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of traces that were moved to the destination project.',
  }),
  destination_project_id: Schema.String.annotate({
    description: 'The ID (GlobalID) of the project the traces were moved to.',
  }),
})

export type TransferTracesData = Schema.Schema.Type<typeof TransferTracesDataSchema>

export const TransferTracesRequestBodySchema = Schema.Struct({
  trace_identifiers: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'The traces to transfer. Each identifier is either a trace ID (GlobalID) or an OpenTelemetry trace_id (hex string). Must be non-empty, and all traces must currently belong to the same source project.',
    }),
  destination_project_identifier: Schema.String.annotate({
    description: 'The destination project: either project ID (GlobalID) or project name.',
  }),
})

export type TransferTracesRequestBody = Schema.Schema.Type<typeof TransferTracesRequestBodySchema>

export const TransferTracesResponseBodySchema = Schema.Struct({ data: TransferTracesDataSchema })

export type TransferTracesResponseBody = Schema.Schema.Type<typeof TransferTracesResponseBodySchema>

export const UpdateAnnotationConfigResponseBodySchema = Schema.Struct({
  data: Schema.Union([
    (() => {
      const M0 = CategoricalAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('CATEGORICAL') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = ContinuousAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('CONTINUOUS') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      const M0 = FreeformAnnotationConfigSchema
      const M1 = Schema.Struct({ type: Schema.Literal('FREEFORM') })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type UpdateAnnotationConfigResponseBody = Schema.Schema.Type<
  typeof UpdateAnnotationConfigResponseBodySchema
>

export const UpdateDatasetLabelRequestBodySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      Schema.Null,
    ]).annotate({ description: 'New name for the label (null is rejected; name is required)' }),
  ),
  color: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(Schema.isPattern(/^#([0-9a-f]{6})$/)).annotate({
        description: "A lowercase six-digit hex color code (e.g. '#00cc88')",
      }),
      Schema.Null,
    ]).annotate({ description: 'New lowercase hex color code for the label (null is rejected)' }),
  ),
  description: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'New description for the label (null clears the description)',
    }),
  ),
}).annotate({
  description: 'Fields to update on a dataset label. Omit a field to leave it unchanged.',
})

export type UpdateDatasetLabelRequestBody = Schema.Schema.Type<
  typeof UpdateDatasetLabelRequestBodySchema
>

export const UpdateDatasetLabelResponseBodySchema = Schema.Struct({ data: DatasetLabelSchema })

export type UpdateDatasetLabelResponseBody = Schema.Schema.Type<
  typeof UpdateDatasetLabelResponseBodySchema
>

export const UpdateDatasetSplitRequestBodySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'A new unique name for the split.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'A new description, or null to clear it.',
    }),
  ),
  color: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'A new hex color for the split.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Null]).annotate({
      description: 'New JSON metadata that replaces the existing metadata.',
    }),
  ),
  add_example_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Dataset example identifiers (GlobalIDs or user-provided IDs) to add to the split. Each example must belong to this dataset. Adding an example already in the split is a no-op.',
    }),
  ),
  remove_example_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Dataset example identifiers (GlobalIDs or user-provided IDs) to remove from the split.',
    }),
  ),
})

export type UpdateDatasetSplitRequestBody = Schema.Schema.Type<
  typeof UpdateDatasetSplitRequestBodySchema
>

export const UpdateDatasetSplitResponseBodySchema = Schema.Struct({ data: DatasetSplitSchema })

export type UpdateDatasetSplitResponseBody = Schema.Schema.Type<
  typeof UpdateDatasetSplitResponseBodySchema
>

export const UpdateExperimentRequestBodySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'New name for the experiment (null is rejected; name is required)',
    }),
  ),
  description: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'New description for the experiment (null clears the description)',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Null]).annotate({
      description:
        'New metadata object for the experiment (replaces the existing metadata as a whole; null is rejected)',
    }),
  ),
}).annotate({
  description: 'Fields to update on an experiment. Omit a field to leave it unchanged.',
})

export type UpdateExperimentRequestBody = Schema.Schema.Type<
  typeof UpdateExperimentRequestBodySchema
>

export const UpdateExperimentResponseBodySchema = Schema.Struct({ data: ExperimentSchema })

export type UpdateExperimentResponseBody = Schema.Schema.Type<
  typeof UpdateExperimentResponseBodySchema
>

export const UpdateProjectRequestBodySchema = Schema.Struct({
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
})

export type UpdateProjectRequestBody = Schema.Schema.Type<typeof UpdateProjectRequestBodySchema>

export const UpdateProjectResponseBodySchema = Schema.Struct({ data: ProjectSchema })

export type UpdateProjectResponseBody = Schema.Schema.Type<typeof UpdateProjectResponseBodySchema>

export const UploadDatasetDataSchema = Schema.Struct({
  dataset_id: Schema.String,
  version_id: Schema.String,
  num_created_examples: Schema.Number.check(Schema.isInt()),
  num_updated_examples: Schema.Number.check(Schema.isInt()),
  num_deleted_examples: Schema.Number.check(Schema.isInt()),
})

export type UploadDatasetData = Schema.Schema.Type<typeof UploadDatasetDataSchema>

export const UploadDatasetResponseBodySchema = Schema.Struct({ data: UploadDatasetDataSchema })

export type UploadDatasetResponseBody = Schema.Schema.Type<typeof UploadDatasetResponseBodySchema>

export const UpsertExperimentEvaluationRequestBodySchema = Schema.Struct({
  experiment_run_id: Schema.String.annotate({
    description: 'The ID of the experiment run being evaluated',
  }),
  name: Schema.String.annotate({ description: 'The name of the evaluation' }),
  annotator_kind: Schema.Literals(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']).annotate({
    description: 'The kind of annotator used for the evaluation',
  }),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The start time of the evaluation in ISO format' }),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The end time of the evaluation in ISO format' }),
  result: Schema.optionalKey(
    Schema.Union([ExperimentEvaluationResultSchema, Schema.Null]).annotate({
      description: 'The result of the evaluation. Either result or error must be provided.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Error message if the evaluation encountered an error. Either result or error must be provided.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Null]).annotate({
      description: 'Metadata for the evaluation',
    }),
  ),
  trace_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Optional trace ID for tracking',
    }),
  ),
})

export type UpsertExperimentEvaluationRequestBody = Schema.Schema.Type<
  typeof UpsertExperimentEvaluationRequestBodySchema
>

export const UpsertExperimentEvaluationResponseBodyDataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the upserted experiment evaluation' }),
})

export type UpsertExperimentEvaluationResponseBodyData = Schema.Schema.Type<
  typeof UpsertExperimentEvaluationResponseBodyDataSchema
>

export const UpsertExperimentEvaluationResponseBodySchema = Schema.Struct({
  data: UpsertExperimentEvaluationResponseBodyDataSchema,
})

export type UpsertExperimentEvaluationResponseBody = Schema.Schema.Type<
  typeof UpsertExperimentEvaluationResponseBodySchema
>

export const UpsertOrDeleteSecretsRequestSchema = Schema.Struct({
  secrets: Schema.Array(SecretKeyValueSchema),
}).annotate({ description: 'Request body for the PUT /secrets endpoint.' })

export type UpsertOrDeleteSecretsRequest = Schema.Schema.Type<
  typeof UpsertOrDeleteSecretsRequestSchema
>

export const AgentErrorDataSchema = Schema.StructWithRest(
  Schema.Struct({ errorText: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['errorText'].includes(key))),
  )
  .annotate({
    description: 'Payload of the durable ``data-error`` part persisted for protocol errors.',
  })

export type AgentErrorData = Schema.Schema.Type<typeof AgentErrorDataSchema>

export const AgentErrorChunkSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('data-error').pipe(
      Schema.withDecodingDefault(Effect.succeed('data-error')),
    ),
    id: Schema.Union([Schema.String, Schema.Null]).pipe(
      Schema.withDecodingDefault(Effect.succeed(null)),
    ),
    data: AgentErrorDataSchema,
    transient: Schema.Union([Schema.Boolean, Schema.Null]).pipe(
      Schema.withDecodingDefault(Effect.succeed(null)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'id', 'data', 'transient'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Durable data part paired with a standard protocol ``error`` chunk.\n\nStandard ``error`` chunks are transient: the reducer routes them to error\ncallbacks without adding a message part, so they vanish from persisted\ntranscripts. Pairing each one with this ``data-error`` part records the\nerror durably in the message for persistence, reload, and subagents.',
  })

export type AgentErrorChunk = Schema.Schema.Type<typeof AgentErrorChunkSchema>

export const PhoenixToolCallCallbackProviderMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    toolExecutionEnvironment: Schema.Literals(['client', 'server']),
    toolInputEmittedAt: Schema.Union([Schema.String, Schema.Null]).pipe(
      Schema.withDecodingDefault(Effect.succeed(null)),
    ),
    clientStartedAt: Schema.Union([Schema.String, Schema.Null]).pipe(
      Schema.withDecodingDefault(Effect.succeed(null)),
    ),
    clientEndedAt: Schema.Union([Schema.String, Schema.Null]).pipe(
      Schema.withDecodingDefault(Effect.succeed(null)),
    ),
    outcome: Schema.Union([Schema.Literal('interrupted'), Schema.Null]).pipe(
      Schema.withDecodingDefault(Effect.succeed(null)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'toolExecutionEnvironment',
          'toolInputEmittedAt',
          'clientStartedAt',
          'clientEndedAt',
          'outcome',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Shape of the ``phoenix`` namespace the browser returns in\n``callProviderMetadata`` on resolved tool parts: the server-stamped fields\nplus browser-recorded execution timings.',
  })

export type PhoenixToolCallCallbackProviderMetadata = Schema.Schema.Type<
  typeof PhoenixToolCallCallbackProviderMetadataSchema
>

export const PhoenixToolCallProviderMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    toolExecutionEnvironment: Schema.Literals(['client', 'server']),
    toolInputEmittedAt: Schema.Union([Schema.String, Schema.Null]).pipe(
      Schema.withDecodingDefault(Effect.succeed(null)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['toolExecutionEnvironment', 'toolInputEmittedAt'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Payload Phoenix stamps under the ``phoenix`` namespace of Vercel AI\n``providerMetadata`` on tool-call chunks (``tool-input-start`` and\n``tool-input-available``).',
  })

export type PhoenixToolCallProviderMetadata = Schema.Schema.Type<
  typeof PhoenixToolCallProviderMetadataSchema
>

export const SessionSummaryChunkSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('data-session-summary').pipe(
      Schema.withDecodingDefault(Effect.succeed('data-session-summary')),
    ),
    id: Schema.Union([Schema.String, Schema.Null]).pipe(
      Schema.withDecodingDefault(Effect.succeed(null)),
    ),
    data: Schema.String,
    transient: Schema.Literal(true).pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'id', 'data', 'transient'].includes(key)),
    ),
  )
  .annotate({
    description:
      "Transient ``data-session-summary`` stream chunk: the LLM-generated\nsession title, emitted on any turn that starts with the session still\nuntitled. Being transient, it reaches the client's ``onData`` callback\nbut is never appended to the message parts.\n\nSee the Vercel AI SDK data stream protocol:\n    - Data parts: https://ai-sdk.dev/docs/ai-sdk-ui/stream-protocol#data-parts\n    - Transient parts: https://ai-sdk.dev/docs/ai-sdk-ui/streaming-data#transient-data-parts-ephemeral",
  })

export type SessionSummaryChunk = Schema.Schema.Type<typeof SessionSummaryChunkSchema>

export const TranscriptPersistedDataSchema = Schema.Struct({ messageId: Schema.String })

export type TranscriptPersistedData = Schema.Schema.Type<typeof TranscriptPersistedDataSchema>

export const TranscriptPersistedChunkSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('data-transcript-persisted').pipe(
      Schema.withDecodingDefault(Effect.succeed('data-transcript-persisted')),
    ),
    id: Schema.Union([Schema.String, Schema.Null]).pipe(
      Schema.withDecodingDefault(Effect.succeed(null)),
    ),
    data: TranscriptPersistedDataSchema,
    transient: Schema.Literal(true).pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'id', 'data', 'transient'].includes(key)),
    ),
  )
  .annotate({ description: 'Confirms that a streamed assistant message is durable.' })

export type TranscriptPersistedChunk = Schema.Schema.Type<typeof TranscriptPersistedChunkSchema>

export const getV1AnnotationConfigsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination (base64-encoded annotation config ID)' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ description: 'Maximum number of configs to return' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetAnnotationConfigsResponseBodySchema),
})

export const postV1AnnotationConfigsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAnnotationConfigDataSchema),
  response: Schema.toStandardSchemaV1(CreateAnnotationConfigResponseBodySchema),
})

export const getV1AnnotationConfigsConfigIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      config_identifier: Schema.String.annotate({
        description: 'ID or name of the annotation configuration',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetAnnotationConfigResponseBodySchema),
})

export const putV1AnnotationConfigsConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      config_id: Schema.String.annotate({ description: 'ID of the annotation configuration' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateAnnotationConfigDataSchema),
  response: Schema.toStandardSchemaV1(UpdateAnnotationConfigResponseBodySchema),
})

export const deleteV1AnnotationConfigsConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      config_id: Schema.String.annotate({ description: 'ID of the annotation configuration' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteAnnotationConfigResponseBodySchema),
})

export const getV1ProjectsProjectIdentifierAnnotationConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description: 'The project identifier: either project ID or project name.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination (base64-encoded annotation config ID)' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ description: 'Maximum number of configs to return' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetProjectAnnotationConfigsResponseBodySchema),
})

export const putV1ProjectsProjectIdentifierAnnotationConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description: 'The project identifier: either project ID or project name.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetProjectAnnotationConfigsRequestBodySchema),
  response: Schema.toStandardSchemaV1(SetProjectAnnotationConfigsResponseBodySchema),
})

export const putV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project_identifier: Schema.String.annotate({
          description: 'The project identifier: either project ID or project name.',
        }),
        config_identifier: Schema.String.annotate({
          description: 'The annotation configuration identifier: either ID or name.',
        }),
      }),
    ),
    response: Schema.toStandardSchemaV1(AssignAnnotationConfigToProjectResponseBodySchema),
  },
)

export const deleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project_identifier: Schema.String.annotate({
          description: 'The project identifier: either project ID or project name.',
        }),
        config_identifier: Schema.String.annotate({
          description: 'The annotation configuration identifier: either ID or name.',
        }),
      }),
    ),
  })

export const getV1ProjectsProjectIdentifierSpanAnnotationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description:
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      span_ids: Schema.optionalKey(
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
          description:
            'Optional list of span ids to fetch annotations for. If omitted, `identifier` must be supplied.',
        }),
      ),
      identifier: Schema.optionalKey(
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
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                    ),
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
            'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `span_ids` must be supplied. When combined with `span_ids`, results are the AND-intersection of both filters.',
        }),
      ),
      include_annotation_names: Schema.optionalKey(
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
          description:
            'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
        }),
      ),
      exclude_annotation_names: Schema.optionalKey(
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
        ).annotate({ description: 'Optional list of annotation names to exclude from results.' }),
      ),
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
        ]).annotate({ description: 'A cursor for pagination' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(10000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({
          description: 'The maximum number of annotations to return in a single request',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpanAnnotationsResponseBodySchema),
})

export const deleteV1ProjectsProjectIdentifierSpanAnnotationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description:
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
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
            'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
        }),
      ),
      identifier: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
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
            'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
        }),
      ),
      annotator_kind: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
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
            'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
        }),
      ),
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
        ]).annotate({
          description:
            'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
        }),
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
        ]).annotate({
          description:
            'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
        }),
      ),
      delete_all: Schema.String.check(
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
            'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
        }),
    }),
  ),
})

export const getV1ProjectsProjectIdentifierTraceAnnotationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description:
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      trace_ids: Schema.optionalKey(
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
          description:
            'Optional list of trace ids to fetch annotations for. If omitted, `identifier` must be supplied.',
        }),
      ),
      identifier: Schema.optionalKey(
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
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                    ),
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
            'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `trace_ids` must be supplied. When combined with `trace_ids`, results are the AND-intersection of both filters.',
        }),
      ),
      include_annotation_names: Schema.optionalKey(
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
          description:
            'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
        }),
      ),
      exclude_annotation_names: Schema.optionalKey(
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
        ).annotate({ description: 'Optional list of annotation names to exclude from results.' }),
      ),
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
        ]).annotate({ description: 'A cursor for pagination' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(10000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({
          description: 'The maximum number of annotations to return in a single request',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TraceAnnotationsResponseBodySchema),
})

export const deleteV1ProjectsProjectIdentifierTraceAnnotationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description:
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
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
            'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
        }),
      ),
      identifier: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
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
            'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
        }),
      ),
      annotator_kind: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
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
            'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
        }),
      ),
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
        ]).annotate({
          description:
            'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
        }),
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
        ]).annotate({
          description:
            'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
        }),
      ),
      delete_all: Schema.String.check(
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
            'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
        }),
    }),
  ),
})

export const getV1ProjectsProjectIdentifierSessionAnnotationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description:
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      session_ids: Schema.optionalKey(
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
          description:
            'Optional list of session ids to fetch annotations for. If omitted, `identifier` must be supplied.',
        }),
      ),
      identifier: Schema.optionalKey(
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
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                    ),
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
            'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `session_ids` must be supplied. When combined with `session_ids`, results are the AND-intersection of both filters.',
        }),
      ),
      include_annotation_names: Schema.optionalKey(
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
          description:
            'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
        }),
      ),
      exclude_annotation_names: Schema.optionalKey(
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
        ).annotate({ description: 'Optional list of annotation names to exclude from results.' }),
      ),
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
        ]).annotate({ description: 'A cursor for pagination' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(10000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({
          description: 'The maximum number of annotations to return in a single request',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SessionAnnotationsResponseBodySchema),
})

export const deleteV1ProjectsProjectIdentifierSessionAnnotationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description:
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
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
            'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
        }),
      ),
      identifier: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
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
            'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
        }),
      ),
      annotator_kind: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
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
            'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
        }),
      ),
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
        ]).annotate({
          description:
            'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
        }),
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
        ]).annotate({
          description:
            'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
        }),
      ),
      delete_all: Schema.String.check(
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
            'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
        }),
    }),
  ),
})

export const getV1DatasetLabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination (a dataset label GlobalID)' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ description: 'The max number of dataset labels to return at a time.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetDatasetLabelsResponseBodySchema),
})

export const postV1DatasetLabelsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateDatasetLabelRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateDatasetLabelResponseBodySchema),
})

export const getV1DatasetLabelsLabelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      label_id: Schema.String.annotate({ description: 'The ID of the dataset label' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetDatasetLabelResponseBodySchema),
})

export const deleteV1DatasetLabelsLabelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      label_id: Schema.String.annotate({ description: 'The ID of the dataset label' }),
    }),
  ),
})

export const patchV1DatasetLabelsLabelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      label_id: Schema.String.annotate({ description: 'The ID of the dataset label' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateDatasetLabelRequestBodySchema),
  response: Schema.toStandardSchemaV1(UpdateDatasetLabelResponseBodySchema),
})

export const getV1DatasetsDatasetIdentifierLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dataset_identifier: Schema.String.annotate({
        description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDatasetLabelsForDatasetResponseBodySchema),
})

export const putV1DatasetsDatasetIdentifierLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dataset_identifier: Schema.String.annotate({
        description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetDatasetLabelsRequestBodySchema),
  response: Schema.toStandardSchemaV1(SetDatasetLabelsForDatasetResponseBodySchema),
})

export const putV1DatasetsDatasetIdentifierLabelsLabelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dataset_identifier: Schema.String.annotate({
        description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
      }),
      label_id: Schema.String.annotate({ description: 'The ID of the dataset label to apply' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AddDatasetLabelToDatasetResponseBodySchema),
})

export const deleteV1DatasetsDatasetIdentifierLabelsLabelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dataset_identifier: Schema.String.annotate({
        description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
      }),
      label_id: Schema.String.annotate({ description: 'The ID of the dataset label to remove' }),
    }),
  ),
})

export const getV1DatasetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination' }),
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
        ]).annotate({ description: 'An optional dataset name to filter by' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ description: 'The max number of datasets to return at a time.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDatasetsResponseBodySchema),
})

export const getV1DatasetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the dataset' }) }),
  ),
  response: Schema.toStandardSchemaV1(GetDatasetResponseBodySchema),
})

export const deleteV1DatasetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The ID of the dataset to delete.' }),
    }),
  ),
})

export const getV1DatasetsIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the dataset' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ description: 'The max number of dataset versions to return at a time' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDatasetVersionsResponseBodySchema),
})

export const postV1DatasetsUploadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sync: Schema.String.check(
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
            'If true, fulfill request synchronously and return JSON containing dataset_id.',
        }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(Schema.Literals(['create', 'append', 'update'])),
      name: Schema.String,
      description: Schema.optionalKey(Schema.String),
      'input_keys[]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
      ),
      'output_keys[]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
      ),
      'metadata_keys[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ),
      ),
      'split_keys[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ).annotate({
          description:
            'Deprecated: use split_key instead. Column names for auto-assigning examples to splits',
        }),
      ),
      split_key: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Single column name containing split names (plain string or JSON list) per row',
        }),
      ),
      'flatten_keys[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
        ).annotate({
          description:
            'Column names whose object values should be flattened into their selected bucket',
        }),
      ),
      span_id_key: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Column name for span IDs to link examples back to spans',
        }),
      ),
      example_id_key: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Column name containing stable IDs for examples. When provided, examples with matching IDs are updated in place when their content changes.',
        }),
      ),
      file: Schema.instanceOf(File),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(Schema.Literals(['create', 'append', 'update'])),
      name: Schema.String,
      description: Schema.optionalKey(Schema.String),
      inputs: Schema.Array(Schema.Struct({})),
      outputs: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      metadata: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      splits: Schema.optionalKey(
        Schema.Array(
          Schema.Union([Schema.String, Schema.Array(Schema.String), Schema.Null]),
        ).annotate({ description: 'Split per example: string, string array, or null' }),
      ),
      span_ids: Schema.optionalKey(
        Schema.Array(Schema.Union([Schema.String, Schema.Null])).annotate({
          description: 'Span IDs to link examples back to spans',
        }),
      ),
      example_ids: Schema.optionalKey(
        Schema.Array(Schema.Union([Schema.String, Schema.Null])).annotate({
          description:
            "Optional example ID per example. If provided, it is used as the example's stable public ID.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([UploadDatasetResponseBodySchema, Schema.Null])),
})

export const getV1DatasetsIdExamplesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the dataset' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      version_id: Schema.optionalKey(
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
            'The ID of the dataset version (if omitted, returns data from the latest version)',
        }),
      ),
      split: Schema.optionalKey(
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
          description: 'List of dataset split identifiers (GlobalIDs or names) to filter by',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDatasetExamplesResponseBodySchema),
})

export const deleteV1DatasetsIdExamplesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the dataset' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      example_ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
      ).annotate({
        description:
          'Identifiers of the examples to delete: dataset example IDs (GlobalIDs) or user-provided IDs. To delete more examples, send more requests.',
      }),
    }),
  ),
})

export const getV1DatasetsDatasetIdentifierSplitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dataset_identifier: Schema.String.annotate({
        description: 'The dataset identifier: either dataset ID or dataset name.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ description: 'The max number of dataset splits to return at a time.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDatasetSplitsResponseBodySchema),
})

export const postV1DatasetsDatasetIdentifierSplitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dataset_identifier: Schema.String.annotate({
        description: 'The dataset identifier: either dataset ID or dataset name.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateDatasetSplitRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateDatasetSplitResponseBodySchema),
})

export const deleteV1DatasetsDatasetIdentifierSplitsSplitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dataset_identifier: Schema.String.annotate({
        description: 'The dataset identifier: either dataset ID or dataset name.',
      }),
      split_id: Schema.String.annotate({ description: 'The ID (GlobalID) of the dataset split.' }),
    }),
  ),
})

export const patchV1DatasetsDatasetIdentifierSplitsSplitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dataset_identifier: Schema.String.annotate({
        description: 'The dataset identifier: either dataset ID or dataset name.',
      }),
      split_id: Schema.String.annotate({ description: 'The ID (GlobalID) of the dataset split.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateDatasetSplitRequestBodySchema),
  response: Schema.toStandardSchemaV1(UpdateDatasetSplitResponseBodySchema),
})

export const getV1DatasetsIdCsvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the dataset' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      version_id: Schema.optionalKey(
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
            'The ID of the dataset version (if omitted, returns data from the latest version)',
        }),
      ),
    }),
  ),
})

export const getV1DatasetsIdJsonlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the dataset' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      version_id: Schema.optionalKey(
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
            'The ID of the dataset version (if omitted, returns data from the latest version)',
        }),
      ),
    }),
  ),
})

export const getV1DatasetsIdJsonlOpenaiFtHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the dataset' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      version_id: Schema.optionalKey(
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
            'The ID of the dataset version (if omitted, returns data from the latest version)',
        }),
      ),
    }),
  ),
})

export const getV1DatasetsIdJsonlOpenaiEvalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the dataset' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      version_id: Schema.optionalKey(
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
            'The ID of the dataset version (if omitted, returns data from the latest version)',
        }),
      ),
    }),
  ),
})

export const getV1DatasetsDatasetIdExperimentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dataset_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination (base64-encoded experiment ID)' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ description: 'The max number of experiments to return at a time.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListExperimentsResponseBodySchema),
})

export const postV1DatasetsDatasetIdExperimentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dataset_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateExperimentRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateExperimentResponseBodySchema),
})

export const getV1ExperimentsExperimentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ experiment_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetExperimentResponseBodySchema),
})

export const deleteV1ExperimentsExperimentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ experiment_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      delete_project: Schema.String.check(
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
            'If true, also delete the project associated with the experiment that contains traces and spans for the experiment tasks.',
        }),
    }),
  ),
})

export const patchV1ExperimentsExperimentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ experiment_id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateExperimentRequestBodySchema),
  response: Schema.toStandardSchemaV1(UpdateExperimentResponseBodySchema),
})

export const getV1ExperimentsExperimentIdIncompleteRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ experiment_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ description: 'Maximum number of examples with incomplete runs to return' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetIncompleteExperimentRunsResponseBodySchema),
})

export const getV1ExperimentsExperimentIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ experiment_id: Schema.String })),
})

export const getV1ExperimentsExperimentIdCsvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ experiment_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1ExperimentsExperimentIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      experiment_id: Schema.String.annotate({ description: 'The ID of the experiment' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListExperimentTagsResponseBodySchema),
})

export const postV1ExperimentsExperimentIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      experiment_id: Schema.String.annotate({ description: 'The ID of the experiment' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetExperimentTagRequestBodySchema),
  response: Schema.toStandardSchemaV1(SetExperimentTagResponseBodySchema),
})

export const deleteV1ExperimentsExperimentIdTagsTagIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      experiment_id: Schema.String.annotate({ description: 'The ID of the experiment' }),
      tag_identifier: Schema.String.annotate({
        description: 'The node ID or name of the tag to remove',
      }),
    }),
  ),
})

export const getV1ExperimentsExperimentIdRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ experiment_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination (base64-encoded experiment run ID)' }),
      ),
      limit: Schema.optionalKey(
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
                  .check(Schema.isInt(), Schema.isGreaterThan(0)),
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
            'The max number of experiment runs to return at a time. If not specified, returns all results.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListExperimentRunsResponseBodySchema),
})

export const postV1ExperimentsExperimentIdRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ experiment_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateExperimentRunRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateExperimentRunResponseBodySchema),
})

export const getV1ExperimentsExperimentIdIncompleteEvaluationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ experiment_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      evaluation_name: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({ description: 'Evaluation names to check' }),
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
        ]).annotate({ description: 'Cursor for pagination' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ description: 'Maximum number of runs with incomplete evaluations to return' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetIncompleteEvaluationsResponseBodySchema),
})

export const postV1ExperimentEvaluationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpsertExperimentEvaluationRequestBodySchema),
  response: Schema.toStandardSchemaV1(UpsertExperimentEvaluationResponseBodySchema),
})

export const getV1ProjectsProjectIdentifierTracesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description: 'The project identifier: either project ID or project name.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
        ]).annotate({ description: 'Inclusive lower bound on trace start time (ISO 8601)' }),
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
        ]).annotate({ description: 'Exclusive upper bound on trace start time (ISO 8601)' }),
      ),
      sort: Schema.Literals(['start_time', 'latency_ms'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('start_time')))
        .annotate({ description: 'Sort field' }),
      order: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
        .annotate({ description: 'Sort direction' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ description: 'Maximum number of traces to return' }),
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
        ]).annotate({ description: 'Pagination cursor returned by a previous request' }),
      ),
      include_spans: Schema.String.check(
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
            'If true, include full span details for each trace. This significantly increases response size and query latency, especially with large page sizes. Prefer fetching spans lazily for individual traces when possible.',
        }),
      session_identifier: Schema.optionalKey(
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
          description:
            'List of session identifiers to filter traces by. Each value can be either a session_id string or a session GlobalID. Only traces belonging to the specified sessions will be returned.',
        }),
      ),
      error: Schema.optionalKey(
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
            'Deprecated: use `filter=error_count > 0` or `filter=error_count == 0`. Filter by trace error status. If true, only return traces that contain at least one span with `status_code == ERROR`. If false, only return traces with no errored spans. If omitted, traces are not filtered by error status.',
          jsonSchemaDeprecated: true,
        }),
      ),
      min_latency_ms: Schema.optionalKey(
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
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isGreaterThanOrEqualTo(0)),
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
            'Inclusive lower bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms >= N`.',
          jsonSchemaDeprecated: true,
        }),
      ),
      max_latency_ms: Schema.optionalKey(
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
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isGreaterThanOrEqualTo(0)),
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
            'Inclusive upper bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms <= N`.',
          jsonSchemaDeprecated: true,
        }),
      ),
      filter: Schema.optionalKey(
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
            'Trace filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Combined with other filters using AND. Empty expressions do not filter. Invalid expressions return 400.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTracesResponseBodySchema),
})

export const deleteV1ProjectsProjectIdentifierTracesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description: 'The project identifier: either project ID or project name.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_time: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Required inclusive lower bound on trace start time (ISO 8601).' }),
      end_time: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Required exclusive upper bound on trace start time (ISO 8601).' }),
    }),
  ),
})

export const postV1TraceAnnotationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sync: Schema.String.check(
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
        .annotate({ description: 'If true, fulfill request synchronously.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnnotateTracesRequestBodySchema),
  response: Schema.toStandardSchemaV1(AnnotateTracesResponseBodySchema),
})

export const postV1TraceNotesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateTraceNoteRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateTraceNoteResponseBodySchema),
})

export const postV1TracesTransferHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TransferTracesRequestBodySchema),
  response: Schema.toStandardSchemaV1(TransferTracesResponseBodySchema),
})

export const deleteV1TracesTraceIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      trace_identifier: Schema.String.annotate({
        description: 'The trace identifier: either a relay GlobalID or OpenTelemetry trace_id',
      }),
    }),
  ),
})

export const getV1ProjectsProjectIdentifierSpansOtlpv1Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description:
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
            'Pagination cursor: the next_cursor of a previous response with the same sort',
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
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ description: 'Maximum number of spans to return' }),
      sort: Schema.Literals([
        'id',
        'start_time',
        'end_time',
        'latency_ms',
        'name',
        'cumulative_llm_token_count_total',
        'status_code',
      ])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('id')))
        .annotate({
          description: "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
        }),
      order: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
        .annotate({ description: 'Sort direction' }),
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
        ]).annotate({ description: 'Inclusive lower bound time' }),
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
        ]).annotate({ description: 'Exclusive upper bound time' }),
      ),
      trace_id: Schema.optionalKey(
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
        ).annotate({ description: 'Filter by one or more trace IDs' }),
      ),
      span_id: Schema.optionalKey(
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
        ).annotate({ description: 'Filter by one or more span IDs' }),
      ),
      parent_id: Schema.optionalKey(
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
          description: 'Filter by parent span ID. Use "null" to get root spans only.',
        }),
      ),
      name: Schema.optionalKey(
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
        ).annotate({ description: 'Filter by span name(s)' }),
      ),
      status_code: Schema.optionalKey(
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
        ).annotate({ description: 'Filter by status code(s). Values: OK, ERROR, UNSET' }),
      ),
      attribute: Schema.optionalKey(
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
          description:
            'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OtlpSpansResponseBodySchema),
})

export const getV1ProjectsProjectIdentifierSpansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description:
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
            'Pagination cursor: the next_cursor of a previous response with the same sort',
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
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ description: 'Maximum number of spans to return' }),
      sort: Schema.Literals([
        'id',
        'start_time',
        'end_time',
        'latency_ms',
        'name',
        'cumulative_llm_token_count_total',
        'status_code',
      ])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('id')))
        .annotate({
          description: "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
        }),
      order: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
        .annotate({ description: 'Sort direction' }),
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
        ]).annotate({ description: 'Inclusive lower bound time' }),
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
        ]).annotate({ description: 'Exclusive upper bound time' }),
      ),
      trace_id: Schema.optionalKey(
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
        ).annotate({ description: 'Filter by one or more trace IDs' }),
      ),
      span_id: Schema.optionalKey(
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
        ).annotate({ description: 'Filter by one or more span IDs' }),
      ),
      parent_id: Schema.optionalKey(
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
          description: 'Filter by parent span ID. Use "null" to get root spans only.',
        }),
      ),
      name: Schema.optionalKey(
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
        ).annotate({ description: 'Filter by span name(s)' }),
      ),
      span_kind: Schema.optionalKey(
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
          description:
            'Filter by span kind(s). Values: LLM, CHAIN, TOOL, RETRIEVER, EMBEDDING, AGENT, RERANKER, GUARDRAIL, EVALUATOR, DECISION, UNKNOWN',
        }),
      ),
      status_code: Schema.optionalKey(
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
        ).annotate({ description: 'Filter by status code(s). Values: OK, ERROR, UNSET' }),
      ),
      attribute: Schema.optionalKey(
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
          description:
            'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpansResponseBodySchema),
})

export const postV1ProjectsProjectIdentifierSpansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description:
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateSpansRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateSpansResponseBodySchema),
})

export const postV1SpanAnnotationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sync: Schema.String.check(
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
        .annotate({ description: 'If true, fulfill request synchronously.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnnotateSpansRequestBodySchema),
  response: Schema.toStandardSchemaV1(AnnotateSpansResponseBodySchema),
})

export const postV1SpanNotesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateSpanNoteRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateSpanNoteResponseBodySchema),
})

export const getV1SpansSpanIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      span_identifier: Schema.String.annotate({
        description: 'The span identifier: either a Global ID or OpenTelemetry span_id',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetSpanResponseBodySchema),
})

export const deleteV1SpansSpanIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      span_identifier: Schema.String.annotate({
        description: 'The span identifier: either a Global ID or OpenTelemetry span_id',
      }),
    }),
  ),
})

export const getV1PromptsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination (base64-encoded prompt ID)' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ description: 'The max number of prompts to return at a time.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPromptsResponseBodySchema),
})

export const postV1PromptsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatePromptRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreatePromptResponseBodySchema),
})

export const getV1PromptsPromptIdentifierVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      prompt_identifier: Schema.String.annotate({
        description: 'The identifier of the prompt, i.e. name or ID.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination (base64-encoded promptVersion ID)' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ description: 'The max number of prompt versions to return at a time.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPromptVersionsResponseBodySchema),
})

export const postV1PromptsPromptIdentifierVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      prompt_identifier: Schema.String.annotate({
        description: 'The identifier of the prompt, i.e. name or ID.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreatePromptVersionRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreatePromptVersionResponseBodySchema),
})

export const getV1PromptVersionsPromptVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      prompt_version_id: Schema.String.annotate({ description: 'The ID of the prompt version.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPromptResponseBodySchema),
})

export const getV1PromptsPromptIdentifierTagsTagNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      prompt_identifier: Schema.String.annotate({
        description: 'The identifier of the prompt, i.e. name or ID.',
      }),
      tag_name: Schema.String.annotate({ description: 'The tag of the prompt version' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPromptResponseBodySchema),
})

export const getV1PromptsPromptIdentifierLatestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      prompt_identifier: Schema.String.annotate({
        description: 'The identifier of the prompt, i.e. name or ID.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPromptResponseBodySchema),
})

export const getV1PromptVersionsPromptVersionIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      prompt_version_id: Schema.String.annotate({ description: 'The ID of the prompt version.' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination (base64-encoded promptVersionTag ID)' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ description: 'The max number of tags to return at a time.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPromptVersionTagsResponseBodySchema),
})

export const postV1PromptVersionsPromptVersionIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      prompt_version_id: Schema.String.annotate({ description: 'The ID of the prompt version.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PromptVersionTagDataSchema),
})

export const deleteV1PromptVersionsPromptVersionIdTagsTagNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      prompt_version_id: Schema.String.annotate({ description: 'The ID of the prompt version.' }),
      tag_name: Schema.String.annotate({ description: 'The name of the tag to delete.' }),
    }),
  ),
})

export const deleteV1PromptsPromptIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      prompt_identifier: Schema.String.annotate({
        description: 'The identifier of the prompt, i.e. name or ID.',
      }),
    }),
  ),
})

export const patchV1PromptsPromptIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      prompt_identifier: Schema.String.annotate({
        description: 'The identifier of the prompt, i.e. name or ID.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchPromptRequestBodySchema),
  response: Schema.toStandardSchemaV1(PatchPromptResponseBodySchema),
})

export const getV1ProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination (project ID)' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ description: 'The max number of projects to return at a time.' }),
      include_experiment_projects: Schema.String.check(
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
            'Include experiment projects in the response. Experiment projects are created from running experiments.',
        }),
      include_dataset_evaluator_projects: Schema.String.check(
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
            'Include dataset evaluator projects in the response. Dataset evaluator projects are created when running experiments with persisted evaluators.',
        }),
      name_contains: Schema.optionalKey(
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
            'Return only projects whose name contains this substring (case-insensitive).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetProjectsResponseBodySchema),
})

export const postV1ProjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateProjectRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateProjectResponseBodySchema),
})

export const getV1ProjectsProjectIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description:
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetProjectResponseBodySchema),
})

export const putV1ProjectsProjectIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description:
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateProjectRequestBodySchema),
  response: Schema.toStandardSchemaV1(UpdateProjectResponseBodySchema),
})

export const deleteV1ProjectsProjectIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description:
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      }),
    }),
  ),
})

export const patchV1ProjectsProjectIdentifierRetentionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description: 'The project identifier: either project ID or project name.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetProjectRetentionPolicyRequestBodySchema),
  response: Schema.toStandardSchemaV1(SetProjectRetentionPolicyResponseBodySchema),
})

export const getV1ModelProvidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetModelProvidersResponseBodySchema),
})

export const getV1CustomModelProvidersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination (custom provider ID)' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({
          description: 'The max number of custom providers to return at a time (at most 1000).',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCustomModelProvidersResponseBodySchema),
})

export const getV1SessionsSessionIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      session_identifier: Schema.String.annotate({
        description:
          'The session identifier: either a GlobalID or user-provided session_id string.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetSessionResponseBodySchema),
})

export const deleteV1SessionsSessionIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      session_identifier: Schema.String.annotate({
        description:
          'The session identifier: either a GlobalID or user-provided session_id string.',
      }),
    }),
  ),
})

export const postV1SessionsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteSessionsRequestBodySchema),
})

export const getV1ProjectsProjectIdentifierSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_identifier: Schema.String.annotate({
        description: 'The project identifier: either project ID or project name.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination (session ID)' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ description: 'The max number of sessions to return at a time.' }),
      order: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: "Sort order by ID: 'asc' (ascending) or 'desc' (descending)." }),
      filter: Schema.optionalKey(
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
            'Session filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Empty expressions do not filter. Invalid expressions return 400.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetSessionsResponseBodySchema),
})

export const postV1SessionAnnotationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sync: Schema.String.check(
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
        .annotate({ description: 'If true, fulfill request synchronously.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnnotateSessionsRequestBodySchema),
  response: Schema.toStandardSchemaV1(AnnotateSessionsResponseBodySchema),
})

export const postV1SessionNotesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateSessionNoteRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateSessionNoteResponseBodySchema),
})

export const postV1DocumentAnnotationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sync: Schema.String.check(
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
        .annotate({ description: 'If set to true, the annotations are inserted synchronously.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnnotateSpanDocumentsRequestBodySchema),
  response: Schema.toStandardSchemaV1(AnnotateSpanDocumentsResponseBodySchema),
})

export const getV1UserHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetViewerResponseBodySchema),
})

export const getV1UsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Cursor for pagination (base64-encoded user ID)' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ description: 'The max number of users to return at a time.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetUsersResponseBodySchema),
})

export const postV1UsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateUserRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateUserResponseBodySchema),
})

export const deleteV1UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.annotate({
        description: "The GlobalID of the user (e.g. 'VXNlcjox').",
      }),
    }),
  ),
})

export const putV1SecretsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpsertOrDeleteSecretsRequestSchema),
  response: Schema.toStandardSchemaV1(ResponseBodyUpsertOrDeleteSecretsResultSchema),
})

export const getV1UserApiKeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetApiKeysResponseBodySchema),
})

export const postV1UserApiKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateApiKeyRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateApiKeyResponseBodySchema),
})

export const getV1UsersApiKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Cursor for pagination (a UserApiKey GlobalID).' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ description: 'The maximum number of API keys to return (at most 1000).' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetAllUserApiKeysResponseBodySchema),
})

export const deleteV1UserApiKeysApiKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key_id: Schema.String.annotate({ description: 'The GlobalID of the API key.' }),
    }),
  ),
})

export const getV1SystemApiKeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetApiKeysResponseBodySchema),
})

export const postV1SystemApiKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateApiKeyRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateApiKeyResponseBodySchema),
})

export const deleteV1SystemApiKeysApiKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key_id: Schema.String.annotate({ description: 'The GlobalID of the system API key.' }),
    }),
  ),
})

export const postV1ChatCompletionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateChatCompletionRequestBodySchema),
  response: Schema.toStandardSchemaV1(ChatCompletionSchema),
})

export const getV1AgentSessionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Opaque pagination cursor.' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAgentSessionsResponseBodySchema),
})

export const postV1AgentSessionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAgentSessionRequestBodySchema),
  response: Schema.toStandardSchemaV1(CreateAgentSessionResponseBodySchema),
})

export const getV1AgentSessionsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAgentSessionResponseBodySchema),
})

export const patchV1AgentSessionsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchAgentSessionRequestBodySchema),
  response: Schema.toStandardSchemaV1(PatchAgentSessionResponseBodySchema),
})

export const getV1AgentSessionsSessionIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        ]).annotate({ description: 'Opaque pagination cursor.' }),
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
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAgentSessionMessagesResponseBodySchema),
})

export const postV1AgentSessionsSessionIdCompactHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CompactAgentSessionRequestBodySchema),
  response: Schema.toStandardSchemaV1(CompactAgentSessionResponseBodySchema),
})

export const postV1AgentSessionsSessionIdToolOutputsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SubmitAgentSessionToolOutputsRequestBodySchema),
  response: Schema.toStandardSchemaV1(SubmitAgentSessionToolOutputsResponseBodySchema),
})

export const postV1AgentSessionsSessionIdToolApprovalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SubmitAgentSessionToolApprovalsRequestBodySchema),
  response: Schema.toStandardSchemaV1(SubmitAgentSessionToolApprovalsResponseBodySchema),
})

export const postV1AgentSessionsSessionIdChatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ChatRequestBodySchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postAuthLoginHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getAuthLogoutHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postAuthRefreshHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postAuthPasswordResetEmailHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postAuthPasswordResetHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postAuthLdapLoginHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getOauth2IdpNameLoginHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idp_name: Schema.String.check(
        Schema.isPattern(/[a-z0-9_]+/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      returnUrl: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postOauth2IdpNameLoginHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idp_name: Schema.String.check(
        Schema.isPattern(/[a-z0-9_]+/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      returnUrl: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getOauth2IdpNameTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idp_name: Schema.String.check(
        Schema.isPattern(/[a-z0-9_]+/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.String,
      code: Schema.optionalKey(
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
      error: Schema.optionalKey(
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
      error_description: Schema.optionalKey(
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
  cookie: Schema.toStandardSchemaV1(
    Schema.Struct({
      'phoenix-oauth2-state': Schema.String,
      'phoenix-oauth2-login-context': Schema.optionalKey(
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
      'phoenix-oauth2-nonce': Schema.String,
      'phoenix-oauth2-code-verifier': Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postAgentsServerSessionsSessionIdChatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  json: Schema.toStandardSchemaV1(LegacyChatRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getArizePhoenixVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getHealthzHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getReadyzHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})
