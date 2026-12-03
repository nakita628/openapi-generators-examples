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

export const DebuginfoV1FileMetadataDebuginfoTypeSchema = Type.Union(
  [
    Type.Literal('DEBUGINFO_TYPE_EXECUTABLE_FULL'),
    Type.Literal('DEBUGINFO_TYPE_EXECUTABLE_NO_TEXT'),
  ],
  { ref: 'debuginfo.v1.FileMetadata.DebuginfoType' },
)

export type DebuginfoV1FileMetadataDebuginfoType = Static<
  typeof DebuginfoV1FileMetadataDebuginfoTypeSchema
>

export const DebuginfoV1FileMetadataSchema = Type.Object(
  {
    GNU: Type.Optional(Type.String()),
    Golang: Type.Optional(Type.String()),
    OpenTelemetry: Type.Optional(
      Type.String({ description: 'optional libpf.FileID rom the otel profiler' }),
    ),
    Name: Type.Optional(Type.String()),
    type: Type.Optional(DebuginfoV1FileMetadataDebuginfoTypeSchema),
  },
  { ref: 'debuginfo.v1.FileMetadata', additionalProperties: false },
)

export type DebuginfoV1FileMetadata = Static<typeof DebuginfoV1FileMetadataSchema>

export const DebuginfoV1ShouldInitiateUploadRequestSchema = Type.Object(
  { file: Type.Optional(DebuginfoV1FileMetadataSchema) },
  { ref: 'debuginfo.v1.ShouldInitiateUploadRequest', additionalProperties: false },
)

export type DebuginfoV1ShouldInitiateUploadRequest = Static<
  typeof DebuginfoV1ShouldInitiateUploadRequestSchema
>

export const DebuginfoV1ShouldInitiateUploadResponseSchema = Type.Object(
  { shouldInitiateUpload: Type.Optional(Type.Boolean()), reason: Type.Optional(Type.String()) },
  { ref: 'debuginfo.v1.ShouldInitiateUploadResponse', additionalProperties: false },
)

export type DebuginfoV1ShouldInitiateUploadResponse = Static<
  typeof DebuginfoV1ShouldInitiateUploadResponseSchema
>

export const DebuginfoV1UploadChunkSchema = Type.Object(
  { chunk: Type.Optional(Type.String()) },
  { ref: 'debuginfo.v1.UploadChunk', additionalProperties: false },
)

export type DebuginfoV1UploadChunk = Static<typeof DebuginfoV1UploadChunkSchema>

export const DebuginfoV1UploadRequestSchema = Type.Union(
  [
    Type.Object({ chunk: DebuginfoV1UploadChunkSchema }),
    Type.Object({ init: DebuginfoV1ShouldInitiateUploadRequestSchema }),
  ],
  { ref: 'debuginfo.v1.UploadRequest' },
)

export type DebuginfoV1UploadRequest = Static<typeof DebuginfoV1UploadRequestSchema>

export const DebuginfoV1UploadResponseSchema = Type.Union(
  [Type.Object({ init: DebuginfoV1ShouldInitiateUploadResponseSchema })],
  { ref: 'debuginfo.v1.UploadResponse' },
)

export type DebuginfoV1UploadResponse = Static<typeof DebuginfoV1UploadResponseSchema>
