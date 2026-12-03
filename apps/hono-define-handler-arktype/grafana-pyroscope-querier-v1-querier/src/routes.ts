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

export const GoogleV1FunctionSchema = type({
  'id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Unique nonzero id for the function.'),
  'name?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Name of the function, in human-readable form if available. Index into string table'),
  'systemName?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'Name of the function, as identified by the system.\n For instance, it can be a C++ mangled name. Index into string table',
    ),
  'filename?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Source file containing the function. Index into string table'),
  'startLine?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Line number in source file.'),
  '+': 'reject',
})

export type GoogleV1Function = typeof GoogleV1FunctionSchema.infer

export const GoogleV1LabelSchema = type({
  'key?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Index into string table'),
  'str?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('At most one of the following must be present Index into string table'),
  'num?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'numUnit?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'Should only be present when num is present.\n Specifies the units of num.\n Use arbitrary string (for example, "requests") as a custom count unit.\n If no unit is specified, consumer may apply heuristic to deduce the unit.\n Consumers may also  interpret units like "bytes" and "kilobytes" as memory\n units and units like "seconds" and "nanoseconds" as time units,\n and apply appropriate unit conversions to these. Index into string table',
    ),
  '+': 'reject',
})

export type GoogleV1Label = typeof GoogleV1LabelSchema.infer

export const GoogleV1LineSchema = type({
  'functionId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('The id of the corresponding profile.Function for this line.'),
  'line?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Line number in source code.'),
  '+': 'reject',
})

export type GoogleV1Line = typeof GoogleV1LineSchema.infer

export const GoogleV1LocationSchema = type({
  'id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'Unique nonzero id for the location.  A profile could use\n instruction addresses or any integer sequence as ids.',
    ),
  'mappingId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'The id of the corresponding profile.Mapping for this location.\n It can be unset if the mapping is unknown or not applicable for\n this profile type.',
    ),
  'address?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'The instruction address for this location, if available.  It\n should be within [Mapping.memory_start...Mapping.memory_limit]\n for the corresponding mapping. A non-leaf address may be in the\n middle of a call instruction. It is up to display tools to find\n the beginning of the instruction if necessary.',
    ),
  'line?': type(GoogleV1LineSchema)
    .array()
    .describe(
      'Multiple line indicates this location has inlined functions,\n where the last entry represents the caller into which the\n preceding entries were inlined.\n\n E.g., if memcpy() is inlined into printf:\n    line[0].function_name == "memcpy"\n    line[1].function_name == "printf"',
    ),
  'isFolded?': type('boolean').describe(
    "Provides an indication that multiple symbols map to this location's\n address, for example due to identical code folding by the linker. In that\n case the line information above represents one of the multiple\n symbols. This field must be recomputed when the symbolization state of the\n profile changes.",
  ),
  '+': 'reject',
}).describe('Describes function and line table debug information.')

export type GoogleV1Location = typeof GoogleV1LocationSchema.infer

export const GoogleV1MappingSchema = type({
  'id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Unique nonzero id for the mapping.'),
  'memoryStart?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Address at which the binary (or DLL) is loaded into memory.'),
  'memoryLimit?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('The limit of the address range occupied by this mapping.'),
  'fileOffset?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Offset in the binary that corresponds to the first mapped address.'),
  'filename?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'The object this entry is loaded from.  This can be a filename on\n disk for the main binary and shared libraries, or virtual\n abstractions like "[vdso]". Index into string table',
    ),
  'buildId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'A string that uniquely identifies a particular program version\n with high probability. E.g., for binaries generated by GNU tools,\n it could be the contents of the .note.gnu.build-id field. Index into string table',
    ),
  'hasFunctions?': type('boolean').describe(
    'The following fields indicate the resolution of symbolic info.',
  ),
  'hasFilenames?': 'boolean',
  'hasLineNumbers?': 'boolean',
  'hasInlineFrames?': 'boolean',
  '+': 'reject',
})

export type GoogleV1Mapping = typeof GoogleV1MappingSchema.infer

export const GoogleV1ValueTypeSchema = type({
  'type?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Index into string table.'),
  'unit?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Index into string table.'),
  '+': 'reject',
}).describe('ValueType describes the semantics and measurement units of a value.')

export type GoogleV1ValueType = typeof GoogleV1ValueTypeSchema.infer

