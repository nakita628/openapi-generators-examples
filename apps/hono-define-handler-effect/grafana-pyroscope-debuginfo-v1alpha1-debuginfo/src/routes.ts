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

export const DebuginfoV1alpha1DeleteDebuginfoRequestSchema = Schema.StructWithRest(
  Schema.Struct({ gnuBuildId: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['gnuBuildId'].includes(key))),
)

export type DebuginfoV1alpha1DeleteDebuginfoRequest = Schema.Schema.Type<
  typeof DebuginfoV1alpha1DeleteDebuginfoRequestSchema
>

export const DebuginfoV1alpha1DeleteDebuginfoResponseSchema = Schema.StructWithRest(
  Schema.Struct({}),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type DebuginfoV1alpha1DeleteDebuginfoResponse = Schema.Schema.Type<
  typeof DebuginfoV1alpha1DeleteDebuginfoResponseSchema
>

export const DebuginfoV1alpha1FileMetadataTypeSchema = Schema.Literals([
  'TYPE_UNSPECIFIED',
  'TYPE_EXECUTABLE_FULL',
  'TYPE_EXECUTABLE_NO_TEXT',
])

export type DebuginfoV1alpha1FileMetadataType = Schema.Schema.Type<
  typeof DebuginfoV1alpha1FileMetadataTypeSchema
>

export const DebuginfoV1alpha1FileMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    gnuBuildId: Schema.optionalKey(
      Schema.String.annotate({ description: 'GNU build ID of the executable.' }),
    ),
    goBuildId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Go build ID of the executable.' }),
    ),
    otelFileId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional libpf.FileID from the otel profiler.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Original file name of the executable.' }),
    ),
    type: Schema.optionalKey(
      DebuginfoV1alpha1FileMetadataTypeSchema.annotate({ description: 'Type of the debug info.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['gnuBuildId', 'goBuildId', 'otelFileId', 'name', 'type'].includes(key),
    ),
  ),
)

export type DebuginfoV1alpha1FileMetadata = Schema.Schema.Type<
  typeof DebuginfoV1alpha1FileMetadataSchema
>

export const DebuginfoV1alpha1ListDebuginfoRequestSchema = Schema.StructWithRest(
  Schema.Struct({}),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type DebuginfoV1alpha1ListDebuginfoRequest = Schema.Schema.Type<
  typeof DebuginfoV1alpha1ListDebuginfoRequestSchema
>

export const DebuginfoV1alpha1ObjectMetadataStateSchema = Schema.Literals([
  'STATE_UPLOADING',
  'STATE_UPLOADED',
])

export type DebuginfoV1alpha1ObjectMetadataState = Schema.Schema.Type<
  typeof DebuginfoV1alpha1ObjectMetadataStateSchema
>

export const GoogleProtobufTimestampSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'A Timestamp represents a point in time independent of any time zone or local\n calendar, encoded as a count of seconds and fractions of seconds at\n nanosecond resolution. The count is relative to an epoch at UTC midnight on\n January 1, 1970, in the proleptic Gregorian calendar which extends the\n Gregorian calendar backwards to year one.\n\n All minutes are 60 seconds long. Leap seconds are "smeared" so that no leap\n second table is needed for interpretation, using a [24-hour linear\n smear](https://developers.google.com/time/smear).\n\n The range is from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59.999999999Z. By\n restricting to that range, we ensure that we can convert to and from [RFC\n 3339](https://www.ietf.org/rfc/rfc3339.txt) date strings.\n\n # Examples\n\n Example 1: Compute Timestamp from POSIX `time()`.\n\n     Timestamp timestamp;\n     timestamp.set_seconds(time(NULL));\n     timestamp.set_nanos(0);\n\n Example 2: Compute Timestamp from POSIX `gettimeofday()`.\n\n     struct timeval tv;\n     gettimeofday(&tv, NULL);\n\n     Timestamp timestamp;\n     timestamp.set_seconds(tv.tv_sec);\n     timestamp.set_nanos(tv.tv_usec * 1000);\n\n Example 3: Compute Timestamp from Win32 `GetSystemTimeAsFileTime()`.\n\n     FILETIME ft;\n     GetSystemTimeAsFileTime(&ft);\n     UINT64 ticks = (((UINT64)ft.dwHighDateTime) << 32) | ft.dwLowDateTime;\n\n     // A Windows tick is 100 nanoseconds. Windows epoch 1601-01-01T00:00:00Z\n     // is 11644473600 seconds before Unix epoch 1970-01-01T00:00:00Z.\n     Timestamp timestamp;\n     timestamp.set_seconds((INT64) ((ticks / 10000000) - 11644473600LL));\n     timestamp.set_nanos((INT32) ((ticks % 10000000) * 100));\n\n Example 4: Compute Timestamp from Java `System.currentTimeMillis()`.\n\n     long millis = System.currentTimeMillis();\n\n     Timestamp timestamp = Timestamp.newBuilder().setSeconds(millis / 1000)\n         .setNanos((int) ((millis % 1000) * 1000000)).build();\n\n Example 5: Compute Timestamp from Java `Instant.now()`.\n\n     Instant now = Instant.now();\n\n     Timestamp timestamp =\n         Timestamp.newBuilder().setSeconds(now.getEpochSecond())\n             .setNanos(now.getNano()).build();\n\n Example 6: Compute Timestamp from current time in Python.\n\n     timestamp = Timestamp()\n     timestamp.GetCurrentTime()\n\n # JSON Mapping\n\n In JSON format, the Timestamp type is encoded as a string in the\n [RFC 3339](https://www.ietf.org/rfc/rfc3339.txt) format. That is, the\n format is "{year}-{month}-{day}T{hour}:{min}:{sec}[.{frac_sec}]Z"\n where {year} is always expressed using four digits while {month}, {day},\n {hour}, {min}, and {sec} are zero-padded to two digits each. The fractional\n seconds, which can go up to 9 digits (i.e. up to 1 nanosecond resolution),\n are optional. The "Z" suffix indicates the timezone ("UTC"); the timezone\n is required. A proto3 JSON serializer should always use UTC (as indicated by\n "Z") when printing the Timestamp type and a proto3 JSON parser should be\n able to accept both UTC and other timezones (as indicated by an offset).\n\n For example, "2017-01-15T01:30:15.01Z" encodes 15.01 seconds past\n 01:30 UTC on January 15, 2017.\n\n In JavaScript, one can convert a Date object to this format using the\n standard\n [toISOString()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString)\n method. In Python, a standard `datetime.datetime` object can be converted\n to this format using\n [`strftime`](https://docs.python.org/2/library/time.html#time.strftime) with\n the time format spec \'%Y-%m-%dT%H:%M:%S.%fZ\'. Likewise, in Java, one can use\n the Joda Time\'s [`ISODateTimeFormat.dateTime()`](\n http://joda-time.sourceforge.net/apidocs/org/joda/time/format/ISODateTimeFormat.html#dateTime()\n ) to obtain a formatter capable of generating timestamps in this format.',
  jsonSchemaExamples: ['2023-01-15T01:30:15.01Z', '2024-12-25T12:00:00Z'],
})

