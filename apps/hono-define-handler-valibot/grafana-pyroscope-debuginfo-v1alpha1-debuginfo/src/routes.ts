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

export const DebuginfoV1alpha1DeleteDebuginfoRequestSchema = v.partial(
  v.strictObject({ gnuBuildId: v.string() }),
)

export type DebuginfoV1alpha1DeleteDebuginfoRequest = v.InferOutput<
  typeof DebuginfoV1alpha1DeleteDebuginfoRequestSchema
>

export const DebuginfoV1alpha1DeleteDebuginfoResponseSchema = v.partial(v.strictObject({}))

export type DebuginfoV1alpha1DeleteDebuginfoResponse = v.InferOutput<
  typeof DebuginfoV1alpha1DeleteDebuginfoResponseSchema
>

export const DebuginfoV1alpha1FileMetadataTypeSchema = v.picklist([
  'TYPE_UNSPECIFIED',
  'TYPE_EXECUTABLE_FULL',
  'TYPE_EXECUTABLE_NO_TEXT',
])

export type DebuginfoV1alpha1FileMetadataType = v.InferOutput<
  typeof DebuginfoV1alpha1FileMetadataTypeSchema
>

export const DebuginfoV1alpha1FileMetadataSchema = v.partial(
  v.strictObject({
    gnuBuildId: v.pipe(v.string(), v.description('GNU build ID of the executable.')),
    goBuildId: v.pipe(v.string(), v.description('Go build ID of the executable.')),
    otelFileId: v.pipe(v.string(), v.description('Optional libpf.FileID from the otel profiler.')),
    name: v.pipe(v.string(), v.description('Original file name of the executable.')),
    type: v.pipe(DebuginfoV1alpha1FileMetadataTypeSchema, v.description('Type of the debug info.')),
  }),
)

export type DebuginfoV1alpha1FileMetadata = v.InferOutput<
  typeof DebuginfoV1alpha1FileMetadataSchema
>

export const DebuginfoV1alpha1ListDebuginfoRequestSchema = v.partial(v.strictObject({}))

export type DebuginfoV1alpha1ListDebuginfoRequest = v.InferOutput<
  typeof DebuginfoV1alpha1ListDebuginfoRequestSchema
>

export const DebuginfoV1alpha1ObjectMetadataStateSchema = v.picklist([
  'STATE_UPLOADING',
  'STATE_UPLOADED',
])

export type DebuginfoV1alpha1ObjectMetadataState = v.InferOutput<
  typeof DebuginfoV1alpha1ObjectMetadataStateSchema
>

export const GoogleProtobufTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'A Timestamp represents a point in time independent of any time zone or local\n calendar, encoded as a count of seconds and fractions of seconds at\n nanosecond resolution. The count is relative to an epoch at UTC midnight on\n January 1, 1970, in the proleptic Gregorian calendar which extends the\n Gregorian calendar backwards to year one.\n\n All minutes are 60 seconds long. Leap seconds are "smeared" so that no leap\n second table is needed for interpretation, using a [24-hour linear\n smear](https://developers.google.com/time/smear).\n\n The range is from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59.999999999Z. By\n restricting to that range, we ensure that we can convert to and from [RFC\n 3339](https://www.ietf.org/rfc/rfc3339.txt) date strings.\n\n # Examples\n\n Example 1: Compute Timestamp from POSIX `time()`.\n\n     Timestamp timestamp;\n     timestamp.set_seconds(time(NULL));\n     timestamp.set_nanos(0);\n\n Example 2: Compute Timestamp from POSIX `gettimeofday()`.\n\n     struct timeval tv;\n     gettimeofday(&tv, NULL);\n\n     Timestamp timestamp;\n     timestamp.set_seconds(tv.tv_sec);\n     timestamp.set_nanos(tv.tv_usec * 1000);\n\n Example 3: Compute Timestamp from Win32 `GetSystemTimeAsFileTime()`.\n\n     FILETIME ft;\n     GetSystemTimeAsFileTime(&ft);\n     UINT64 ticks = (((UINT64)ft.dwHighDateTime) << 32) | ft.dwLowDateTime;\n\n     // A Windows tick is 100 nanoseconds. Windows epoch 1601-01-01T00:00:00Z\n     // is 11644473600 seconds before Unix epoch 1970-01-01T00:00:00Z.\n     Timestamp timestamp;\n     timestamp.set_seconds((INT64) ((ticks / 10000000) - 11644473600LL));\n     timestamp.set_nanos((INT32) ((ticks % 10000000) * 100));\n\n Example 4: Compute Timestamp from Java `System.currentTimeMillis()`.\n\n     long millis = System.currentTimeMillis();\n\n     Timestamp timestamp = Timestamp.newBuilder().setSeconds(millis / 1000)\n         .setNanos((int) ((millis % 1000) * 1000000)).build();\n\n Example 5: Compute Timestamp from Java `Instant.now()`.\n\n     Instant now = Instant.now();\n\n     Timestamp timestamp =\n         Timestamp.newBuilder().setSeconds(now.getEpochSecond())\n             .setNanos(now.getNano()).build();\n\n Example 6: Compute Timestamp from current time in Python.\n\n     timestamp = Timestamp()\n     timestamp.GetCurrentTime()\n\n # JSON Mapping\n\n In JSON format, the Timestamp type is encoded as a string in the\n [RFC 3339](https://www.ietf.org/rfc/rfc3339.txt) format. That is, the\n format is "{year}-{month}-{day}T{hour}:{min}:{sec}[.{frac_sec}]Z"\n where {year} is always expressed using four digits while {month}, {day},\n {hour}, {min}, and {sec} are zero-padded to two digits each. The fractional\n seconds, which can go up to 9 digits (i.e. up to 1 nanosecond resolution),\n are optional. The "Z" suffix indicates the timezone ("UTC"); the timezone\n is required. A proto3 JSON serializer should always use UTC (as indicated by\n "Z") when printing the Timestamp type and a proto3 JSON parser should be\n able to accept both UTC and other timezones (as indicated by an offset).\n\n For example, "2017-01-15T01:30:15.01Z" encodes 15.01 seconds past\n 01:30 UTC on January 15, 2017.\n\n In JavaScript, one can convert a Date object to this format using the\n standard\n [toISOString()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString)\n method. In Python, a standard `datetime.datetime` object can be converted\n to this format using\n [`strftime`](https://docs.python.org/2/library/time.html#time.strftime) with\n the time format spec \'%Y-%m-%dT%H:%M:%S.%fZ\'. Likewise, in Java, one can use\n the Joda Time\'s [`ISODateTimeFormat.dateTime()`](\n http://joda-time.sourceforge.net/apidocs/org/joda/time/format/ISODateTimeFormat.html#dateTime()\n ) to obtain a formatter capable of generating timestamps in this format.',
  ),
  v.metadata({ examples: ['2023-01-15T01:30:15.01Z', '2024-12-25T12:00:00Z'] }),
)

