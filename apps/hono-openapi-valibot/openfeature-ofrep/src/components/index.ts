import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ContextSchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({ targetingKey: v.string() })),
    v.description(
      'Evaluation context containing information used to evaluate feature flags. The context\nmay include an optional `targetingKey` identifying the subject of the evaluation, along\nwith additional properties such as user attributes, session data, or request metadata\nthat can be used for targeting rules.\n',
    ),
    v.metadata({
      examples: [
        { targetingKey: 'user-123', email: 'user@example.com', plan: 'premium', country: 'CA' },
      ],
    }),
  ),
  v.metadata({ ref: 'context' }),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const BulkEvaluationRequestSchema = v.pipe(
  v.pipe(
    v.object({ context: ContextSchema }),
    v.description(
      'Request body for bulk flag evaluation. Contains a static context that will be used \nto evaluate all flags.\n',
    ),
  ),
  v.metadata({ ref: 'bulkEvaluationRequest' }),
)

export type BulkEvaluationRequest = v.InferOutput<typeof BulkEvaluationRequestSchema>

export const KeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The unique identifier (key) of the feature flag. This is used to reference a specific \nflag in the flag management system.\n',
    ),
    v.metadata({ examples: ['discount-banner'] }),
  ),
  v.metadata({ ref: 'key' }),
)

export type Key = v.InferOutput<typeof KeySchema>

export const MetadataSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.union([v.boolean(), v.string(), v.number()])),
    v.description(
      'Arbitrary metadata object that can contain any additional information about flags or \nflag sets. This metadata is useful for debugging and telemetry purposes.\n',
    ),
  ),
  v.metadata({ ref: 'metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const FlagMetadataDescriptionSchema = v.pipe(
  v.pipe(
    v.any(),
    v.description(
      'Arbitrary metadata for the flag, useful for telemetry and documentary purposes.\n',
    ),
  ),
  v.metadata({ ref: 'flagMetadataDescription' }),
)

export type FlagMetadataDescription = v.InferOutput<typeof FlagMetadataDescriptionSchema>

export const FlagMetadataExamplesSchema = v.pipe(
  v.pipe(
    v.any(),
    v.description('Example metadata structure for flags'),
    v.metadata({
      examples: [{ team: 'ecommerce', businessPurpose: 'experiment', owner: 'product-team' }],
    }),
  ),
  v.metadata({ ref: 'flagMetadataExamples' }),
)

export type FlagMetadataExamples = v.InferOutput<typeof FlagMetadataExamplesSchema>

export const BooleanFlagSchema = v.pipe(
  v.pipe(
    v.object({ value: v.boolean() }),
    v.description('A boolean typed flag value. Used for simple on/off feature flags.'),
  ),
  v.metadata({ ref: 'booleanFlag' }),
)

export type BooleanFlag = v.InferOutput<typeof BooleanFlagSchema>

export const StringFlagSchema = v.pipe(
  v.pipe(v.object({ value: v.string() }), v.description('A string typed flag value.')),
  v.metadata({ ref: 'stringFlag' }),
)

export type StringFlag = v.InferOutput<typeof StringFlagSchema>

export const IntegerFlagSchema = v.pipe(
  v.pipe(
    v.object({ value: v.pipe(v.number(), v.integer()) }),
    v.description('An integer typed flag value.'),
  ),
  v.metadata({ ref: 'integerFlag' }),
)

export type IntegerFlag = v.InferOutput<typeof IntegerFlagSchema>

export const FloatFlagSchema = v.pipe(
  v.pipe(
    v.object({
      value: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
    v.description('A float typed flag value.'),
  ),
  v.metadata({ ref: 'floatFlag' }),
)

export type FloatFlag = v.InferOutput<typeof FloatFlagSchema>

export const ObjectFlagSchema = v.pipe(
  v.pipe(v.object({ value: v.any() }), v.description('An object typed flag value.')),
  v.metadata({ ref: 'objectFlag' }),
)

export type ObjectFlag = v.InferOutput<typeof ObjectFlagSchema>

export const CodeDefaultFlagSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A flag evaluation that defers to the code default value. When a flag evaluation returns \nthis type, it indicates that the provider should use the default value specified in the \napplication code rather than a value from the flag management system.\n\n**Note**: This schema has no `value` property. The provider must use the code default \nvalue when processing this response.\n',
    ),
  ),
  v.metadata({ ref: 'codeDefaultFlag' }),
)

