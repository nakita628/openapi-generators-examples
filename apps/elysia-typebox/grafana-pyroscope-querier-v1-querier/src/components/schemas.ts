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

export const GoogleV1FunctionSchema = t.Object(
  {
    id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'id',
          description: 'Unique nonzero id for the function.',
        }),
        t.String({ title: 'id', description: 'Unique nonzero id for the function.' }),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'name',
          description:
            'Name of the function, in human-readable form if available. Index into string table',
        }),
        t.String({
          title: 'name',
          description:
            'Name of the function, in human-readable form if available. Index into string table',
        }),
      ]),
    ),
    systemName: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'system_name',
          description:
            'Name of the function, as identified by the system.\n For instance, it can be a C++ mangled name. Index into string table',
        }),
        t.String({
          title: 'system_name',
          description:
            'Name of the function, as identified by the system.\n For instance, it can be a C++ mangled name. Index into string table',
        }),
      ]),
    ),
    filename: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'filename',
          description: 'Source file containing the function. Index into string table',
        }),
        t.String({
          title: 'filename',
          description: 'Source file containing the function. Index into string table',
        }),
      ]),
    ),
    startLine: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'start_line',
          description: 'Line number in source file.',
        }),
        t.String({ title: 'start_line', description: 'Line number in source file.' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Function' },
)

export const GoogleV1LabelSchema = t.Object(
  {
    key: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'key',
          description: 'Index into string table',
        }),
        t.String({ title: 'key', description: 'Index into string table' }),
      ]),
    ),
    str: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'str',
          description: 'At most one of the following must be present Index into string table',
        }),
        t.String({
          title: 'str',
          description: 'At most one of the following must be present Index into string table',
        }),
      ]),
    ),
    num: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'num' }),
        t.String({ title: 'num' }),
      ]),
    ),
    numUnit: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'num_unit',
          description:
            'Should only be present when num is present.\n Specifies the units of num.\n Use arbitrary string (for example, "requests") as a custom count unit.\n If no unit is specified, consumer may apply heuristic to deduce the unit.\n Consumers may also  interpret units like "bytes" and "kilobytes" as memory\n units and units like "seconds" and "nanoseconds" as time units,\n and apply appropriate unit conversions to these. Index into string table',
        }),
        t.String({
          title: 'num_unit',
          description:
            'Should only be present when num is present.\n Specifies the units of num.\n Use arbitrary string (for example, "requests") as a custom count unit.\n If no unit is specified, consumer may apply heuristic to deduce the unit.\n Consumers may also  interpret units like "bytes" and "kilobytes" as memory\n units and units like "seconds" and "nanoseconds" as time units,\n and apply appropriate unit conversions to these. Index into string table',
        }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Label' },
)

export const GoogleV1LineSchema = t.Object(
  {
    functionId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'function_id',
          description: 'The id of the corresponding profile.Function for this line.',
        }),
        t.String({
          title: 'function_id',
          description: 'The id of the corresponding profile.Function for this line.',
        }),
      ]),
    ),
    line: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'line',
          description: 'Line number in source code.',
        }),
        t.String({ title: 'line', description: 'Line number in source code.' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Line' },
)

export const GoogleV1LocationSchema = t.Object(
  {
    id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'id',
          description:
            'Unique nonzero id for the location.  A profile could use\n instruction addresses or any integer sequence as ids.',
        }),
        t.String({
          title: 'id',
          description:
            'Unique nonzero id for the location.  A profile could use\n instruction addresses or any integer sequence as ids.',
        }),
      ]),
    ),
    mappingId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'mapping_id',
          description:
            'The id of the corresponding profile.Mapping for this location.\n It can be unset if the mapping is unknown or not applicable for\n this profile type.',
        }),
        t.String({
          title: 'mapping_id',
          description:
            'The id of the corresponding profile.Mapping for this location.\n It can be unset if the mapping is unknown or not applicable for\n this profile type.',
        }),
      ]),
    ),
    address: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'address',
          description:
            'The instruction address for this location, if available.  It\n should be within [Mapping.memory_start...Mapping.memory_limit]\n for the corresponding mapping. A non-leaf address may be in the\n middle of a call instruction. It is up to display tools to find\n the beginning of the instruction if necessary.',
        }),
        t.String({
          title: 'address',
          description:
            'The instruction address for this location, if available.  It\n should be within [Mapping.memory_start...Mapping.memory_limit]\n for the corresponding mapping. A non-leaf address may be in the\n middle of a call instruction. It is up to display tools to find\n the beginning of the instruction if necessary.',
        }),
      ]),
    ),
    line: t.Optional(
      t.Array(GoogleV1LineSchema, {
        title: 'line',
        description:
          'Multiple line indicates this location has inlined functions,\n where the last entry represents the caller into which the\n preceding entries were inlined.\n\n E.g., if memcpy() is inlined into printf:\n    line[0].function_name == "memcpy"\n    line[1].function_name == "printf"',
      }),
    ),
    isFolded: t.Optional(
      t.Boolean({
        title: 'is_folded',
        description:
          "Provides an indication that multiple symbols map to this location's\n address, for example due to identical code folding by the linker. In that\n case the line information above represents one of the multiple\n symbols. This field must be recomputed when the symbolization state of the\n profile changes.",
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Location',
    description: 'Describes function and line table debug information.',
  },
)

export const GoogleV1MappingSchema = t.Object(
  {
    id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'id',
          description: 'Unique nonzero id for the mapping.',
        }),
        t.String({ title: 'id', description: 'Unique nonzero id for the mapping.' }),
      ]),
    ),
    memoryStart: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'memory_start',
          description: 'Address at which the binary (or DLL) is loaded into memory.',
        }),
        t.String({
          title: 'memory_start',
          description: 'Address at which the binary (or DLL) is loaded into memory.',
        }),
      ]),
    ),
    memoryLimit: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'memory_limit',
          description: 'The limit of the address range occupied by this mapping.',
        }),
        t.String({
          title: 'memory_limit',
          description: 'The limit of the address range occupied by this mapping.',
        }),
      ]),
    ),
    fileOffset: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'file_offset',
          description: 'Offset in the binary that corresponds to the first mapped address.',
        }),
        t.String({
          title: 'file_offset',
          description: 'Offset in the binary that corresponds to the first mapped address.',
        }),
      ]),
    ),
    filename: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'filename',
          description:
            'The object this entry is loaded from.  This can be a filename on\n disk for the main binary and shared libraries, or virtual\n abstractions like "[vdso]". Index into string table',
        }),
        t.String({
          title: 'filename',
          description:
            'The object this entry is loaded from.  This can be a filename on\n disk for the main binary and shared libraries, or virtual\n abstractions like "[vdso]". Index into string table',
        }),
      ]),
    ),
    buildId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'build_id',
          description:
            'A string that uniquely identifies a particular program version\n with high probability. E.g., for binaries generated by GNU tools,\n it could be the contents of the .note.gnu.build-id field. Index into string table',
        }),
        t.String({
          title: 'build_id',
          description:
            'A string that uniquely identifies a particular program version\n with high probability. E.g., for binaries generated by GNU tools,\n it could be the contents of the .note.gnu.build-id field. Index into string table',
        }),
      ]),
    ),
    hasFunctions: t.Optional(
      t.Boolean({
        title: 'has_functions',
        description: 'The following fields indicate the resolution of symbolic info.',
      }),
    ),
    hasFilenames: t.Optional(t.Boolean({ title: 'has_filenames' })),
    hasLineNumbers: t.Optional(t.Boolean({ title: 'has_line_numbers' })),
    hasInlineFrames: t.Optional(t.Boolean({ title: 'has_inline_frames' })),
  },
  { additionalProperties: false, title: 'Mapping' },
)