export const GoogleV1SampleSchema = type({
  'locationId?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .array()
    .describe(
      'The ids recorded here correspond to a Profile.location.id.\n The leaf is at location_id[0].',
    ),
  'value?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .array()
    .describe(
      'The type and unit of each value is defined by the corresponding\n entry in Profile.sample_type. All samples must have the same\n number of values, the same as the length of Profile.sample_type.\n When aggregating multiple samples into a single sample, the\n result has a list of values that is the element-wise sum of the\n lists of the originals.',
    ),
  'label?': type(GoogleV1LabelSchema)
    .array()
    .describe(
      'label includes additional context for this sample. It can include\n things like a thread id, allocation size, etc',
    ),
  '+': 'reject',
}).describe(
  'Each Sample records values encountered in some program\n context. The program context is typically a stack trace, perhaps\n augmented with auxiliary information like the thread-id, some\n indicator of a higher level request being handled etc.',
)

export type GoogleV1Sample = typeof GoogleV1SampleSchema.infer

export const GoogleV1ProfileSchema = type({
  'sampleType?': type(GoogleV1ValueTypeSchema)
    .array()
    .describe(
      'A description of the samples associated with each Sample.value.\n For a cpu profile this might be:\n   [["cpu","nanoseconds"]] or [["wall","seconds"]] or [["syscall","count"]]\n For a heap profile, this might be:\n   [["allocations","count"], ["space","bytes"]],\n If one of the values represents the number of events represented\n by the sample, by convention it should be at index 0 and use\n sample_type.unit == "count".',
    ),
  'sample?': type(GoogleV1SampleSchema)
    .array()
    .describe('The set of samples recorded in this profile.'),
  'mapping?': type(GoogleV1MappingSchema)
    .array()
    .describe(
      'Mapping from address ranges to the image/binary/library mapped\n into that address range.  mapping[0] will be the main binary.',
    ),
  'location?': type(GoogleV1LocationSchema).array().describe('Useful program location'),
  'function?': type(GoogleV1FunctionSchema).array().describe('Functions referenced by locations'),
  'stringTable?': type('string[]').describe(
    'A common table for strings referenced by various messages.\n string_table[0] must always be "".',
  ),
  'dropFrames?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'frames with Function.function_name fully matching the following\n regexp will be dropped from the samples, along with their successors. Index into string table.',
    ),
  'keepFrames?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'frames with Function.function_name fully matching the following\n regexp will be kept, even if it matches drop_frames. Index into string table.',
    ),
  'timeNanos?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Time of collection (UTC) represented as nanoseconds past the epoch.'),
  'durationNanos?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Duration of the profile, if a duration makes sense.'),
  'periodType?': GoogleV1ValueTypeSchema.describe(
    'The kind of events between sampled ocurrences.\n e.g [ "cpu","cycles" ] or [ "heap","bytes" ]',
  ),
  'period?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('The number of events between sampled occurrences.'),
  'comment?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .array()
    .describe('Freeform text associated to the profile. Indices into string table.'),
  'defaultSampleType?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'Index into the string table of the type of the preferred sample\n value. If unset, clients should default to the last sample value.',
    ),
  '+': 'reject',
})

export type GoogleV1Profile = typeof GoogleV1ProfileSchema.infer

export const QuerierV1AnalyzeQueryRequestSchema = type({
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'query?': 'string',
  '+': 'reject',
})

export type QuerierV1AnalyzeQueryRequest = typeof QuerierV1AnalyzeQueryRequestSchema.infer

export const QuerierV1QueryScopeSchema = type({
  'componentType?': type('string').describe(
    'a descriptive high level name of the component processing one part',
  ),
  'componentCount?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'of the query (e.g., "short term storage") how many components of this type will process',
    ),
  'blockCount?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'seriesCount?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'profileCount?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'sampleCount?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'indexBytes?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'profileBytes?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'symbolBytes?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  '+': 'reject',
})

export type QuerierV1QueryScope = typeof QuerierV1QueryScopeSchema.infer

export const QuerierV1QueryImpactSchema = type({
  'totalBytesInTimeRange?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'totalQueriedSeries?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'deduplicationNeeded?': 'boolean',
  '+': 'reject',
})

export type QuerierV1QueryImpact = typeof QuerierV1QueryImpactSchema.infer

export const QuerierV1AnalyzeQueryResponseSchema = type({
  'queryScopes?': type(QuerierV1QueryScopeSchema)
    .array()
    .describe('detailed view of what the query will require'),
  'queryImpact?': QuerierV1QueryImpactSchema.describe('summary of the query impact / performance'),
  '+': 'reject',
})

export type QuerierV1AnalyzeQueryResponse = typeof QuerierV1AnalyzeQueryResponseSchema.infer

