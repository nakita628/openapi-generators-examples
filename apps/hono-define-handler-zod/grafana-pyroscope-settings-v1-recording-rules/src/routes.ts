import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ConnectProtocolVersionSchema = z
  .literal(1)
  .meta({ description: 'Define the version of the Connect protocol' })

export type ConnectProtocolVersion = z.infer<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = z
  .number()
  .meta({ description: 'Define the timeout, in ms' })

export type ConnectTimeoutHeader = z.infer<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = z
  .looseObject({
    type: z
      .string()
      .meta({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      })
      .exactOptional(),
    value: z
      .file()
      .meta({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      })
      .exactOptional(),
    debug: z
      .discriminatedUnion('type', [z.any().meta({ description: 'Detailed error information.' })])
      .meta({
        description:
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  })

export type ConnectErrorDetailsAny = z.infer<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = z
  .looseObject({
    code: z
      .enum([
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
      ])
      .meta({
        description:
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
        examples: ['not_found'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      })
      .exactOptional(),
    details: z
      .array(ConnectErrorDetailsAnySchema)
      .meta({
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  })

export type ConnectError = z.infer<typeof ConnectErrorSchema>

export const SettingsV1DeleteRecordingRuleRequestSchema = z.strictObject({
  id: z.string().exactOptional(),
})

export type SettingsV1DeleteRecordingRuleRequest = z.infer<
  typeof SettingsV1DeleteRecordingRuleRequestSchema
>

export const SettingsV1DeleteRecordingRuleResponseSchema = z.strictObject({})

export type SettingsV1DeleteRecordingRuleResponse = z.infer<
  typeof SettingsV1DeleteRecordingRuleResponseSchema
>

export const SettingsV1GetRecordingRuleRequestSchema = z.strictObject({
  id: z.string().exactOptional(),
})

export type SettingsV1GetRecordingRuleRequest = z.infer<
  typeof SettingsV1GetRecordingRuleRequestSchema
>

export const TypesV1LabelPairSchema = z.strictObject({
  name: z
    .string()
    .meta({ description: 'Label name', examples: ['service_name'] })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: 'Label value', examples: ['my_service'] })
    .exactOptional(),
})

export type TypesV1LabelPair = z.infer<typeof TypesV1LabelPairSchema>

export const SettingsV1MetricTypeSchema = z.literal('TOTAL')

export type SettingsV1MetricType = z.infer<typeof SettingsV1MetricTypeSchema>

export const SettingsV1StacktraceFilterFunctionNameSchema = z.strictObject({
  functionName: z.string().exactOptional(),
  metricType: SettingsV1MetricTypeSchema.exactOptional(),
})

export type SettingsV1StacktraceFilterFunctionName = z.infer<
  typeof SettingsV1StacktraceFilterFunctionNameSchema
>

export const SettingsV1StacktraceFilterSchema = z.strictObject({
  functionName: SettingsV1StacktraceFilterFunctionNameSchema.nullable().exactOptional(),
})

export type SettingsV1StacktraceFilter = z.infer<typeof SettingsV1StacktraceFilterSchema>

export const SettingsV1RecordingRuleSchema = z.strictObject({
  id: z.string().meta({ description: 'The unique id of the recording rule.' }).exactOptional(),
  metricName: z
    .string()
    .meta({
      description: 'The name of the recording rule, this does not necessarily need to be\n unique.',
    })
    .exactOptional(),
  profileType: z
    .string()
    .meta({
      description:
        'Used in the UI to display what type of profile type this recording rule is\n generated from.\n\n This should be the standard format of:\n\n   <name>:<sample-type>:<sample-unit>:<period-type>:<period-unit>\n\n For example:\n\n   process_cpu:cpu:nanoseconds:cpu:nanoseconds',
    })
    .exactOptional(),
  matchers: z.array(z.string()).exactOptional(),
  groupBy: z.array(z.string()).exactOptional(),
  externalLabels: z.array(TypesV1LabelPairSchema).exactOptional(),
  generation: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'The observed generation of this recording rule. This value should be\n provided when making updates to this record, to avoid conflicting\n concurrent updates.',
    })
    .exactOptional(),
  stacktraceFilter: SettingsV1StacktraceFilterSchema.nullable()
    .meta({
      description:
        'The stacktrace filter allows filtering on particular function names in the stacktrace.\n This allows recording rules to focus on specific functions and calculate their "total"\n resource usage.',
    })
    .exactOptional(),
  provisioned: z
    .boolean()
    .meta({ description: "Provisioned rules are added by config and can't be Upsert or Deleted" })
    .exactOptional(),
})

export type SettingsV1RecordingRule = z.infer<typeof SettingsV1RecordingRuleSchema>

export const SettingsV1GetRecordingRuleResponseSchema = z.strictObject({
  rule: SettingsV1RecordingRuleSchema.exactOptional(),
})

export type SettingsV1GetRecordingRuleResponse = z.infer<
  typeof SettingsV1GetRecordingRuleResponseSchema
>

export const SettingsV1ListRecordingRulesRequestSchema = z.strictObject({})

export type SettingsV1ListRecordingRulesRequest = z.infer<
  typeof SettingsV1ListRecordingRulesRequestSchema
>

export const SettingsV1ListRecordingRulesResponseSchema = z.strictObject({
  rules: z.array(SettingsV1RecordingRuleSchema).exactOptional(),
})

export type SettingsV1ListRecordingRulesResponse = z.infer<
  typeof SettingsV1ListRecordingRulesResponseSchema
>

export const SettingsV1UpsertRecordingRuleRequestSchema = z.strictObject({
  id: z
    .string()
    .meta({
      description:
        'The unique id of the recording rule. If an id is not provided, this will\n create a new recording rule. If an id is provided, it will replace the\n existing recording rule.',
    })
    .exactOptional(),
  metricName: z.string().exactOptional(),
  matchers: z.array(z.string()).exactOptional(),
  groupBy: z.array(z.string()).exactOptional(),
  externalLabels: z.array(TypesV1LabelPairSchema).exactOptional(),
  generation: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'The observed generation of this recording rule. If this value does not\n match the generation stored in the database, this upsert will be rejected.',
    })
    .exactOptional(),
  stacktraceFilter: SettingsV1StacktraceFilterSchema.nullable().exactOptional(),
})

export type SettingsV1UpsertRecordingRuleRequest = z.infer<
  typeof SettingsV1UpsertRecordingRuleRequestSchema
>

export const SettingsV1UpsertRecordingRuleResponseSchema = z.strictObject({
  rule: SettingsV1RecordingRuleSchema.exactOptional(),
})

export type SettingsV1UpsertRecordingRuleResponse = z.infer<
  typeof SettingsV1UpsertRecordingRuleResponseSchema
>

export const postSettingsV1RecordingRulesServiceDeleteRecordingRuleHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: SettingsV1DeleteRecordingRuleRequestSchema,
  response: SettingsV1DeleteRecordingRuleResponseSchema,
})

export const postSettingsV1RecordingRulesServiceGetRecordingRuleHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: SettingsV1GetRecordingRuleRequestSchema,
  response: SettingsV1GetRecordingRuleResponseSchema,
})

export const postSettingsV1RecordingRulesServiceListRecordingRulesHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: SettingsV1ListRecordingRulesRequestSchema,
  response: SettingsV1ListRecordingRulesResponseSchema,
})

export const postSettingsV1RecordingRulesServiceUpsertRecordingRuleHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: SettingsV1UpsertRecordingRuleRequestSchema,
  response: SettingsV1UpsertRecordingRuleResponseSchema,
})