export const GoogleV1ValueTypeSchema = t.Object(
  {
    type: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'type',
          description: 'Index into string table.',
        }),
        t.String({ title: 'type', description: 'Index into string table.' }),
      ]),
    ),
    unit: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'unit',
          description: 'Index into string table.',
        }),
        t.String({ title: 'unit', description: 'Index into string table.' }),
      ]),
    ),
  },
  {
    additionalProperties: false,
    title: 'ValueType',
    description: 'ValueType describes the semantics and measurement units of a value.',
  },
)

export const GoogleV1SampleSchema = t.Object(
  {
    locationId: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'location_id',
        description:
          'The ids recorded here correspond to a Profile.location.id.\n The leaf is at location_id[0].',
      }),
    ),
    value: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'value',
        description:
          'The type and unit of each value is defined by the corresponding\n entry in Profile.sample_type. All samples must have the same\n number of values, the same as the length of Profile.sample_type.\n When aggregating multiple samples into a single sample, the\n result has a list of values that is the element-wise sum of the\n lists of the originals.',
      }),
    ),
    label: t.Optional(
      t.Array(GoogleV1LabelSchema, {
        title: 'label',
        description:
          'label includes additional context for this sample. It can include\n things like a thread id, allocation size, etc',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Sample',
    description:
      'Each Sample records values encountered in some program\n context. The program context is typically a stack trace, perhaps\n augmented with auxiliary information like the thread-id, some\n indicator of a higher level request being handled etc.',
  },
)

export const GoogleV1ProfileSchema = t.Object(
  {
    sampleType: t.Optional(
      t.Array(GoogleV1ValueTypeSchema, {
        title: 'sample_type',
        description:
          'A description of the samples associated with each Sample.value.\n For a cpu profile this might be:\n   [["cpu","nanoseconds"]] or [["wall","seconds"]] or [["syscall","count"]]\n For a heap profile, this might be:\n   [["allocations","count"], ["space","bytes"]],\n If one of the values represents the number of events represented\n by the sample, by convention it should be at index 0 and use\n sample_type.unit == "count".',
      }),
    ),
    sample: t.Optional(
      t.Array(GoogleV1SampleSchema, {
        title: 'sample',
        description: 'The set of samples recorded in this profile.',
      }),
    ),
    mapping: t.Optional(
      t.Array(GoogleV1MappingSchema, {
        title: 'mapping',
        description:
          'Mapping from address ranges to the image/binary/library mapped\n into that address range.  mapping[0] will be the main binary.',
      }),
    ),
    location: t.Optional(
      t.Array(GoogleV1LocationSchema, {
        title: 'location',
        description: 'Useful program location',
      }),
    ),
    function: t.Optional(
      t.Array(GoogleV1FunctionSchema, {
        title: 'function',
        description: 'Functions referenced by locations',
      }),
    ),
    stringTable: t.Optional(
      t.Array(t.String(), {
        title: 'string_table',
        description:
          'A common table for strings referenced by various messages.\n string_table[0] must always be "".',
      }),
    ),
    dropFrames: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'drop_frames',
          description:
            'frames with Function.function_name fully matching the following\n regexp will be dropped from the samples, along with their successors. Index into string table.',
        }),
        t.String({
          title: 'drop_frames',
          description:
            'frames with Function.function_name fully matching the following\n regexp will be dropped from the samples, along with their successors. Index into string table.',
        }),
      ]),
    ),
    keepFrames: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'keep_frames',
          description:
            'frames with Function.function_name fully matching the following\n regexp will be kept, even if it matches drop_frames. Index into string table.',
        }),
        t.String({
          title: 'keep_frames',
          description:
            'frames with Function.function_name fully matching the following\n regexp will be kept, even if it matches drop_frames. Index into string table.',
        }),
      ]),
    ),
    timeNanos: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'time_nanos',
          description: 'Time of collection (UTC) represented as nanoseconds past the epoch.',
        }),
        t.String({
          title: 'time_nanos',
          description: 'Time of collection (UTC) represented as nanoseconds past the epoch.',
        }),
      ]),
    ),
    durationNanos: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'duration_nanos',
          description: 'Duration of the profile, if a duration makes sense.',
        }),
        t.String({
          title: 'duration_nanos',
          description: 'Duration of the profile, if a duration makes sense.',
        }),
      ]),
    ),
    periodType: t.Optional(GoogleV1ValueTypeSchema),
    period: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'period',
          description: 'The number of events between sampled occurrences.',
        }),
        t.String({
          title: 'period',
          description: 'The number of events between sampled occurrences.',
        }),
      ]),
    ),
    comment: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'comment',
        description: 'Freeform text associated to the profile. Indices into string table.',
      }),
    ),
    defaultSampleType: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'default_sample_type',
          description:
            'Index into the string table of the type of the preferred sample\n value. If unset, clients should default to the last sample value.',
        }),
        t.String({
          title: 'default_sample_type',
          description:
            'Index into the string table of the type of the preferred sample\n value. If unset, clients should default to the last sample value.',
        }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Profile' },
)

