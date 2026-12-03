import { Schema } from 'effect'

export const ConnectProtocolVersionSchema = Schema.Literal(1)
  .annotate({ description: 'Define the version of the Connect protocol' })
  .annotate({ identifier: 'connect-protocol-version' })

export type ConnectProtocolVersion = Schema.Schema.Type<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = Schema.Number.annotate({
  description: 'Define the timeout, in ms',
}).annotate({ identifier: 'connect-timeout-header' })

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
})
  .annotate({
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  })
  .annotate({ identifier: 'connect.error_details.Any' })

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
})
  .annotate({
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  })
  .annotate({ identifier: 'connect.error' })

export type ConnectError = Schema.Schema.Type<typeof ConnectErrorSchema>

export const DebuginfoV1FileMetadataDebuginfoTypeSchema = Schema.Literals([
  'DEBUGINFO_TYPE_EXECUTABLE_FULL',
  'DEBUGINFO_TYPE_EXECUTABLE_NO_TEXT',
]).annotate({ identifier: 'debuginfo.v1.FileMetadata.DebuginfoType' })

export type DebuginfoV1FileMetadataDebuginfoType = Schema.Schema.Type<
  typeof DebuginfoV1FileMetadataDebuginfoTypeSchema
>

export const DebuginfoV1FileMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    GNU: Schema.optionalKey(Schema.String),
    Golang: Schema.optionalKey(Schema.String),
    OpenTelemetry: Schema.optionalKey(
      Schema.String.annotate({ description: 'optional libpf.FileID rom the otel profiler' }),
    ),
    Name: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(DebuginfoV1FileMetadataDebuginfoTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['GNU', 'Golang', 'OpenTelemetry', 'Name', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'debuginfo.v1.FileMetadata' })

export type DebuginfoV1FileMetadata = Schema.Schema.Type<typeof DebuginfoV1FileMetadataSchema>

export const DebuginfoV1ShouldInitiateUploadRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    file: Schema.optionalKey(
      DebuginfoV1FileMetadataSchema.annotate({ description: 'bool force = ;' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['file'].includes(key))))
  .annotate({ identifier: 'debuginfo.v1.ShouldInitiateUploadRequest' })

export type DebuginfoV1ShouldInitiateUploadRequest = Schema.Schema.Type<
  typeof DebuginfoV1ShouldInitiateUploadRequestSchema
>

export const DebuginfoV1ShouldInitiateUploadResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    shouldInitiateUpload: Schema.optionalKey(Schema.Boolean),
    reason: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['shouldInitiateUpload', 'reason'].includes(key)),
    ),
  )
  .annotate({ identifier: 'debuginfo.v1.ShouldInitiateUploadResponse' })

export type DebuginfoV1ShouldInitiateUploadResponse = Schema.Schema.Type<
  typeof DebuginfoV1ShouldInitiateUploadResponseSchema
>

export const DebuginfoV1UploadChunkSchema = Schema.StructWithRest(
  Schema.Struct({ chunk: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['chunk'].includes(key))))
  .annotate({ identifier: 'debuginfo.v1.UploadChunk' })

export type DebuginfoV1UploadChunk = Schema.Schema.Type<typeof DebuginfoV1UploadChunkSchema>

export const DebuginfoV1UploadRequestSchema = Schema.Union([
  Schema.Struct({ chunk: DebuginfoV1UploadChunkSchema }),
  Schema.Struct({ init: DebuginfoV1ShouldInitiateUploadRequestSchema }),
]).annotate({ identifier: 'debuginfo.v1.UploadRequest' })

export type DebuginfoV1UploadRequest = Schema.Schema.Type<typeof DebuginfoV1UploadRequestSchema>

export const DebuginfoV1UploadResponseSchema = Schema.Union([
  Schema.Struct({ init: DebuginfoV1ShouldInitiateUploadResponseSchema }),
]).annotate({ identifier: 'debuginfo.v1.UploadResponse' })

export type DebuginfoV1UploadResponse = Schema.Schema.Type<typeof DebuginfoV1UploadResponseSchema>
