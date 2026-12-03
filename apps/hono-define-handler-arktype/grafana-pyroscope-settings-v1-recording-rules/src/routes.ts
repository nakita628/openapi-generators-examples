import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ConnectProtocolVersionSchema = type('1').describe(
  'Define the version of the Connect protocol',
)

export type ConnectProtocolVersion = typeof ConnectProtocolVersionSchema.infer

export const ConnectTimeoutHeaderSchema = type('number').describe('Define the timeout, in ms')

export type ConnectTimeoutHeader = typeof ConnectTimeoutHeaderSchema.infer

export const ConnectErrorDetailsAnySchema = type({
  'type?': type('string').describe(
    'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
  ),
  'value?': type('File').describe(
    'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
  ),
  'debug?': type('unknown')
    .describe('Detailed error information.')
    .describe(
      "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
    ),
  '+': 'delete',
}).describe(
  'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
)

export type ConnectErrorDetailsAny = typeof ConnectErrorDetailsAnySchema.infer

export const ConnectErrorSchema = type({
  'code?': type(
    "'canceled' | 'unknown' | 'invalid_argument' | 'deadline_exceeded' | 'not_found' | 'already_exists' | 'permission_denied' | 'resource_exhausted' | 'failed_precondition' | 'aborted' | 'out_of_range' | 'unimplemented' | 'internal' | 'unavailable' | 'data_loss' | 'unauthenticated'",
  ).describe(
    'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
  ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
  ),
  'details?': type(ConnectErrorDetailsAnySchema)
    .array()
    .describe(
      'A list of messages that carry the error details. There is no limit on the number of messages.',
    ),
  '+': 'delete',
}).describe(
  'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
)

export type ConnectError = typeof ConnectErrorSchema.infer

export const SettingsV1DeleteRecordingRuleRequestSchema = type({ 'id?': 'string', '+': 'reject' })

export type SettingsV1DeleteRecordingRuleRequest =
  typeof SettingsV1DeleteRecordingRuleRequestSchema.infer

export const SettingsV1DeleteRecordingRuleResponseSchema = type({ '+': 'reject' })

export type SettingsV1DeleteRecordingRuleResponse =
  typeof SettingsV1DeleteRecordingRuleResponseSchema.infer

export const SettingsV1GetRecordingRuleRequestSchema = type({ 'id?': 'string', '+': 'reject' })

export type SettingsV1GetRecordingRuleRequest = typeof SettingsV1GetRecordingRuleRequestSchema.infer

export const TypesV1LabelPairSchema = type({
  'name?': type('string').describe('Label name'),
  'value?': type('string').describe('Label value'),
  '+': 'reject',
})

export type TypesV1LabelPair = typeof TypesV1LabelPairSchema.infer

export const SettingsV1MetricTypeSchema = type("'TOTAL'")

export type SettingsV1MetricType = typeof SettingsV1MetricTypeSchema.infer

export const SettingsV1StacktraceFilterFunctionNameSchema = type({
  'functionName?': 'string',
  'metricType?': SettingsV1MetricTypeSchema,
  '+': 'reject',
})

export type SettingsV1StacktraceFilterFunctionName =
  typeof SettingsV1StacktraceFilterFunctionNameSchema.infer

export const SettingsV1StacktraceFilterSchema = type({
  'functionName?': type(SettingsV1StacktraceFilterFunctionNameSchema).or('null'),
  '+': 'reject',
})

export type SettingsV1StacktraceFilter = typeof SettingsV1StacktraceFilterSchema.infer