export const QuerierV1AnalyzeQueryRequestSchema = t.Object(
  {
    start: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'start' }),
        t.String({ title: 'start' }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'end' }),
        t.String({ title: 'end' }),
      ]),
    ),
    query: t.Optional(t.String({ title: 'query' })),
  },
  { additionalProperties: false, title: 'AnalyzeQueryRequest' },
)

export const QuerierV1QueryScopeSchema = t.Object(
  {
    componentType: t.Optional(
      t.String({
        title: 'component_type',
        description: 'a descriptive high level name of the component processing one part',
      }),
    ),
    componentCount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'component_count',
          description:
            'of the query (e.g., "short term storage") how many components of this type will process',
        }),
        t.String({
          title: 'component_count',
          description:
            'of the query (e.g., "short term storage") how many components of this type will process',
        }),
      ]),
    ),
    blockCount: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'block_count' }),
        t.String({ title: 'block_count' }),
      ]),
    ),
    seriesCount: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'series_count' }),
        t.String({ title: 'series_count' }),
      ]),
    ),
    profileCount: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'profile_count' }),
        t.String({ title: 'profile_count' }),
      ]),
    ),
    sampleCount: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'sample_count' }),
        t.String({ title: 'sample_count' }),
      ]),
    ),
    indexBytes: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'index_bytes' }),
        t.String({ title: 'index_bytes' }),
      ]),
    ),
    profileBytes: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'profile_bytes' }),
        t.String({ title: 'profile_bytes' }),
      ]),
    ),
    symbolBytes: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'symbol_bytes' }),
        t.String({ title: 'symbol_bytes' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'QueryScope' },
)

export const QuerierV1QueryImpactSchema = t.Object(
  {
    totalBytesInTimeRange: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'total_bytes_in_time_range',
        }),
        t.String({ title: 'total_bytes_in_time_range' }),
      ]),
    ),
    totalQueriedSeries: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'total_queried_series' }),
        t.String({ title: 'total_queried_series' }),
      ]),
    ),
    deduplicationNeeded: t.Optional(t.Boolean({ title: 'deduplication_needed' })),
  },
  { additionalProperties: false, title: 'QueryImpact' },
)

export const QuerierV1AnalyzeQueryResponseSchema = t.Object(
  {
    queryScopes: t.Optional(
      t.Array(QuerierV1QueryScopeSchema, {
        title: 'query_scopes',
        description: 'detailed view of what the query will require',
      }),
    ),
    queryImpact: t.Optional(QuerierV1QueryImpactSchema),
  },
  { additionalProperties: false, title: 'AnalyzeQueryResponse' },
)

export const QuerierV1AnomalyTimeSeriesRequestSchema = t.Object(
  {
    groupBy: t.Optional(
      t.Array(t.String({ examples: [['pod']] }), {
        examples: [['pod']],
        title: 'group_by',
        description:
          'Labels used to group matching profiles into series.\n If empty, all matching profiles are aggregated into a single series.',
      }),
    ),
    step: t.Optional(
      t.Number({
        format: 'double',
        title: 'step',
        description:
          'Query resolution step width in seconds. Must be at least 0.001 (1 ms).\n Unset or zero is invalid; there is no default.',
      }),
    ),
    limit: t.Optional(
      t.Union([
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            title: 'limit',
            description:
              'Retain all anomalies from the top N series by highest event priority_score.\n If unset, zero, or negative, no limit is applied.',
          }),
          t.String({
            title: 'limit',
            description:
              'Retain all anomalies from the top N series by highest event priority_score.\n If unset, zero, or negative, no limit is applied.',
          }),
        ]),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'AnomalyTimeSeriesRequest' },
)

export const QuerierV1AnomalyTypeSchema = t.UnionEnum(
  ['ANOMALY_TYPE_UNSPECIFIED', 'ANOMALY_TYPE_STACKTRACE', 'ANOMALY_TYPE_TIME_SERIES'],
  { title: 'AnomalyType', default: undefined },
)

export const QuerierV1AsyncQueryTypeSchema = t.UnionEnum(
  ['ASYNC_QUERY_TYPE_DISABLED', 'ASYNC_QUERY_TYPE_FORCE'],
  { title: 'AsyncQueryType', default: undefined },
)

export const QuerierV1AsyncQueryRequestSchema = t.Object(
  {
    requestId: t.Optional(
      t.String({ title: 'request_id', description: 'If set, this is a polling request.' }),
    ),
    type: t.Optional(QuerierV1AsyncQueryTypeSchema),
  },
  { additionalProperties: false, title: 'AsyncQueryRequest' },
)

