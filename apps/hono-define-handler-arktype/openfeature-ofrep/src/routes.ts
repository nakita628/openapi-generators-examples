import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ContextSchema = type({ 'targetingKey?': 'string', '+': 'delete' }).describe(
  'Evaluation context containing information used to evaluate feature flags. The context\nmay include an optional `targetingKey` identifying the subject of the evaluation, along\nwith additional properties such as user attributes, session data, or request metadata\nthat can be used for targeting rules.\n',
)

export type Context = typeof ContextSchema.infer

export const BulkEvaluationRequestSchema = type({ context: ContextSchema }).describe(
  'Request body for bulk flag evaluation. Contains a static context that will be used \nto evaluate all flags.\n',
)

export type BulkEvaluationRequest = typeof BulkEvaluationRequestSchema.infer

export const KeySchema = type('string').describe(
  'The unique identifier (key) of the feature flag. This is used to reference a specific \nflag in the flag management system.\n',
)

export type Key = typeof KeySchema.infer

export const MetadataSchema = type({ '[string]': 'boolean | string | number' }).describe(
  'Arbitrary metadata object that can contain any additional information about flags or \nflag sets. This metadata is useful for debugging and telemetry purposes.\n',
)

export type Metadata = typeof MetadataSchema.infer

export const FlagMetadataDescriptionSchema = type('unknown').describe(
  'Arbitrary metadata for the flag, useful for telemetry and documentary purposes.\n',
)

export type FlagMetadataDescription = typeof FlagMetadataDescriptionSchema.infer

export const FlagMetadataExamplesSchema = type('unknown').describe(
  'Example metadata structure for flags',
)

export type FlagMetadataExamples = typeof FlagMetadataExamplesSchema.infer

export const BooleanFlagSchema = type({ value: 'boolean' }).describe(
  'A boolean typed flag value. Used for simple on/off feature flags.',
)

export type BooleanFlag = typeof BooleanFlagSchema.infer

export const StringFlagSchema = type({ value: 'string' }).describe('A string typed flag value.')

export type StringFlag = typeof StringFlagSchema.infer

export const IntegerFlagSchema = type({ value: 'number.integer' }).describe(
  'An integer typed flag value.',
)

export type IntegerFlag = typeof IntegerFlagSchema.infer

