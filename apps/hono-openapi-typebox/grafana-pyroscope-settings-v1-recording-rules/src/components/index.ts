import { Type, type Static } from 'typebox'

export const ConnectProtocolVersionSchema = Type.Literal(1, {
  ref: 'connect-protocol-version',
  description: 'Define the version of the Connect protocol',
})

export type ConnectProtocolVersion = Static<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = Type.Number({
  ref: 'connect-timeout-header',
  description: 'Define the timeout, in ms',
})

export type ConnectTimeoutHeader = Static<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      }),
    ),
    debug: Type.Optional(
      Type.Union([Type.Any({ description: 'Detailed error information.' })], {
        description:
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
      }),
    ),
  },
  {
    ref: 'connect.error_details.Any',
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  },
)

export type ConnectErrorDetailsAny = Static<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('canceled'),
          Type.Literal('unknown'),
          Type.Literal('invalid_argument'),
          Type.Literal('deadline_exceeded'),
          Type.Literal('not_found'),
          Type.Literal('already_exists'),
          Type.Literal('permission_denied'),
          Type.Literal('resource_exhausted'),
          Type.Literal('failed_precondition'),
          Type.Literal('aborted'),
          Type.Literal('out_of_range'),
          Type.Literal('unimplemented'),
          Type.Literal('internal'),
          Type.Literal('unavailable'),
          Type.Literal('data_loss'),
          Type.Literal('unauthenticated'),
        ],
        {
          description:
            'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
          examples: ['not_found'],
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      }),
    ),
    details: Type.Optional(
      Type.Array(ConnectErrorDetailsAnySchema, {
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      }),
    ),
  },
  {
    ref: 'connect.error',
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  },
)

export type ConnectError = Static<typeof ConnectErrorSchema>

export const SettingsV1DeleteRecordingRuleRequestSchema = Type.Object(
  { id: Type.Optional(Type.String()) },
  { ref: 'settings.v1.DeleteRecordingRuleRequest', additionalProperties: false },
)

export type SettingsV1DeleteRecordingRuleRequest = Static<
  typeof SettingsV1DeleteRecordingRuleRequestSchema
>

export const SettingsV1DeleteRecordingRuleResponseSchema = Type.Object(
  {},
  { ref: 'settings.v1.DeleteRecordingRuleResponse', additionalProperties: false },
)

export type SettingsV1DeleteRecordingRuleResponse = Static<
  typeof SettingsV1DeleteRecordingRuleResponseSchema
>

export const SettingsV1GetRecordingRuleRequestSchema = Type.Object(
  { id: Type.Optional(Type.String()) },
  { ref: 'settings.v1.GetRecordingRuleRequest', additionalProperties: false },
)

export type SettingsV1GetRecordingRuleRequest = Static<
  typeof SettingsV1GetRecordingRuleRequestSchema
>

export const TypesV1LabelPairSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Label name', examples: ['service_name'] })),
    value: Type.Optional(Type.String({ description: 'Label value', examples: ['my_service'] })),
  },
  { ref: 'types.v1.LabelPair', additionalProperties: false },
)

export type TypesV1LabelPair = Static<typeof TypesV1LabelPairSchema>

export const SettingsV1MetricTypeSchema = Type.Literal('TOTAL', { ref: 'settings.v1.MetricType' })

export type SettingsV1MetricType = Static<typeof SettingsV1MetricTypeSchema>

export const SettingsV1StacktraceFilterFunctionNameSchema = Type.Object(
  {
    functionName: Type.Optional(Type.String()),
    metricType: Type.Optional(SettingsV1MetricTypeSchema),
  },
  { ref: 'settings.v1.StacktraceFilterFunctionName', additionalProperties: false },
)

export type SettingsV1StacktraceFilterFunctionName = Static<
  typeof SettingsV1StacktraceFilterFunctionNameSchema
>

export const SettingsV1StacktraceFilterSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.Union([SettingsV1StacktraceFilterFunctionNameSchema, Type.Null()]),
    ),
  },
  { ref: 'settings.v1.StacktraceFilter', additionalProperties: false },
)

