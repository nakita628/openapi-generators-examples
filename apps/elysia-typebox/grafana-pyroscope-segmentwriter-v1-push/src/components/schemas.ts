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

export const SegmentwriterV1PushRequestSchema = t.Object(
  {
    tenantId: t.Optional(
      t.String({
        title: 'tenant_id',
        description: 'Unique identifier for the tenant submitting the request.',
      }),
    ),
    labels: t.Optional(
      t.Array(TypesV1LabelPairSchema, {
        title: 'labels',
        description: 'Label KV pairs of the series the profile belongs to.',
      }),
    ),
    profile: t.Optional(
      t.String({
        format: 'byte',
        title: 'profile',
        description: 'Profile data in binary format. Default format is pprof.',
      }),
    ),
    profileId: t.Optional(
      t.String({
        format: 'byte',
        title: 'profile_id',
        description: 'Unique identifier of the profile.',
      }),
    ),
    shard: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'shard',
        description: 'Shard identifier the profile belongs to.',
      }),
    ),
    annotations: t.Optional(
      t.Array(TypesV1ProfileAnnotationSchema, {
        title: 'annotations',
        description: 'Profile annotations with additional metadata.',
      }),
    ),
  },
  { additionalProperties: false, title: 'PushRequest' },
)

export const SegmentwriterV1PushResponseSchema = t.Object(
  {},
  { additionalProperties: false, title: 'PushResponse' },
)
