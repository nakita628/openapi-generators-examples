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

export const TypesV1LabelPairSchema = type({
  'name?': type('string').describe('Label name'),
  'value?': type('string').describe('Label value'),
  '+': 'reject',
})

export type TypesV1LabelPair = typeof TypesV1LabelPairSchema.infer

export const TypesV1ProfileAnnotationSchema = type({
  'key?': type('string').describe('Annotation key [hidden]'),
  'value?': type('string').describe('Annotation value [hidden]'),
  '+': 'reject',
}).describe(
  "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
)

export type TypesV1ProfileAnnotation = typeof TypesV1ProfileAnnotationSchema.infer

export const SegmentwriterV1PushRequestSchema = type({
  'tenantId?': type('string').describe('Unique identifier for the tenant submitting the request.'),
  'labels?': type(TypesV1LabelPairSchema)
    .array()
    .describe('Label KV pairs of the series the profile belongs to.'),
  'profile?': type('string').describe('Profile data in binary format. Default format is pprof.'),
  'profileId?': type('string').describe('Unique identifier of the profile.'),
  'shard?': type('number.integer').describe('Shard identifier the profile belongs to.'),
  'annotations?': type(TypesV1ProfileAnnotationSchema)
    .array()
    .describe('Profile annotations with additional metadata.'),
  '+': 'reject',
})

export type SegmentwriterV1PushRequest = typeof SegmentwriterV1PushRequestSchema.infer

export const SegmentwriterV1PushResponseSchema = type({ '+': 'reject' })

export type SegmentwriterV1PushResponse = typeof SegmentwriterV1PushResponseSchema.infer

export const postSegmentwriterV1SegmentWriterServicePushHandler = defineHandler({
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
  json: { '~standard': SegmentwriterV1PushRequestSchema['~standard'] },
  response: { '~standard': SegmentwriterV1PushResponseSchema['~standard'] },
})
