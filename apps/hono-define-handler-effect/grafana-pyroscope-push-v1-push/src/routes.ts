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

export const PushV1RawSampleSchema = Schema.StructWithRest(
  Schema.Struct({
    rawProfile: Schema.optionalKey(
      Schema.String.annotate({
        description: 'raw_profile is the set of bytes of the pprof profile',
        jsonSchemaExamples: ['PROFILE_BASE64'],
      }),
    ),
    ID: Schema.optionalKey(
      Schema.String.annotate({
        description: 'UUID of the profile',
        jsonSchemaExamples: ['734FD599-6865-419E-9475-932762D8F469'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['rawProfile', 'ID'].includes(key)),
    ),
  )
  .annotate({ description: 'RawSample is the set of bytes that correspond to a pprof profile' })

export type PushV1RawSample = Schema.Schema.Type<typeof PushV1RawSampleSchema>

export const TypesV1ProfileAnnotationSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(Schema.String.annotate({ description: 'Annotation key [hidden]' })),
    value: Schema.optionalKey(Schema.String.annotate({ description: 'Annotation value [hidden]' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'value'].includes(key))),
  )
  .annotate({
    description:
      "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
  })

export type TypesV1ProfileAnnotation = Schema.Schema.Type<typeof TypesV1ProfileAnnotationSchema>

export const PushV1RawProfileSeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    labels: Schema.optionalKey(
      Schema.Array(TypesV1LabelPairSchema).annotate({
        description: 'LabelPair is the key value pairs to identify the corresponding profile',
      }),
    ),
    samples: Schema.optionalKey(
      Schema.Array(PushV1RawSampleSchema).annotate({
        description: 'samples are the set of profile bytes',
      }),
    ),
    annotations: Schema.optionalKey(
      Schema.Array(TypesV1ProfileAnnotationSchema).annotate({
        description:
          "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n  - annotations cannot be used in query selectors\n  - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['labels', 'samples', 'annotations'].includes(key)),
    ),
  )
  .annotate({
    description: 'RawProfileSeries represents the pprof profile and its associated labels',
  })

export type PushV1RawProfileSeries = Schema.Schema.Type<typeof PushV1RawProfileSeriesSchema>

export const PushV1PushRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    series: Schema.optionalKey(
      Schema.Array(PushV1RawProfileSeriesSchema).annotate({
        description: 'series is a set raw pprof profiles and accompanying labels',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['series'].includes(key))))
  .annotate({ description: 'WriteRawRequest writes a pprof profile' })

export type PushV1PushRequest = Schema.Schema.Type<typeof PushV1PushRequestSchema>

export const PushV1PushResponseSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type PushV1PushResponse = Schema.Schema.Type<typeof PushV1PushResponseSchema>

export const postPushV1PusherServicePushHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(PushV1PushRequestSchema),
  response: Schema.toStandardSchemaV1(PushV1PushResponseSchema),
})