export const QuerierV1AnomalyTimeSeriesRequestSchema = type({
  'groupBy?': type('string[]').describe(
    'Labels used to group matching profiles into series.\n If empty, all matching profiles are aggregated into a single series.',
  ),
  'step?': type('number').describe(
    'Query resolution step width in seconds. Must be at least 0.001 (1 ms).\n Unset or zero is invalid; there is no default.',
  ),
  'limit?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .or('null')
    .describe(
      'Retain all anomalies from the top N series by highest event priority_score.\n If unset, zero, or negative, no limit is applied.',
    ),
  '+': 'reject',
})

export type QuerierV1AnomalyTimeSeriesRequest = typeof QuerierV1AnomalyTimeSeriesRequestSchema.infer

export const QuerierV1AnomalyTypeSchema = type(
  "'ANOMALY_TYPE_UNSPECIFIED' | 'ANOMALY_TYPE_STACKTRACE' | 'ANOMALY_TYPE_TIME_SERIES'",
)

export type QuerierV1AnomalyType = typeof QuerierV1AnomalyTypeSchema.infer

export const QuerierV1AsyncQueryTypeSchema = type(
  "'ASYNC_QUERY_TYPE_DISABLED' | 'ASYNC_QUERY_TYPE_FORCE'",
)

export type QuerierV1AsyncQueryType = typeof QuerierV1AsyncQueryTypeSchema.infer

export const QuerierV1AsyncQueryRequestSchema = type({
  'requestId?': type('string').describe('If set, this is a polling request.'),
  'type?': QuerierV1AsyncQueryTypeSchema.describe('Sets the kind of async query.'),
  '+': 'reject',
})

export type QuerierV1AsyncQueryRequest = typeof QuerierV1AsyncQueryRequestSchema.infer

export const QuerierV1AsyncQueryStatusSchema = type(
  "'ASYNC_QUERY_STATUS_UNKNOWN' | 'ASYNC_QUERY_STATUS_IN_PROGRESS' | 'ASYNC_QUERY_STATUS_SUCCESS' | 'ASYNC_QUERY_STATUS_FAILURE'",
)

export type QuerierV1AsyncQueryStatus = typeof QuerierV1AsyncQueryStatusSchema.infer

export const QuerierV1AsyncQueryResponseSchema = type({
  'requestId?': type('string').describe('Id of the async query.'),
  'status?': QuerierV1AsyncQueryStatusSchema.describe(
    'Status of the query: unknown, in_progress, success, failed',
  ),
  'errorMessage?': type('string').describe('Populated on FAILURE.'),
  '+': 'reject',
})

export type QuerierV1AsyncQueryResponse = typeof QuerierV1AsyncQueryResponseSchema.infer

export const QuerierV1ProfileFormatSchema = type(
  "'PROFILE_FORMAT_UNSPECIFIED' | 'PROFILE_FORMAT_FLAMEGRAPH' | 'PROFILE_FORMAT_TREE' | 'PROFILE_FORMAT_DOT' | 'PROFILE_FORMAT_PPROF'",
)

export type QuerierV1ProfileFormat = typeof QuerierV1ProfileFormatSchema.infer

export const TypesV1LocationSchema = type({ 'name?': 'string', '+': 'reject' })

export type TypesV1Location = typeof TypesV1LocationSchema.infer

export const TypesV1GoPGOSchema = type({
  'keepLocations?': type('number.integer').describe(
    'Specifies the number of leaf locations to keep.',
  ),
  'aggregateCallees?': type('boolean').describe(
    'Aggregate callees causes the leaf location line number to be ignored,\n thus aggregating all callee samples (but not callers).',
  ),
  '+': 'reject',
})

export type TypesV1GoPGO = typeof TypesV1GoPGOSchema.infer

export const TypesV1StackTraceSelectorSchema = type({
  'callSite?': type(TypesV1LocationSchema)
    .array()
    .describe(
      'Stack trace of the call site. Root at call_site[0].\n Only stack traces having the prefix provided will be selected.\n If empty, the filter is ignored.',
    ),
  'goPgo?': TypesV1GoPGOSchema.describe(
    'Stack trace selector for profiles purposed for Go PGO.\n If set, call_site is ignored.',
  ),
  '+': 'reject',
}).describe('StackTraceSelector is used for filtering stack traces by locations.')

export type TypesV1StackTraceSelector = typeof TypesV1StackTraceSelectorSchema.infer

