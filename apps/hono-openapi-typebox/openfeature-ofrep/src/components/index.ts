import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ContextSchema = Type.Object(
  { targetingKey: Type.Optional(Type.String()) },
  {
    ref: 'context',
    description:
      'Evaluation context containing information used to evaluate feature flags. The context\nmay include an optional `targetingKey` identifying the subject of the evaluation, along\nwith additional properties such as user attributes, session data, or request metadata\nthat can be used for targeting rules.\n',
    examples: [
      { targetingKey: 'user-123', email: 'user@example.com', plan: 'premium', country: 'CA' },
    ],
  },
)

export type Context = Static<typeof ContextSchema>

export const BulkEvaluationRequestSchema = Type.Object(
  { context: ContextSchema },
  {
    ref: 'bulkEvaluationRequest',
    description:
      'Request body for bulk flag evaluation. Contains a static context that will be used \nto evaluate all flags.\n',
  },
)

export type BulkEvaluationRequest = Static<typeof BulkEvaluationRequestSchema>

export const KeySchema = Type.String({
  ref: 'key',
  description:
    'The unique identifier (key) of the feature flag. This is used to reference a specific \nflag in the flag management system.\n',
  examples: ['discount-banner'],
})

export type Key = Static<typeof KeySchema>

export const MetadataSchema = Type.Record(
  Type.String(),
  Type.Union([Type.Boolean(), Type.String(), Type.Number()]),
  {
    ref: 'metadata',
    description:
      'Arbitrary metadata object that can contain any additional information about flags or \nflag sets. This metadata is useful for debugging and telemetry purposes.\n',
  },
)

export type Metadata = Static<typeof MetadataSchema>

export const FlagMetadataDescriptionSchema = Type.Any({
  ref: 'flagMetadataDescription',
  description: 'Arbitrary metadata for the flag, useful for telemetry and documentary purposes.\n',
})

export type FlagMetadataDescription = Static<typeof FlagMetadataDescriptionSchema>

export const FlagMetadataExamplesSchema = Type.Any({
  ref: 'flagMetadataExamples',
  description: 'Example metadata structure for flags',
  examples: [{ team: 'ecommerce', businessPurpose: 'experiment', owner: 'product-team' }],
})

export type FlagMetadataExamples = Static<typeof FlagMetadataExamplesSchema>

export const BooleanFlagSchema = Type.Object(
  { value: Type.Boolean() },
  {
    ref: 'booleanFlag',
    description: 'A boolean typed flag value. Used for simple on/off feature flags.',
  },
)

export type BooleanFlag = Static<typeof BooleanFlagSchema>

export const StringFlagSchema = Type.Object(
  { value: Type.String() },
  { ref: 'stringFlag', description: 'A string typed flag value.' },
)

export type StringFlag = Static<typeof StringFlagSchema>

export const IntegerFlagSchema = Type.Object(
  { value: Type.Integer() },
  { ref: 'integerFlag', description: 'An integer typed flag value.' },
)

export type IntegerFlag = Static<typeof IntegerFlagSchema>

export const FloatFlagSchema = Type.Object(
  { value: Type.Number() },
  { ref: 'floatFlag', description: 'A float typed flag value.' },
)

export type FloatFlag = Static<typeof FloatFlagSchema>

export const ObjectFlagSchema = Type.Object(
  { value: Type.Any() },
  { ref: 'objectFlag', description: 'An object typed flag value.' },
)

export type ObjectFlag = Static<typeof ObjectFlagSchema>

export const CodeDefaultFlagSchema = Type.Object(
  {},
  {
    ref: 'codeDefaultFlag',
    description:
      'A flag evaluation that defers to the code default value. When a flag evaluation returns \nthis type, it indicates that the provider should use the default value specified in the \napplication code rather than a value from the flag management system.\n\n**Note**: This schema has no `value` property. The provider must use the code default \nvalue when processing this response.\n',
  },
)

export type CodeDefaultFlag = Static<typeof CodeDefaultFlagSchema>

