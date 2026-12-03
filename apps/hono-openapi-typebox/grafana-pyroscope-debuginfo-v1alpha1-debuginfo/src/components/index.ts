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

export const DebuginfoV1alpha1DeleteDebuginfoRequestSchema = Type.Object(
  { gnuBuildId: Type.Optional(Type.String()) },
  { ref: 'debuginfo.v1alpha1.DeleteDebuginfoRequest', additionalProperties: false },
)

export type DebuginfoV1alpha1DeleteDebuginfoRequest = Static<
  typeof DebuginfoV1alpha1DeleteDebuginfoRequestSchema
>

export const DebuginfoV1alpha1DeleteDebuginfoResponseSchema = Type.Object(
  {},
  { ref: 'debuginfo.v1alpha1.DeleteDebuginfoResponse', additionalProperties: false },
)

export type DebuginfoV1alpha1DeleteDebuginfoResponse = Static<
  typeof DebuginfoV1alpha1DeleteDebuginfoResponseSchema
>

export const DebuginfoV1alpha1FileMetadataTypeSchema = Type.Union(
  [
    Type.Literal('TYPE_UNSPECIFIED'),
    Type.Literal('TYPE_EXECUTABLE_FULL'),
    Type.Literal('TYPE_EXECUTABLE_NO_TEXT'),
  ],
  { ref: 'debuginfo.v1alpha1.FileMetadata.Type' },
)

export type DebuginfoV1alpha1FileMetadataType = Static<
  typeof DebuginfoV1alpha1FileMetadataTypeSchema
>

export const DebuginfoV1alpha1FileMetadataSchema = Type.Object(
  {
    gnuBuildId: Type.Optional(Type.String({ description: 'GNU build ID of the executable.' })),
    goBuildId: Type.Optional(Type.String({ description: 'Go build ID of the executable.' })),
    otelFileId: Type.Optional(
      Type.String({ description: 'Optional libpf.FileID from the otel profiler.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Original file name of the executable.' })),
    type: Type.Optional(DebuginfoV1alpha1FileMetadataTypeSchema),
  },
  { ref: 'debuginfo.v1alpha1.FileMetadata', additionalProperties: false },
)

export type DebuginfoV1alpha1FileMetadata = Static<typeof DebuginfoV1alpha1FileMetadataSchema>

export const DebuginfoV1alpha1ListDebuginfoRequestSchema = Type.Object(
  {},
  { ref: 'debuginfo.v1alpha1.ListDebuginfoRequest', additionalProperties: false },
)

export type DebuginfoV1alpha1ListDebuginfoRequest = Static<
  typeof DebuginfoV1alpha1ListDebuginfoRequestSchema
>

export const DebuginfoV1alpha1ObjectMetadataStateSchema = Type.Union(
  [Type.Literal('STATE_UPLOADING'), Type.Literal('STATE_UPLOADED')],
  { ref: 'debuginfo.v1alpha1.ObjectMetadata.State' },
)

export type DebuginfoV1alpha1ObjectMetadataState = Static<
  typeof DebuginfoV1alpha1ObjectMetadataStateSchema
>

export const GoogleProtobufTimestampSchema = Type.String({
  ref: 'google.protobuf.Timestamp',
  format: 'date-time',
  description:
    'A Timestamp represents a point in time independent of any time zone or local\n calendar, encoded as a count of seconds and fractions of seconds at\n nanosecond resolution. The count is relative to an epoch at UTC midnight on\n January 1, 1970, in the proleptic Gregorian calendar which extends the\n Gregorian calendar backwards to year one.\n\n All minutes are 60 seconds long. Leap seconds are "smeared" so that no leap\n second table is needed for interpretation, using a [24-hour linear\n smear](https://developers.google.com/time/smear).\n\n The range is from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59.999999999Z. By\n restricting to that range, we ensure that we can convert to and from [RFC\n 3339](https://www.ietf.org/rfc/rfc3339.txt) date strings.\n\n # Examples\n\n Example 1: Compute Timestamp from POSIX `time()`.\n\n     Timestamp timestamp;\n     timestamp.set_seconds(time(NULL));\n     timestamp.set_nanos(0);\n\n Example 2: Compute Timestamp from POSIX `gettimeofday()`.\n\n     struct timeval tv;\n     gettimeofday(&tv, NULL);\n\n     Timestamp timestamp;\n     timestamp.set_seconds(tv.tv_sec);\n     timestamp.set_nanos(tv.tv_usec * 1000);\n\n Example 3: Compute Timestamp from Win32 `GetSystemTimeAsFileTime()`.\n\n     FILETIME ft;\n     GetSystemTimeAsFileTime(&ft);\n     UINT64 ticks = (((UINT64)ft.dwHighDateTime) << 32) | ft.dwLowDateTime;\n\n     // A Windows tick is 100 nanoseconds. Windows epoch 1601-01-01T00:00:00Z\n     // is 11644473600 seconds before Unix epoch 1970-01-01T00:00:00Z.\n     Timestamp timestamp;\n     timestamp.set_seconds((INT64) ((ticks / 10000000) - 11644473600LL));\n     timestamp.set_nanos((INT32) ((ticks % 10000000) * 100));\n\n Example 4: Compute Timestamp from Java `System.currentTimeMillis()`.\n\n     long millis = System.currentTimeMillis();\n\n     Timestamp timestamp = Timestamp.newBuilder().setSeconds(millis / 1000)\n         .setNanos((int) ((millis % 1000) * 1000000)).build();\n\n Example 5: Compute Timestamp from Java `Instant.now()`.\n\n     Instant now = Instant.now();\n\n     Timestamp timestamp =\n         Timestamp.newBuilder().setSeconds(now.getEpochSecond())\n             .setNanos(now.getNano()).build();\n\n Example 6: Compute Timestamp from current time in Python.\n\n     timestamp = Timestamp()\n     timestamp.GetCurrentTime()\n\n # JSON Mapping\n\n In JSON format, the Timestamp type is encoded as a string in the\n [RFC 3339](https://www.ietf.org/rfc/rfc3339.txt) format. That is, the\n format is "{year}-{month}-{day}T{hour}:{min}:{sec}[.{frac_sec}]Z"\n where {year} is always expressed using four digits while {month}, {day},\n {hour}, {min}, and {sec} are zero-padded to two digits each. The fractional\n seconds, which can go up to 9 digits (i.e. up to 1 nanosecond resolution),\n are optional. The "Z" suffix indicates the timezone ("UTC"); the timezone\n is required. A proto3 JSON serializer should always use UTC (as indicated by\n "Z") when printing the Timestamp type and a proto3 JSON parser should be\n able to accept both UTC and other timezones (as indicated by an offset).\n\n For example, "2017-01-15T01:30:15.01Z" encodes 15.01 seconds past\n 01:30 UTC on January 15, 2017.\n\n In JavaScript, one can convert a Date object to this format using the\n standard\n [toISOString()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString)\n method. In Python, a standard `datetime.datetime` object can be converted\n to this format using\n [`strftime`](https://docs.python.org/2/library/time.html#time.strftime) with\n the time format spec \'%Y-%m-%dT%H:%M:%S.%fZ\'. Likewise, in Java, one can use\n the Joda Time\'s [`ISODateTimeFormat.dateTime()`](\n http://joda-time.sourceforge.net/apidocs/org/joda/time/format/ISODateTimeFormat.html#dateTime()\n ) to obtain a formatter capable of generating timestamps in this format.',
  examples: ['2023-01-15T01:30:15.01Z', '2024-12-25T12:00:00Z'],
})