export const QuerierV1SelectMergeStacktracesRequestSchema = type({
  'profileTypeID?': type('string').describe(
    'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
  ),
  'labelSelector?': type('string').describe('Label selector string'),
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'maxNodes?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .or('null')
    .describe("Limit the nodes returned to only show the node with the max_node's biggest\n total"),
  'format?': QuerierV1ProfileFormatSchema.describe(
    'Profile format specifies the format of profile to be returned.\n If not specified, the profile will be returned in flame graph format.',
  ),
  'stackTraceSelector?': type(TypesV1StackTraceSelectorSchema)
    .or('null')
    .describe('Select stack traces that match the provided selector.'),
  'profileIdSelector?': type('string[]').describe('List of Profile UUIDs to query'),
  'async?': type(QuerierV1AsyncQueryRequestSchema)
    .or('null')
    .describe('(experimental) Used for making and polling async queries.'),
  'traceIdSelector?': type('string[]').describe(
    'List of trace IDs (32 hex characters, 128-bit) to filter samples by.',
  ),
  'spanSelector?': type('string[]').describe(
    'List of span IDs (16 hex characters, 64-bit) to filter samples by.',
  ),
  '+': 'reject',
})

export type QuerierV1SelectMergeStacktracesRequest =
  typeof QuerierV1SelectMergeStacktracesRequestSchema.infer

export const QuerierV1DiffRequestSchema = type({
  'left?': QuerierV1SelectMergeStacktracesRequestSchema.describe(
    'The format of each request is ignored; diff queries always compare trees.',
  ),
  'right?': QuerierV1SelectMergeStacktracesRequestSchema,
  '+': 'reject',
})

export type QuerierV1DiffRequest = typeof QuerierV1DiffRequestSchema.infer

export const QuerierV1LevelSchema = type({
  'values?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  ).array(),
  '+': 'reject',
})

export type QuerierV1Level = typeof QuerierV1LevelSchema.infer

export const QuerierV1FlameGraphDiffSchema = type({
  'names?': 'string[]',
  'levels?': type(QuerierV1LevelSchema).array(),
  'total?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'maxSelf?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'leftTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'rightTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  '+': 'reject',
})

export type QuerierV1FlameGraphDiff = typeof QuerierV1FlameGraphDiffSchema.infer

export const QuerierV1DiffResponseSchema = type({
  'flamegraph?': QuerierV1FlameGraphDiffSchema,
  '+': 'reject',
})

export type QuerierV1DiffResponse = typeof QuerierV1DiffResponseSchema.infer

export const QuerierV1FlameGraphSchema = type({
  'names?': 'string[]',
  'levels?': type(QuerierV1LevelSchema).array(),
  'total?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'maxSelf?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  '+': 'reject',
})

export type QuerierV1FlameGraph = typeof QuerierV1FlameGraphSchema.infer

export const QuerierV1HeatmapQueryTypeSchema = type(
  "'HEATMAP_QUERY_TYPE_UNSPECIFIED' | 'HEATMAP_QUERY_TYPE_INDIVIDUAL' | 'HEATMAP_QUERY_TYPE_SPAN'",
)

export type QuerierV1HeatmapQueryType = typeof QuerierV1HeatmapQueryTypeSchema.infer

export const QuerierV1PprofProfileSchema = type({
  'profile?': GoogleV1ProfileSchema,
  '+': 'reject',
}).describe('PprofProfile contains pprof output and related response metadata.')

export type QuerierV1PprofProfile = typeof QuerierV1PprofProfileSchema.infer

export const QuerierV1ProfileTypesRequestSchema = type({
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
    ),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
    ),
  '+': 'reject',
})

export type QuerierV1ProfileTypesRequest = typeof QuerierV1ProfileTypesRequestSchema.infer

export const TypesV1ProfileTypeSchema = type({
  'ID?': 'string',
  'name?': 'string',
  'sampleType?': 'string',
  'sampleUnit?': 'string',
  'periodType?': 'string',
  'periodUnit?': 'string',
  '+': 'reject',
})

export type TypesV1ProfileType = typeof TypesV1ProfileTypeSchema.infer

export const QuerierV1ProfileTypesResponseSchema = type({
  'profileTypes?': type(TypesV1ProfileTypeSchema).array(),
  '+': 'reject',
})

export type QuerierV1ProfileTypesResponse = typeof QuerierV1ProfileTypesResponseSchema.infer

export const QuerierV1QueryAnomaliesRequestSchema = type({
  'profileTypeID?': type('string').describe(
    'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
  ),
  'labelSelector?': type('string').describe('Label selector string'),
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'anomalyTypes?': type(QuerierV1AnomalyTypeSchema)
    .array()
    .describe('Which anomaly sources to consult.'),
  'timeSeries?': type(QuerierV1AnomalyTimeSeriesRequestSchema)
    .or('null')
    .describe(
      'Required when ANOMALY_TYPE_TIME_SERIES is requested; there is no default step.\n Ignored when ANOMALY_TYPE_TIME_SERIES is not requested.',
    ),
  '+': 'reject',
})

