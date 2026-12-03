import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ContextSchema = Schema.Struct({
  targetingKey: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Evaluation context containing information used to evaluate feature flags. The context\nmay include an optional `targetingKey` identifying the subject of the evaluation, along\nwith additional properties such as user attributes, session data, or request metadata\nthat can be used for targeting rules.\n',
  jsonSchemaExamples: [
    { targetingKey: 'user-123', email: 'user@example.com', plan: 'premium', country: 'CA' },
  ],
})

export type Context = Schema.Schema.Type<typeof ContextSchema>

export const BulkEvaluationRequestSchema = Schema.Struct({ context: ContextSchema }).annotate({
  description:
    'Request body for bulk flag evaluation. Contains a static context that will be used \nto evaluate all flags.\n',
})

export type BulkEvaluationRequest = Schema.Schema.Type<typeof BulkEvaluationRequestSchema>

export const KeySchema = Schema.String.annotate({
  description:
    'The unique identifier (key) of the feature flag. This is used to reference a specific \nflag in the flag management system.\n',
  jsonSchemaExamples: ['discount-banner'],
})

export type Key = Schema.Schema.Type<typeof KeySchema>

export const MetadataSchema = Schema.Record(
  Schema.String,
  Schema.Union([Schema.Boolean, Schema.String, Schema.Number]),
).annotate({
  description:
    'Arbitrary metadata object that can contain any additional information about flags or \nflag sets. This metadata is useful for debugging and telemetry purposes.\n',
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const FlagMetadataDescriptionSchema = Schema.Unknown.annotate({
  description: 'Arbitrary metadata for the flag, useful for telemetry and documentary purposes.\n',
})

export type FlagMetadataDescription = Schema.Schema.Type<typeof FlagMetadataDescriptionSchema>

export const FlagMetadataExamplesSchema = Schema.Unknown.annotate({
  description: 'Example metadata structure for flags',
  jsonSchemaExamples: [{ team: 'ecommerce', businessPurpose: 'experiment', owner: 'product-team' }],
})

export type FlagMetadataExamples = Schema.Schema.Type<typeof FlagMetadataExamplesSchema>

export const BooleanFlagSchema = Schema.Struct({ value: Schema.Boolean }).annotate({
  description: 'A boolean typed flag value. Used for simple on/off feature flags.',
})

export type BooleanFlag = Schema.Schema.Type<typeof BooleanFlagSchema>

export const StringFlagSchema = Schema.Struct({ value: Schema.String }).annotate({
  description: 'A string typed flag value.',
})

export type StringFlag = Schema.Schema.Type<typeof StringFlagSchema>

export const IntegerFlagSchema = Schema.Struct({
  value: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'An integer typed flag value.' })

export type IntegerFlag = Schema.Schema.Type<typeof IntegerFlagSchema>

export const FloatFlagSchema = Schema.Struct({
  value: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
}).annotate({ description: 'A float typed flag value.' })

export type FloatFlag = Schema.Schema.Type<typeof FloatFlagSchema>

export const ObjectFlagSchema = Schema.Struct({ value: Schema.Unknown }).annotate({
  description: 'An object typed flag value.',
})

export type ObjectFlag = Schema.Schema.Type<typeof ObjectFlagSchema>

export const CodeDefaultFlagSchema = Schema.Struct({}).annotate({
  description:
    'A flag evaluation that defers to the code default value. When a flag evaluation returns \nthis type, it indicates that the provider should use the default value specified in the \napplication code rather than a value from the flag management system.\n\n**Note**: This schema has no `value` property. The provider must use the code default \nvalue when processing this response.\n',
})

export type CodeDefaultFlag = Schema.Schema.Type<typeof CodeDefaultFlagSchema>

export const EvaluationSuccessSchema = Schema.Struct({
  key: Schema.optionalKey(KeySchema),
  reason: Schema.optionalKey(
    Schema.Literals(['STATIC', 'TARGETING_MATCH', 'SPLIT', 'DISABLED', 'UNKNOWN']).annotate({
      description:
        'An OpenFeature reason code indicating why the flag was evaluated to this value. \nSee https://openfeature.dev/specification/types/#resolution-reason for reason code definitions.\n',
    }),
  ),
  variant: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Variant identifier for the evaluated feature flag value. Represents a specific variation \nor configuration of the feature flag.\n',
    }),
  ),
  metadata: Schema.optionalKey(
    (() => {
      const M0 = MetadataSchema
      const M1 = FlagMetadataDescriptionSchema
      const M2 = FlagMetadataExamplesSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
  ),
})
  .check(
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.Union([
          BooleanFlagSchema,
          StringFlagSchema,
          IntegerFlagSchema,
          FloatFlagSchema,
          ObjectFlagSchema,
          CodeDefaultFlagSchema,
        ]),
      )(input),
    ),
  )
  .annotate({
    description:
      'Successful feature flag evaluation response. The value property is present \nfor all flag types except `codeDefaultFlag`, which indicates the provider should use the \ncode default value.\n',
  })

