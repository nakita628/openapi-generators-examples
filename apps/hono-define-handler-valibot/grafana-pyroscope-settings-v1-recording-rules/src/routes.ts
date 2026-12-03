import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ConnectProtocolVersionSchema = v.pipe(
  v.literal(1),
  v.description('Define the version of the Connect protocol'),
)

export type ConnectProtocolVersion = v.InferOutput<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = v.pipe(
  v.number(),
  v.description('Define the timeout, in ms'),
)

export type ConnectTimeoutHeader = v.InferOutput<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = v.pipe(
  v.partial(
    v.looseObject({
      type: v.pipe(
        v.string(),
        v.description(
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
        ),
      ),
      value: v.pipe(
        v.file(),
        v.description(
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
        ),
      ),
      debug: v.pipe(
        v.variant('type', [v.pipe(v.any(), v.description('Detailed error information.'))]),
        v.description(
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
        ),
      ),
    }),
  ),
  v.description(
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  ),
)

export type ConnectErrorDetailsAny = v.InferOutput<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = v.pipe(
  v.partial(
    v.looseObject({
      code: v.pipe(
        v.picklist([
          'canceled',
          'unknown',
          'invalid_argument',
          'deadline_exceeded',
          'not_found',
          'already_exists',
          'permission_denied',
          'resource_exhausted',
          'failed_precondition',
          'aborted',
          'out_of_range',
          'unimplemented',
          'internal',
          'unavailable',
          'data_loss',
          'unauthenticated',
        ]),
        v.description(
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
        ),
        v.metadata({ examples: ['not_found'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
        ),
      ),
      details: v.pipe(
        v.array(ConnectErrorDetailsAnySchema),
        v.description(
          'A list of messages that carry the error details. There is no limit on the number of messages.',
        ),
      ),
    }),
  ),
  v.description(
    'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  ),
)

export type ConnectError = v.InferOutput<typeof ConnectErrorSchema>

export const SettingsV1DeleteRecordingRuleRequestSchema = v.partial(
  v.strictObject({ id: v.string() }),
)

export type SettingsV1DeleteRecordingRuleRequest = v.InferOutput<
  typeof SettingsV1DeleteRecordingRuleRequestSchema
>

export const SettingsV1DeleteRecordingRuleResponseSchema = v.partial(v.strictObject({}))

export type SettingsV1DeleteRecordingRuleResponse = v.InferOutput<
  typeof SettingsV1DeleteRecordingRuleResponseSchema
>

export const SettingsV1GetRecordingRuleRequestSchema = v.partial(v.strictObject({ id: v.string() }))

export type SettingsV1GetRecordingRuleRequest = v.InferOutput<
  typeof SettingsV1GetRecordingRuleRequestSchema
>

export const TypesV1LabelPairSchema = v.partial(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description('Label name'),
      v.metadata({ examples: ['service_name'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('Label value'),
      v.metadata({ examples: ['my_service'] }),
    ),
  }),
)

export type TypesV1LabelPair = v.InferOutput<typeof TypesV1LabelPairSchema>

export const SettingsV1MetricTypeSchema = v.literal('TOTAL')

export type SettingsV1MetricType = v.InferOutput<typeof SettingsV1MetricTypeSchema>

export const SettingsV1StacktraceFilterFunctionNameSchema = v.partial(
  v.strictObject({ functionName: v.string(), metricType: SettingsV1MetricTypeSchema }),
)

export type SettingsV1StacktraceFilterFunctionName = v.InferOutput<
  typeof SettingsV1StacktraceFilterFunctionNameSchema
>

export const SettingsV1StacktraceFilterSchema = v.partial(
  v.strictObject({ functionName: v.nullable(SettingsV1StacktraceFilterFunctionNameSchema) }),
)

export type SettingsV1StacktraceFilter = v.InferOutput<typeof SettingsV1StacktraceFilterSchema>

export const SettingsV1RecordingRuleSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The unique id of the recording rule.')),
    metricName: v.pipe(
      v.string(),
      v.description(
        'The name of the recording rule, this does not necessarily need to be\n unique.',
      ),
    ),
    profileType: v.pipe(
      v.string(),
      v.description(
        'Used in the UI to display what type of profile type this recording rule is\n generated from.\n\n This should be the standard format of:\n\n   <name>:<sample-type>:<sample-unit>:<period-type>:<period-unit>\n\n For example:\n\n   process_cpu:cpu:nanoseconds:cpu:nanoseconds',
      ),
    ),
    matchers: v.array(v.string()),
    groupBy: v.array(v.string()),
    externalLabels: v.array(TypesV1LabelPairSchema),
    generation: v.pipe(
      v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      v.description(
        'The observed generation of this recording rule. This value should be\n provided when making updates to this record, to avoid conflicting\n concurrent updates.',
      ),
    ),
    stacktraceFilter: v.pipe(
      v.nullable(SettingsV1StacktraceFilterSchema),
      v.description(
        'The stacktrace filter allows filtering on particular function names in the stacktrace.\n This allows recording rules to focus on specific functions and calculate their "total"\n resource usage.',
      ),
    ),
    provisioned: v.pipe(
      v.boolean(),
      v.description("Provisioned rules are added by config and can't be Upsert or Deleted"),
    ),
  }),
)