export const QuerierV1AsyncQueryStatusSchema = t.UnionEnum(
  [
    'ASYNC_QUERY_STATUS_UNKNOWN',
    'ASYNC_QUERY_STATUS_IN_PROGRESS',
    'ASYNC_QUERY_STATUS_SUCCESS',
    'ASYNC_QUERY_STATUS_FAILURE',
  ],
  { title: 'AsyncQueryStatus', default: undefined },
)

export const QuerierV1AsyncQueryResponseSchema = t.Object(
  {
    requestId: t.Optional(t.String({ title: 'request_id', description: 'Id of the async query.' })),
    status: t.Optional(QuerierV1AsyncQueryStatusSchema),
    errorMessage: t.Optional(
      t.String({ title: 'error_message', description: 'Populated on FAILURE.' }),
    ),
  },
  { additionalProperties: false, title: 'AsyncQueryResponse' },
)

export const QuerierV1ProfileFormatSchema = t.UnionEnum(
  [
    'PROFILE_FORMAT_UNSPECIFIED',
    'PROFILE_FORMAT_FLAMEGRAPH',
    'PROFILE_FORMAT_TREE',
    'PROFILE_FORMAT_DOT',
    'PROFILE_FORMAT_PPROF',
  ],
  { title: 'ProfileFormat', default: undefined },
)

export const TypesV1LocationSchema = t.Object(
  { name: t.Optional(t.String({ title: 'name' })) },
  { additionalProperties: false, title: 'Location' },
)

export const TypesV1GoPGOSchema = t.Object(
  {
    keepLocations: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'keep_locations',
        description: 'Specifies the number of leaf locations to keep.',
      }),
    ),
    aggregateCallees: t.Optional(
      t.Boolean({
        title: 'aggregate_callees',
        description:
          'Aggregate callees causes the leaf location line number to be ignored,\n thus aggregating all callee samples (but not callers).',
      }),
    ),
  },
  { additionalProperties: false, title: 'GoPGO' },
)

export const TypesV1StackTraceSelectorSchema = t.Object(
  {
    callSite: t.Optional(
      t.Array(TypesV1LocationSchema, {
        title: 'call_site',
        description:
          'Stack trace of the call site. Root at call_site[0].\n Only stack traces having the prefix provided will be selected.\n If empty, the filter is ignored.',
      }),
    ),
    goPgo: t.Optional(TypesV1GoPGOSchema),
  },
  {
    additionalProperties: false,
    title: 'StackTraceSelector',
    description: 'StackTraceSelector is used for filtering stack traces by locations.',
  },
)

export const QuerierV1SelectMergeStacktracesRequestSchema = t.Object(
  {
    profileTypeID: t.Optional(
      t.String({
        examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
        title: 'profile_typeID',
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      }),
    ),
    labelSelector: t.Optional(
      t.String({
        examples: ['{namespace="my-namespace"}'],
        title: 'label_selector',
        description: 'Label selector string',
      }),
    ),
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676282400000'],
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676282400000'],
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676289600000'],
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676289600000'],
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
      ]),
    ),
    maxNodes: t.Optional(
      t.Union([
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            title: 'max_nodes',
            description:
              "Limit the nodes returned to only show the node with the max_node's biggest\n total",
          }),
          t.String({
            title: 'max_nodes',
            description:
              "Limit the nodes returned to only show the node with the max_node's biggest\n total",
          }),
        ]),
        t.Null(),
      ]),
    ),
    format: t.Optional(QuerierV1ProfileFormatSchema),
    stackTraceSelector: t.Optional(TypesV1StackTraceSelectorSchema),
    profileIdSelector: t.Optional(
      t.Array(t.String({ examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']] }), {
        examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']],
        title: 'profile_id_selector',
        description: 'List of Profile UUIDs to query',
      }),
    ),
    async: t.Optional(QuerierV1AsyncQueryRequestSchema),
    traceIdSelector: t.Optional(
      t.Array(t.String({ examples: [['7c9e66797425440de944be07fc1f90ae']] }), {
        examples: [['7c9e66797425440de944be07fc1f90ae']],
        title: 'trace_id_selector',
        description: 'List of trace IDs (32 hex characters, 128-bit) to filter samples by.',
      }),
    ),
    spanSelector: t.Optional(
      t.Array(t.String({ examples: [['9a517183f26a089d', '5a4fe264a9c987fe']] }), {
        examples: [['9a517183f26a089d', '5a4fe264a9c987fe']],
        title: 'span_selector',
        description: 'List of span IDs (16 hex characters, 64-bit) to filter samples by.',
      }),
    ),
  },
  { additionalProperties: false, title: 'SelectMergeStacktracesRequest' },
)

export const QuerierV1DiffRequestSchema = t.Object(
  {
    left: t.Optional(QuerierV1SelectMergeStacktracesRequestSchema),
    right: t.Optional(QuerierV1SelectMergeStacktracesRequestSchema),
  },
  { additionalProperties: false, title: 'DiffRequest' },
)

export const QuerierV1LevelSchema = t.Object(
  {
    values: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'values',
      }),
    ),
  },
  { additionalProperties: false, title: 'Level' },
)

export const QuerierV1FlameGraphDiffSchema = t.Object(
  {
    names: t.Optional(t.Array(t.String(), { title: 'names' })),
    levels: t.Optional(t.Array(QuerierV1LevelSchema, { title: 'levels' })),
    total: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'total' }),
        t.String({ title: 'total' }),
      ]),
    ),
    maxSelf: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'max_self' }),
        t.String({ title: 'max_self' }),
      ]),
    ),
    leftTicks: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'leftTicks' }),
        t.String({ title: 'leftTicks' }),
      ]),
    ),
    rightTicks: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'rightTicks' }),
        t.String({ title: 'rightTicks' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'FlameGraphDiff' },
)