export type SettingsV1StacktraceFilter = Static<typeof SettingsV1StacktraceFilterSchema>

export const SettingsV1RecordingRuleSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The unique id of the recording rule.' })),
    metricName: Type.Optional(
      Type.String({
        description:
          'The name of the recording rule, this does not necessarily need to be\n unique.',
      }),
    ),
    profileType: Type.Optional(
      Type.String({
        description:
          'Used in the UI to display what type of profile type this recording rule is\n generated from.\n\n This should be the standard format of:\n\n   <name>:<sample-type>:<sample-unit>:<period-type>:<period-unit>\n\n For example:\n\n   process_cpu:cpu:nanoseconds:cpu:nanoseconds',
      }),
    ),
    matchers: Type.Optional(Type.Array(Type.String())),
    groupBy: Type.Optional(Type.Array(Type.String())),
    externalLabels: Type.Optional(Type.Array(TypesV1LabelPairSchema)),
    generation: Type.Optional(
      Type.String({
        description:
          'The observed generation of this recording rule. This value should be\n provided when making updates to this record, to avoid conflicting\n concurrent updates.',
      }),
    ),
    stacktraceFilter: Type.Optional(Type.Union([SettingsV1StacktraceFilterSchema, Type.Null()])),
    provisioned: Type.Optional(
      Type.Boolean({
        description: "Provisioned rules are added by config and can't be Upsert or Deleted",
      }),
    ),
  },
  { ref: 'settings.v1.RecordingRule', additionalProperties: false },
)

export type SettingsV1RecordingRule = Static<typeof SettingsV1RecordingRuleSchema>

export const SettingsV1GetRecordingRuleResponseSchema = Type.Object(
  { rule: Type.Optional(SettingsV1RecordingRuleSchema) },
  { ref: 'settings.v1.GetRecordingRuleResponse', additionalProperties: false },
)

export type SettingsV1GetRecordingRuleResponse = Static<
  typeof SettingsV1GetRecordingRuleResponseSchema
>

export const SettingsV1ListRecordingRulesRequestSchema = Type.Object(
  {},
  { ref: 'settings.v1.ListRecordingRulesRequest', additionalProperties: false },
)

export type SettingsV1ListRecordingRulesRequest = Static<
  typeof SettingsV1ListRecordingRulesRequestSchema
>

export const SettingsV1ListRecordingRulesResponseSchema = Type.Object(
  { rules: Type.Optional(Type.Array(SettingsV1RecordingRuleSchema)) },
  { ref: 'settings.v1.ListRecordingRulesResponse', additionalProperties: false },
)

export type SettingsV1ListRecordingRulesResponse = Static<
  typeof SettingsV1ListRecordingRulesResponseSchema
>

export const SettingsV1UpsertRecordingRuleRequestSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The unique id of the recording rule. If an id is not provided, this will\n create a new recording rule. If an id is provided, it will replace the\n existing recording rule.',
      }),
    ),
    metricName: Type.Optional(Type.String()),
    matchers: Type.Optional(Type.Array(Type.String())),
    groupBy: Type.Optional(Type.Array(Type.String())),
    externalLabels: Type.Optional(Type.Array(TypesV1LabelPairSchema)),
    generation: Type.Optional(
      Type.String({
        description:
          'The observed generation of this recording rule. If this value does not\n match the generation stored in the database, this upsert will be rejected.',
      }),
    ),
    stacktraceFilter: Type.Optional(Type.Union([SettingsV1StacktraceFilterSchema, Type.Null()])),
  },
  { ref: 'settings.v1.UpsertRecordingRuleRequest', additionalProperties: false },
)

export type SettingsV1UpsertRecordingRuleRequest = Static<
  typeof SettingsV1UpsertRecordingRuleRequestSchema
>

export const SettingsV1UpsertRecordingRuleResponseSchema = Type.Object(
  { rule: Type.Optional(SettingsV1RecordingRuleSchema) },
  { ref: 'settings.v1.UpsertRecordingRuleResponse', additionalProperties: false },
)

export type SettingsV1UpsertRecordingRuleResponse = Static<
  typeof SettingsV1UpsertRecordingRuleResponseSchema
>