export const EvaluationSuccessSchema = Type.Intersect(
  [
    Type.Object({
      key: Type.Optional(KeySchema),
      reason: Type.Optional(
        Type.Union(
          [
            Type.Literal('STATIC'),
            Type.Literal('TARGETING_MATCH'),
            Type.Literal('SPLIT'),
            Type.Literal('DISABLED'),
            Type.Literal('UNKNOWN'),
          ],
          {
            description:
              'An OpenFeature reason code indicating why the flag was evaluated to this value. \nSee https://openfeature.dev/specification/types/#resolution-reason for reason code definitions.\n',
          },
        ),
      ),
      variant: Type.Optional(
        Type.String({
          description:
            'Variant identifier for the evaluated feature flag value. Represents a specific variation \nor configuration of the feature flag.\n',
        }),
      ),
      metadata: Type.Optional(
        Type.Intersect([MetadataSchema, FlagMetadataDescriptionSchema, FlagMetadataExamplesSchema]),
      ),
    }),
    Type.Union([
      BooleanFlagSchema,
      StringFlagSchema,
      IntegerFlagSchema,
      FloatFlagSchema,
      ObjectFlagSchema,
      CodeDefaultFlagSchema,
    ]),
  ],
  {
    ref: 'evaluationSuccess',
    description:
      'Successful feature flag evaluation response. The value property is present \nfor all flag types except `codeDefaultFlag`, which indicates the provider should use the \ncode default value.\n',
  },
)

export type EvaluationSuccess = Static<typeof EvaluationSuccessSchema>

export const ErrorDetailsSchema = Type.String({
  ref: 'errorDetails',
  description:
    'A human-readable error description providing additional context about the evaluation \nfailure. Useful for logging, debugging, and monitoring purposes.\n',
})

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const EvaluationFailureSchema = Type.Object(
  {
    key: KeySchema,
    errorCode: Type.Union(
      [
        Type.Literal('PARSE_ERROR'),
        Type.Literal('TARGETING_KEY_MISSING'),
        Type.Literal('INVALID_CONTEXT'),
        Type.Literal('GENERAL'),
      ],
      {
        description:
          'OpenFeature compatible error code indicating the type of error. See \nhttps://openfeature.dev/specification/types#error-code for error code definitions.\n',
      },
    ),
    errorDetails: Type.Optional(ErrorDetailsSchema),
    metadata: Type.Optional(
      Type.Intersect([MetadataSchema, FlagMetadataDescriptionSchema, FlagMetadataExamplesSchema]),
    ),
  },
  {
    ref: 'evaluationFailure',
    description:
      'Feature flag evaluation failure response. Returned when a feature flag evaluation fails, such as when \nthe context is invalid, required targeting keys are missing, or parsing errors occur. \n',
  },
)

export type EvaluationFailure = Static<typeof EvaluationFailureSchema>

export const EventStreamEndpointSchema = Type.Object(
  {
    origin: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The scheme + host + optional port portion of the endpoint URL.\nIf absent, providers should use their configured OFREP base URL origin.\n',
        examples: ['https://sse.example.com'],
      }),
    ),
    requestUri: Type.String({
      pattern: '^/',
      description: 'The path + query portion of the endpoint URL. Must start with `/`.\n',
      examples: ['/event-stream?channels=env_abc123_v1'],
    }),
  },
  {
    ref: 'eventStreamEndpoint',
    description:
      'Structured endpoint components for deployments that need to override\nthe origin cleanly while preserving the request target. When present,\nproviders construct the connection URL as `origin + requestUri`. If\n`origin` is absent, providers should use their configured OFREP base\nURL origin.\n',
  },
)

export type EventStreamEndpoint = Static<typeof EventStreamEndpointSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const EventStreamSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'eventStream',
  description:
    'A real-time change notification connection endpoint. The `type` field\nidentifies the push mechanism; currently only `sse` is defined. Providers\nmust ignore entries with unknown types for forward compatibility.\nExactly one of `url` or `endpoint` must be provided.\n',
})

export type EventStream = Static<typeof EventStreamSchema>

export const BulkEvaluationSuccessSchema = Type.Object(
  {
    flags: Type.Array(Type.Union([EvaluationSuccessSchema, EvaluationFailureSchema]), {
      description: 'Array of flag evaluations. Each evaluation can be a success or failure.',
    }),
    metadata: Type.Optional(MetadataSchema),
    eventStreams: Type.Optional(
      Type.Array(EventStreamSchema, {
        description:
          'Optional array of real-time change notification connections. When present,\nthe provider should connect to any entries with a known type and re-fetch\nflag evaluations when notified of changes. If not present, the provider\nshould continue using polling for change detection. Entries with unknown\ntypes must be ignored for forward compatibility.\n',
      }),
    ),
  },
  {
    ref: 'bulkEvaluationSuccess',
    description:
      'Success response for bulk flag evaluation. Contains an array of flag evaluations, \nwhere each item can be either a successful evaluation or an evaluation failure. \nThis allows partial success scenarios where some flags may fail while others succeed.\n',
  },
)

export type BulkEvaluationSuccess = Static<typeof BulkEvaluationSuccessSchema>