export const SettingsV1RecordingRuleSchema = type({
  'id?': type('string').describe('The unique id of the recording rule.'),
  'metricName?': type('string').describe(
    'The name of the recording rule, this does not necessarily need to be\n unique.',
  ),
  'profileType?': type('string').describe(
    'Used in the UI to display what type of profile type this recording rule is\n generated from.\n\n This should be the standard format of:\n\n   <name>:<sample-type>:<sample-unit>:<period-type>:<period-unit>\n\n For example:\n\n   process_cpu:cpu:nanoseconds:cpu:nanoseconds',
  ),
  'matchers?': 'string[]',
  'groupBy?': 'string[]',
  'externalLabels?': type(TypesV1LabelPairSchema).array(),
  'generation?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'The observed generation of this recording rule. This value should be\n provided when making updates to this record, to avoid conflicting\n concurrent updates.',
    ),
  'stacktraceFilter?': type(SettingsV1StacktraceFilterSchema)
    .or('null')
    .describe(
      'The stacktrace filter allows filtering on particular function names in the stacktrace.\n This allows recording rules to focus on specific functions and calculate their "total"\n resource usage.',
    ),
  'provisioned?': type('boolean').describe(
    "Provisioned rules are added by config and can't be Upsert or Deleted",
  ),
  '+': 'reject',
})

export type SettingsV1RecordingRule = typeof SettingsV1RecordingRuleSchema.infer

export const SettingsV1GetRecordingRuleResponseSchema = type({
  'rule?': SettingsV1RecordingRuleSchema,
  '+': 'reject',
})

export type SettingsV1GetRecordingRuleResponse =
  typeof SettingsV1GetRecordingRuleResponseSchema.infer

export const SettingsV1ListRecordingRulesRequestSchema = type({ '+': 'reject' })

export type SettingsV1ListRecordingRulesRequest =
  typeof SettingsV1ListRecordingRulesRequestSchema.infer

export const SettingsV1ListRecordingRulesResponseSchema = type({
  'rules?': type(SettingsV1RecordingRuleSchema).array(),
  '+': 'reject',
})

export type SettingsV1ListRecordingRulesResponse =
  typeof SettingsV1ListRecordingRulesResponseSchema.infer

export const SettingsV1UpsertRecordingRuleRequestSchema = type({
  'id?': type('string').describe(
    'The unique id of the recording rule. If an id is not provided, this will\n create a new recording rule. If an id is provided, it will replace the\n existing recording rule.',
  ),
  'metricName?': 'string',
  'matchers?': 'string[]',
  'groupBy?': 'string[]',
  'externalLabels?': type(TypesV1LabelPairSchema).array(),
  'generation?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'The observed generation of this recording rule. If this value does not\n match the generation stored in the database, this upsert will be rejected.',
    ),
  'stacktraceFilter?': type(SettingsV1StacktraceFilterSchema).or('null'),
  '+': 'reject',
})

export type SettingsV1UpsertRecordingRuleRequest =
  typeof SettingsV1UpsertRecordingRuleRequestSchema.infer

export const SettingsV1UpsertRecordingRuleResponseSchema = type({
  'rule?': SettingsV1RecordingRuleSchema,
  '+': 'reject',
})

export type SettingsV1UpsertRecordingRuleResponse =
  typeof SettingsV1UpsertRecordingRuleResponseSchema.infer

export const postSettingsV1RecordingRulesServiceDeleteRecordingRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': SettingsV1DeleteRecordingRuleRequestSchema['~standard'] },
  response: { '~standard': SettingsV1DeleteRecordingRuleResponseSchema['~standard'] },
})

export const postSettingsV1RecordingRulesServiceGetRecordingRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': SettingsV1GetRecordingRuleRequestSchema['~standard'] },
  response: { '~standard': SettingsV1GetRecordingRuleResponseSchema['~standard'] },
})

export const postSettingsV1RecordingRulesServiceListRecordingRulesHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': SettingsV1ListRecordingRulesRequestSchema['~standard'] },
  response: { '~standard': SettingsV1ListRecordingRulesResponseSchema['~standard'] },
})

export const postSettingsV1RecordingRulesServiceUpsertRecordingRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': SettingsV1UpsertRecordingRuleRequestSchema['~standard'] },
  response: { '~standard': SettingsV1UpsertRecordingRuleResponseSchema['~standard'] },
})
