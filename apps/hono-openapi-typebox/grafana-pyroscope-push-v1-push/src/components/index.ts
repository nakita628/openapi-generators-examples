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

export const TypesV1LabelPairSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Label name', examples: ['service_name'] })),
    value: Type.Optional(Type.String({ description: 'Label value', examples: ['my_service'] })),
  },
  { ref: 'types.v1.LabelPair', additionalProperties: false },
)

export type TypesV1LabelPair = Static<typeof TypesV1LabelPairSchema>

export const PushV1RawSampleSchema = Type.Object(
  {
    rawProfile: Type.Optional(
      Type.String({
        description: 'raw_profile is the set of bytes of the pprof profile',
        examples: ['PROFILE_BASE64'],
      }),
    ),
    ID: Type.Optional(
      Type.String({
        description: 'UUID of the profile',
        examples: ['734FD599-6865-419E-9475-932762D8F469'],
      }),
    ),
  },
  {
    ref: 'push.v1.RawSample',
    additionalProperties: false,
    description: 'RawSample is the set of bytes that correspond to a pprof profile',
  },
)

export type PushV1RawSample = Static<typeof PushV1RawSampleSchema>

export const TypesV1ProfileAnnotationSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Annotation key [hidden]' })),
    value: Type.Optional(Type.String({ description: 'Annotation value [hidden]' })),
  },
  {
    ref: 'types.v1.ProfileAnnotation',
    additionalProperties: false,
    description:
      "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
  },
)

export type TypesV1ProfileAnnotation = Static<typeof TypesV1ProfileAnnotationSchema>

export const PushV1RawProfileSeriesSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Array(TypesV1LabelPairSchema, {
        description: 'LabelPair is the key value pairs to identify the corresponding profile',
      }),
    ),
    samples: Type.Optional(
      Type.Array(PushV1RawSampleSchema, { description: 'samples are the set of profile bytes' }),
    ),
    annotations: Type.Optional(
      Type.Array(TypesV1ProfileAnnotationSchema, {
        description:
          "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n  - annotations cannot be used in query selectors\n  - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
      }),
    ),
  },
  {
    ref: 'push.v1.RawProfileSeries',
    additionalProperties: false,
    description: 'RawProfileSeries represents the pprof profile and its associated labels',
  },
)

export type PushV1RawProfileSeries = Static<typeof PushV1RawProfileSeriesSchema>

export const PushV1PushRequestSchema = Type.Object(
  {
    series: Type.Optional(
      Type.Array(PushV1RawProfileSeriesSchema, {
        description: 'series is a set raw pprof profiles and accompanying labels',
      }),
    ),
  },
  {
    ref: 'push.v1.PushRequest',
    additionalProperties: false,
    description: 'WriteRawRequest writes a pprof profile',
  },
)

export type PushV1PushRequest = Static<typeof PushV1PushRequestSchema>

export const PushV1PushResponseSchema = Type.Object(
  {},
  { ref: 'push.v1.PushResponse', additionalProperties: false },
)

export type PushV1PushResponse = Static<typeof PushV1PushResponseSchema>