export type CodeDefaultFlag = v.InferOutput<typeof CodeDefaultFlagSchema>

export const EvaluationSuccessSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          key: KeySchema,
          reason: v.pipe(
            v.picklist(['STATIC', 'TARGETING_MATCH', 'SPLIT', 'DISABLED', 'UNKNOWN']),
            v.description(
              'An OpenFeature reason code indicating why the flag was evaluated to this value. \nSee https://openfeature.dev/specification/types/#resolution-reason for reason code definitions.\n',
            ),
          ),
          variant: v.pipe(
            v.string(),
            v.description(
              'Variant identifier for the evaluated feature flag value. Represents a specific variation \nor configuration of the feature flag.\n',
            ),
          ),
          metadata: v.intersect([
            MetadataSchema,
            FlagMetadataDescriptionSchema,
            FlagMetadataExamplesSchema,
          ]),
        }),
      ),
      v.union([
        BooleanFlagSchema,
        StringFlagSchema,
        IntegerFlagSchema,
        FloatFlagSchema,
        ObjectFlagSchema,
        CodeDefaultFlagSchema,
      ]),
    ]),
    v.description(
      'Successful feature flag evaluation response. The value property is present \nfor all flag types except `codeDefaultFlag`, which indicates the provider should use the \ncode default value.\n',
    ),
  ),
  v.metadata({ ref: 'evaluationSuccess' }),
)

export type EvaluationSuccess = v.InferOutput<typeof EvaluationSuccessSchema>

export const ErrorDetailsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A human-readable error description providing additional context about the evaluation \nfailure. Useful for logging, debugging, and monitoring purposes.\n',
    ),
  ),
  v.metadata({ ref: 'errorDetails' }),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const EvaluationFailureSchema = v.pipe(
  v.pipe(
    v.object({
      key: KeySchema,
      errorCode: v.pipe(
        v.picklist(['PARSE_ERROR', 'TARGETING_KEY_MISSING', 'INVALID_CONTEXT', 'GENERAL']),
        v.description(
          'OpenFeature compatible error code indicating the type of error. See \nhttps://openfeature.dev/specification/types#error-code for error code definitions.\n',
        ),
      ),
      errorDetails: v.optional(ErrorDetailsSchema),
      metadata: v.optional(
        v.intersect([MetadataSchema, FlagMetadataDescriptionSchema, FlagMetadataExamplesSchema]),
      ),
    }),
    v.description(
      'Feature flag evaluation failure response. Returned when a feature flag evaluation fails, such as when \nthe context is invalid, required targeting keys are missing, or parsing errors occur. \n',
    ),
  ),
  v.metadata({ ref: 'evaluationFailure' }),
)

export type EvaluationFailure = v.InferOutput<typeof EvaluationFailureSchema>

export const EventStreamEndpointSchema = v.pipe(
  v.pipe(
    v.object({
      origin: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'The scheme + host + optional port portion of the endpoint URL.\nIf absent, providers should use their configured OFREP base URL origin.\n',
          ),
          v.metadata({ examples: ['https://sse.example.com'] }),
        ),
      ),
      requestUri: v.pipe(
        v.pipe(v.string(), v.regex(/^\//)),
        v.description('The path + query portion of the endpoint URL. Must start with `/`.\n'),
        v.metadata({ examples: ['/event-stream?channels=env_abc123_v1'] }),
      ),
    }),
    v.description(
      'Structured endpoint components for deployments that need to override\nthe origin cleanly while preserving the request target. When present,\nproviders construct the connection URL as `origin + requestUri`. If\n`origin` is absent, providers should use their configured OFREP base\nURL origin.\n',
    ),
  ),
  v.metadata({ ref: 'eventStreamEndpoint' }),
)