export const QuerierV1DiffResponseSchema = t.Object(
  { flamegraph: t.Optional(QuerierV1FlameGraphDiffSchema) },
  { additionalProperties: false, title: 'DiffResponse' },
)

export const QuerierV1FlameGraphSchema = t.Object(
  {
    names: t.Optional(t.Array(t.String(), { title: 'names' })),
    levels: t.Optional(t.Array(QuerierV1LevelSchema, { title: 'levels' })),
    total: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'total' }),
        t.String({ title: 'total' }),
      ]),
    ),
    maxSelf: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'max_self' }),
        t.String({ title: 'max_self' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'FlameGraph' },
)

export const QuerierV1HeatmapQueryTypeSchema = t.UnionEnum(
  ['HEATMAP_QUERY_TYPE_UNSPECIFIED', 'HEATMAP_QUERY_TYPE_INDIVIDUAL', 'HEATMAP_QUERY_TYPE_SPAN'],
  { title: 'HeatmapQueryType', default: undefined },
)

export const QuerierV1PprofProfileSchema = t.Object(
  { profile: t.Optional(GoogleV1ProfileSchema) },
  {
    additionalProperties: false,
    title: 'PprofProfile',
    description: 'PprofProfile contains pprof output and related response metadata.',
  },
)

export const QuerierV1ProfileTypesRequestSchema = t.Object(
  {
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676282400000'],
          title: 'start',
          description:
            'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        }),
        t.String({
          examples: ['1676282400000'],
          title: 'start',
          description:
            'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676289600000'],
          title: 'end',
          description:
            'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        }),
        t.String({
          examples: ['1676289600000'],
          title: 'end',
          description:
            'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'ProfileTypesRequest' },
)

export const TypesV1ProfileTypeSchema = t.Object(
  {
    ID: t.Optional(t.String({ title: 'ID' })),
    name: t.Optional(t.String({ title: 'name' })),
    sampleType: t.Optional(t.String({ title: 'sample_type' })),
    sampleUnit: t.Optional(t.String({ title: 'sample_unit' })),
    periodType: t.Optional(t.String({ title: 'period_type' })),
    periodUnit: t.Optional(t.String({ title: 'period_unit' })),
  },
  { additionalProperties: false, title: 'ProfileType' },
)

export const QuerierV1ProfileTypesResponseSchema = t.Object(
  { profileTypes: t.Optional(t.Array(TypesV1ProfileTypeSchema, { title: 'profile_types' })) },
  { additionalProperties: false, title: 'ProfileTypesResponse' },
)

export const QuerierV1QueryAnomaliesRequestSchema = t.Object(
  {
    profileTypeID: t.Optional(
      t.String({
        examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
        title: 'profile_typeID',
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      }),
    ),
    labelSelector: t.Optional(
      t.String({
        examples: ['{namespace="my-namespace"}'],
        title: 'label_selector',
        description: 'Label selector string',
      }),
    ),
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676282400000'],
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676282400000'],
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676289600000'],
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676289600000'],
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
      ]),
    ),
    anomalyTypes: t.Optional(
      t.Array(QuerierV1AnomalyTypeSchema, {
        title: 'anomaly_types',
        description: 'Which anomaly sources to consult.',
      }),
    ),
    timeSeries: t.Optional(QuerierV1AnomalyTimeSeriesRequestSchema),
  },
  { additionalProperties: false, title: 'QueryAnomaliesRequest' },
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

export const QuerierV1StacktraceAnomalySchema = t.Object(
  {
    profileId: t.Optional(t.String({ title: 'profile_id', description: 'Profile ID (UUID).' })),
    timestamp: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676282400000'],
          title: 'timestamp',
          description: "Milliseconds since epoch: the profile's own timestamp.",
        }),
        t.String({
          examples: ['1676282400000'],
          title: 'timestamp',
          description: "Milliseconds since epoch: the profile's own timestamp.",
        }),
      ]),
    ),
    labels: t.Optional(
      t.Array(TypesV1LabelPairSchema, {
        title: 'labels',
        description:
          "The profile's own labels (e.g. pod, instance), same convention as\n types.v1.Exemplar.labels.",
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'double',
        title: 'score',
        description: "The anomaly source's score for this profile.",
      }),
    ),
  },
  { additionalProperties: false, title: 'StacktraceAnomaly' },
)

export const QuerierV1TimeSeriesAnomalyTypeSchema = t.UnionEnum(
  [
    'TIME_SERIES_ANOMALY_TYPE_UNSPECIFIED',
    'TIME_SERIES_ANOMALY_TYPE_SPIKE',
    'TIME_SERIES_ANOMALY_TYPE_DROP',
    'TIME_SERIES_ANOMALY_TYPE_INCREASE',
    'TIME_SERIES_ANOMALY_TYPE_DECREASE',
  ],
  { title: 'TimeSeriesAnomalyType', default: undefined },
)

