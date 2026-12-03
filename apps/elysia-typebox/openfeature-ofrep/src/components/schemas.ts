import { t } from 'elysia'

export const ContextSchema = t.Object(
  { targetingKey: t.Optional(t.String()) },
  {
    example: {
      targetingKey: 'user-123',
      email: 'user@example.com',
      plan: 'premium',
      country: 'CA',
    },
    description:
      'Evaluation context containing information used to evaluate feature flags. The context\nmay include an optional `targetingKey` identifying the subject of the evaluation, along\nwith additional properties such as user attributes, session data, or request metadata\nthat can be used for targeting rules.\n',
  },
)

export const BulkEvaluationRequestSchema = t.Object(
  { context: ContextSchema },
  {
    description:
      'Request body for bulk flag evaluation. Contains a static context that will be used \nto evaluate all flags.\n',
  },
)

export const KeySchema = t.String({
  example: 'discount-banner',
  description:
    'The unique identifier (key) of the feature flag. This is used to reference a specific \nflag in the flag management system.\n',
})

export const MetadataSchema = t.Record(t.String(), t.Union([t.Boolean(), t.String(), t.Number()]), {
  description:
    'Arbitrary metadata object that can contain any additional information about flags or \nflag sets. This metadata is useful for debugging and telemetry purposes.\n',
})

export const FlagMetadataDescriptionSchema = t.Unknown()

export const FlagMetadataExamplesSchema = t.Unknown()

export const BooleanFlagSchema = t.Object(
  { value: t.Boolean() },
  { description: 'A boolean typed flag value. Used for simple on/off feature flags.' },
)

export const StringFlagSchema = t.Object(
  { value: t.String() },
  { description: 'A string typed flag value.' },
)

export const IntegerFlagSchema = t.Object(
  { value: t.Integer({ maximum: 9007199254740991 }) },
  { description: 'An integer typed flag value.' },
)

export const FloatFlagSchema = t.Object(
  { value: t.Number({ format: 'float' }) },
  { description: 'A float typed flag value.' },
)

export const ObjectFlagSchema = t.Object(
  { value: t.Object({}) },
  { description: 'An object typed flag value.' },
)

export const CodeDefaultFlagSchema = t.Object(
  {},
  {
    description:
      'A flag evaluation that defers to the code default value. When a flag evaluation returns \nthis type, it indicates that the provider should use the default value specified in the \napplication code rather than a value from the flag management system.\n\n**Note**: This schema has no `value` property. The provider must use the code default \nvalue when processing this response.\n',
  },
)

export const EvaluationSuccessSchema = t.Intersect(
  [
    t.Object({
      key: t.Optional(KeySchema),
      reason: t.Optional(
        t.UnionEnum(['STATIC', 'TARGETING_MATCH', 'SPLIT', 'DISABLED', 'UNKNOWN'], {
          description:
            'An OpenFeature reason code indicating why the flag was evaluated to this value. \nSee https://openfeature.dev/specification/types/#resolution-reason for reason code definitions.\n',
          default: undefined,
        }),
      ),
      variant: t.Optional(
        t.String({
          description:
            'Variant identifier for the evaluated feature flag value. Represents a specific variation \nor configuration of the feature flag.\n',
        }),
      ),
      metadata: t.Optional(
        t.Intersect([MetadataSchema, FlagMetadataDescriptionSchema, FlagMetadataExamplesSchema]),
      ),
    }),
    t.Union([
      BooleanFlagSchema,
      StringFlagSchema,
      IntegerFlagSchema,
      FloatFlagSchema,
      ObjectFlagSchema,
      CodeDefaultFlagSchema,
    ]),
  ],
  {
    description:
      'Successful feature flag evaluation response. The value property is present \nfor all flag types except `codeDefaultFlag`, which indicates the provider should use the \ncode default value.\n',
  },
)

export const ErrorDetailsSchema = t.String({
  description:
    'A human-readable error description providing additional context about the evaluation \nfailure. Useful for logging, debugging, and monitoring purposes.\n',
})

export const EvaluationFailureSchema = t.Object(
  {
    key: KeySchema,
    errorCode: t.UnionEnum(['PARSE_ERROR', 'TARGETING_KEY_MISSING', 'INVALID_CONTEXT', 'GENERAL'], {
      description:
        'OpenFeature compatible error code indicating the type of error. See \nhttps://openfeature.dev/specification/types#error-code for error code definitions.\n',
      default: undefined,
    }),
    errorDetails: t.Optional(ErrorDetailsSchema),
    metadata: t.Optional(
      t.Intersect([MetadataSchema, FlagMetadataDescriptionSchema, FlagMetadataExamplesSchema]),
    ),
  },
  {
    description:
      'Feature flag evaluation failure response. Returned when a feature flag evaluation fails, such as when \nthe context is invalid, required targeting keys are missing, or parsing errors occur. \n',
  },
)

export const EventStreamEndpointSchema = t.Object(
  {
    origin: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://sse.example.com',
        description:
          'The scheme + host + optional port portion of the endpoint URL.\nIf absent, providers should use their configured OFREP base URL origin.\n',
      }),
    ),
    requestUri: t.String({
      pattern: '^/',
      example: '/event-stream?channels=env_abc123_v1',
      description: 'The path + query portion of the endpoint URL. Must start with `/`.\n',
    }),
  },
  {
    description:
      'Structured endpoint components for deployments that need to override\nthe origin cleanly while preserving the request target. When present,\nproviders construct the connection URL as `origin + requestUri`. If\n`origin` is absent, providers should use their configured OFREP base\nURL origin.\n',
  },
)