export type EventStreamEndpoint = v.InferOutput<typeof EventStreamEndpointSchema>

export const EventStreamSchema = v.pipe(
  v.pipe(
    v.union([
      v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
      v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
    ]),
    v.description(
      'A real-time change notification connection endpoint. The `type` field\nidentifies the push mechanism; currently only `sse` is defined. Providers\nmust ignore entries with unknown types for forward compatibility.\nExactly one of `url` or `endpoint` must be provided.\n',
    ),
  ),
  v.metadata({ ref: 'eventStream' }),
)

export type EventStream = v.InferOutput<typeof EventStreamSchema>

export const BulkEvaluationSuccessSchema = v.pipe(
  v.pipe(
    v.object({
      flags: v.pipe(
        v.array(v.union([EvaluationSuccessSchema, EvaluationFailureSchema])),
        v.description('Array of flag evaluations. Each evaluation can be a success or failure.'),
      ),
      metadata: v.optional(
        v.pipe(
          MetadataSchema,
          v.description(
            'Arbitrary metadata for the flag set, useful for telemetry and documentary purposes.\n',
          ),
        ),
      ),
      eventStreams: v.optional(
        v.pipe(
          v.array(EventStreamSchema),
          v.description(
            'Optional array of real-time change notification connections. When present,\nthe provider should connect to any entries with a known type and re-fetch\nflag evaluations when notified of changes. If not present, the provider\nshould continue using polling for change detection. Entries with unknown\ntypes must be ignored for forward compatibility.\n',
          ),
        ),
      ),
    }),
    v.description(
      'Success response for bulk flag evaluation. Contains an array of flag evaluations, \nwhere each item can be either a successful evaluation or an evaluation failure. \nThis allows partial success scenarios where some flags may fail while others succeed.\n',
    ),
  ),
  v.metadata({ ref: 'bulkEvaluationSuccess' }),
)

export type BulkEvaluationSuccess = v.InferOutput<typeof BulkEvaluationSuccessSchema>

export const BulkEvaluationFailureSchema = v.pipe(
  v.pipe(
    v.object({
      errorCode: v.pipe(
        v.string(),
        v.description(
          'An error code specific to the bulk evaluation error. See \nhttps://openfeature.dev/specification/types#error-code for error code definitions.\n',
        ),
        v.metadata({ examples: ['INVALID_CONTEXT'] }),
      ),
      errorDetails: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional error details description for logging or debugging purposes'),
          v.metadata({ examples: ["Context property 'plan' must be a string"] }),
        ),
      ),
    }),
    v.description(
      'Failure response for bulk evaluation. Returned when the entire bulk evaluation request \nfails (e.g., invalid context, parse errors). Individual flag failures within a successful \nbulk evaluation are represented as evaluationFailure items in the flags array.\n',
    ),
  ),
  v.metadata({ ref: 'bulkEvaluationFailure' }),
)

export type BulkEvaluationFailure = v.InferOutput<typeof BulkEvaluationFailureSchema>

export const EvaluationRequestSchema = v.pipe(
  v.pipe(
    v.object({ context: ContextSchema }),
    v.description(
      'Request body for single feature flag evaluation. Contains the evaluation context that will be \nused to evaluate the feature flag.\n',
    ),
  ),
  v.metadata({ ref: 'evaluationRequest' }),
)

export type EvaluationRequest = v.InferOutput<typeof EvaluationRequestSchema>

export const ServerEvaluationSuccessSchema = EvaluationSuccessSchema