export const QuerierV1TimeSeriesAnomalySchema = t.Object(
  {
    type: t.Optional(QuerierV1TimeSeriesAnomalyTypeSchema),
    labels: t.Optional(t.Array(TypesV1LabelPairSchema, { title: 'labels' })),
    timestampStart: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'timestamp_start',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'timestamp_start', description: 'Milliseconds since epoch.' }),
      ]),
    ),
    timestampEnd: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'timestamp_end',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'timestamp_end', description: 'Milliseconds since epoch.' }),
      ]),
    ),
    timestampPeak: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'timestamp_peak',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'timestamp_peak', description: 'Milliseconds since epoch.' }),
      ]),
    ),
    baseline: t.Optional(t.Number({ format: 'double', title: 'baseline' })),
    peakValue: t.Optional(t.Number({ format: 'double', title: 'peak_value' })),
    relativeChange: t.Optional(t.Number({ format: 'double', title: 'relative_change' })),
    score: t.Optional(
      t.Number({
        format: 'double',
        title: 'score',
        description: 'Statistical anomaly score relative to pre-event baseline variability.',
      }),
    ),
    priorityScore: t.Optional(
      t.Number({
        format: 'double',
        title: 'priority_score',
        description:
          'Statistical score weighted by resource usage relative to the largest input\n series (including series without anomalies). Used to rank series for limits.\n Usage is the sum of non-negative finite buckets across the selected window.',
      }),
    ),
  },
  { additionalProperties: false, title: 'TimeSeriesAnomaly' },
)

export const QuerierV1QueryAnomaliesResponseSchema = t.Object(
  {
    stacktraceAnomalies: t.Optional(
      t.Array(QuerierV1StacktraceAnomalySchema, {
        title: 'stacktrace_anomalies',
        description:
          'Profiles flagged by the stacktrace anomaly source and confirmed present for the given\n label selector and time range. Populated when ANOMALY_TYPE_STACKTRACE is requested.',
      }),
    ),
    timeSeriesAnomalies: t.Optional(
      t.Array(QuerierV1TimeSeriesAnomalySchema, {
        title: 'time_series_anomalies',
        description:
          'Detected time-series changes, populated when ANOMALY_TYPE_TIME_SERIES is requested.',
      }),
    ),
  },
  { additionalProperties: false, title: 'QueryAnomaliesResponse' },
)

export const TypesV1ExemplarTypeSchema = t.UnionEnum(
  [
    'EXEMPLAR_TYPE_UNSPECIFIED',
    'EXEMPLAR_TYPE_NONE',
    'EXEMPLAR_TYPE_INDIVIDUAL',
    'EXEMPLAR_TYPE_SPAN',
  ],
  { title: 'ExemplarType', default: undefined },
)

export const QuerierV1SelectHeatmapRequestSchema = t.Object(
  {
    profileTypeID: t.Optional(
      t.String({
        examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
        title: 'profile_typeID',
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      }),
    ),
    labelSelector: t.Optional(
      t.String({
        examples: ['{namespace="my-namespace"}'],
        title: 'label_selector',
        description: 'Label selector string',
      }),
    ),
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676282400000'],
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676282400000'],
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676289600000'],
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676289600000'],
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
      ]),
    ),
    step: t.Optional(
      t.Number({
        format: 'double',
        title: 'step',
        description: 'Query resolution step width in seconds',
      }),
    ),
    groupBy: t.Optional(
      t.Array(t.String({ examples: [['pod']] }), {
        examples: [['pod']],
        title: 'group_by',
        description: 'Group by labels',
      }),
    ),
    queryType: t.Optional(QuerierV1HeatmapQueryTypeSchema),
    exemplarType: t.Optional(TypesV1ExemplarTypeSchema),
    limit: t.Optional(
      t.Union([
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            title: 'limit',
            description: 'Select the top N series by total value.',
          }),
          t.String({ title: 'limit', description: 'Select the top N series by total value.' }),
        ]),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'SelectHeatmapRequest' },
)

export const TypesV1ExemplarSchema = t.Object(
  {
    timestamp: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1730000023000'],
          title: 'timestamp',
          description: 'Milliseconds since epoch when the profile was captured.',
        }),
        t.String({
          examples: ['1730000023000'],
          title: 'timestamp',
          description: 'Milliseconds since epoch when the profile was captured.',
        }),
      ]),
    ),
    profileId: t.Optional(
      t.String({
        examples: ['7c9e6679-7425-40de-944b-e07fc1f90ae7'],
        title: 'profile_id',
        description: 'Unique identifier for the profile (UUID).',
      }),
    ),
    spanId: t.Optional(
      t.String({
        examples: ['00f067aa0ba902b7'],
        title: 'span_id',
        description: 'Span ID if this profile was split by span during ingestion.',
      }),
    ),
    value: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['2450000000'],
          title: 'value',
          description:
            'Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).',
        }),
        t.String({
          examples: ['2450000000'],
          title: 'value',
          description:
            'Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).',
        }),
      ]),
    ),
    labels: t.Optional(
      t.Array(TypesV1LabelPairSchema, {
        title: 'labels',
        description:
          'Labels specific to this exemplar (e.g., pod name, node name). When an exemplar\n label overlaps with the series label, it is not included here.',
      }),
    ),
    traceId: t.Optional(
      t.String({
        examples: ['4bf92f3577b34da6a3ce929d0e0e4736'],
        title: 'trace_id',
        description:
          'Trace ID associated with the span, encoded as 32 lowercase hexadecimal characters.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Exemplar',
    description:
      'Exemplar represents metadata for an individual profile sample.\n Exemplars allow users to drill down from aggregated timeline views\n to specific profile instances.',
  },
)

export const TypesV1HeatmapSlotSchema = t.Object(
  {
    timestamp: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'timestamp',
          description:
            'Milliseconds unix timestamp of the right edge (x_max) of this slot.\n The slot covers the half-open interval (timestamp - step, timestamp].',
        }),
        t.String({
          title: 'timestamp',
          description:
            'Milliseconds unix timestamp of the right edge (x_max) of this slot.\n The slot covers the half-open interval (timestamp - step, timestamp].',
        }),
      ]),
    ),
    yMin: t.Optional(
      t.Array(t.Number({ format: 'double' }), { title: 'y_min', description: 'Minimum y value' }),
    ),
    counts: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        title: 'counts',
        description: 'How many matches',
      }),
    ),
    exemplars: t.Optional(
      t.Array(TypesV1ExemplarSchema, { title: 'exemplars', description: 'Provide exemplars' }),
    ),
  },
  { additionalProperties: false, title: 'HeatmapSlot' },
)

