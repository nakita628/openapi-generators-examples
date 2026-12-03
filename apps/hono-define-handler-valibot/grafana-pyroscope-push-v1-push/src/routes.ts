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

export const PushV1RawSampleSchema = v.pipe(
  v.partial(
    v.strictObject({
      rawProfile: v.pipe(
        v.string(),
        v.description('raw_profile is the set of bytes of the pprof profile'),
        v.metadata({ examples: ['PROFILE_BASE64'] }),
      ),
      ID: v.pipe(
        v.string(),
        v.description('UUID of the profile'),
        v.metadata({ examples: ['734FD599-6865-419E-9475-932762D8F469'] }),
      ),
    }),
  ),
  v.description('RawSample is the set of bytes that correspond to a pprof profile'),
)

export type PushV1RawSample = v.InferOutput<typeof PushV1RawSampleSchema>

export const TypesV1ProfileAnnotationSchema = v.pipe(
  v.partial(
    v.strictObject({
      key: v.pipe(v.string(), v.description('Annotation key [hidden]')),
      value: v.pipe(v.string(), v.description('Annotation value [hidden]')),
    }),
  ),
  v.description(
    "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
  ),
)

export type TypesV1ProfileAnnotation = v.InferOutput<typeof TypesV1ProfileAnnotationSchema>

export const PushV1RawProfileSeriesSchema = v.pipe(
  v.partial(
    v.strictObject({
      labels: v.pipe(
        v.array(TypesV1LabelPairSchema),
        v.description('LabelPair is the key value pairs to identify the corresponding profile'),
      ),
      samples: v.pipe(
        v.array(PushV1RawSampleSchema),
        v.description('samples are the set of profile bytes'),
      ),
      annotations: v.pipe(
        v.array(TypesV1ProfileAnnotationSchema),
        v.description(
          "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n  - annotations cannot be used in query selectors\n  - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
        ),
      ),
    }),
  ),
  v.description('RawProfileSeries represents the pprof profile and its associated labels'),
)

export type PushV1RawProfileSeries = v.InferOutput<typeof PushV1RawProfileSeriesSchema>

export const PushV1PushRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      series: v.pipe(
        v.array(PushV1RawProfileSeriesSchema),
        v.description('series is a set raw pprof profiles and accompanying labels'),
      ),
    }),
  ),
  v.description('WriteRawRequest writes a pprof profile'),
)

export type PushV1PushRequest = v.InferOutput<typeof PushV1PushRequestSchema>

export const PushV1PushResponseSchema = v.partial(v.strictObject({}))

export type PushV1PushResponse = v.InferOutput<typeof PushV1PushResponseSchema>

export const postPushV1PusherServicePushHandler = defineHandler({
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
  json: PushV1PushRequestSchema,
  response: PushV1PushResponseSchema,
})