export type ServerEvaluationSuccess = v.InferOutput<typeof ServerEvaluationSuccessSchema>

export const SseEventDataSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          'The OFREP event type. Currently only `refetchEvaluation` is defined.\nProviders must ignore unknown values for forward compatibility.\n',
        ),
        v.metadata({ examples: ['refetchEvaluation'] }),
      ),
      etag: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Latest flag configuration cache validation token. If present,\nproviders should include it as the `flagConfigEtag` query parameter\non the re-fetch request.\n',
          ),
          v.metadata({ examples: ['abc123'] }),
        ),
      ),
      lastModified: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ]),
          v.description(
            'Latest flag configuration timestamp. Supports Unix timestamp in\nseconds (recommended) or an ISO 8601 date-time string.\nIf present, providers should include it as the `flagConfigLastModified`\nquery parameter on the re-fetch request.\n',
          ),
          v.metadata({ examples: [1771622898] }),
        ),
      ),
    }),
    v.description(
      'JSON payload inside the event `data` field. The `type` field determines\nthe event semantics. Providers must handle `refetchEvaluation` and\nignore unknown values for forward compatibility.\n',
    ),
  ),
  v.metadata({ ref: 'sseEventData' }),
)

export type SseEventData = v.InferOutput<typeof SseEventDataSchema>

export const SseEventSchema = v.pipe(
  v.pipe(
    v.object({
      data: v.pipe(
        v.string(),
        v.description(
          'JSON-encoded event payload. Providers must parse this string as JSON\nand inspect the `type` field to determine behavior.\n',
        ),
      ),
      event: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The SSE event type. Always `message` for OFREP events. Providers\nmust inspect `data.type` rather than this field for event routing.\n',
          ),
          v.metadata({ examples: ['message'] }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Event identifier used by SSE clients for resume semantics via\n`Last-Event-ID`.\n',
          ),
          v.metadata({ examples: ['evt-1234'] }),
        ),
      ),
      retry: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Reconnection time in milliseconds suggested by the server.\n'),
        ),
      ),
    }),
    v.description(
      'Schema for a single Server-Sent Event in the flag configuration change\nnotification stream. The `data` field contains a JSON-encoded payload\nthat providers must parse to determine the event type and any metadata.\n',
    ),
  ),
  v.metadata({ ref: 'sseEvent' }),
)

export type SseEvent = v.InferOutput<typeof SseEventSchema>

export const FlagNotFoundSchema = v.pipe(
  v.pipe(
    v.object({
      key: KeySchema,
      errorCode: v.pipe(
        v.literal('FLAG_NOT_FOUND'),
        v.description('Error code indicating the flag was not found'),
      ),
      errorDetails: v.optional(ErrorDetailsSchema),
      metadata: v.optional(
        v.intersect([MetadataSchema, FlagMetadataDescriptionSchema, FlagMetadataExamplesSchema]),
      ),
    }),
    v.description(
      'Feature flag not found response. Returned when a requested feature flag key does not exist in the \nflag management system. This can be an expected response in certain flag management systems. \nThis is distinct from evaluation failures, which occur when a flag exists but cannot be evaluated.\n',
    ),
  ),
  v.metadata({ ref: 'flagNotFound' }),
)

export type FlagNotFound = v.InferOutput<typeof FlagNotFoundSchema>

export const GeneralErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ errorDetails: ErrorDetailsSchema })),
    v.description(
      'General error response for unexpected server errors (500 status). Used when the \nserver encounters an internal error that prevents flag evaluation.\n',
    ),
  ),
  v.metadata({ ref: 'generalErrorResponse' }),
)

export type GeneralErrorResponse = v.InferOutput<typeof GeneralErrorResponseSchema>

export const FlagConfigEtagParamsSchema = resolver(v.string())
export const FlagConfigLastModifiedParamsSchema = resolver(
  v.union([
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ]),
)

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