export type QuerierV1QueryAnomaliesRequest = typeof QuerierV1QueryAnomaliesRequestSchema.infer

export const TypesV1LabelPairSchema = type({
  'name?': type('string').describe('Label name'),
  'value?': type('string').describe('Label value'),
  '+': 'reject',
})

export type TypesV1LabelPair = typeof TypesV1LabelPairSchema.infer

export const QuerierV1StacktraceAnomalySchema = type({
  'profileId?': type('string').describe('Profile ID (UUID).'),
  'timestamp?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe("Milliseconds since epoch: the profile's own timestamp."),
  'labels?': type(TypesV1LabelPairSchema)
    .array()
    .describe(
      "The profile's own labels (e.g. pod, instance), same convention as\n types.v1.Exemplar.labels.",
    ),
  'score?': type('number').describe("The anomaly source's score for this profile."),
  '+': 'reject',
})

export type QuerierV1StacktraceAnomaly = typeof QuerierV1StacktraceAnomalySchema.infer

export const QuerierV1TimeSeriesAnomalyTypeSchema = type(
  "'TIME_SERIES_ANOMALY_TYPE_UNSPECIFIED' | 'TIME_SERIES_ANOMALY_TYPE_SPIKE' | 'TIME_SERIES_ANOMALY_TYPE_DROP' | 'TIME_SERIES_ANOMALY_TYPE_INCREASE' | 'TIME_SERIES_ANOMALY_TYPE_DECREASE'",
)

export type QuerierV1TimeSeriesAnomalyType = typeof QuerierV1TimeSeriesAnomalyTypeSchema.infer

export const QuerierV1TimeSeriesAnomalySchema = type({
  'type?': QuerierV1TimeSeriesAnomalyTypeSchema,
  'labels?': type(TypesV1LabelPairSchema).array(),
  'timestampStart?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'timestampEnd?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'timestampPeak?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'baseline?': 'number',
  'peakValue?': 'number',
  'relativeChange?': 'number',
  'score?': type('number').describe(
    'Statistical anomaly score relative to pre-event baseline variability.',
  ),
  'priorityScore?': type('number').describe(
    'Statistical score weighted by resource usage relative to the largest input\n series (including series without anomalies). Used to rank series for limits.\n Usage is the sum of non-negative finite buckets across the selected window.',
  ),
  '+': 'reject',
})

export type QuerierV1TimeSeriesAnomaly = typeof QuerierV1TimeSeriesAnomalySchema.infer

export const QuerierV1QueryAnomaliesResponseSchema = type({
  'stacktraceAnomalies?': type(QuerierV1StacktraceAnomalySchema)
    .array()
    .describe(
      'Profiles flagged by the stacktrace anomaly source and confirmed present for the given\n label selector and time range. Populated when ANOMALY_TYPE_STACKTRACE is requested.',
    ),
  'timeSeriesAnomalies?': type(QuerierV1TimeSeriesAnomalySchema)
    .array()
    .describe(
      'Detected time-series changes, populated when ANOMALY_TYPE_TIME_SERIES is requested.',
    ),
  '+': 'reject',
})

export type QuerierV1QueryAnomaliesResponse = typeof QuerierV1QueryAnomaliesResponseSchema.infer

export const TypesV1ExemplarTypeSchema = type(
  "'EXEMPLAR_TYPE_UNSPECIFIED' | 'EXEMPLAR_TYPE_NONE' | 'EXEMPLAR_TYPE_INDIVIDUAL' | 'EXEMPLAR_TYPE_SPAN'",
)

export type TypesV1ExemplarType = typeof TypesV1ExemplarTypeSchema.infer

export const QuerierV1SelectHeatmapRequestSchema = type({
  'profileTypeID?': type('string').describe(
    'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
  ),
  'labelSelector?': type('string').describe('Label selector string'),
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'step?': type('number').describe('Query resolution step width in seconds'),
  'groupBy?': type('string[]').describe('Group by labels'),
  'queryType?': QuerierV1HeatmapQueryTypeSchema.describe(
    'Query type: individual profiles or span profiles',
  ),
  'exemplarType?': TypesV1ExemplarTypeSchema.describe(
    'Type of exemplars to include in the response. Needs to matching query_type or be NONE',
  ),
  'limit?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .or('null')
    .describe('Select the top N series by total value.'),
  '+': 'reject',
})

export type QuerierV1SelectHeatmapRequest = typeof QuerierV1SelectHeatmapRequestSchema.infer