export const FloatFlagSchema = type({
  value: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).describe('A float typed flag value.')

export type FloatFlag = typeof FloatFlagSchema.infer

export const ObjectFlagSchema = type({ value: 'unknown' }).describe('An object typed flag value.')

export type ObjectFlag = typeof ObjectFlagSchema.infer

export const CodeDefaultFlagSchema = type({}).describe(
  'A flag evaluation that defers to the code default value. When a flag evaluation returns \nthis type, it indicates that the provider should use the default value specified in the \napplication code rather than a value from the flag management system.\n\n**Note**: This schema has no `value` property. The provider must use the code default \nvalue when processing this response.\n',
)

export type CodeDefaultFlag = typeof CodeDefaultFlagSchema.infer

export const EvaluationSuccessSchema = type(
  type({
    'key?': KeySchema,
    'reason?': type("'STATIC' | 'TARGETING_MATCH' | 'SPLIT' | 'DISABLED' | 'UNKNOWN'").describe(
      'An OpenFeature reason code indicating why the flag was evaluated to this value. \nSee https://openfeature.dev/specification/types/#resolution-reason for reason code definitions.\n',
    ),
    'variant?': type('string').describe(
      'Variant identifier for the evaluated feature flag value. Represents a specific variation \nor configuration of the feature flag.\n',
    ),
    'metadata?': type(type(MetadataSchema).and(FlagMetadataDescriptionSchema)).and(
      FlagMetadataExamplesSchema,
    ),
  }),
)
  .and(
    type(
      type(
        type(type(type(BooleanFlagSchema).or(StringFlagSchema)).or(IntegerFlagSchema)).or(
          FloatFlagSchema,
        ),
      ).or(ObjectFlagSchema),
    ).or(CodeDefaultFlagSchema),
  )
  .describe(
    'Successful feature flag evaluation response. The value property is present \nfor all flag types except `codeDefaultFlag`, which indicates the provider should use the \ncode default value.\n',
  )

export type EvaluationSuccess = typeof EvaluationSuccessSchema.infer

export const ErrorDetailsSchema = type('string').describe(
  'A human-readable error description providing additional context about the evaluation \nfailure. Useful for logging, debugging, and monitoring purposes.\n',
)

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const EvaluationFailureSchema = type({
  key: KeySchema,
  errorCode: type(
    "'PARSE_ERROR' | 'TARGETING_KEY_MISSING' | 'INVALID_CONTEXT' | 'GENERAL'",
  ).describe(
    'OpenFeature compatible error code indicating the type of error. See \nhttps://openfeature.dev/specification/types#error-code for error code definitions.\n',
  ),
  'errorDetails?': ErrorDetailsSchema,
  'metadata?': type(type(MetadataSchema).and(FlagMetadataDescriptionSchema)).and(
    FlagMetadataExamplesSchema,
  ),
}).describe(
  'Feature flag evaluation failure response. Returned when a feature flag evaluation fails, such as when \nthe context is invalid, required targeting keys are missing, or parsing errors occur. \n',
)

export type EvaluationFailure = typeof EvaluationFailureSchema.infer

export const EventStreamEndpointSchema = type({
  'origin?': type('string.url').describe(
    'The scheme + host + optional port portion of the endpoint URL.\nIf absent, providers should use their configured OFREP base URL origin.\n',
  ),
  requestUri: type('string')
    .and(/^\//)
    .describe('The path + query portion of the endpoint URL. Must start with `/`.\n'),
}).describe(
  'Structured endpoint components for deployments that need to override\nthe origin cleanly while preserving the request target. When present,\nproviders construct the connection URL as `origin + requestUri`. If\n`origin` is absent, providers should use their configured OFREP base\nURL origin.\n',
)

export type EventStreamEndpoint = typeof EventStreamEndpointSchema.infer

export const EventStreamSchema = type('unknown | unknown').describe(
  'A real-time change notification connection endpoint. The `type` field\nidentifies the push mechanism; currently only `sse` is defined. Providers\nmust ignore entries with unknown types for forward compatibility.\nExactly one of `url` or `endpoint` must be provided.\n',
)

export type EventStream = typeof EventStreamSchema.infer

export const BulkEvaluationSuccessSchema = type({
  flags: type(type(EvaluationSuccessSchema).or(EvaluationFailureSchema))
    .array()
    .describe('Array of flag evaluations. Each evaluation can be a success or failure.'),
  'metadata?': MetadataSchema.describe(
    'Arbitrary metadata for the flag set, useful for telemetry and documentary purposes.\n',
  ),
  'eventStreams?': type(EventStreamSchema)
    .array()
    .describe(
      'Optional array of real-time change notification connections. When present,\nthe provider should connect to any entries with a known type and re-fetch\nflag evaluations when notified of changes. If not present, the provider\nshould continue using polling for change detection. Entries with unknown\ntypes must be ignored for forward compatibility.\n',
    ),
}).describe(
  'Success response for bulk flag evaluation. Contains an array of flag evaluations, \nwhere each item can be either a successful evaluation or an evaluation failure. \nThis allows partial success scenarios where some flags may fail while others succeed.\n',
)

export type BulkEvaluationSuccess = typeof BulkEvaluationSuccessSchema.infer

export const BulkEvaluationFailureSchema = type({
  errorCode: type('string').describe(
    'An error code specific to the bulk evaluation error. See \nhttps://openfeature.dev/specification/types#error-code for error code definitions.\n',
  ),
  'errorDetails?': type('string').describe(
    'Optional error details description for logging or debugging purposes',
  ),
}).describe(
  'Failure response for bulk evaluation. Returned when the entire bulk evaluation request \nfails (e.g., invalid context, parse errors). Individual flag failures within a successful \nbulk evaluation are represented as evaluationFailure items in the flags array.\n',
)

export type BulkEvaluationFailure = typeof BulkEvaluationFailureSchema.infer

export const EvaluationRequestSchema = type({ context: ContextSchema }).describe(
  'Request body for single feature flag evaluation. Contains the evaluation context that will be \nused to evaluate the feature flag.\n',
)

export type EvaluationRequest = typeof EvaluationRequestSchema.infer

export const ServerEvaluationSuccessSchema = EvaluationSuccessSchema

export type ServerEvaluationSuccess = typeof ServerEvaluationSuccessSchema.infer

export const SseEventDataSchema = type({
  type: type('string').describe(
    'The OFREP event type. Currently only `refetchEvaluation` is defined.\nProviders must ignore unknown values for forward compatibility.\n',
  ),
  'etag?': type('string').describe(
    'Latest flag configuration cache validation token. If present,\nproviders should include it as the `flagConfigEtag` query parameter\non the re-fetch request.\n',
  ),
  'lastModified?': type('number.integer >= 0')
    .or(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
    .describe(
      'Latest flag configuration timestamp. Supports Unix timestamp in\nseconds (recommended) or an ISO 8601 date-time string.\nIf present, providers should include it as the `flagConfigLastModified`\nquery parameter on the re-fetch request.\n',
    ),
}).describe(
  'JSON payload inside the event `data` field. The `type` field determines\nthe event semantics. Providers must handle `refetchEvaluation` and\nignore unknown values for forward compatibility.\n',
)

export type SseEventData = typeof SseEventDataSchema.infer

export const SseEventSchema = type({
  data: type('string').describe(
    'JSON-encoded event payload. Providers must parse this string as JSON\nand inspect the `type` field to determine behavior.\n',
  ),
  'event?': type('string').describe(
    'The SSE event type. Always `message` for OFREP events. Providers\nmust inspect `data.type` rather than this field for event routing.\n',
  ),
  'id?': type('string').describe(
    'Event identifier used by SSE clients for resume semantics via\n`Last-Event-ID`.\n',
  ),
  'retry?': type('number.integer >= 0').describe(
    'Reconnection time in milliseconds suggested by the server.\n',
  ),
}).describe(
  'Schema for a single Server-Sent Event in the flag configuration change\nnotification stream. The `data` field contains a JSON-encoded payload\nthat providers must parse to determine the event type and any metadata.\n',
)

export type SseEvent = typeof SseEventSchema.infer

export const FlagNotFoundSchema = type({
  key: KeySchema,
  errorCode: type("'FLAG_NOT_FOUND'").describe('Error code indicating the flag was not found'),
  'errorDetails?': ErrorDetailsSchema,
  'metadata?': type(type(MetadataSchema).and(FlagMetadataDescriptionSchema)).and(
    FlagMetadataExamplesSchema,
  ),
}).describe(
  'Feature flag not found response. Returned when a requested feature flag key does not exist in the \nflag management system. This can be an expected response in certain flag management systems. \nThis is distinct from evaluation failures, which occur when a flag exists but cannot be evaluated.\n',
)

export type FlagNotFound = typeof FlagNotFoundSchema.infer

export const GeneralErrorResponseSchema = type({ 'errorDetails?': ErrorDetailsSchema }).describe(
  'General error response for unexpected server errors (500 status). Used when the \nserver encounters an internal error that prevents flag evaluation.\n',
)

export type GeneralErrorResponse = typeof GeneralErrorResponseSchema.infer

export const FlagConfigEtagParamsSchema = type('string')
export const FlagConfigLastModifiedParamsSchema = type('unknown').pipe((data, ctx) => {
  for (const branch of [
    type('string')
      .pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      })
      .to('number.integer >= 0'),
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ]) {
    const out = branch(data)
    if (!(out instanceof type.errors)) return out
  }
  return ctx.error('one of the members')
})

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
  param: { '~standard': type({ key: 'string' })['~standard'] },
  json: { '~standard': EvaluationRequestSchema['~standard'] },
  response: { '~standard': ServerEvaluationSuccessSchema['~standard'] },
})

export const postOfrepV1EvaluateFlagsHandler = defineHandler({
  query: {
    '~standard': type({
      'flagConfigEtag?': 'string',
      'flagConfigLastModified?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  json: { '~standard': BulkEvaluationRequestSchema['~standard'] },
  response: { '~standard': BulkEvaluationSuccessSchema['~standard'] },
})