export const BulkEvaluationFailureSchema = Type.Object(
  {
    errorCode: Type.String({
      description:
        'An error code specific to the bulk evaluation error. See \nhttps://openfeature.dev/specification/types#error-code for error code definitions.\n',
      examples: ['INVALID_CONTEXT'],
    }),
    errorDetails: Type.Optional(
      Type.String({
        description: 'Optional error details description for logging or debugging purposes',
        examples: ["Context property 'plan' must be a string"],
      }),
    ),
  },
  {
    ref: 'bulkEvaluationFailure',
    description:
      'Failure response for bulk evaluation. Returned when the entire bulk evaluation request \nfails (e.g., invalid context, parse errors). Individual flag failures within a successful \nbulk evaluation are represented as evaluationFailure items in the flags array.\n',
  },
)

export type BulkEvaluationFailure = Static<typeof BulkEvaluationFailureSchema>

export const EvaluationRequestSchema = Type.Object(
  { context: ContextSchema },
  {
    ref: 'evaluationRequest',
    description:
      'Request body for single feature flag evaluation. Contains the evaluation context that will be \nused to evaluate the feature flag.\n',
  },
)

export type EvaluationRequest = Static<typeof EvaluationRequestSchema>

export const ServerEvaluationSuccessSchema = EvaluationSuccessSchema

export type ServerEvaluationSuccess = Static<typeof ServerEvaluationSuccessSchema>

export const SseEventDataSchema = Type.Object(
  {
    type: Type.String({
      description:
        'The OFREP event type. Currently only `refetchEvaluation` is defined.\nProviders must ignore unknown values for forward compatibility.\n',
      examples: ['refetchEvaluation'],
    }),
    etag: Type.Optional(
      Type.String({
        description:
          'Latest flag configuration cache validation token. If present,\nproviders should include it as the `flagConfigEtag` query parameter\non the re-fetch request.\n',
        examples: ['abc123'],
      }),
    ),
    lastModified: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0 }), Type.String({ format: 'date-time' })], {
        description:
          'Latest flag configuration timestamp. Supports Unix timestamp in\nseconds (recommended) or an ISO 8601 date-time string.\nIf present, providers should include it as the `flagConfigLastModified`\nquery parameter on the re-fetch request.\n',
        examples: [1771622898],
      }),
    ),
  },
  {
    ref: 'sseEventData',
    description:
      'JSON payload inside the event `data` field. The `type` field determines\nthe event semantics. Providers must handle `refetchEvaluation` and\nignore unknown values for forward compatibility.\n',
  },
)

export type SseEventData = Static<typeof SseEventDataSchema>

export const SseEventSchema = Type.Object(
  {
    data: Type.String({
      description:
        'JSON-encoded event payload. Providers must parse this string as JSON\nand inspect the `type` field to determine behavior.\n',
    }),
    event: Type.Optional(
      Type.String({
        description:
          'The SSE event type. Always `message` for OFREP events. Providers\nmust inspect `data.type` rather than this field for event routing.\n',
        examples: ['message'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Event identifier used by SSE clients for resume semantics via\n`Last-Event-ID`.\n',
        examples: ['evt-1234'],
      }),
    ),
    retry: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Reconnection time in milliseconds suggested by the server.\n',
      }),
    ),
  },
  {
    ref: 'sseEvent',
    description:
      'Schema for a single Server-Sent Event in the flag configuration change\nnotification stream. The `data` field contains a JSON-encoded payload\nthat providers must parse to determine the event type and any metadata.\n',
  },
)

export type SseEvent = Static<typeof SseEventSchema>

export const FlagNotFoundSchema = Type.Object(
  {
    key: KeySchema,
    errorCode: Type.Literal('FLAG_NOT_FOUND', {
      description: 'Error code indicating the flag was not found',
    }),
    errorDetails: Type.Optional(ErrorDetailsSchema),
    metadata: Type.Optional(
      Type.Intersect([MetadataSchema, FlagMetadataDescriptionSchema, FlagMetadataExamplesSchema]),
    ),
  },
  {
    ref: 'flagNotFound',
    description:
      'Feature flag not found response. Returned when a requested feature flag key does not exist in the \nflag management system. This can be an expected response in certain flag management systems. \nThis is distinct from evaluation failures, which occur when a flag exists but cannot be evaluated.\n',
  },
)

export type FlagNotFound = Static<typeof FlagNotFoundSchema>

export const GeneralErrorResponseSchema = Type.Object(
  { errorDetails: Type.Optional(ErrorDetailsSchema) },
  {
    ref: 'generalErrorResponse',
    description:
      'General error response for unexpected server errors (500 status). Used when the \nserver encounters an internal error that prevents flag evaluation.\n',
  },
)

export type GeneralErrorResponse = Static<typeof GeneralErrorResponseSchema>

export const FlagConfigEtagParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FlagConfigLastModifiedParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      Type.String({ format: 'date-time' }),
    ]),
  ),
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