export const TypesV1ExemplarSchema = type({
  'timestamp?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch when the profile was captured.'),
  'profileId?': type('string').describe('Unique identifier for the profile (UUID).'),
  'spanId?': type('string').describe('Span ID if this profile was split by span during ingestion.'),
  'value?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).'),
  'labels?': type(TypesV1LabelPairSchema)
    .array()
    .describe(
      'Labels specific to this exemplar (e.g., pod name, node name). When an exemplar\n label overlaps with the series label, it is not included here.',
    ),
  'traceId?': type('string').describe(
    'Trace ID associated with the span, encoded as 32 lowercase hexadecimal characters.',
  ),
  '+': 'reject',
}).describe(
  'Exemplar represents metadata for an individual profile sample.\n Exemplars allow users to drill down from aggregated timeline views\n to specific profile instances.',
)

export type TypesV1Exemplar = typeof TypesV1ExemplarSchema.infer

export const TypesV1HeatmapSlotSchema = type({
  'timestamp?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'Milliseconds unix timestamp of the right edge (x_max) of this slot.\n The slot covers the half-open interval (timestamp - step, timestamp].',
    ),
  'yMin?': type('number[]').describe('Minimum y value'),
  'counts?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('How many matches'),
  'exemplars?': type(TypesV1ExemplarSchema).array().describe('Provide exemplars'),
  '+': 'reject',
})

export type TypesV1HeatmapSlot = typeof TypesV1HeatmapSlotSchema.infer

export const TypesV1HeatmapSeriesSchema = type({
  'labels?': type(TypesV1LabelPairSchema).array(),
  'slots?': type(TypesV1HeatmapSlotSchema).array(),
  '+': 'reject',
})

export type TypesV1HeatmapSeries = typeof TypesV1HeatmapSeriesSchema.infer

export const QuerierV1SelectHeatmapResponseSchema = type({
  'series?': type(TypesV1HeatmapSeriesSchema).array(),
  '+': 'reject',
})

export type QuerierV1SelectHeatmapResponse = typeof QuerierV1SelectHeatmapResponseSchema.infer

export const QuerierV1SelectMergeProfileRequestSchema = type({
  'profileTypeID?': type('string').describe(
    'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
  ),
  'labelSelector?': type('string').describe('Label selector string'),
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'maxNodes?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .or('null')
    .describe("Limit the nodes returned to only show the node with the max_node's biggest\n total"),
  'stackTraceSelector?': type(TypesV1StackTraceSelectorSchema)
    .or('null')
    .describe('Select stack traces that match the provided selector.'),
  'profileIdSelector?': type('string[]').describe('List of Profile UUIDs to query'),
  'traceIdSelector?': type('string[]').describe(
    'List of trace IDs (32 hex characters, 128-bit) to filter samples by.',
  ),
  '+': 'reject',
})

export type QuerierV1SelectMergeProfileRequest =
  typeof QuerierV1SelectMergeProfileRequestSchema.infer

export const QuerierV1SelectMergeSpanProfileRequestSchema = type({
  'profileTypeID?': type('string').describe(
    'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
  ),
  'labelSelector?': type('string').describe('Label selector string'),
  'spanSelector?': type('string[]').describe('List of Span IDs to query'),
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'maxNodes?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .or('null')
    .describe("Limit the nodes returned to only show the node with the max_node's biggest\n total"),
  'format?': QuerierV1ProfileFormatSchema.describe(
    'Profile format specifies the format of profile to be returned.\n If not specified, the profile will be returned in flame graph format.',
  ),
  '+': 'reject',
})

export type QuerierV1SelectMergeSpanProfileRequest =
  typeof QuerierV1SelectMergeSpanProfileRequestSchema.infer

export const QuerierV1SelectMergeSpanProfileResponseSchema = type({
  'flamegraph?': QuerierV1FlameGraphSchema,
  'tree?': type('string').describe('Pyroscope tree bytes.'),
  '+': 'reject',
})

export type QuerierV1SelectMergeSpanProfileResponse =
  typeof QuerierV1SelectMergeSpanProfileResponseSchema.infer

export const QuerierV1SelectMergeStacktracesResponseSchema = type({
  'flamegraph?': QuerierV1FlameGraphSchema,
  'tree?': type('string').describe('Pyroscope tree bytes.'),
  'dot?': type('string').describe('DOT graph representation.'),
  'async?': type(QuerierV1AsyncQueryResponseSchema)
    .or('null')
    .describe('(experimental) Used for responding to async queries.'),
  'pprof?': QuerierV1PprofProfileSchema.describe('Profile in pprof format.'),
  '+': 'reject',
})

