import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ContextSchema = z
  .looseObject({ targetingKey: z.string().exactOptional() })
  .meta({
    description:
      'Evaluation context containing information used to evaluate feature flags. The context\nmay include an optional `targetingKey` identifying the subject of the evaluation, along\nwith additional properties such as user attributes, session data, or request metadata\nthat can be used for targeting rules.\n',
    examples: [
      { targetingKey: 'user-123', email: 'user@example.com', plan: 'premium', country: 'CA' },
    ],
  })
  .meta({ ref: 'context' })

export type Context = z.infer<typeof ContextSchema>

export const BulkEvaluationRequestSchema = z
  .object({ context: ContextSchema })
  .meta({
    description:
      'Request body for bulk flag evaluation. Contains a static context that will be used \nto evaluate all flags.\n',
  })
  .meta({ ref: 'bulkEvaluationRequest' })

export type BulkEvaluationRequest = z.infer<typeof BulkEvaluationRequestSchema>

export const KeySchema = z
  .string()
  .meta({
    description:
      'The unique identifier (key) of the feature flag. This is used to reference a specific \nflag in the flag management system.\n',
    examples: ['discount-banner'],
  })
  .meta({ ref: 'key' })

export type Key = z.infer<typeof KeySchema>

export const MetadataSchema = z
  .record(z.string(), z.xor([z.boolean(), z.string(), z.number()]))
  .meta({
    description:
      'Arbitrary metadata object that can contain any additional information about flags or \nflag sets. This metadata is useful for debugging and telemetry purposes.\n',
  })
  .meta({ ref: 'metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const FlagMetadataDescriptionSchema = z
  .any()
  .meta({
    description:
      'Arbitrary metadata for the flag, useful for telemetry and documentary purposes.\n',
  })
  .meta({ ref: 'flagMetadataDescription' })

export type FlagMetadataDescription = z.infer<typeof FlagMetadataDescriptionSchema>

export const FlagMetadataExamplesSchema = z
  .any()
  .meta({
    description: 'Example metadata structure for flags',
    examples: [{ team: 'ecommerce', businessPurpose: 'experiment', owner: 'product-team' }],
  })
  .meta({ ref: 'flagMetadataExamples' })

export type FlagMetadataExamples = z.infer<typeof FlagMetadataExamplesSchema>

export const BooleanFlagSchema = z
  .object({ value: z.boolean() })
  .meta({ description: 'A boolean typed flag value. Used for simple on/off feature flags.' })
  .meta({ ref: 'booleanFlag' })

export type BooleanFlag = z.infer<typeof BooleanFlagSchema>

export const StringFlagSchema = z
  .object({ value: z.string() })
  .meta({ description: 'A string typed flag value.' })
  .meta({ ref: 'stringFlag' })

export type StringFlag = z.infer<typeof StringFlagSchema>

export const IntegerFlagSchema = z
  .object({ value: z.int() })
  .meta({ description: 'An integer typed flag value.' })
  .meta({ ref: 'integerFlag' })

export type IntegerFlag = z.infer<typeof IntegerFlagSchema>

export const FloatFlagSchema = z
  .object({ value: z.float32() })
  .meta({ description: 'A float typed flag value.' })
  .meta({ ref: 'floatFlag' })

export type FloatFlag = z.infer<typeof FloatFlagSchema>

export const ObjectFlagSchema = z
  .object({ value: z.any() })
  .meta({ description: 'An object typed flag value.' })
  .meta({ ref: 'objectFlag' })

export type ObjectFlag = z.infer<typeof ObjectFlagSchema>

export const CodeDefaultFlagSchema = z
  .object({})
  .meta({
    description:
      'A flag evaluation that defers to the code default value. When a flag evaluation returns \nthis type, it indicates that the provider should use the default value specified in the \napplication code rather than a value from the flag management system.\n\n**Note**: This schema has no `value` property. The provider must use the code default \nvalue when processing this response.\n',
  })
  .meta({ ref: 'codeDefaultFlag' })

export type CodeDefaultFlag = z.infer<typeof CodeDefaultFlagSchema>

export const EvaluationSuccessSchema = z
  .intersection(
    z.object({
      key: KeySchema.exactOptional(),
      reason: z
        .enum(['STATIC', 'TARGETING_MATCH', 'SPLIT', 'DISABLED', 'UNKNOWN'])
        .meta({
          description:
            'An OpenFeature reason code indicating why the flag was evaluated to this value. \nSee https://openfeature.dev/specification/types/#resolution-reason for reason code definitions.\n',
        })
        .exactOptional(),
      variant: z
        .string()
        .meta({
          description:
            'Variant identifier for the evaluated feature flag value. Represents a specific variation \nor configuration of the feature flag.\n',
        })
        .exactOptional(),
      metadata: z
        .intersection(
          z.intersection(MetadataSchema, FlagMetadataDescriptionSchema),
          FlagMetadataExamplesSchema,
        )
        .exactOptional(),
    }),
    z.xor([
      BooleanFlagSchema,
      StringFlagSchema,
      IntegerFlagSchema,
      FloatFlagSchema,
      ObjectFlagSchema,
      CodeDefaultFlagSchema,
    ]),
  )
  .meta({
    description:
      'Successful feature flag evaluation response. The value property is present \nfor all flag types except `codeDefaultFlag`, which indicates the provider should use the \ncode default value.\n',
  })
  .meta({ ref: 'evaluationSuccess' })

export type EvaluationSuccess = z.infer<typeof EvaluationSuccessSchema>

export const ErrorDetailsSchema = z
  .string()
  .meta({
    description:
      'A human-readable error description providing additional context about the evaluation \nfailure. Useful for logging, debugging, and monitoring purposes.\n',
  })
  .meta({ ref: 'errorDetails' })

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const EvaluationFailureSchema = z
  .object({
    key: KeySchema,
    errorCode: z
      .enum(['PARSE_ERROR', 'TARGETING_KEY_MISSING', 'INVALID_CONTEXT', 'GENERAL'])
      .meta({
        description:
          'OpenFeature compatible error code indicating the type of error. See \nhttps://openfeature.dev/specification/types#error-code for error code definitions.\n',
      }),
    errorDetails: ErrorDetailsSchema.exactOptional(),
    metadata: z
      .intersection(
        z.intersection(MetadataSchema, FlagMetadataDescriptionSchema),
        FlagMetadataExamplesSchema,
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Feature flag evaluation failure response. Returned when a feature flag evaluation fails, such as when \nthe context is invalid, required targeting keys are missing, or parsing errors occur. \n',
  })
  .meta({ ref: 'evaluationFailure' })

export type EvaluationFailure = z.infer<typeof EvaluationFailureSchema>

export const EventStreamEndpointSchema = z
  .object({
    origin: z
      .url()
      .meta({
        description:
          'The scheme + host + optional port portion of the endpoint URL.\nIf absent, providers should use their configured OFREP base URL origin.\n',
        examples: ['https://sse.example.com'],
      })
      .exactOptional(),
    requestUri: z
      .string()
      .regex(/^\//)
      .meta({
        description: 'The path + query portion of the endpoint URL. Must start with `/`.\n',
        examples: ['/event-stream?channels=env_abc123_v1'],
      }),
  })
  .meta({
    description:
      'Structured endpoint components for deployments that need to override\nthe origin cleanly while preserving the request target. When present,\nproviders construct the connection URL as `origin + requestUri`. If\n`origin` is absent, providers should use their configured OFREP base\nURL origin.\n',
  })
  .meta({ ref: 'eventStreamEndpoint' })

export type EventStreamEndpoint = z.infer<typeof EventStreamEndpointSchema>

export const EventStreamSchema = z
  .xor([z.any(), z.any()])
  .meta({
    description:
      'A real-time change notification connection endpoint. The `type` field\nidentifies the push mechanism; currently only `sse` is defined. Providers\nmust ignore entries with unknown types for forward compatibility.\nExactly one of `url` or `endpoint` must be provided.\n',
  })
  .meta({ ref: 'eventStream' })

export type EventStream = z.infer<typeof EventStreamSchema>

export const BulkEvaluationSuccessSchema = z
  .object({
    flags: z
      .array(z.xor([EvaluationSuccessSchema, EvaluationFailureSchema]))
      .meta({
        description: 'Array of flag evaluations. Each evaluation can be a success or failure.',
      }),
    metadata: MetadataSchema.meta({
      description:
        'Arbitrary metadata for the flag set, useful for telemetry and documentary purposes.\n',
    }).exactOptional(),
    eventStreams: z
      .array(EventStreamSchema)
      .meta({
        description:
          'Optional array of real-time change notification connections. When present,\nthe provider should connect to any entries with a known type and re-fetch\nflag evaluations when notified of changes. If not present, the provider\nshould continue using polling for change detection. Entries with unknown\ntypes must be ignored for forward compatibility.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Success response for bulk flag evaluation. Contains an array of flag evaluations, \nwhere each item can be either a successful evaluation or an evaluation failure. \nThis allows partial success scenarios where some flags may fail while others succeed.\n',
  })
  .meta({ ref: 'bulkEvaluationSuccess' })

export type BulkEvaluationSuccess = z.infer<typeof BulkEvaluationSuccessSchema>

export const BulkEvaluationFailureSchema = z
  .object({
    errorCode: z
      .string()
      .meta({
        description:
          'An error code specific to the bulk evaluation error. See \nhttps://openfeature.dev/specification/types#error-code for error code definitions.\n',
        examples: ['INVALID_CONTEXT'],
      }),
    errorDetails: z
      .string()
      .meta({
        description: 'Optional error details description for logging or debugging purposes',
        examples: ["Context property 'plan' must be a string"],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Failure response for bulk evaluation. Returned when the entire bulk evaluation request \nfails (e.g., invalid context, parse errors). Individual flag failures within a successful \nbulk evaluation are represented as evaluationFailure items in the flags array.\n',
  })
  .meta({ ref: 'bulkEvaluationFailure' })

export type BulkEvaluationFailure = z.infer<typeof BulkEvaluationFailureSchema>

export const EvaluationRequestSchema = z
  .object({ context: ContextSchema })
  .meta({
    description:
      'Request body for single feature flag evaluation. Contains the evaluation context that will be \nused to evaluate the feature flag.\n',
  })
  .meta({ ref: 'evaluationRequest' })

export type EvaluationRequest = z.infer<typeof EvaluationRequestSchema>

export const ServerEvaluationSuccessSchema = EvaluationSuccessSchema

export type ServerEvaluationSuccess = z.infer<typeof ServerEvaluationSuccessSchema>

export const SseEventDataSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          'The OFREP event type. Currently only `refetchEvaluation` is defined.\nProviders must ignore unknown values for forward compatibility.\n',
        examples: ['refetchEvaluation'],
      }),
    etag: z
      .string()
      .meta({
        description:
          'Latest flag configuration cache validation token. If present,\nproviders should include it as the `flagConfigEtag` query parameter\non the re-fetch request.\n',
        examples: ['abc123'],
      })
      .exactOptional(),
    lastModified: z
      .xor([z.int().min(0), z.iso.datetime({ offset: true })])
      .meta({
        description:
          'Latest flag configuration timestamp. Supports Unix timestamp in\nseconds (recommended) or an ISO 8601 date-time string.\nIf present, providers should include it as the `flagConfigLastModified`\nquery parameter on the re-fetch request.\n',
        examples: [1771622898],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'JSON payload inside the event `data` field. The `type` field determines\nthe event semantics. Providers must handle `refetchEvaluation` and\nignore unknown values for forward compatibility.\n',
  })
  .meta({ ref: 'sseEventData' })

export type SseEventData = z.infer<typeof SseEventDataSchema>

export const SseEventSchema = z
  .object({
    data: z
      .string()
      .meta({
        description:
          'JSON-encoded event payload. Providers must parse this string as JSON\nand inspect the `type` field to determine behavior.\n',
      }),
    event: z
      .string()
      .meta({
        description:
          'The SSE event type. Always `message` for OFREP events. Providers\nmust inspect `data.type` rather than this field for event routing.\n',
        examples: ['message'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Event identifier used by SSE clients for resume semantics via\n`Last-Event-ID`.\n',
        examples: ['evt-1234'],
      })
      .exactOptional(),
    retry: z
      .int()
      .min(0)
      .meta({ description: 'Reconnection time in milliseconds suggested by the server.\n' })
      .exactOptional(),
  })
  .meta({
    description:
      'Schema for a single Server-Sent Event in the flag configuration change\nnotification stream. The `data` field contains a JSON-encoded payload\nthat providers must parse to determine the event type and any metadata.\n',
  })
  .meta({ ref: 'sseEvent' })

export type SseEvent = z.infer<typeof SseEventSchema>

export const FlagNotFoundSchema = z
  .object({
    key: KeySchema,
    errorCode: z
      .literal('FLAG_NOT_FOUND')
      .meta({ description: 'Error code indicating the flag was not found' }),
    errorDetails: ErrorDetailsSchema.exactOptional(),
    metadata: z
      .intersection(
        z.intersection(MetadataSchema, FlagMetadataDescriptionSchema),
        FlagMetadataExamplesSchema,
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Feature flag not found response. Returned when a requested feature flag key does not exist in the \nflag management system. This can be an expected response in certain flag management systems. \nThis is distinct from evaluation failures, which occur when a flag exists but cannot be evaluated.\n',
  })
  .meta({ ref: 'flagNotFound' })

export type FlagNotFound = z.infer<typeof FlagNotFoundSchema>

export const GeneralErrorResponseSchema = z
  .object({ errorDetails: ErrorDetailsSchema.exactOptional() })
  .meta({
    description:
      'General error response for unexpected server errors (500 status). Used when the \nserver encounters an internal error that prevents flag evaluation.\n',
  })
  .meta({ ref: 'generalErrorResponse' })

export type GeneralErrorResponse = z.infer<typeof GeneralErrorResponseSchema>

export const FlagConfigEtagParamsSchema = resolver(z.string())
export const FlagConfigLastModifiedParamsSchema = resolver(
  z.union([
    z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
    z.iso.datetime({ offset: true }),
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