export const EventStreamSchema = t.Union([t.Not(t.Unknown()), t.Not(t.Unknown())], {
  description:
    'A real-time change notification connection endpoint. The `type` field\nidentifies the push mechanism; currently only `sse` is defined. Providers\nmust ignore entries with unknown types for forward compatibility.\nExactly one of `url` or `endpoint` must be provided.\n',
})

export const BulkEvaluationSuccessSchema = t.Object(
  {
    flags: t.Array(t.Union([EvaluationSuccessSchema, EvaluationFailureSchema]), {
      description: 'Array of flag evaluations. Each evaluation can be a success or failure.',
    }),
    metadata: t.Optional(MetadataSchema),
    eventStreams: t.Optional(
      t.Array(EventStreamSchema, {
        description:
          'Optional array of real-time change notification connections. When present,\nthe provider should connect to any entries with a known type and re-fetch\nflag evaluations when notified of changes. If not present, the provider\nshould continue using polling for change detection. Entries with unknown\ntypes must be ignored for forward compatibility.\n',
      }),
    ),
  },
  {
    description:
      'Success response for bulk flag evaluation. Contains an array of flag evaluations, \nwhere each item can be either a successful evaluation or an evaluation failure. \nThis allows partial success scenarios where some flags may fail while others succeed.\n',
  },
)

export const BulkEvaluationFailureSchema = t.Object(
  {
    errorCode: t.String({
      example: 'INVALID_CONTEXT',
      description:
        'An error code specific to the bulk evaluation error. See \nhttps://openfeature.dev/specification/types#error-code for error code definitions.\n',
    }),
    errorDetails: t.Optional(
      t.String({
        example: "Context property 'plan' must be a string",
        description: 'Optional error details description for logging or debugging purposes',
      }),
    ),
  },
  {
    description:
      'Failure response for bulk evaluation. Returned when the entire bulk evaluation request \nfails (e.g., invalid context, parse errors). Individual flag failures within a successful \nbulk evaluation are represented as evaluationFailure items in the flags array.\n',
  },
)

export const EvaluationRequestSchema = t.Object(
  { context: ContextSchema },
  {
    description:
      'Request body for single feature flag evaluation. Contains the evaluation context that will be \nused to evaluate the feature flag.\n',
  },
)

export const ServerEvaluationSuccessSchema = EvaluationSuccessSchema

export const SseEventSchema = t.Object(
  {
    data: t.String({
      description:
        'JSON-encoded event payload. Providers must parse this string as JSON\nand inspect the `type` field to determine behavior.\n',
    }),
    event: t.Optional(
      t.String({
        example: 'message',
        description:
          'The SSE event type. Always `message` for OFREP events. Providers\nmust inspect `data.type` rather than this field for event routing.\n',
      }),
    ),
    id: t.Optional(
      t.String({
        example: 'evt-1234',
        description:
          'Event identifier used by SSE clients for resume semantics via\n`Last-Event-ID`.\n',
      }),
    ),
    retry: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Reconnection time in milliseconds suggested by the server.\n',
      }),
    ),
  },
  {
    description:
      'Schema for a single Server-Sent Event in the flag configuration change\nnotification stream. The `data` field contains a JSON-encoded payload\nthat providers must parse to determine the event type and any metadata.\n',
  },
)

export const SseEventDataSchema = t.Object(
  {
    type: t.String({
      example: 'refetchEvaluation',
      description:
        'The OFREP event type. Currently only `refetchEvaluation` is defined.\nProviders must ignore unknown values for forward compatibility.\n',
    }),
    etag: t.Optional(
      t.String({
        example: 'abc123',
        description:
          'Latest flag configuration cache validation token. If present,\nproviders should include it as the `flagConfigEtag` query parameter\non the re-fetch request.\n',
      }),
    ),
    lastModified: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Date()], {
        example: 1771622898,
        description:
          'Latest flag configuration timestamp. Supports Unix timestamp in\nseconds (recommended) or an ISO 8601 date-time string.\nIf present, providers should include it as the `flagConfigLastModified`\nquery parameter on the re-fetch request.\n',
      }),
    ),
  },
  {
    description:
      'JSON payload inside the event `data` field. The `type` field determines\nthe event semantics. Providers must handle `refetchEvaluation` and\nignore unknown values for forward compatibility.\n',
  },
)

export const FlagNotFoundSchema = t.Object(
  {
    key: KeySchema,
    errorCode: t.Literal('FLAG_NOT_FOUND', {
      description: 'Error code indicating the flag was not found',
    }),
    errorDetails: t.Optional(ErrorDetailsSchema),
    metadata: t.Optional(
      t.Intersect([MetadataSchema, FlagMetadataDescriptionSchema, FlagMetadataExamplesSchema]),
    ),
  },
  {
    description:
      'Feature flag not found response. Returned when a requested feature flag key does not exist in the \nflag management system. This can be an expected response in certain flag management systems. \nThis is distinct from evaluation failures, which occur when a flag exists but cannot be evaluated.\n',
  },
)

export const GeneralErrorResponseSchema = t.Object(
  { errorDetails: t.Optional(ErrorDetailsSchema) },
  {
    description:
      'General error response for unexpected server errors (500 status). Used when the \nserver encounters an internal error that prevents flag evaluation.\n',
  },
)