export type SettingsV1RecordingRule = v.InferOutput<typeof SettingsV1RecordingRuleSchema>

export const SettingsV1GetRecordingRuleResponseSchema = v.partial(
  v.strictObject({ rule: SettingsV1RecordingRuleSchema }),
)

export type SettingsV1GetRecordingRuleResponse = v.InferOutput<
  typeof SettingsV1GetRecordingRuleResponseSchema
>

export const SettingsV1ListRecordingRulesRequestSchema = v.partial(v.strictObject({}))

export type SettingsV1ListRecordingRulesRequest = v.InferOutput<
  typeof SettingsV1ListRecordingRulesRequestSchema
>

export const SettingsV1ListRecordingRulesResponseSchema = v.partial(
  v.strictObject({ rules: v.array(SettingsV1RecordingRuleSchema) }),
)

export type SettingsV1ListRecordingRulesResponse = v.InferOutput<
  typeof SettingsV1ListRecordingRulesResponseSchema
>

export const SettingsV1UpsertRecordingRuleRequestSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description(
        'The unique id of the recording rule. If an id is not provided, this will\n create a new recording rule. If an id is provided, it will replace the\n existing recording rule.',
      ),
    ),
    metricName: v.string(),
    matchers: v.array(v.string()),
    groupBy: v.array(v.string()),
    externalLabels: v.array(TypesV1LabelPairSchema),
    generation: v.pipe(
      v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      v.description(
        'The observed generation of this recording rule. If this value does not\n match the generation stored in the database, this upsert will be rejected.',
      ),
    ),
    stacktraceFilter: v.nullable(SettingsV1StacktraceFilterSchema),
  }),
)

export type SettingsV1UpsertRecordingRuleRequest = v.InferOutput<
  typeof SettingsV1UpsertRecordingRuleRequestSchema
>

export const SettingsV1UpsertRecordingRuleResponseSchema = v.partial(
  v.strictObject({ rule: SettingsV1RecordingRuleSchema }),
)

export type SettingsV1UpsertRecordingRuleResponse = v.InferOutput<
  typeof SettingsV1UpsertRecordingRuleResponseSchema
>

export const postSettingsV1RecordingRulesServiceDeleteRecordingRuleHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: SettingsV1DeleteRecordingRuleRequestSchema,
  response: SettingsV1DeleteRecordingRuleResponseSchema,
})

export const postSettingsV1RecordingRulesServiceGetRecordingRuleHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: SettingsV1GetRecordingRuleRequestSchema,
  response: SettingsV1GetRecordingRuleResponseSchema,
})

export const postSettingsV1RecordingRulesServiceListRecordingRulesHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: SettingsV1ListRecordingRulesRequestSchema,
  response: SettingsV1ListRecordingRulesResponseSchema,
})

export const postSettingsV1RecordingRulesServiceUpsertRecordingRuleHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: SettingsV1UpsertRecordingRuleRequestSchema,
  response: SettingsV1UpsertRecordingRuleResponseSchema,
})
