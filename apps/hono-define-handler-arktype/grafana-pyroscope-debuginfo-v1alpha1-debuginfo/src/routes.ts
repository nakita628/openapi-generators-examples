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

export const DebuginfoV1alpha1DeleteDebuginfoRequestSchema = type({
  'gnuBuildId?': 'string',
  '+': 'reject',
})

export type DebuginfoV1alpha1DeleteDebuginfoRequest =
  typeof DebuginfoV1alpha1DeleteDebuginfoRequestSchema.infer

export const DebuginfoV1alpha1DeleteDebuginfoResponseSchema = type({ '+': 'reject' })

export type DebuginfoV1alpha1DeleteDebuginfoResponse =
  typeof DebuginfoV1alpha1DeleteDebuginfoResponseSchema.infer

export const DebuginfoV1alpha1FileMetadataTypeSchema = type(
  "'TYPE_UNSPECIFIED' | 'TYPE_EXECUTABLE_FULL' | 'TYPE_EXECUTABLE_NO_TEXT'",
)

export type DebuginfoV1alpha1FileMetadataType = typeof DebuginfoV1alpha1FileMetadataTypeSchema.infer

export const DebuginfoV1alpha1FileMetadataSchema = type({
  'gnuBuildId?': type('string').describe('GNU build ID of the executable.'),
  'goBuildId?': type('string').describe('Go build ID of the executable.'),
  'otelFileId?': type('string').describe('Optional libpf.FileID from the otel profiler.'),
  'name?': type('string').describe('Original file name of the executable.'),
  'type?': DebuginfoV1alpha1FileMetadataTypeSchema.describe('Type of the debug info.'),
  '+': 'reject',
})

export type DebuginfoV1alpha1FileMetadata = typeof DebuginfoV1alpha1FileMetadataSchema.infer

export const DebuginfoV1alpha1ListDebuginfoRequestSchema = type({ '+': 'reject' })

export type DebuginfoV1alpha1ListDebuginfoRequest =
  typeof DebuginfoV1alpha1ListDebuginfoRequestSchema.infer

export const DebuginfoV1alpha1ObjectMetadataStateSchema = type(
  "'STATE_UPLOADING' | 'STATE_UPLOADED'",
)

export type DebuginfoV1alpha1ObjectMetadataState =
  typeof DebuginfoV1alpha1ObjectMetadataStateSchema.infer

export const GoogleProtobufTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'A Timestamp represents a point in time independent of any time zone or local\n calendar, encoded as a count of seconds and fractions of seconds at\n nanosecond resolution. The count is relative to an epoch at UTC midnight on\n January 1, 1970, in the proleptic Gregorian calendar which extends the\n Gregorian calendar backwards to year one.\n\n All minutes are 60 seconds long. Leap seconds are "smeared" so that no leap\n second table is needed for interpretation, using a [24-hour linear\n smear](https://developers.google.com/time/smear).\n\n The range is from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59.999999999Z. By\n restricting to that range, we ensure that we can convert to and from [RFC\n 3339](https://www.ietf.org/rfc/rfc3339.txt) date strings.\n\n # Examples\n\n Example 1: Compute Timestamp from POSIX `time()`.\n\n     Timestamp timestamp;\n     timestamp.set_seconds(time(NULL));\n     timestamp.set_nanos(0);\n\n Example 2: Compute Timestamp from POSIX `gettimeofday()`.\n\n     struct timeval tv;\n     gettimeofday(&tv, NULL);\n\n     Timestamp timestamp;\n     timestamp.set_seconds(tv.tv_sec);\n     timestamp.set_nanos(tv.tv_usec * 1000);\n\n Example 3: Compute Timestamp from Win32 `GetSystemTimeAsFileTime()`.\n\n     FILETIME ft;\n     GetSystemTimeAsFileTime(&ft);\n     UINT64 ticks = (((UINT64)ft.dwHighDateTime) << 32) | ft.dwLowDateTime;\n\n     // A Windows tick is 100 nanoseconds. Windows epoch 1601-01-01T00:00:00Z\n     // is 11644473600 seconds before Unix epoch 1970-01-01T00:00:00Z.\n     Timestamp timestamp;\n     timestamp.set_seconds((INT64) ((ticks / 10000000) - 11644473600LL));\n     timestamp.set_nanos((INT32) ((ticks % 10000000) * 100));\n\n Example 4: Compute Timestamp from Java `System.currentTimeMillis()`.\n\n     long millis = System.currentTimeMillis();\n\n     Timestamp timestamp = Timestamp.newBuilder().setSeconds(millis / 1000)\n         .setNanos((int) ((millis % 1000) * 1000000)).build();\n\n Example 5: Compute Timestamp from Java `Instant.now()`.\n\n     Instant now = Instant.now();\n\n     Timestamp timestamp =\n         Timestamp.newBuilder().setSeconds(now.getEpochSecond())\n             .setNanos(now.getNano()).build();\n\n Example 6: Compute Timestamp from current time in Python.\n\n     timestamp = Timestamp()\n     timestamp.GetCurrentTime()\n\n # JSON Mapping\n\n In JSON format, the Timestamp type is encoded as a string in the\n [RFC 3339](https://www.ietf.org/rfc/rfc3339.txt) format. That is, the\n format is "{year}-{month}-{day}T{hour}:{min}:{sec}[.{frac_sec}]Z"\n where {year} is always expressed using four digits while {month}, {day},\n {hour}, {min}, and {sec} are zero-padded to two digits each. The fractional\n seconds, which can go up to 9 digits (i.e. up to 1 nanosecond resolution),\n are optional. The "Z" suffix indicates the timezone ("UTC"); the timezone\n is required. A proto3 JSON serializer should always use UTC (as indicated by\n "Z") when printing the Timestamp type and a proto3 JSON parser should be\n able to accept both UTC and other timezones (as indicated by an offset).\n\n For example, "2017-01-15T01:30:15.01Z" encodes 15.01 seconds past\n 01:30 UTC on January 15, 2017.\n\n In JavaScript, one can convert a Date object to this format using the\n standard\n [toISOString()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString)\n method. In Python, a standard `datetime.datetime` object can be converted\n to this format using\n [`strftime`](https://docs.python.org/2/library/time.html#time.strftime) with\n the time format spec \'%Y-%m-%dT%H:%M:%S.%fZ\'. Likewise, in Java, one can use\n the Joda Time\'s [`ISODateTimeFormat.dateTime()`](\n http://joda-time.sourceforge.net/apidocs/org/joda/time/format/ISODateTimeFormat.html#dateTime()\n ) to obtain a formatter capable of generating timestamps in this format.',
)

