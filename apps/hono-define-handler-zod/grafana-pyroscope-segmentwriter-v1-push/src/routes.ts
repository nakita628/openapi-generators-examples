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

export const TypesV1ProfileAnnotationSchema = z
  .strictObject({
    key: z.string().meta({ description: 'Annotation key [hidden]' }).exactOptional(),
    value: z.string().meta({ description: 'Annotation value [hidden]' }).exactOptional(),
  })
  .meta({
    description:
      "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
  })

export type TypesV1ProfileAnnotation = z.infer<typeof TypesV1ProfileAnnotationSchema>

export const SegmentwriterV1PushRequestSchema = z.strictObject({
  tenantId: z
    .string()
    .meta({ description: 'Unique identifier for the tenant submitting the request.' })
    .exactOptional(),
  labels: z
    .array(TypesV1LabelPairSchema)
    .meta({ description: 'Label KV pairs of the series the profile belongs to.' })
    .exactOptional(),
  profile: z
    .string()
    .meta({ description: 'Profile data in binary format. Default format is pprof.' })
    .exactOptional(),
  profileId: z.string().meta({ description: 'Unique identifier of the profile.' }).exactOptional(),
  shard: z.int().meta({ description: 'Shard identifier the profile belongs to.' }).exactOptional(),
  annotations: z
    .array(TypesV1ProfileAnnotationSchema)
    .meta({ description: 'Profile annotations with additional metadata.' })
    .exactOptional(),
})

export type SegmentwriterV1PushRequest = z.infer<typeof SegmentwriterV1PushRequestSchema>

export const SegmentwriterV1PushResponseSchema = z.strictObject({})

export type SegmentwriterV1PushResponse = z.infer<typeof SegmentwriterV1PushResponseSchema>

export const postSegmentwriterV1SegmentWriterServicePushHandler = defineHandler({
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
  json: SegmentwriterV1PushRequestSchema,
  response: SegmentwriterV1PushResponseSchema,
})