export type GoogleProtobufTimestamp = Schema.Schema.Type<typeof GoogleProtobufTimestampSchema>

export const DebuginfoV1alpha1ObjectMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    file: Schema.optionalKey(DebuginfoV1alpha1FileMetadataSchema),
    state: Schema.optionalKey(DebuginfoV1alpha1ObjectMetadataStateSchema),
    startedAt: Schema.optionalKey(GoogleProtobufTimestampSchema),
    finishedAt: Schema.optionalKey(GoogleProtobufTimestampSchema),
    sizeBytes: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        Schema.String,
      ]).annotate({ description: 'Size of the uploaded ELF file in bytes.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['file', 'state', 'startedAt', 'finishedAt', 'sizeBytes'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'This is stored in buckets at "debug-info/$tenant/$gnu_build_id/metadata"\n Along with the actual uploaded file at "debug-info/$tenant/$gnu_build_id/exe"',
  })

export type DebuginfoV1alpha1ObjectMetadata = Schema.Schema.Type<
  typeof DebuginfoV1alpha1ObjectMetadataSchema
>

export const DebuginfoV1alpha1ListDebuginfoResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.optionalKey(Schema.Array(DebuginfoV1alpha1ObjectMetadataSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['object'].includes(key))))

export type DebuginfoV1alpha1ListDebuginfoResponse = Schema.Schema.Type<
  typeof DebuginfoV1alpha1ListDebuginfoResponseSchema
>

export const DebuginfoV1alpha1ShouldInitiateUploadRequestSchema = Schema.StructWithRest(
  Schema.Struct({ file: Schema.optionalKey(DebuginfoV1alpha1FileMetadataSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['file'].includes(key))))

export type DebuginfoV1alpha1ShouldInitiateUploadRequest = Schema.Schema.Type<
  typeof DebuginfoV1alpha1ShouldInitiateUploadRequestSchema
>

export const DebuginfoV1alpha1ShouldInitiateUploadResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    shouldInitiateUpload: Schema.optionalKey(Schema.Boolean),
    reason: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['shouldInitiateUpload', 'reason'].includes(key)),
  ),
)

export type DebuginfoV1alpha1ShouldInitiateUploadResponse = Schema.Schema.Type<
  typeof DebuginfoV1alpha1ShouldInitiateUploadResponseSchema
>

export const DebuginfoV1alpha1UploadFinishedRequestSchema = Schema.StructWithRest(
  Schema.Struct({ gnuBuildId: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['gnuBuildId'].includes(key))),
)

export type DebuginfoV1alpha1UploadFinishedRequest = Schema.Schema.Type<
  typeof DebuginfoV1alpha1UploadFinishedRequestSchema
>

export const DebuginfoV1alpha1UploadFinishedResponseSchema = Schema.StructWithRest(
  Schema.Struct({}),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type DebuginfoV1alpha1UploadFinishedResponse = Schema.Schema.Type<
  typeof DebuginfoV1alpha1UploadFinishedResponseSchema
>

export const postDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfoHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(DebuginfoV1alpha1DeleteDebuginfoRequestSchema),
  response: Schema.toStandardSchemaV1(DebuginfoV1alpha1DeleteDebuginfoResponseSchema),
})

export const postDebuginfoV1alpha1DebuginfoServiceListDebuginfoHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(DebuginfoV1alpha1ListDebuginfoRequestSchema),
  response: Schema.toStandardSchemaV1(DebuginfoV1alpha1ListDebuginfoResponseSchema),
})

export const postDebuginfoV1alpha1DebuginfoServiceShouldInitiateUploadHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(DebuginfoV1alpha1ShouldInitiateUploadRequestSchema),
  response: Schema.toStandardSchemaV1(DebuginfoV1alpha1ShouldInitiateUploadResponseSchema),
})

export const postDebuginfoV1alpha1DebuginfoServiceUploadFinishedHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(DebuginfoV1alpha1UploadFinishedRequestSchema),
  response: Schema.toStandardSchemaV1(DebuginfoV1alpha1UploadFinishedResponseSchema),
})