export type GoogleProtobufTimestamp = typeof GoogleProtobufTimestampSchema.infer

export const DebuginfoV1alpha1ObjectMetadataSchema = type({
  'file?': DebuginfoV1alpha1FileMetadataSchema,
  'state?': DebuginfoV1alpha1ObjectMetadataStateSchema,
  'startedAt?': GoogleProtobufTimestampSchema,
  'finishedAt?': GoogleProtobufTimestampSchema,
  'sizeBytes?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Size of the uploaded ELF file in bytes.'),
  '+': 'reject',
}).describe(
  'This is stored in buckets at "debug-info/$tenant/$gnu_build_id/metadata"\n Along with the actual uploaded file at "debug-info/$tenant/$gnu_build_id/exe"',
)

export type DebuginfoV1alpha1ObjectMetadata = typeof DebuginfoV1alpha1ObjectMetadataSchema.infer

export const DebuginfoV1alpha1ListDebuginfoResponseSchema = type({
  'object?': type(DebuginfoV1alpha1ObjectMetadataSchema).array(),
  '+': 'reject',
})

export type DebuginfoV1alpha1ListDebuginfoResponse =
  typeof DebuginfoV1alpha1ListDebuginfoResponseSchema.infer

export const DebuginfoV1alpha1ShouldInitiateUploadRequestSchema = type({
  'file?': DebuginfoV1alpha1FileMetadataSchema,
  '+': 'reject',
})

export type DebuginfoV1alpha1ShouldInitiateUploadRequest =
  typeof DebuginfoV1alpha1ShouldInitiateUploadRequestSchema.infer

export const DebuginfoV1alpha1ShouldInitiateUploadResponseSchema = type({
  'shouldInitiateUpload?': 'boolean',
  'reason?': 'string',
  '+': 'reject',
})

export type DebuginfoV1alpha1ShouldInitiateUploadResponse =
  typeof DebuginfoV1alpha1ShouldInitiateUploadResponseSchema.infer

export const DebuginfoV1alpha1UploadFinishedRequestSchema = type({
  'gnuBuildId?': 'string',
  '+': 'reject',
})

export type DebuginfoV1alpha1UploadFinishedRequest =
  typeof DebuginfoV1alpha1UploadFinishedRequestSchema.infer

export const DebuginfoV1alpha1UploadFinishedResponseSchema = type({ '+': 'reject' })

export type DebuginfoV1alpha1UploadFinishedResponse =
  typeof DebuginfoV1alpha1UploadFinishedResponseSchema.infer

export const postDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfoHandler = defineHandler({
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
  json: { '~standard': DebuginfoV1alpha1DeleteDebuginfoRequestSchema['~standard'] },
  response: { '~standard': DebuginfoV1alpha1DeleteDebuginfoResponseSchema['~standard'] },
})

export const postDebuginfoV1alpha1DebuginfoServiceListDebuginfoHandler = defineHandler({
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
  json: { '~standard': DebuginfoV1alpha1ListDebuginfoRequestSchema['~standard'] },
  response: { '~standard': DebuginfoV1alpha1ListDebuginfoResponseSchema['~standard'] },
})

export const postDebuginfoV1alpha1DebuginfoServiceShouldInitiateUploadHandler = defineHandler({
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
  json: { '~standard': DebuginfoV1alpha1ShouldInitiateUploadRequestSchema['~standard'] },
  response: { '~standard': DebuginfoV1alpha1ShouldInitiateUploadResponseSchema['~standard'] },
})

export const postDebuginfoV1alpha1DebuginfoServiceUploadFinishedHandler = defineHandler({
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
  json: { '~standard': DebuginfoV1alpha1UploadFinishedRequestSchema['~standard'] },
  response: { '~standard': DebuginfoV1alpha1UploadFinishedResponseSchema['~standard'] },
})
