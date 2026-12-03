import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ConnectProtocolVersionSchema = Schema.Literal(1).annotate({
  description: 'Define the version of the Connect protocol',
})

export type ConnectProtocolVersion = Schema.Schema.Type<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = Schema.Number.annotate({
  description: 'Define the timeout, in ms',
})

export type ConnectTimeoutHeader = Schema.Schema.Type<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
    }),
  ),
  debug: Schema.optionalKey(
    Schema.Union([
      Schema.Unknown.annotate({ description: 'Detailed error information.' }),
    ]).annotate({
      description:
        "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
    }),
  ),
}).annotate({
  description:
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
})

export type ConnectErrorDetailsAny = Schema.Schema.Type<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
      jsonSchemaExamples: ['not_found'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(ConnectErrorDetailsAnySchema).annotate({
      description:
        'A list of messages that carry the error details. There is no limit on the number of messages.',
    }),
  ),
}).annotate({
  description:
    'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
})

export type ConnectError = Schema.Schema.Type<typeof ConnectErrorSchema>

export const SettingsV1DeleteRecordingRuleRequestSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type SettingsV1DeleteRecordingRuleRequest = Schema.Schema.Type<
  typeof SettingsV1DeleteRecordingRuleRequestSchema
>

export const SettingsV1DeleteRecordingRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({}),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type SettingsV1DeleteRecordingRuleResponse = Schema.Schema.Type<
  typeof SettingsV1DeleteRecordingRuleResponseSchema
>

export const SettingsV1GetRecordingRuleRequestSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type SettingsV1GetRecordingRuleRequest = Schema.Schema.Type<
  typeof SettingsV1GetRecordingRuleRequestSchema
>

export const TypesV1LabelPairSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Label name', jsonSchemaExamples: ['service_name'] }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'Label value', jsonSchemaExamples: ['my_service'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'value'].includes(key))),
)

export type TypesV1LabelPair = Schema.Schema.Type<typeof TypesV1LabelPairSchema>

export const SettingsV1MetricTypeSchema = Schema.Literal('TOTAL')

export type SettingsV1MetricType = Schema.Schema.Type<typeof SettingsV1MetricTypeSchema>

export const SettingsV1StacktraceFilterFunctionNameSchema = Schema.StructWithRest(
  Schema.Struct({
    functionName: Schema.optionalKey(Schema.String),
    metricType: Schema.optionalKey(SettingsV1MetricTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['functionName', 'metricType'].includes(key)),
  ),
)

export type SettingsV1StacktraceFilterFunctionName = Schema.Schema.Type<
  typeof SettingsV1StacktraceFilterFunctionNameSchema
>

export const SettingsV1StacktraceFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    functionName: Schema.optionalKey(Schema.NullOr(SettingsV1StacktraceFilterFunctionNameSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['functionName'].includes(key))),
)

export type SettingsV1StacktraceFilter = Schema.Schema.Type<typeof SettingsV1StacktraceFilterSchema>

export const SettingsV1RecordingRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique id of the recording rule.' }),
    ),
    metricName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the recording rule, this does not necessarily need to be\n unique.',
      }),
    ),
    profileType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Used in the UI to display what type of profile type this recording rule is\n generated from.\n\n This should be the standard format of:\n\n   <name>:<sample-type>:<sample-unit>:<period-type>:<period-unit>\n\n For example:\n\n   process_cpu:cpu:nanoseconds:cpu:nanoseconds',
      }),
    ),
    matchers: Schema.optionalKey(Schema.Array(Schema.String)),
    groupBy: Schema.optionalKey(Schema.Array(Schema.String)),
    externalLabels: Schema.optionalKey(Schema.Array(TypesV1LabelPairSchema)),
    generation: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        Schema.String,
      ]).annotate({
        description:
          'The observed generation of this recording rule. This value should be\n provided when making updates to this record, to avoid conflicting\n concurrent updates.',
      }),
    ),
    stacktraceFilter: Schema.optionalKey(
      Schema.NullOr(SettingsV1StacktraceFilterSchema).annotate({
        description:
          'The stacktrace filter allows filtering on particular function names in the stacktrace.\n This allows recording rules to focus on specific functions and calculate their "total"\n resource usage.',
      }),
    ),
    provisioned: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Provisioned rules are added by config and can't be Upsert or Deleted",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'metricName',
        'profileType',
        'matchers',
        'groupBy',
        'externalLabels',
        'generation',
        'stacktraceFilter',
        'provisioned',
      ].includes(key),
    ),
  ),
)