export const TypesV1HeatmapSeriesSchema = t.Object(
  {
    labels: t.Optional(t.Array(TypesV1LabelPairSchema, { title: 'labels' })),
    slots: t.Optional(t.Array(TypesV1HeatmapSlotSchema, { title: 'slots' })),
  },
  { additionalProperties: false, title: 'HeatmapSeries' },
)

export const QuerierV1SelectHeatmapResponseSchema = t.Object(
  { series: t.Optional(t.Array(TypesV1HeatmapSeriesSchema, { title: 'series' })) },
  { additionalProperties: false, title: 'SelectHeatmapResponse' },
)

export const QuerierV1SelectMergeProfileRequestSchema = t.Object(
  {
    profileTypeID: t.Optional(
      t.String({
        examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
        title: 'profile_typeID',
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      }),
    ),
    labelSelector: t.Optional(
      t.String({
        examples: ['{namespace="my-namespace"}'],
        title: 'label_selector',
        description: 'Label selector string',
      }),
    ),
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676282400000'],
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676282400000'],
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676289600000'],
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676289600000'],
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
      ]),
    ),
    maxNodes: t.Optional(
      t.Union([
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            title: 'max_nodes',
            description:
              "Limit the nodes returned to only show the node with the max_node's biggest\n total",
          }),
          t.String({
            title: 'max_nodes',
            description:
              "Limit the nodes returned to only show the node with the max_node's biggest\n total",
          }),
        ]),
        t.Null(),
      ]),
    ),
    stackTraceSelector: t.Optional(TypesV1StackTraceSelectorSchema),
    profileIdSelector: t.Optional(
      t.Array(t.String({ examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']] }), {
        examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']],
        title: 'profile_id_selector',
        description: 'List of Profile UUIDs to query',
      }),
    ),
    traceIdSelector: t.Optional(
      t.Array(t.String({ examples: [['7c9e66797425440de944be07fc1f90ae']] }), {
        examples: [['7c9e66797425440de944be07fc1f90ae']],
        title: 'trace_id_selector',
        description: 'List of trace IDs (32 hex characters, 128-bit) to filter samples by.',
      }),
    ),
  },
  { additionalProperties: false, title: 'SelectMergeProfileRequest' },
)

export const QuerierV1SelectMergeSpanProfileRequestSchema = t.Object(
  {
    profileTypeID: t.Optional(
      t.String({
        examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
        title: 'profile_typeID',
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      }),
    ),
    labelSelector: t.Optional(
      t.String({
        examples: ['{namespace="my-namespace"}'],
        title: 'label_selector',
        description: 'Label selector string',
      }),
    ),
    spanSelector: t.Optional(
      t.Array(t.String({ examples: [['9a517183f26a089d', '5a4fe264a9c987fe']] }), {
        examples: [['9a517183f26a089d', '5a4fe264a9c987fe']],
        title: 'span_selector',
        description: 'List of Span IDs to query',
      }),
    ),
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676282400000'],
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676282400000'],
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676289600000'],
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676289600000'],
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
      ]),
    ),
    maxNodes: t.Optional(
      t.Union([
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            title: 'max_nodes',
            description:
              "Limit the nodes returned to only show the node with the max_node's biggest\n total",
          }),
          t.String({
            title: 'max_nodes',
            description:
              "Limit the nodes returned to only show the node with the max_node's biggest\n total",
          }),
        ]),
        t.Null(),
      ]),
    ),
    format: t.Optional(QuerierV1ProfileFormatSchema),
  },
  { additionalProperties: false, title: 'SelectMergeSpanProfileRequest' },
)

export const QuerierV1SelectMergeSpanProfileResponseSchema = t.Object(
  {
    flamegraph: t.Optional(QuerierV1FlameGraphSchema),
    tree: t.Optional(
      t.String({ format: 'byte', title: 'tree', description: 'Pyroscope tree bytes.' }),
    ),
  },
  { additionalProperties: false, title: 'SelectMergeSpanProfileResponse' },
)

export const QuerierV1SelectMergeStacktracesResponseSchema = t.Object(
  {
    flamegraph: t.Optional(QuerierV1FlameGraphSchema),
    tree: t.Optional(
      t.String({ format: 'byte', title: 'tree', description: 'Pyroscope tree bytes.' }),
    ),
    dot: t.Optional(t.String({ title: 'dot', description: 'DOT graph representation.' })),
    async: t.Optional(QuerierV1AsyncQueryResponseSchema),
    pprof: t.Optional(QuerierV1PprofProfileSchema),
  },
  { additionalProperties: false, title: 'SelectMergeStacktracesResponse' },
)

export const TypesV1TimeSeriesAggregationTypeSchema = t.UnionEnum(
  ['TIME_SERIES_AGGREGATION_TYPE_SUM', 'TIME_SERIES_AGGREGATION_TYPE_AVERAGE'],
  { title: 'TimeSeriesAggregationType', default: undefined },
)

export const QuerierV1SelectSeriesRequestSchema = t.Object(
  {
    profileTypeID: t.Optional(
      t.String({
        examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
        title: 'profile_typeID',
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      }),
    ),
    labelSelector: t.Optional(
      t.String({
        examples: ['{namespace="my-namespace"}'],
        title: 'label_selector',
        description: 'Label selector string',
      }),
    ),
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676282400000'],
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676282400000'],
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676289600000'],
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676289600000'],
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
      ]),
    ),
    groupBy: t.Optional(
      t.Array(t.String({ examples: [['pod']] }), { examples: [['pod']], title: 'group_by' }),
    ),
    step: t.Optional(t.Number({ format: 'double', title: 'step' })),
    aggregation: t.Optional(TypesV1TimeSeriesAggregationTypeSchema),
    stackTraceSelector: t.Optional(TypesV1StackTraceSelectorSchema),
    limit: t.Optional(
      t.Union([
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            title: 'limit',
            description: 'Select the top N series by total value.',
          }),
          t.String({ title: 'limit', description: 'Select the top N series by total value.' }),
        ]),
        t.Null(),
      ]),
    ),
    exemplarType: t.Optional(TypesV1ExemplarTypeSchema),
  },
  { additionalProperties: false, title: 'SelectSeriesRequest' },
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