export type GoogleProtobufTimestamp = Static<typeof GoogleProtobufTimestampSchema>

export const DebuginfoV1alpha1ObjectMetadataSchema = Type.Object(
  {
    file: Type.Optional(DebuginfoV1alpha1FileMetadataSchema),
    state: Type.Optional(DebuginfoV1alpha1ObjectMetadataStateSchema),
    startedAt: Type.Optional(GoogleProtobufTimestampSchema),
    finishedAt: Type.Optional(GoogleProtobufTimestampSchema),
    sizeBytes: Type.Optional(
      Type.String({ description: 'Size of the uploaded ELF file in bytes.' }),
    ),
  },
  {
    ref: 'debuginfo.v1alpha1.ObjectMetadata',
    additionalProperties: false,
    description:
      'This is stored in buckets at "debug-info/$tenant/$gnu_build_id/metadata"\n Along with the actual uploaded file at "debug-info/$tenant/$gnu_build_id/exe"',
  },
)

export type DebuginfoV1alpha1ObjectMetadata = Static<typeof DebuginfoV1alpha1ObjectMetadataSchema>

export const DebuginfoV1alpha1ListDebuginfoResponseSchema = Type.Object(
  { object: Type.Optional(Type.Array(DebuginfoV1alpha1ObjectMetadataSchema)) },
  { ref: 'debuginfo.v1alpha1.ListDebuginfoResponse', additionalProperties: false },
)

export type DebuginfoV1alpha1ListDebuginfoResponse = Static<
  typeof DebuginfoV1alpha1ListDebuginfoResponseSchema
>

export const DebuginfoV1alpha1ShouldInitiateUploadRequestSchema = Type.Object(
  { file: Type.Optional(DebuginfoV1alpha1FileMetadataSchema) },
  { ref: 'debuginfo.v1alpha1.ShouldInitiateUploadRequest', additionalProperties: false },
)

export type DebuginfoV1alpha1ShouldInitiateUploadRequest = Static<
  typeof DebuginfoV1alpha1ShouldInitiateUploadRequestSchema
>

export const DebuginfoV1alpha1ShouldInitiateUploadResponseSchema = Type.Object(
  { shouldInitiateUpload: Type.Optional(Type.Boolean()), reason: Type.Optional(Type.String()) },
  { ref: 'debuginfo.v1alpha1.ShouldInitiateUploadResponse', additionalProperties: false },
)

export type DebuginfoV1alpha1ShouldInitiateUploadResponse = Static<
  typeof DebuginfoV1alpha1ShouldInitiateUploadResponseSchema
>

export const DebuginfoV1alpha1UploadFinishedRequestSchema = Type.Object(
  { gnuBuildId: Type.Optional(Type.String()) },
  { ref: 'debuginfo.v1alpha1.UploadFinishedRequest', additionalProperties: false },
)

export type DebuginfoV1alpha1UploadFinishedRequest = Static<
  typeof DebuginfoV1alpha1UploadFinishedRequestSchema
>

export const DebuginfoV1alpha1UploadFinishedResponseSchema = Type.Object(
  {},
  { ref: 'debuginfo.v1alpha1.UploadFinishedResponse', additionalProperties: false },
)

export type DebuginfoV1alpha1UploadFinishedResponse = Static<
  typeof DebuginfoV1alpha1UploadFinishedResponseSchema
>