export type EvaluationSuccess = Schema.Schema.Type<typeof EvaluationSuccessSchema>

export const ErrorDetailsSchema = Schema.String.annotate({
  description:
    'A human-readable error description providing additional context about the evaluation \nfailure. Useful for logging, debugging, and monitoring purposes.\n',
})

export type ErrorDetails = Schema.Schema.Type<typeof ErrorDetailsSchema>

export const EvaluationFailureSchema = Schema.Struct({
  key: KeySchema,
  errorCode: Schema.Literals([
    'PARSE_ERROR',
    'TARGETING_KEY_MISSING',
    'INVALID_CONTEXT',
    'GENERAL',
  ]).annotate({
    description:
      'OpenFeature compatible error code indicating the type of error. See \nhttps://openfeature.dev/specification/types#error-code for error code definitions.\n',
  }),
  errorDetails: Schema.optionalKey(ErrorDetailsSchema),
  metadata: Schema.optionalKey(
    (() => {
      const M0 = MetadataSchema
      const M1 = FlagMetadataDescriptionSchema
      const M2 = FlagMetadataExamplesSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
  ),
}).annotate({
  description:
    'Feature flag evaluation failure response. Returned when a feature flag evaluation fails, such as when \nthe context is invalid, required targeting keys are missing, or parsing errors occur. \n',
})

export type EvaluationFailure = Schema.Schema.Type<typeof EvaluationFailureSchema>

export const EventStreamEndpointSchema = Schema.Struct({
  origin: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The scheme + host + optional port portion of the endpoint URL.\nIf absent, providers should use their configured OFREP base URL origin.\n',
      jsonSchemaExamples: ['https://sse.example.com'],
    }),
  ),
  requestUri: Schema.String.check(Schema.isPattern(/^\//)).annotate({
    description: 'The path + query portion of the endpoint URL. Must start with `/`.\n',
    jsonSchemaExamples: ['/event-stream?channels=env_abc123_v1'],
  }),
}).annotate({
  description:
    'Structured endpoint components for deployments that need to override\nthe origin cleanly while preserving the request target. When present,\nproviders construct the connection URL as `origin + requestUri`. If\n`origin` is absent, providers should use their configured OFREP base\nURL origin.\n',
})

export type EventStreamEndpoint = Schema.Schema.Type<typeof EventStreamEndpointSchema>

export const EventStreamSchema = Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
  description:
    'A real-time change notification connection endpoint. The `type` field\nidentifies the push mechanism; currently only `sse` is defined. Providers\nmust ignore entries with unknown types for forward compatibility.\nExactly one of `url` or `endpoint` must be provided.\n',
})

export type EventStream = Schema.Schema.Type<typeof EventStreamSchema>

export const BulkEvaluationSuccessSchema = Schema.Struct({
  flags: Schema.Array(Schema.Union([EvaluationSuccessSchema, EvaluationFailureSchema])).annotate({
    description: 'Array of flag evaluations. Each evaluation can be a success or failure.',
  }),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description:
        'Arbitrary metadata for the flag set, useful for telemetry and documentary purposes.\n',
    }),
  ),
  eventStreams: Schema.optionalKey(
    Schema.Array(EventStreamSchema).annotate({
      description:
        'Optional array of real-time change notification connections. When present,\nthe provider should connect to any entries with a known type and re-fetch\nflag evaluations when notified of changes. If not present, the provider\nshould continue using polling for change detection. Entries with unknown\ntypes must be ignored for forward compatibility.\n',
    }),
  ),
}).annotate({
  description:
    'Success response for bulk flag evaluation. Contains an array of flag evaluations, \nwhere each item can be either a successful evaluation or an evaluation failure. \nThis allows partial success scenarios where some flags may fail while others succeed.\n',
})

export type BulkEvaluationSuccess = Schema.Schema.Type<typeof BulkEvaluationSuccessSchema>

export const BulkEvaluationFailureSchema = Schema.Struct({
  errorCode: Schema.String.annotate({
    description:
      'An error code specific to the bulk evaluation error. See \nhttps://openfeature.dev/specification/types#error-code for error code definitions.\n',
    jsonSchemaExamples: ['INVALID_CONTEXT'],
  }),
  errorDetails: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional error details description for logging or debugging purposes',
      jsonSchemaExamples: ["Context property 'plan' must be a string"],
    }),
  ),
}).annotate({
  description:
    'Failure response for bulk evaluation. Returned when the entire bulk evaluation request \nfails (e.g., invalid context, parse errors). Individual flag failures within a successful \nbulk evaluation are represented as evaluationFailure items in the flags array.\n',
})

export type BulkEvaluationFailure = Schema.Schema.Type<typeof BulkEvaluationFailureSchema>

export const EvaluationRequestSchema = Schema.Struct({ context: ContextSchema }).annotate({
  description:
    'Request body for single feature flag evaluation. Contains the evaluation context that will be \nused to evaluate the feature flag.\n',
})