export const TypesV1PointSchema = t.Object(
  {
    value: t.Optional(t.Number({ format: 'double', title: 'value' })),
    timestamp: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'timestamp',
          description: 'Milliseconds unix timestamp',
        }),
        t.String({ title: 'timestamp', description: 'Milliseconds unix timestamp' }),
      ]),
    ),
    annotations: t.Optional(t.Array(TypesV1ProfileAnnotationSchema, { title: 'annotations' })),
    exemplars: t.Optional(
      t.Array(TypesV1ExemplarSchema, {
        title: 'exemplars',
        description:
          'Exemplars are samples of individual profiles that contributed to this aggregated point',
      }),
    ),
  },
  { additionalProperties: false, title: 'Point' },
)

export const TypesV1SeriesSchema = t.Object(
  {
    labels: t.Optional(t.Array(TypesV1LabelPairSchema, { title: 'labels' })),
    points: t.Optional(t.Array(TypesV1PointSchema, { title: 'points' })),
  },
  { additionalProperties: false, title: 'Series' },
)

export const QuerierV1SelectSeriesResponseSchema = t.Object(
  { series: t.Optional(t.Array(TypesV1SeriesSchema, { title: 'series' })) },
  { additionalProperties: false, title: 'SelectSeriesResponse' },
)

export const QuerierV1SeriesRequestSchema = t.Object(
  {
    matchers: t.Optional(
      t.Array(t.String({ examples: [['{namespace="my-namespace"}']] }), {
        examples: [['{namespace="my-namespace"}']],
        title: 'matchers',
        description: 'List of label selector to apply to the result.',
      }),
    ),
    labelNames: t.Optional(
      t.Array(t.String(), {
        title: 'label_names',
        description:
          'List of label_names to request. If empty will return all label names in the\n result.',
      }),
    ),
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676282400000'],
          title: 'start',
          description:
            'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        }),
        t.String({
          examples: ['1676282400000'],
          title: 'start',
          description:
            'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676289600000'],
          title: 'end',
          description: 'queried.',
        }),
        t.String({ examples: ['1676289600000'], title: 'end', description: 'queried.' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'SeriesRequest' },
)

export const TypesV1LabelsSchema = t.Object(
  {
    labels: t.Optional(
      t.Array(TypesV1LabelPairSchema, {
        title: 'labels',
        description: 'LabelPair is the key value pairs to identify the corresponding profile',
      }),
    ),
  },
  { additionalProperties: false, title: 'Labels' },
)

export const QuerierV1SeriesResponseSchema = t.Object(
  { labelsSet: t.Optional(t.Array(TypesV1LabelsSchema, { title: 'labels_set' })) },
  { additionalProperties: false, title: 'SeriesResponse' },
)

export const TypesV1GetProfileStatsRequestSchema = t.Object(
  {},
  { additionalProperties: false, title: 'GetProfileStatsRequest' },
)

export const TypesV1GetProfileStatsResponseSchema = t.Object(
  {
    dataIngested: t.Optional(
      t.Boolean({
        title: 'data_ingested',
        description: 'Whether we received any data at any time in the past.',
      }),
    ),
    oldestProfileTime: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'oldest_profile_time',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'oldest_profile_time', description: 'Milliseconds since epoch.' }),
      ]),
    ),
    newestProfileTime: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'newest_profile_time',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'newest_profile_time', description: 'Milliseconds since epoch.' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'GetProfileStatsResponse' },
)

export const TypesV1LabelNamesRequestSchema = t.Object(
  {
    matchers: t.Optional(
      t.Array(t.String(), { title: 'matchers', description: 'List of Label selectors' }),
    ),
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676282400000'],
          title: 'start',
          description: 'Query from this point in time, given in Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676282400000'],
          title: 'start',
          description: 'Query from this point in time, given in Milliseconds since epoch.',
        }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676289600000'],
          title: 'end',
          description: 'Query to this point in time, given in Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676289600000'],
          title: 'end',
          description: 'Query to this point in time, given in Milliseconds since epoch.',
        }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'LabelNamesRequest' },
)

export const TypesV1LabelNamesResponseSchema = t.Object(
  { names: t.Optional(t.Array(t.String(), { title: 'names' })) },
  { additionalProperties: false, title: 'LabelNamesResponse' },
)

export const TypesV1LabelValuesRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({ examples: ['service_name'], title: 'name', description: 'Name of the label' }),
    ),
    matchers: t.Optional(
      t.Array(t.String(), { title: 'matchers', description: 'List of Label selectors' }),
    ),
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676282400000'],
          title: 'start',
          description: 'Query from this point in time, given in Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676282400000'],
          title: 'start',
          description: 'Query from this point in time, given in Milliseconds since epoch.',
        }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676289600000'],
          title: 'end',
          description: 'Query to this point in time, given in Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676289600000'],
          title: 'end',
          description: 'Query to this point in time, given in Milliseconds since epoch.',
        }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'LabelValuesRequest' },
)

export const TypesV1LabelValuesResponseSchema = t.Object(
  { names: t.Optional(t.Array(t.String(), { title: 'names' })) },
  { additionalProperties: false, title: 'LabelValuesResponse' },
)