export type QuerierV1SelectMergeStacktracesResponse =
  typeof QuerierV1SelectMergeStacktracesResponseSchema.infer

export const TypesV1TimeSeriesAggregationTypeSchema = type(
  "'TIME_SERIES_AGGREGATION_TYPE_SUM' | 'TIME_SERIES_AGGREGATION_TYPE_AVERAGE'",
)

export type TypesV1TimeSeriesAggregationType = typeof TypesV1TimeSeriesAggregationTypeSchema.infer

export const QuerierV1SelectSeriesRequestSchema = type({
  'profileTypeID?': type('string').describe(
    'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
  ),
  'labelSelector?': type('string').describe('Label selector string'),
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'groupBy?': 'string[]',
  'step?': 'number',
  'aggregation?': type(TypesV1TimeSeriesAggregationTypeSchema)
    .or('null')
    .describe('Query resolution step width in seconds'),
  'stackTraceSelector?': type(TypesV1StackTraceSelectorSchema)
    .or('null')
    .describe('Select stack traces that match the provided selector.'),
  'limit?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .or('null')
    .describe('Select the top N series by total value.'),
  'exemplarType?': TypesV1ExemplarTypeSchema.describe(
    'Type of exemplars to include in the response.',
  ),
  '+': 'reject',
})

export type QuerierV1SelectSeriesRequest = typeof QuerierV1SelectSeriesRequestSchema.infer

export const TypesV1ProfileAnnotationSchema = type({
  'key?': type('string').describe('Annotation key [hidden]'),
  'value?': type('string').describe('Annotation value [hidden]'),
  '+': 'reject',
}).describe(
  "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
)

export type TypesV1ProfileAnnotation = typeof TypesV1ProfileAnnotationSchema.infer

export const TypesV1PointSchema = type({
  'value?': 'number',
  'timestamp?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds unix timestamp'),
  'annotations?': type(TypesV1ProfileAnnotationSchema).array(),
  'exemplars?': type(TypesV1ExemplarSchema)
    .array()
    .describe(
      'Exemplars are samples of individual profiles that contributed to this aggregated point',
    ),
  '+': 'reject',
})

export type TypesV1Point = typeof TypesV1PointSchema.infer

export const TypesV1SeriesSchema = type({
  'labels?': type(TypesV1LabelPairSchema).array(),
  'points?': type(TypesV1PointSchema).array(),
  '+': 'reject',
})

export type TypesV1Series = typeof TypesV1SeriesSchema.infer

export const QuerierV1SelectSeriesResponseSchema = type({
  'series?': type(TypesV1SeriesSchema).array(),
  '+': 'reject',
})

export type QuerierV1SelectSeriesResponse = typeof QuerierV1SelectSeriesResponseSchema.infer

export const QuerierV1SeriesRequestSchema = type({
  'matchers?': type('string[]').describe('List of label selector to apply to the result.'),
  'labelNames?': type('string[]').describe(
    'List of label_names to request. If empty will return all label names in the\n result.',
  ),
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
    ),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('queried.'),
  '+': 'reject',
})

export type QuerierV1SeriesRequest = typeof QuerierV1SeriesRequestSchema.infer

export const TypesV1LabelsSchema = type({
  'labels?': type(TypesV1LabelPairSchema)
    .array()
    .describe('LabelPair is the key value pairs to identify the corresponding profile'),
  '+': 'reject',
})

export type TypesV1Labels = typeof TypesV1LabelsSchema.infer

export const QuerierV1SeriesResponseSchema = type({
  'labelsSet?': type(TypesV1LabelsSchema).array(),
  '+': 'reject',
})

export type QuerierV1SeriesResponse = typeof QuerierV1SeriesResponseSchema.infer

export const TypesV1GetProfileStatsRequestSchema = type({ '+': 'reject' })

export type TypesV1GetProfileStatsRequest = typeof TypesV1GetProfileStatsRequestSchema.infer

export const TypesV1GetProfileStatsResponseSchema = type({
  'dataIngested?': type('boolean').describe(
    'Whether we received any data at any time in the past.',
  ),
  'oldestProfileTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'newestProfileTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  '+': 'reject',
})

export type TypesV1GetProfileStatsResponse = typeof TypesV1GetProfileStatsResponseSchema.infer

export const TypesV1LabelNamesRequestSchema = type({
  'matchers?': type('string[]').describe('List of Label selectors'),
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Query from this point in time, given in Milliseconds since epoch.'),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Query to this point in time, given in Milliseconds since epoch.'),
  '+': 'reject',
})