export type EvaluationRequest = Schema.Schema.Type<typeof EvaluationRequestSchema>

export const ServerEvaluationSuccessSchema = EvaluationSuccessSchema

export type ServerEvaluationSuccess = Schema.Schema.Type<typeof ServerEvaluationSuccessSchema>

export const SseEventDataSchema = Schema.Struct({
  type: Schema.String.annotate({
    description:
      'The OFREP event type. Currently only `refetchEvaluation` is defined.\nProviders must ignore unknown values for forward compatibility.\n',
    jsonSchemaExamples: ['refetchEvaluation'],
  }),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Latest flag configuration cache validation token. If present,\nproviders should include it as the `flagConfigEtag` query parameter\non the re-fetch request.\n',
      jsonSchemaExamples: ['abc123'],
    }),
  ),
  lastModified: Schema.optionalKey(
    Schema.Union([
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]).annotate({
      description:
        'Latest flag configuration timestamp. Supports Unix timestamp in\nseconds (recommended) or an ISO 8601 date-time string.\nIf present, providers should include it as the `flagConfigLastModified`\nquery parameter on the re-fetch request.\n',
      jsonSchemaExamples: [1771622898],
    }),
  ),
}).annotate({
  description:
    'JSON payload inside the event `data` field. The `type` field determines\nthe event semantics. Providers must handle `refetchEvaluation` and\nignore unknown values for forward compatibility.\n',
})

export type SseEventData = Schema.Schema.Type<typeof SseEventDataSchema>

export const SseEventSchema = Schema.Struct({
  data: Schema.String.annotate({
    description:
      'JSON-encoded event payload. Providers must parse this string as JSON\nand inspect the `type` field to determine behavior.\n',
  }),
  event: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SSE event type. Always `message` for OFREP events. Providers\nmust inspect `data.type` rather than this field for event routing.\n',
      jsonSchemaExamples: ['message'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Event identifier used by SSE clients for resume semantics via\n`Last-Event-ID`.\n',
      jsonSchemaExamples: ['evt-1234'],
    }),
  ),
  retry: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Reconnection time in milliseconds suggested by the server.\n',
    }),
  ),
}).annotate({
  description:
    'Schema for a single Server-Sent Event in the flag configuration change\nnotification stream. The `data` field contains a JSON-encoded payload\nthat providers must parse to determine the event type and any metadata.\n',
})

export type SseEvent = Schema.Schema.Type<typeof SseEventSchema>

export const FlagNotFoundSchema = Schema.Struct({
  key: KeySchema,
  errorCode: Schema.Literal('FLAG_NOT_FOUND').annotate({
    description: 'Error code indicating the flag was not found',
  }),
  errorDetails: Schema.optionalKey(ErrorDetailsSchema),
  metadata: Schema.optionalKey(
    (() => {
      const M0 = MetadataSchema
      const M1 = FlagMetadataDescriptionSchema
      const M2 = FlagMetadataExamplesSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
  ),
}).annotate({
  description:
    'Feature flag not found response. Returned when a requested feature flag key does not exist in the \nflag management system. This can be an expected response in certain flag management systems. \nThis is distinct from evaluation failures, which occur when a flag exists but cannot be evaluated.\n',
})

export type FlagNotFound = Schema.Schema.Type<typeof FlagNotFoundSchema>

export const GeneralErrorResponseSchema = Schema.Struct({
  errorDetails: Schema.optionalKey(ErrorDetailsSchema),
}).annotate({
  description:
    'General error response for unexpected server errors (500 status). Used when the \nserver encounters an internal error that prevents flag evaluation.\n',
})

export type GeneralErrorResponse = Schema.Schema.Type<typeof GeneralErrorResponseSchema>

export const FlagConfigEtagParamsSchema = Schema.String
export const FlagConfigLastModifiedParamsSchema = Schema.Union([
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
    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
])

export const BearerAuthSecurityScheme = {
  description:
    'Optional Bearer token authentication. If supported by the flag management system, \nclients can authenticate using a Bearer token in the `Authorization` header following \nthe format: `Authorization: Bearer <token>`.\n',
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
}
export const ApiKeyAuthSecurityScheme = {
  description:
    'Optional API key authentication. If supported by the flag management system, clients \ncan authenticate by providing an API key in the `X-API-Key` header.\n',
  type: 'apiKey',
  in: 'header',
  name: 'X-API-Key',
}

export const postOfrepV1EvaluateFlagsKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  json: Schema.toStandardSchemaV1(EvaluationRequestSchema),
  response: Schema.toStandardSchemaV1(ServerEvaluationSuccessSchema),
})

export const postOfrepV1EvaluateFlagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      flagConfigEtag: Schema.optionalKey(Schema.String),
      flagConfigLastModified: Schema.optionalKey(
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ]),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(BulkEvaluationRequestSchema),
  response: Schema.toStandardSchemaV1(BulkEvaluationSuccessSchema),
})
