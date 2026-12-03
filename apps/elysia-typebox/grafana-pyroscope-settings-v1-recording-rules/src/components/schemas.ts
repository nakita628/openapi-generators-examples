import { t } from 'elysia'

export const ConnectProtocolVersionSchema = t.Literal(1, {
  title: 'Connect-Protocol-Version',
  description: 'Define the version of the Connect protocol',
})

export const ConnectTimeoutHeaderSchema = t.Number({
  title: 'Connect-Timeout-Ms',
  description: 'Define the timeout, in ms',
})

export const ConnectErrorDetailsAnySchema = t.Object(
  {
    type: t.Optional(
      t.String({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      }),
    ),
    value: t.Optional(
      t.File({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      }),
    ),
    debug: t.Optional(t.Object({}, { title: 'Any', description: 'Detailed error information.' })),
  },
  {
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  },
)

export const ConnectErrorSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          examples: ['not_found'],
          description:
            'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
          default: undefined,
        },
      ),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      }),
    ),
    details: t.Optional(
      t.Array(ConnectErrorDetailsAnySchema, {
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      }),
    ),
  },
  {
    title: 'Connect Error',
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  },
)

export const SettingsV1DeleteRecordingRuleRequestSchema = t.Object(
  { id: t.Optional(t.String({ title: 'id' })) },
  { additionalProperties: false, title: 'DeleteRecordingRuleRequest' },
)

export const SettingsV1DeleteRecordingRuleResponseSchema = t.Object(
  {},
  { additionalProperties: false, title: 'DeleteRecordingRuleResponse' },
)

export const SettingsV1GetRecordingRuleRequestSchema = t.Object(
  { id: t.Optional(t.String({ title: 'id' })) },
  { additionalProperties: false, title: 'GetRecordingRuleRequest' },
)

export const TypesV1LabelPairSchema = t.Object(
  {
    name: t.Optional(
      t.String({ examples: ['service_name'], title: 'name', description: 'Label name' }),
    ),
    value: t.Optional(
      t.String({ examples: ['my_service'], title: 'value', description: 'Label value' }),
    ),
  },
  { additionalProperties: false, title: 'LabelPair' },
)

export const SettingsV1MetricTypeSchema = t.Literal('TOTAL', { title: 'MetricType' })

export const SettingsV1StacktraceFilterFunctionNameSchema = t.Object(
  {
    functionName: t.Optional(t.String({ title: 'function_name' })),
    metricType: t.Optional(SettingsV1MetricTypeSchema),
  },
  { additionalProperties: false, title: 'StacktraceFilterFunctionName' },
)

export const SettingsV1StacktraceFilterSchema = t.Object(
  { functionName: t.Optional(SettingsV1StacktraceFilterFunctionNameSchema) },
  { additionalProperties: false, title: 'StacktraceFilter' },
)

export const SettingsV1RecordingRuleSchema = t.Object(
  {
    id: t.Optional(t.String({ title: 'id', description: 'The unique id of the recording rule.' })),
    metricName: t.Optional(
      t.String({
        title: 'metric_name',
        description:
          'The name of the recording rule, this does not necessarily need to be\n unique.',
      }),
    ),
    profileType: t.Optional(
      t.String({
        title: 'profile_type',
        description:
          'Used in the UI to display what type of profile type this recording rule is\n generated from.\n\n This should be the standard format of:\n\n   <name>:<sample-type>:<sample-unit>:<period-type>:<period-unit>\n\n For example:\n\n   process_cpu:cpu:nanoseconds:cpu:nanoseconds',
      }),
    ),
    matchers: t.Optional(t.Array(t.String(), { title: 'matchers' })),
    groupBy: t.Optional(t.Array(t.String(), { title: 'group_by' })),
    externalLabels: t.Optional(t.Array(TypesV1LabelPairSchema, { title: 'external_labels' })),
    generation: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'generation',
          description:
            'The observed generation of this recording rule. This value should be\n provided when making updates to this record, to avoid conflicting\n concurrent updates.',
        }),
        t.String({
          title: 'generation',
          description:
            'The observed generation of this recording rule. This value should be\n provided when making updates to this record, to avoid conflicting\n concurrent updates.',
        }),
      ]),
    ),
    stacktraceFilter: t.Optional(SettingsV1StacktraceFilterSchema),
    provisioned: t.Optional(
      t.Boolean({
        title: 'provisioned',
        description: "Provisioned rules are added by config and can't be Upsert or Deleted",
      }),
    ),
  },
  { additionalProperties: false, title: 'RecordingRule' },
)

export const SettingsV1GetRecordingRuleResponseSchema = t.Object(
  { rule: t.Optional(SettingsV1RecordingRuleSchema) },
  { additionalProperties: false, title: 'GetRecordingRuleResponse' },
)

export const SettingsV1ListRecordingRulesRequestSchema = t.Object(
  {},
  { additionalProperties: false, title: 'ListRecordingRulesRequest' },
)

export const SettingsV1ListRecordingRulesResponseSchema = t.Object(
  { rules: t.Optional(t.Array(SettingsV1RecordingRuleSchema, { title: 'rules' })) },
  { additionalProperties: false, title: 'ListRecordingRulesResponse' },
)

export const SettingsV1UpsertRecordingRuleRequestSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        title: 'id',
        description:
          'The unique id of the recording rule. If an id is not provided, this will\n create a new recording rule. If an id is provided, it will replace the\n existing recording rule.',
      }),
    ),
    metricName: t.Optional(t.String({ title: 'metric_name' })),
    matchers: t.Optional(t.Array(t.String(), { title: 'matchers' })),
    groupBy: t.Optional(t.Array(t.String(), { title: 'group_by' })),
    externalLabels: t.Optional(t.Array(TypesV1LabelPairSchema, { title: 'external_labels' })),
    generation: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'generation',
          description:
            'The observed generation of this recording rule. If this value does not\n match the generation stored in the database, this upsert will be rejected.',
        }),
        t.String({
          title: 'generation',
          description:
            'The observed generation of this recording rule. If this value does not\n match the generation stored in the database, this upsert will be rejected.',
        }),
      ]),
    ),
    stacktraceFilter: t.Optional(SettingsV1StacktraceFilterSchema),
  },
  { additionalProperties: false, title: 'UpsertRecordingRuleRequest' },
)

export const SettingsV1UpsertRecordingRuleResponseSchema = t.Object(
  { rule: t.Optional(SettingsV1RecordingRuleSchema) },
  { additionalProperties: false, title: 'UpsertRecordingRuleResponse' },
)
