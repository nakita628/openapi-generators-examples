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

export const PushV1RawSampleSchema = t.Object(
  {
    rawProfile: t.Optional(
      t.String({
        format: 'byte',
        examples: ['PROFILE_BASE64'],
        title: 'raw_profile',
        description: 'raw_profile is the set of bytes of the pprof profile',
      }),
    ),
    ID: t.Optional(
      t.String({
        examples: ['734FD599-6865-419E-9475-932762D8F469'],
        title: 'ID',
        description: 'UUID of the profile',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'RawSample',
    description: 'RawSample is the set of bytes that correspond to a pprof profile',
  },
)

export const TypesV1ProfileAnnotationSchema = t.Object(
  {
    key: t.Optional(t.String({ title: 'key', description: 'Annotation key [hidden]' })),
    value: t.Optional(t.String({ title: 'value', description: 'Annotation value [hidden]' })),
  },
  {
    additionalProperties: false,
    title: 'ProfileAnnotation',
    description:
      "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
  },
)

export const PushV1RawProfileSeriesSchema = t.Object(
  {
    labels: t.Optional(
      t.Array(TypesV1LabelPairSchema, {
        title: 'labels',
        description: 'LabelPair is the key value pairs to identify the corresponding profile',
      }),
    ),
    samples: t.Optional(
      t.Array(PushV1RawSampleSchema, {
        title: 'samples',
        description: 'samples are the set of profile bytes',
      }),
    ),
    annotations: t.Optional(
      t.Array(TypesV1ProfileAnnotationSchema, {
        title: 'annotations',
        description:
          "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n  - annotations cannot be used in query selectors\n  - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'RawProfileSeries',
    description: 'RawProfileSeries represents the pprof profile and its associated labels',
  },
)

export const PushV1PushRequestSchema = t.Object(
  {
    series: t.Optional(
      t.Array(PushV1RawProfileSeriesSchema, {
        title: 'series',
        description: 'series is a set raw pprof profiles and accompanying labels',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'PushRequest',
    description: 'WriteRawRequest writes a pprof profile',
  },
)

export const PushV1PushResponseSchema = t.Object(
  {},
  { additionalProperties: false, title: 'PushResponse' },
)