export type SettingsV1RecordingRule = Schema.Schema.Type<typeof SettingsV1RecordingRuleSchema>

export const SettingsV1GetRecordingRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({ rule: Schema.optionalKey(SettingsV1RecordingRuleSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['rule'].includes(key))))

export type SettingsV1GetRecordingRuleResponse = Schema.Schema.Type<
  typeof SettingsV1GetRecordingRuleResponseSchema
>

export const SettingsV1ListRecordingRulesRequestSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type SettingsV1ListRecordingRulesRequest = Schema.Schema.Type<
  typeof SettingsV1ListRecordingRulesRequestSchema
>

export const SettingsV1ListRecordingRulesResponseSchema = Schema.StructWithRest(
  Schema.Struct({ rules: Schema.optionalKey(Schema.Array(SettingsV1RecordingRuleSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['rules'].includes(key))))

export type SettingsV1ListRecordingRulesResponse = Schema.Schema.Type<
  typeof SettingsV1ListRecordingRulesResponseSchema
>

export const SettingsV1UpsertRecordingRuleRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique id of the recording rule. If an id is not provided, this will\n create a new recording rule. If an id is provided, it will replace the\n existing recording rule.',
      }),
    ),
    metricName: Schema.optionalKey(Schema.String),
    matchers: Schema.optionalKey(Schema.Array(Schema.String)),
    groupBy: Schema.optionalKey(Schema.Array(Schema.String)),
    externalLabels: Schema.optionalKey(Schema.Array(TypesV1LabelPairSchema)),
    generation: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        Schema.String,
      ]).annotate({
        description:
          'The observed generation of this recording rule. If this value does not\n match the generation stored in the database, this upsert will be rejected.',
      }),
    ),
    stacktraceFilter: Schema.optionalKey(Schema.NullOr(SettingsV1StacktraceFilterSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'metricName',
        'matchers',
        'groupBy',
        'externalLabels',
        'generation',
        'stacktraceFilter',
      ].includes(key),
    ),
  ),
)

export type SettingsV1UpsertRecordingRuleRequest = Schema.Schema.Type<
  typeof SettingsV1UpsertRecordingRuleRequestSchema
>

export const SettingsV1UpsertRecordingRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({ rule: Schema.optionalKey(SettingsV1RecordingRuleSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['rule'].includes(key))))

export type SettingsV1UpsertRecordingRuleResponse = Schema.Schema.Type<
  typeof SettingsV1UpsertRecordingRuleResponseSchema
>

export const postSettingsV1RecordingRulesServiceDeleteRecordingRuleHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connect-protocol-version': Schema.String.check(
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
        .pipe(Schema.decodeTo(Schema.Literal(1)))
        .annotate({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Define the timeout, in ms' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SettingsV1DeleteRecordingRuleRequestSchema),
  response: Schema.toStandardSchemaV1(SettingsV1DeleteRecordingRuleResponseSchema),
})

export const postSettingsV1RecordingRulesServiceGetRecordingRuleHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connect-protocol-version': Schema.String.check(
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
        .pipe(Schema.decodeTo(Schema.Literal(1)))
        .annotate({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Define the timeout, in ms' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SettingsV1GetRecordingRuleRequestSchema),
  response: Schema.toStandardSchemaV1(SettingsV1GetRecordingRuleResponseSchema),
})

export const postSettingsV1RecordingRulesServiceListRecordingRulesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connect-protocol-version': Schema.String.check(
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
        .pipe(Schema.decodeTo(Schema.Literal(1)))
        .annotate({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Define the timeout, in ms' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SettingsV1ListRecordingRulesRequestSchema),
  response: Schema.toStandardSchemaV1(SettingsV1ListRecordingRulesResponseSchema),
})

export const postSettingsV1RecordingRulesServiceUpsertRecordingRuleHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connect-protocol-version': Schema.String.check(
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
        .pipe(Schema.decodeTo(Schema.Literal(1)))
        .annotate({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Define the timeout, in ms' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SettingsV1UpsertRecordingRuleRequestSchema),
  response: Schema.toStandardSchemaV1(SettingsV1UpsertRecordingRuleResponseSchema),
})