export type GoogleProtobufTimestamp = v.InferOutput<typeof GoogleProtobufTimestampSchema>

export const DebuginfoV1alpha1ObjectMetadataSchema = v.pipe(
  v.partial(
    v.strictObject({
      file: DebuginfoV1alpha1FileMetadataSchema,
      state: DebuginfoV1alpha1ObjectMetadataStateSchema,
      startedAt: GoogleProtobufTimestampSchema,
      finishedAt: GoogleProtobufTimestampSchema,
      sizeBytes: v.pipe(
        v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        v.description('Size of the uploaded ELF file in bytes.'),
      ),
    }),
  ),
  v.description(
    'This is stored in buckets at "debug-info/$tenant/$gnu_build_id/metadata"\n Along with the actual uploaded file at "debug-info/$tenant/$gnu_build_id/exe"',
  ),
)

export type DebuginfoV1alpha1ObjectMetadata = v.InferOutput<
  typeof DebuginfoV1alpha1ObjectMetadataSchema
>

export const DebuginfoV1alpha1ListDebuginfoResponseSchema = v.partial(
  v.strictObject({ object: v.array(DebuginfoV1alpha1ObjectMetadataSchema) }),
)

export type DebuginfoV1alpha1ListDebuginfoResponse = v.InferOutput<
  typeof DebuginfoV1alpha1ListDebuginfoResponseSchema
>

export const DebuginfoV1alpha1ShouldInitiateUploadRequestSchema = v.partial(
  v.strictObject({ file: DebuginfoV1alpha1FileMetadataSchema }),
)

export type DebuginfoV1alpha1ShouldInitiateUploadRequest = v.InferOutput<
  typeof DebuginfoV1alpha1ShouldInitiateUploadRequestSchema
>

export const DebuginfoV1alpha1ShouldInitiateUploadResponseSchema = v.partial(
  v.strictObject({ shouldInitiateUpload: v.boolean(), reason: v.string() }),
)

export type DebuginfoV1alpha1ShouldInitiateUploadResponse = v.InferOutput<
  typeof DebuginfoV1alpha1ShouldInitiateUploadResponseSchema
>

export const DebuginfoV1alpha1UploadFinishedRequestSchema = v.partial(
  v.strictObject({ gnuBuildId: v.string() }),
)

export type DebuginfoV1alpha1UploadFinishedRequest = v.InferOutput<
  typeof DebuginfoV1alpha1UploadFinishedRequestSchema
>

export const DebuginfoV1alpha1UploadFinishedResponseSchema = v.partial(v.strictObject({}))

export type DebuginfoV1alpha1UploadFinishedResponse = v.InferOutput<
  typeof DebuginfoV1alpha1UploadFinishedResponseSchema
>

export const postDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfoHandler = defineHandler({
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
  json: DebuginfoV1alpha1DeleteDebuginfoRequestSchema,
  response: DebuginfoV1alpha1DeleteDebuginfoResponseSchema,
})

export const postDebuginfoV1alpha1DebuginfoServiceListDebuginfoHandler = defineHandler({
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
  json: DebuginfoV1alpha1ListDebuginfoRequestSchema,
  response: DebuginfoV1alpha1ListDebuginfoResponseSchema,
})

export const postDebuginfoV1alpha1DebuginfoServiceShouldInitiateUploadHandler = defineHandler({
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
  json: DebuginfoV1alpha1ShouldInitiateUploadRequestSchema,
  response: DebuginfoV1alpha1ShouldInitiateUploadResponseSchema,
})

export const postDebuginfoV1alpha1DebuginfoServiceUploadFinishedHandler = defineHandler({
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
  json: DebuginfoV1alpha1UploadFinishedRequestSchema,
  response: DebuginfoV1alpha1UploadFinishedResponseSchema,
})