export type TypesV1LabelNamesRequest = typeof TypesV1LabelNamesRequestSchema.infer

export const TypesV1LabelNamesResponseSchema = type({ 'names?': 'string[]', '+': 'reject' })

export type TypesV1LabelNamesResponse = typeof TypesV1LabelNamesResponseSchema.infer

export const TypesV1LabelValuesRequestSchema = type({
  'name?': type('string').describe('Name of the label'),
  'matchers?': type('string[]').describe('List of Label selectors'),
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Query from this point in time, given in Milliseconds since epoch.'),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Query to this point in time, given in Milliseconds since epoch.'),
  '+': 'reject',
})

export type TypesV1LabelValuesRequest = typeof TypesV1LabelValuesRequestSchema.infer

export const TypesV1LabelValuesResponseSchema = type({ 'names?': 'string[]', '+': 'reject' })

export type TypesV1LabelValuesResponse = typeof TypesV1LabelValuesResponseSchema.infer

export const postQuerierV1QuerierServiceAnalyzeQueryHandler = defineHandler({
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
  json: { '~standard': QuerierV1AnalyzeQueryRequestSchema['~standard'] },
  response: { '~standard': QuerierV1AnalyzeQueryResponseSchema['~standard'] },
})

export const postQuerierV1QuerierServiceDiffHandler = defineHandler({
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
  json: { '~standard': QuerierV1DiffRequestSchema['~standard'] },
  response: { '~standard': QuerierV1DiffResponseSchema['~standard'] },
})

export const postQuerierV1QuerierServiceGetProfileStatsHandler = defineHandler({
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
  json: { '~standard': TypesV1GetProfileStatsRequestSchema['~standard'] },
  response: { '~standard': TypesV1GetProfileStatsResponseSchema['~standard'] },
})

export const postQuerierV1QuerierServiceLabelNamesHandler = defineHandler({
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
  json: { '~standard': TypesV1LabelNamesRequestSchema['~standard'] },
  response: { '~standard': TypesV1LabelNamesResponseSchema['~standard'] },
})

export const postQuerierV1QuerierServiceLabelValuesHandler = defineHandler({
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
  json: { '~standard': TypesV1LabelValuesRequestSchema['~standard'] },
  response: { '~standard': TypesV1LabelValuesResponseSchema['~standard'] },
})

export const postQuerierV1QuerierServiceProfileTypesHandler = defineHandler({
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
  json: { '~standard': QuerierV1ProfileTypesRequestSchema['~standard'] },
  response: { '~standard': QuerierV1ProfileTypesResponseSchema['~standard'] },
})

export const postQuerierV1QuerierServiceQueryAnomaliesHandler = defineHandler({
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
  json: { '~standard': QuerierV1QueryAnomaliesRequestSchema['~standard'] },
  response: { '~standard': QuerierV1QueryAnomaliesResponseSchema['~standard'] },
})

export const postQuerierV1QuerierServiceSelectHeatmapHandler = defineHandler({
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
  json: { '~standard': QuerierV1SelectHeatmapRequestSchema['~standard'] },
  response: { '~standard': QuerierV1SelectHeatmapResponseSchema['~standard'] },
})

export const postQuerierV1QuerierServiceSelectMergeProfileHandler = defineHandler({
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
  json: { '~standard': QuerierV1SelectMergeProfileRequestSchema['~standard'] },
  response: { '~standard': GoogleV1ProfileSchema['~standard'] },
})

export const postQuerierV1QuerierServiceSelectMergeSpanProfileHandler = defineHandler({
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
  json: { '~standard': QuerierV1SelectMergeSpanProfileRequestSchema['~standard'] },
  response: { '~standard': QuerierV1SelectMergeSpanProfileResponseSchema['~standard'] },
})

export const postQuerierV1QuerierServiceSelectMergeStacktracesHandler = defineHandler({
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
  json: { '~standard': QuerierV1SelectMergeStacktracesRequestSchema['~standard'] },
  response: { '~standard': QuerierV1SelectMergeStacktracesResponseSchema['~standard'] },
})

export const postQuerierV1QuerierServiceSelectSeriesHandler = defineHandler({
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
  json: { '~standard': QuerierV1SelectSeriesRequestSchema['~standard'] },
  response: { '~standard': QuerierV1SelectSeriesResponseSchema['~standard'] },
})

export const postQuerierV1QuerierServiceSeriesHandler = defineHandler({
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
  json: { '~standard': QuerierV1SeriesRequestSchema['~standard'] },
  response: { '~standard': QuerierV1SeriesResponseSchema['~standard'] },
})
